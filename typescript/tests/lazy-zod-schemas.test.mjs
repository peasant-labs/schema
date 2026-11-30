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

test("lazy schemas preserve Zod v4 runtime semantics, identity, and introspection", () => {
  assert.equal(typeof Role.User, "string");
  assert.equal(zActivityEdge instanceof z.ZodObject, true);
  assert.equal(zActivityEdge instanceof z.ZodType, true);
  assert.equal(zActivityEdge.constructor, z.ZodObject);
  assert.deepEqual(zActivityEdge.parse({ from: "a", to: "b", taskCount: 3 }), { from: "a", to: "b", taskCount: 3 });
  assert.equal(zActivityEdge.safeParse({ from: "a", to: "b", taskCount: "nope" }).success, false);
  assert.equal(zActivityEdge.optional().parse(undefined), undefined);
  assert.deepEqual(
    zActivityEdge.extend({ extra: z.string() }).parse({ from: "a", to: "b", taskCount: 1, extra: "ok" }),
    { from: "a", to: "b", taskCount: 1, extra: "ok" },
  );
  assert.deepEqual(zActivityEdge.pick({ from: true }).parse({ from: "a" }), { from: "a" });
  assert.ok("from" in zActivityEdge.shape);
  assert.equal(z.toJSONSchema(zActivityEdge).type, "object");

  assert.equal(zRole instanceof z.ZodEnum, true);
  assert.equal(zRole.constructor, z.ZodEnum);
  assert.ok(zRole.options.includes(Role.User));
  assert.equal(zRole.safeParse(Role.User).success, true);
  assert.equal(zRole.safeParse("not-a-role").success, false);
  assert.equal(zSessionDetailPayload instanceof z.ZodObject, true);
});

test("applyLazyZodSchemas defers construction until first access and caches the instance", async () => {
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
});

test("applyLazyZodSchemas fails closed on unexpected exports or double wrapping", () => {
  assert.throws(() => applyLazyZodSchemas("const x = 1;\n", "empty.js"), /found no exported Zod schemas/);
  assert.throws(() => applyLazyZodSchemas("export let zFoo = z.string();\n", "let.js"), /unexpected exported statement/);
  assert.throws(() => applyLazyZodSchemas("export const notZ = z.string();\n", "bad-name.js"), /unexpected export declaration/);
  assert.throws(() => applyLazyZodSchemas("export const zA = z.string(), zB = z.number();\n", "multi.js"), /multi-declarator/);
  const once = applyLazyZodSchemas("export const zFoo = z.string();\n", "once.js").code;
  assert.throws(() => applyLazyZodSchemas(once, "twice.js"), /already-wrapped/);
});
