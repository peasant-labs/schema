import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import * as z from "zod";

import { Role, zActivityEdge, zRole, zSessionDetailPayload } from "../dist/index.js";
import { applyLazyZodSchemas } from "../scripts/lib/lazy-zod-schemas.mjs";

const builtZodSource = await readFile(new URL("../dist/internal/generated/contract/zod.gen.js", import.meta.url), "utf8");
const builtEnumsSource = await readFile(new URL("../dist/internal/generated/enums.gen.js", import.meta.url), "utf8");
const packageManifest = JSON.parse(await readFile(new URL("../package.json", import.meta.url), "utf8"));

test("package manifest marks the package sideEffects false for bundler tree-shaking", () => {
  assert.equal(packageManifest.sideEffects, false);
});

test("built zod.gen.js wraps every exported schema in a pure lazySchema initializer", () => {
  const exports = [...builtZodSource.matchAll(/^export const (z[A-Za-z0-9_]+) = (.*)$/gm)];
  assert.ok(exports.length >= 600, `expected at least 600 exported Zod schemas, found ${exports.length}`);
  for (const [, name, rhs] of exports) {
    assert.ok(
      rhs.startsWith("/*#__PURE__*/ lazySchema(() => ("),
      `${name} in dist/internal/generated/contract/zod.gen.js must be wrapped with /*#__PURE__*/ lazySchema(() => (...))`,
    );
  }
});

