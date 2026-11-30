import ts from "typescript";

const HELPER_NAME = "lazySchema";
const REGISTRY_METHODS = new Set(["describe", "meta", "register"]);

const LAZY_HELPER = `const ${HELPER_NAME} = (factory) => {
    let instance;
    const get = () => (instance ??= factory());
    return new Proxy({}, {
        get(_target, prop, receiver) {
            return Reflect.get(get(), prop, receiver);
        },
        set(_target, prop, value, receiver) {
            return Reflect.set(get(), prop, value, receiver);
        },
        has(_target, prop) {
            return Reflect.has(get(), prop);
        },
        ownKeys() {
            return Reflect.ownKeys(get());
        },
        getOwnPropertyDescriptor(_target, prop) {
            const desc = Reflect.getOwnPropertyDescriptor(get(), prop);
            return desc ? { ...desc, configurable: true } : undefined;
        },
        defineProperty(_target, prop, descriptor) {
            return Reflect.defineProperty(get(), prop, descriptor);
        },
        deleteProperty(_target, prop) {
            return Reflect.deleteProperty(get(), prop);
        },
        getPrototypeOf() {
            return Reflect.getPrototypeOf(get());
        },
    });
};
`;

function assertHelperNameUnused(sourceFile, filename) {
  for (const statement of sourceFile.statements) {
    if (ts.isVariableStatement(statement)) {
      for (const decl of statement.declarationList.declarations) {
        if (ts.isIdentifier(decl.name) && decl.name.text === HELPER_NAME) {
          throw new Error(`Lazy Zod schema build step found an existing '${HELPER_NAME}' declaration in ${filename}; refusing to inject a conflicting helper.`);
        }
      }
    } else if ((ts.isFunctionDeclaration(statement) || ts.isClassDeclaration(statement)) && statement.name?.text === HELPER_NAME) {
      throw new Error(`Lazy Zod schema build step found an existing '${HELPER_NAME}' declaration in ${filename}; refusing to inject a conflicting helper.`);
    } else if (ts.isImportDeclaration(statement) && statement.importClause !== undefined) {
      const { name, namedBindings } = statement.importClause;
      if (name?.text === HELPER_NAME) {
        throw new Error(`Lazy Zod schema build step found an existing '${HELPER_NAME}' import in ${filename}; refusing to inject a conflicting helper.`);
      }
      if (namedBindings !== undefined) {
        if (ts.isNamespaceImport(namedBindings) && namedBindings.name.text === HELPER_NAME) {
          throw new Error(`Lazy Zod schema build step found an existing '${HELPER_NAME}' import in ${filename}; refusing to inject a conflicting helper.`);
        }
        if (ts.isNamedImports(namedBindings)) {
          for (const spec of namedBindings.elements) {
            if (spec.name.text === HELPER_NAME) {
              throw new Error(`Lazy Zod schema build step found an existing '${HELPER_NAME}' import in ${filename}; refusing to inject a conflicting helper.`);
            }
          }
        }
      }
    }
  }
}

function assertNoRegistryCalls(node, schemaName, filename) {
  const visit = (current) => {
    if (ts.isCallExpression(current) && ts.isPropertyAccessExpression(current.expression)) {
      const method = current.expression.name.text;
      if (REGISTRY_METHODS.has(method)) {
        throw new Error(`Lazy Zod schema build step found '.${method}()' inside '${schemaName}' in ${filename}; Zod registers the inner schema in z.globalRegistry rather than the lazy proxy, so metadata would be invisible on the exported proxy; mirror registry entries onto the proxy before allowing '.${method}()' in generated factories.`);
      }
    }
    ts.forEachChild(current, visit);
  };
  visit(node);
}

/**
 * Rewrites every top-level `export const z... = <expr>;` in the compiled
 * `dist/internal/generated/contract/zod.gen.js` to a pure, lazily constructed
 * proxy (`/*#__PURE__*\/ lazySchema(() => (<expr>))`).
 *
 * The `/*#__PURE__*\/` annotation lets bundlers (webpack/Next.js, Vite/Rollup,
 * esbuild) tree-shake unused schemas at build time, while `lazySchema` defers
 * Zod schema construction until first property access so unbundled imports and
 * unused-at-load-time schemas do not pay eager construction cost.
 */
export function applyLazyZodSchemas(source, filename = "zod.gen.js") {
  const sourceFile = ts.createSourceFile(filename, source, ts.ScriptTarget.ES2022, true, ts.ScriptKind.JS);
  assertHelperNameUnused(sourceFile, filename);

  const replacements = [];
  let firstExportPos = -1;

  for (const statement of sourceFile.statements) {
    const isExported = statement.modifiers?.some((modifier) => modifier.kind === ts.SyntaxKind.ExportKeyword) ?? false;
    if (!isExported) {
      continue;
    }
    if (!ts.isVariableStatement(statement) || (statement.declarationList.flags & ts.NodeFlags.Const) === 0) {
      throw new Error(`Lazy Zod schema build step found an unexpected exported statement in ${filename} (${ts.SyntaxKind[statement.kind]}); expected only 'export const z... = ...;' declarations.`);
    }
    if (statement.declarationList.declarations.length !== 1) {
      throw new Error(`Lazy Zod schema build step found a multi-declarator export in ${filename}; expected one schema per export statement.`);
    }
    const decl = statement.declarationList.declarations[0];
    if (!ts.isIdentifier(decl.name) || !decl.name.text.startsWith("z") || decl.initializer === undefined) {
      throw new Error(`Lazy Zod schema build step found an unexpected export declaration '${decl.name.getText(sourceFile)}' in ${filename}; expected 'export const z<Name> = <expr>;'.`);
    }
    assertNoRegistryCalls(decl.initializer, decl.name.text, filename);
    if (firstExportPos === -1) {
      firstExportPos = statement.getFullStart();
    }
    const start = decl.initializer.getStart(sourceFile);
    const end = decl.initializer.getEnd();
    const exprText = source.slice(start, end);
    if (exprText.startsWith(`${HELPER_NAME}(`)) {
      throw new Error(`Lazy Zod schema build step encountered already-wrapped '${decl.name.text}' in ${filename}; build must run on fresh tsc output.`);
    }
    replacements.push({
      start,
      end,
      text: `/*#__PURE__*/ ${HELPER_NAME}(() => (${exprText}))`,
    });
  }

  if (replacements.length === 0 || firstExportPos === -1) {
    throw new Error(`Lazy Zod schema build step found no exported Zod schemas in ${filename}; cannot produce lazy contract bindings.`);
  }

  let output = source;
  for (let i = replacements.length - 1; i >= 0; i--) {
    const { start, end, text } = replacements[i];
    output = output.slice(0, start) + text + output.slice(end);
  }
  const insertPos = firstExportPos;
  const prefix = output.slice(0, insertPos);
  const suffix = output.slice(insertPos);
  const separator = prefix.endsWith("\n") ? "" : "\n";
  output = `${prefix}${separator}${LAZY_HELPER}${suffix}`;

  return { code: output, count: replacements.length };
}
