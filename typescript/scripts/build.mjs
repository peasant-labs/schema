import { copyFile, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

import { applyLazyZodSchemas } from "./lib/lazy-zod-schemas.mjs";

await rm(new URL("../dist", import.meta.url), { recursive: true, force: true });
const compiler = fileURLToPath(new URL("../node_modules/.bin/tsc", import.meta.url));
const result = spawnSync(compiler, ["-p", "tsconfig.json"], { stdio: "inherit" });
if (result.error !== undefined) {
  throw new Error(`TypeScript build could not start tsc while compiling @peasant-labs/schema: ${result.error.message}; no package output is available; install the locked pnpm dependencies and retry.`, { cause: result.error });
}
if (result.status !== 0) {
  throw new Error(`TypeScript build failed in tsc with exit status ${String(result.status)}; the package output is incomplete; fix the reported compiler errors and rerun pnpm --dir typescript build.`);
}
const builtZodURL = new URL("../dist/internal/generated/contract/zod.gen.js", import.meta.url);
const builtZodSource = await readFile(builtZodURL, "utf8");
const { code: lazyZodSource } = applyLazyZodSchemas(builtZodSource, fileURLToPath(builtZodURL));
await writeFile(builtZodURL, lazyZodSource, "utf8");
await mkdir(new URL("../dist/fixtures/", import.meta.url), { recursive: true });
await copyFile(new URL("../../testdata/transcript_numbering.yaml", import.meta.url), new URL("../dist/fixtures/transcript-numbering.yaml", import.meta.url));