test("built enums.gen.js preserves pure annotations on Object.freeze initializers", () => {
  const freezeCalls = builtEnumsSource.match(/Object\.freeze\(/g) ?? [];
  const pureFreezeCalls = builtEnumsSource.match(/\/\*#__PURE__\*\/\s*Object\.freeze\(/g) ?? [];
  assert.ok(freezeCalls.length > 0, "expected Object.freeze calls in dist/internal/generated/enums.gen.js");
  assert.equal(pureFreezeCalls.length, freezeCalls.length, "every Object.freeze in dist/internal/generated/enums.gen.js must carry /*#__PURE__*/");
});

test("lazy dist schemas match eager Zod v4 parity for metadata, derived schemas, JSON Schema, and composition", () => {
  const eagerActivityEdge = z.object({
    from: z.string(),
    taskCount: z.number().refine(Number.isInteger).gte(-9223372036854775808).lte(9223372036854775808),
    to: z.string(),
  });
  const eagerRole = z.enum(zRole.options);

  const validEdge = { from: "a", to: "b", taskCount: 3 };
  const invalidEdge = { from: "a", to: "b", taskCount: "nope" };

  // Identity and introspection parity
  assert.equal(zActivityEdge instanceof z.ZodType, eagerActivityEdge instanceof z.ZodType);
  assert.equal(zActivityEdge instanceof z.ZodObject, eagerActivityEdge instanceof z.ZodObject);
  assert.equal(zActivityEdge.constructor, eagerActivityEdge.constructor);
  assert.deepEqual(Object.keys(zActivityEdge.shape), Object.keys(eagerActivityEdge.shape));
  assert.equal(zRole instanceof z.ZodType, eagerRole instanceof z.ZodType);
  assert.equal(zRole instanceof z.ZodEnum, eagerRole instanceof z.ZodEnum);
  assert.equal(zRole.constructor, eagerRole.constructor);
  assert.deepEqual(zRole.options, eagerRole.options);
  assert.ok(zRole.options.includes(Role.User));
  assert.equal(zSessionDetailPayload instanceof z.ZodType, true);

  // Parse, safeParse, and destructured method parity
  const { parse: lazyParse, safeParse: lazySafeParse } = zActivityEdge;
  assert.deepEqual(lazyParse(validEdge), eagerActivityEdge.parse(validEdge));
  assert.equal(lazySafeParse(invalidEdge).success, eagerActivityEdge.safeParse(invalidEdge).success);

  // Derived wrappers: optional, nullable, array
  assert.equal(zActivityEdge.optional().parse(undefined), eagerActivityEdge.optional().parse(undefined));
  assert.deepEqual(zActivityEdge.optional().parse(validEdge), eagerActivityEdge.optional().parse(validEdge));
  assert.equal(zActivityEdge.nullable().parse(null), eagerActivityEdge.nullable().parse(null));
  assert.deepEqual(zActivityEdge.nullable().parse(validEdge), eagerActivityEdge.nullable().parse(validEdge));
  assert.deepEqual(zActivityEdge.array().parse([validEdge]), eagerActivityEdge.array().parse([validEdge]));

  // Metadata and toJSONSchema parity for clone(), refine(), optional(), nullable(), array()
  const meta = { id: "ParityActivityEdge", description: "Activity edge between tasks" };
  eagerActivityEdge.register(z.globalRegistry, meta);
  try {
    const eagerCloneMeta = eagerActivityEdge.clone().meta();
    const eagerRefineMeta = eagerActivityEdge.refine(() => true).meta();
    const eagerOptSchema = z.toJSONSchema(eagerActivityEdge.optional());
    const eagerNullableSchema = z.toJSONSchema(eagerActivityEdge.nullable());
    const eagerArraySchema = z.toJSONSchema(eagerActivityEdge.array());
    z.globalRegistry.remove(eagerActivityEdge);

    zActivityEdge.register(z.globalRegistry, meta);
    try {
      assert.deepEqual(zActivityEdge.meta(), meta);
      assert.deepEqual(zActivityEdge.clone().meta(), eagerCloneMeta);
      assert.equal(zActivityEdge.clone().meta()?.description, meta.description);
      assert.deepEqual(zActivityEdge.refine(() => true).meta(), eagerRefineMeta);
      assert.equal(zActivityEdge.refine(() => true).meta()?.description, meta.description);

      const lazyOptSchema = z.toJSONSchema(zActivityEdge.optional());
      const lazyNullableSchema = z.toJSONSchema(zActivityEdge.nullable());
      const lazyArraySchema = z.toJSONSchema(zActivityEdge.array());
      assert.deepEqual(lazyOptSchema, eagerOptSchema);
      assert.equal(lazyOptSchema.$ref, "#/$defs/ParityActivityEdge");
      assert.equal(lazyOptSchema.$defs?.ParityActivityEdge?.description, meta.description);
      assert.deepEqual(lazyNullableSchema, eagerNullableSchema);
      assert.deepEqual(lazyArraySchema, eagerArraySchema);
    } finally {
      z.globalRegistry.remove(zActivityEdge);
    }
  } finally {
    z.globalRegistry.remove(eagerActivityEdge);
  }

  // Composition inside z.object, z.union, and z.discriminatedUnion
  const eagerWrapped = z.object({ edge: eagerActivityEdge, role: eagerRole });
  const lazyWrapped = z.object({ edge: zActivityEdge, role: zRole });
  const sampleWrapped = { edge: validEdge, role: Role.User };
  assert.deepEqual(lazyWrapped.parse(sampleWrapped), eagerWrapped.parse(sampleWrapped));

  const eagerUnion = z.union([eagerActivityEdge, eagerRole]);
  const lazyUnion = z.union([zActivityEdge, zRole]);
  assert.deepEqual(lazyUnion.parse(validEdge), eagerUnion.parse(validEdge));
  assert.equal(lazyUnion.parse(Role.User), eagerUnion.parse(Role.User));

  const eagerKindA = eagerActivityEdge.extend({ kind: z.literal("edge") });
  const lazyKindA = zActivityEdge.extend({ kind: z.literal("edge") });
  const kindB = z.object({ kind: z.literal("label"), text: z.string() });
  const eagerDisc = z.discriminatedUnion("kind", [eagerKindA, kindB]);
  const lazyDisc = z.discriminatedUnion("kind", [lazyKindA, kindB]);
  assert.deepEqual(lazyDisc.parse({ ...validEdge, kind: "edge" }), eagerDisc.parse({ ...validEdge, kind: "edge" }));
  assert.deepEqual(lazyDisc.parse({ kind: "label", text: "ok" }), eagerDisc.parse({ kind: "label", text: "ok" }));
});

test("lazy discriminatedUnion works directly with lazy proxy members", async () => {
  const synthetic = `
import * as z from "zod";
export const zAlpha = z.object({ kind: z.literal("alpha"), value: z.string() });
export const zBeta = z.object({ kind: z.literal("beta"), count: z.number() });
`;
  const { code } = applyLazyZodSchemas(synthetic, "discriminated.js");
  // Resolve zod relative to this test file by replacing bare specifier with resolved URL
  const zodURL = import.meta.resolve("zod");
  const runnable = code.replace('"zod"', JSON.stringify(zodURL));
  const mod = await import(`data:text/javascript;base64,${Buffer.from(runnable, "utf8").toString("base64")}`);
  const union = z.discriminatedUnion("kind", [mod.zAlpha, mod.zBeta]);
  assert.deepEqual(union.parse({ kind: "alpha", value: "hi" }), { kind: "alpha", value: "hi" });
  assert.deepEqual(union.parse({ kind: "beta", count: 7 }), { kind: "beta", count: 7 });
  assert.equal(union.safeParse({ kind: "gamma" }).success, false);
});

test("applyLazyZodSchemas defers construction until first access, caches instance, and supports defineProperty/deleteProperty", async () => {
  const synthetic = `
let calls = 0;
const make = (label) => {
  calls++;
  return { label, id: calls, greet() { return this.label + ":" + this.id; } };
};
export const zAlpha = make("alpha");
export const zBeta = make("beta");
export const zCalls = (() => ({ count: () => calls }))();
`;
  const { code, count } = applyLazyZodSchemas(synthetic, "synthetic.js");
  assert.equal(count, 3);
  const dataURL = `data:text/javascript;base64,${Buffer.from(code, "utf8").toString("base64")}`;
  const mod = await import(dataURL);
  assert.equal(mod.zCalls.count(), 0, "importing the module must not construct any schema");
  assert.equal(mod.zAlpha.greet(), "alpha:1");
  assert.equal(mod.zCalls.count(), 1, "accessing zAlpha must construct only zAlpha");
  assert.equal(mod.zAlpha.greet(), "alpha:1", "subsequent accesses must reuse the cached instance");
  assert.equal(mod.zCalls.count(), 1);
  assert.equal(mod.zBeta.greet(), "beta:2");
  assert.equal(mod.zCalls.count(), 2);

  Object.defineProperty(mod.zAlpha, "tag", { value: "custom", configurable: true, enumerable: true, writable: true });
  assert.equal(mod.zAlpha.tag, "custom");
  assert.equal(delete mod.zAlpha.tag, true);
  assert.equal("tag" in mod.zAlpha, false);
});

test("applyLazyZodSchemas fails closed on unexpected exports, registry calls inside factories, helper collisions, or double wrapping", () => {
  assert.throws(() => applyLazyZodSchemas("const x = 1;\n", "empty.js"), /found no exported Zod schemas/);
  assert.throws(() => applyLazyZodSchemas("export let zFoo = z.string();\n", "let.js"), /unexpected exported statement/);
  assert.throws(() => applyLazyZodSchemas("export const notZ = z.string();\n", "bad-name.js"), /unexpected export declaration/);
  assert.throws(() => applyLazyZodSchemas("export const zA = z.string(), zB = z.number();\n", "multi.js"), /multi-declarator/);
  assert.throws(() => applyLazyZodSchemas("const lazySchema = () => {};\nexport const zFoo = z.string();\n", "collision-var.js"), /existing 'lazySchema' declaration/);
  assert.throws(() => applyLazyZodSchemas("function lazySchema() {}\nexport const zFoo = z.string();\n", "collision-fn.js"), /existing 'lazySchema' declaration/);
  assert.throws(() => applyLazyZodSchemas("import { lazySchema } from './x.js';\nexport const zFoo = z.string();\n", "collision-import.js"), /existing 'lazySchema' import/);
  assert.throws(() => applyLazyZodSchemas('export const zFoo = z.string().describe("hi");\n', "describe.js"), /'\.describe\(\)' inside 'zFoo'/);
  assert.throws(() => applyLazyZodSchemas('export const zFoo = z.string().meta({ title: "x" });\n', "meta.js"), /'\.meta\(\)' inside 'zFoo'/);
  assert.throws(() => applyLazyZodSchemas('export const zFoo = z.string().register(z.globalRegistry, { id: "x" });\n', "register.js"), /'\.register\(\)' inside 'zFoo'/);
  const once = applyLazyZodSchemas("export const zFoo = z.string();\n", "once.js").code;
  assert.throws(() => applyLazyZodSchemas(once, "twice.js"), /existing 'lazySchema' declaration/);
});
