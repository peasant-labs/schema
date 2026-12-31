import { applyUnverifiedPullRequestZodRefinements } from "./lib/unverified-pull-request-zod-refinements.mjs";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { execFileSync } from "node:child_process";
import { renderRedactionCategories } from "./lib/redaction-categories.mjs";

import openapiTS, { astToString } from "openapi-typescript";
import ts from "typescript";
import { parse } from "yaml";

import { canonicalOperationAliases } from "./lib/operation-aliases.mjs";
import { renderCollectiveCompatibility } from "./lib/collective-compatibility.mjs";
import { applyAssociationZodRefinements } from "./lib/association-zod-refinements.mjs";
import { applyStrictObjectZodRefinements } from "./lib/strict-object-zod-refinements.mjs";
import { applyPublicationZodRefinements } from "./lib/publication-zod-refinements.mjs";
import { applyPublicRefZodRefinements } from "./lib/public-ref-zod-refinements.mjs";
import { applyGroupedReadZodRefinements } from "./lib/grouped-read-zod-refinements.mjs";
import { applyThinkingLevelZodRefinements } from "./lib/thinking-level-zod-refinements.mjs";
import { applyPublicOwnerZodRefinements, applyLegacyPullZodRefinements } from "./lib/public-owner-zod-refinements.mjs";
import { applyContributionAttemptZodRefinements } from "./lib/contribution-attempt-zod-refinements.mjs";
import { applyCollectiveZodRefinements } from "./lib/collective-zod-refinements.mjs";
import { applyWireScalarZodRefinements } from "./lib/wire-scalar-zod-refinements.mjs";
import { applyRetainedUnknownZodRefinements } from "./lib/retained-unknown-zod-refinements.mjs";
import { normalizeAutoPublishTargetZod, applyAutoPublishTargetZodRefinements } from "./lib/auto-publish-target-zod-refinements.mjs";
import { applySessionTeammateZodRefinements } from "./lib/session-teammate-zod-refinements.mjs";
import { applyContentPartsZodRefinements } from "./lib/content-parts-zod-refinements.mjs";
import { renderEnumInventoryDoc } from "./lib/enum-inventory-doc.mjs";
import { renderNativeMetadataHarness } from "./lib/native-metadata-harness.mjs";
import { applyClosedSetZodTypes } from "./lib/closed-set-zod-types.mjs";

const packageRoot = join(dirname(fileURLToPath(import.meta.url)), "..");
const moduleRoot = join(packageRoot, "..");
const generatedRoot = join(packageRoot, "src", "internal", "generated");

const versionsSource = await readFile(join(moduleRoot, "versions.go"), "utf8");
const localAPISource = await readFile(join(moduleRoot, "local_api.go"), "utf8");
const sessionTeammateBound = Number(requiredMatch(localAPISource, /SessionTeammateMaxIdentityRunes\s*=\s*(\d+)/, "SessionTeammateMaxIdentityRunes", "local_api.go"));
const kickstartSource = await readFile(join(moduleRoot, "local_kickstart_api.go"), "utf8");
const previewSource = await readFile(join(moduleRoot, "local_kickstart_preview_stream.go"), "utf8");
const previewNodeIDBytes = Number(requiredMatch(previewSource, /^const MaxLocalKickstartPreviewNodeIDBytes = (\d+)$/m, "MaxLocalKickstartPreviewNodeIDBytes", "local_kickstart_preview_stream.go"));
const directoryRefLimit = Number(requiredMatch(localAPISource, /^const MaxTranscriptDirectoryRefs = (\d+)$/m, "MaxTranscriptDirectoryRefs", "local_api.go"));
const localKickstartDroppedLabelsMax = Number(requiredMatch(kickstartSource, /^const LocalKickstartDroppedLabelsMax = (\d+)$/m, "LocalKickstartDroppedLabelsMax", "local_kickstart_api.go"));
const metadataSource = await readFile(join(moduleRoot, "metadata.go"), "utf8");
const contentPartsSource = await readFile(join(moduleRoot, "content_parts.go"), "utf8");
const publishedImageMaxBytes = Number(requiredMatch(contentPartsSource, /^const PublishedImageMaxBytes = (\d+)$/m, "PublishedImageMaxBytes", "content_parts.go"));
const usageMetadataSource = await readFile(join(moduleRoot, "usage_metadata.go"), "utf8");
const maxNativeMetadataStringBytes = Number(requiredMatch(usageMetadataSource, /^const maxNativeMetadataStringBytes = (\d+)$/m, "maxNativeMetadataStringBytes", "usage_metadata.go"));
const versions = {
  VillageAPIVersion: requiredMatch(versionsSource, /VillageAPIVersion\s*=\s*"([^"]+)"/, "VillageAPIVersion", "versions.go"),
  PeasantLocalAPIVersion: requiredMatch(versionsSource, /PeasantLocalAPIVersion\s*=\s*"([^"]+)"/, "PeasantLocalAPIVersion", "versions.go"),
  TypesVersion: requiredMatch(versionsSource, /TypesVersion\s*=\s*"([^"]+)"/, "TypesVersion", "versions.go"),
  SegmentedReadAPIVersion: requiredMatch(versionsSource, /SegmentedReadAPIVersion\s*=\s*"([^"]+)"/, "SegmentedReadAPIVersion", "versions.go"),
  SegmentedReadSpecVersion: requiredMatch(versionsSource, /SegmentedReadSpecVersion\s*=\s*"([^"]+)"/, "SegmentedReadSpecVersion", "versions.go"),
  SegmentedReadMinVersion: requiredMatch(versionsSource, /SegmentedReadMinVersion\s*=\s*"([^"]+)"/, "SegmentedReadMinVersion", "versions.go"),
  MetadataSchemaVersion: Number(requiredMatch(metadataSource, /MetadataSchemaVersion\s*=\s*(\d+)/, "MetadataSchemaVersion", "metadata.go")),
};

const specPath = join(moduleRoot, "generated", "types-next.json");
const spec = JSON.parse(await readFile(specPath, "utf8"));
const enumCatalog = parse(await readFile(join(moduleRoot, "testdata", "typescript", "enums.yaml"), "utf8"));
const contentCapabilityCatalog = parse(await readFile(join(moduleRoot, "testdata", "typescript", "content_capabilities.yaml"), "utf8"));
const contentCapabilitySource = await readFile(join(moduleRoot, "content_capability.go"), "utf8");
const qualitySource = parse(await readFile(join(moduleRoot, "testdata", "quality", "sessions.yaml"), "utf8"));
const timelineSource = parse(await readFile(join(moduleRoot, "testdata", "local-api", "timeline.yaml"), "utf8"));
const sessionGraphSource = parse(await readFile(join(moduleRoot, "testdata", "session_graph_provenance.yaml"), "utf8"), { merge: true });
const groupedReadSource = parse(await readFile(join(moduleRoot, "testdata", "grouped_read_boundaries.yaml"), "utf8"), { merge: true });
const sessionGraphCapabilitySource = parse(await readFile(join(moduleRoot, "testdata", "content_capability_session_graph.yaml"), "utf8"));
const legacyPullSource = parse(await readFile(join(moduleRoot, "testdata", "pull", "legacy_envelope.yaml"), "utf8"));
const publicOwnerSource = parse(await readFile(join(moduleRoot, "testdata", "village_public_owner.yaml"), "utf8"));
const testcaseSource = await readFile(join(moduleRoot, "testcase", "testcase.go"), "utf8");
const typesSource = await readFile(join(moduleRoot, "types.go"), "utf8");

await mkdir(generatedRoot, { recursive: true });
const redactionProjection = JSON.parse(execFileSync("go", ["run", "-mod=readonly", "."], {
  cwd: join(moduleRoot, "tools", "redaction-categories"),
  env: { ...process.env, GOWORK: "off" }, timeout: 120000, encoding: "utf8",
}));
await writeFile(join(generatedRoot, "redaction-categories.gen.ts"), renderRedactionCategories(redactionProjection));
await refineRootZodContract();
await writeFile(join(generatedRoot, "versions.gen.ts"), renderVersions(versions));
await writeFile(join(generatedRoot, "kickstart-limits.gen.ts"), `${header()}export const LocalKickstartDroppedLabelsMax = ${localKickstartDroppedLabelsMax} as const;\nexport const MaxLocalKickstartPreviewNodeIDBytes = ${previewNodeIDBytes} as const;\nexport const MaxTranscriptDirectoryRefs = ${directoryRefLimit} as const;\n`);
await writeFile(join(generatedRoot, "metadata-limits.gen.ts"), `${header()}export const maxNativeMetadataStringBytes = ${maxNativeMetadataStringBytes} as const;\nexport const maxPublishedImageBytes = ${publishedImageMaxBytes} as const;\n`);
await writeFile(join(generatedRoot, "enums.gen.ts"), renderEnums(spec, enumCatalog));
await writeFile(join(generatedRoot, "native-metadata-harness.gen.ts"), renderNativeMetadataHarness(usageMetadataSource, typesSource, enumCatalog));
await writeFile(join(generatedRoot, "collective-compatibility.gen.ts"), renderCollectiveCompatibility(await readFile(join(moduleRoot, "collective_compatibility.go"), "utf8"), enumCatalog));
const capabilities = renderContentCapabilities(contentCapabilitySource, contentCapabilityCatalog);
await writeFile(join(generatedRoot, "content-capabilities.gen.ts"), capabilities);
await writeFile(join(generatedRoot, "wire-alias-shapes.gen.ts"), renderWireAliasShapes(spec));
await writeFile(join(generatedRoot, "public-contract.gen.ts"), await renderPublicContract(enumCatalog));
await writeFile(join(generatedRoot, "quality-fixtures.gen.ts"), renderQualityFixtures(qualitySource));
await writeFile(join(generatedRoot, "timeline-fixtures.gen.ts"), renderTimelineFixtures(timelineSource));
await writeFile(join(generatedRoot, "session-graph-fixtures.gen.ts"), renderFixtureConstant("canonicalSessionGraphFixtures", { ...sessionGraphSource, grouped_read: groupedReadSource }));
await writeFile(join(generatedRoot, "session-graph-capability-fixtures.gen.ts"), renderFixtureConstant("canonicalSessionGraphCapabilityFixtures", sessionGraphCapabilitySource));
await writeFile(join(generatedRoot, "testcase.gen.ts"), renderTestcaseModel(testcaseSource));
await generateOperationContracts("local", "peasantlocal-api-next.json", "local-api.ts");
await generateOperationContracts("village", "village-api-next.json", "village-api.ts");

async function refineRootZodContract() {
  const zodPath = join(generatedRoot, "contract", "zod.gen.ts");
  const generatedSource = await readGeneratorOutput(zodPath, "the root Zod contract");
  const retainedSource = normalizeAutoPublishTargetZod(applyRetainedUnknownZodRefinements(generatedSource));
  const attemptSource = applyContributionAttemptZodRefinements(retainedSource);
  const source = applyWireScalarZodRefinements(applyCollectiveZodRefinements(attemptSource, spec), spec, {
    preserveComponentsReachableFrom: ["PublishRequest", "AuthoritativePublishRequest"],
  });
  const refined = applySessionTeammateZodRefinements(applyThinkingLevelZodRefinements(applyGroupedReadZodRefinements(applyPublicRefZodRefinements(applyPublicationZodRefinements(applyAutoPublishTargetZodRefinements(applyStrictObjectZodRefinements(applyAssociationZodRefinements(source))))))), sessionTeammateBound);
  const contentPartsRefined = applyContentPartsZodRefinements(refined);
  const refinedSource = applyUnverifiedPullRequestZodRefinements(applyLegacyPullZodRefinements(applyPublicOwnerZodRefinements(contentPartsRefined, publicOwnerSource.withheld_repository_fields), legacyPullSource.anonymous_username));
  await writeFile(zodPath, `${header()}${applyClosedSetZodTypes(refinedSource, enumCatalog)}`);
}

// readGeneratorOutput reads a file the preceding openapi-ts step must have
// emitted. The generate script runs `openapi-ts` and this module in one shell
// pipeline; under load openapi-ts can exit 0 before its output is visible. A
// short retry absorbs that race, and exhausting it fails closed with an error
// that names the generator rather than this later reader.
async function readGeneratorOutput(path, label) {
  const attempts = 5;
  let lastError;
  for (let attempt = 1; attempt <= attempts; attempt++) {
    try {
      return await readFile(path, "utf8");
    } catch (error) {
      lastError = error;
      if (attempt < attempts) await new Promise((resolve) => setTimeout(resolve, 50 * attempt));
    }
  }
  throw new Error(`TypeScript contract generation could not read ${label} at ${path} after ${attempts} attempts; the openapi-ts step exited successfully but did not emit this file, so the generator is not producing the contract it reports; re-run \`pnpm run generate\` and inspect the openapi-ts output before the contract-support step.`, { cause: lastError });
}

function renderVersions(values) {
  return `${header()}export const VillageAPIVersion = ${JSON.stringify(values.VillageAPIVersion)} as const;\nexport const PeasantLocalAPIVersion = ${JSON.stringify(values.PeasantLocalAPIVersion)} as const;\nexport const TypesVersion = ${JSON.stringify(values.TypesVersion)} as const;\nexport const SegmentedReadAPIVersion = ${JSON.stringify(values.SegmentedReadAPIVersion)} as const;\nexport const SegmentedReadSpecVersion = ${JSON.stringify(values.SegmentedReadSpecVersion)} as const;\nexport const SegmentedReadMinVersion = ${JSON.stringify(values.SegmentedReadMinVersion)} as const;\nexport const MetadataSchemaVersion = ${values.MetadataSchemaVersion} as const;\n`;
}

// Derive exact known keys from the same canonical schemas as the public types.
// Opaque JSON values have no properties, so their native vocabulary is untouched.
function renderWireAliasShapes(spec) {
  const components = spec.components.schemas;
  const seen = new Map();
  const shape = (value) => {
    if (value.$ref) {
      const name = value.$ref.split("/").at(-1);
      if (!Object.hasOwn(components, name)) throw new Error(`wire alias generation: missing component ${name}; regenerate the canonical spec before publishing`);
      visit(name);
      return name;
    }
    if (value.properties) return {fields: Object.fromEntries(Object.entries(value.properties).map(([name, field]) => [name, shape(field)]))};
    if (value.items) return {items: shape(value.items)};
    for (const variant of value.anyOf ?? value.oneOf ?? []) {
      const candidate = shape(variant);
      if (typeof candidate === "string" || Object.keys(candidate).length) return candidate;
    }
    if (value.allOf) throw new Error("wire alias generation: unhandled allOf; extend canonical key derivation before publishing");
    return {};
  };
  const visit = (name) => { if (!seen.has(name)) { seen.set(name, {}); seen.set(name, shape(components[name])); } };
  visit("SessionDetailPayload");
  visit("TranscriptContent");
  return `${header()}export const wireAliasShapes = ${JSON.stringify(Object.fromEntries([...seen].sort(([a], [b]) => a.localeCompare(b))), null, 2)} as const;\n`;
}

function renderEnums(openapi, catalog) {
  if (!Array.isArray(catalog?.enums)) {
    throw new Error("TypeScript enum generation could not load testdata/typescript/enums.yaml: the root enums sequence is missing; no runtime closed-set facade was generated; restore the canonical fixture shape.");
  }
  const schemas = openapi?.components?.schemas;
  if (typeof schemas !== "object" || schemas === null) {
    throw new Error(`TypeScript enum generation could not find components.schemas in ${specPath}; no contract definitions can be generated; regenerate the Types OpenAPI spec from Go.`);
  }

  const imports = [];
  const blocks = [];
  for (const enumCase of catalog.enums) {
    const schema = schemas[enumCase.name];
    const actualValues = schema?.enum;
    const members = enumCase.members;
    if (!Array.isArray(actualValues)) {
      throw new Error(`TypeScript enum generation found no OpenAPI enum for ${enumCase.name} in ${specPath}; the Go closed set would degrade to string in TypeScript; add JSONSchema enum metadata to the canonical Go type and regenerate.`);
    }
    if (!Array.isArray(members) || !Array.isArray(enumCase.all_values)) {
      throw new Error(`TypeScript enum generation found an invalid ${enumCase.name} entry in testdata/typescript/enums.yaml; members and all_values must both be sequences; fix the fixture before regenerating.`);
    }
    const expectedValues = members.map((member) => member.value);
    if (JSON.stringify(actualValues) !== JSON.stringify(expectedValues)) {
      throw new Error(`TypeScript enum generation found ${enumCase.name} drift between Go/OpenAPI (${JSON.stringify(actualValues)}) and testdata/typescript/enums.yaml (${JSON.stringify(expectedValues)}); TypeScript output was not written; update the canonical Go closed set and its fixture together.`);
    }
    if (enumCase.all_values.length < members.length && enumCase.go_all_var === undefined) {
      throw new Error(`TypeScript enum generation found a subset inventory for ${enumCase.name} without go_all_var in enums.yaml; Go order cannot be verified; declare the canonical Go inventory before regenerating.`);
    }
    if (enumCase.go_all_var !== undefined) {
      if (enumCase.go_all_var !== enumCase.all_name) throw new Error(`TypeScript enum generation found inconsistent go_all_var and all_name for ${enumCase.name} in enums.yaml; use the canonical Go inventory name for both.`);
      const byName = new Map(members.map((member) => [`${enumCase.name}${member.name}`, member.value]));
      validateGoInventory(typesSource, "types.go", enumCase.name, enumCase.go_all_var, byName, enumCase.all_values, "enums.yaml");
    }
    const memberByValue = new Map(members.map((member) => [member.value, member.name]));
    const allMembers = enumCase.all_values.map((value) => {
      const name = memberByValue.get(value);
      if (name === undefined) {
        throw new Error(`TypeScript enum generation found ${JSON.stringify(value)} in ${enumCase.name}.all_values without a matching member; the runtime inventory cannot be rendered; add the member or remove the unsupported value.`);
      }
      return `${enumCase.name}.${name}`;
    });
    imports.push(`import { z${enumCase.name} } from "./contract/zod.gen.js";`);
    // Literal member values keep each member's own type, and the named type is
    // derived from the table. contract/zod.gen.ts checks the schema against this
    // alias at compile time, so the table and the schema cannot drift apart.
    const renderedMembers = members.map((member) => `  ${member.name}: ${JSON.stringify(member.value)},`).join("\n");
    // Document a subset from its catalog entry, or use a generic explanation.
    const allDoc = renderEnumInventoryDoc(enumCase);
    blocks.push(`export const ${enumCase.name} = /*#__PURE__*/ Object.freeze({\n${renderedMembers}\n} as const);\nexport type ${enumCase.name} = (typeof ${enumCase.name})[keyof typeof ${enumCase.name}];\n${allDoc}export const ${enumCase.all_name} = /*#__PURE__*/ Object.freeze([${allMembers.join(", ")}]) as readonly ${enumCase.name}[];\nexport function is${enumCase.name}(value: unknown): value is ${enumCase.name} {\n  return z${enumCase.name}.safeParse(value).success;\n}`);
  }
  return `${header()}${imports.join("\n")}\n\n${blocks.join("\n\n")}\n`;
}

// Accepted Go source shape: var AllName = []Type{TypeMember, ...}.
function validateGoInventory(source, sourceName, goType, goAllVar, goValues, allValues, fixtureName) {
  const allPattern = new RegExp(`var\\s+${goAllVar}\\s*=\\s*\\[\\]${goType}\\s*\\{([^}]*)\\}`, "s");
  const allMatch = allPattern.exec(source);
  if (allMatch === null) {
    throw new Error(`TypeScript generation could not find "var ${goAllVar} = []${goType}{...}" in ${sourceName}; the inventory order cannot be trusted; restore the slice declaration before regenerating.`);
  }
  const goOrder = allMatch[1].split(",").map((entry) => entry.trim()).filter(Boolean);
  const goOrderedValues = goOrder.map((goConst) => {
    const value = goValues.get(goConst);
    if (value === undefined) {
      throw new Error(`TypeScript generation cannot resolve ${goAllVar} member ${goConst} in ${sourceName}; fix the Go declaration or ${fixtureName} before regenerating.`);
    }
    return value;
  });
  if (JSON.stringify(goOrderedValues) !== JSON.stringify(allValues)) {
    throw new Error(`TypeScript generation found drift between Go ${goAllVar} (${JSON.stringify(goOrderedValues)}) and ${fixtureName} all_values (${JSON.stringify(allValues)}); TypeScript output was not written; update the canonical Go closed set and its manifest together.`);
  }
}

// renderContentCapabilities generates the strongly typed, CLOSED known-token
// inventory from the canonical Go source (content_capability.go). This is the
// deliberate counterpart to the OPEN discovery wire: SchemaVersionResponse's
// contentCapabilities parses arbitrary strings (z.string(), never z.enum), so
// an older client tolerates a future server's unknown tokens, while TypeScript
// consumers still get a typed inventory of the tokens THIS pinned release
// knows. The facade const/type is named KnownContentCapability to avoid
// colliding with the open wire alias ContentCapability (an arbitrary string).
// Go is the single source of truth; drift between it and the strict manifest
// fails generation closed rather than silently narrowing or widening the set.
function renderContentCapabilities(source, catalog) {
  const known = catalog?.known;
  if (typeof known !== "object" || known === null) {
    throw new Error("TypeScript content-capability generation could not load the known inventory from testdata/typescript/content_capabilities.yaml: the root known mapping is missing; no typed closed inventory was generated; restore the canonical fixture shape.");
  }
  const { name, all_name: allName, guard, go_type: goType, go_all_var: goAllVar, members, all_values: allValues } = known;
  for (const [field, value] of [["name", name], ["all_name", allName], ["guard", guard], ["go_type", goType], ["go_all_var", goAllVar]]) {
    if (typeof value !== "string" || value.length === 0) {
      throw new Error(`TypeScript content-capability generation found an invalid ${field} in testdata/typescript/content_capabilities.yaml; it must be a non-empty string; fix the fixture before regenerating.`);
    }
  }
  if (!Array.isArray(members) || !Array.isArray(allValues)) {
    throw new Error("TypeScript content-capability generation found an invalid content_capabilities.yaml known entry; members and all_values must both be sequences; fix the fixture before regenerating.");
  }

  // Parse the canonical Go closed set: the const declarations give value bytes,
  // and the AllContentCapabilities slice gives canonical order. The generator
  // trusts Go, then proves the manifest matches it exactly.
  const goValues = new Map();
  const constPattern = new RegExp(`(\\w+)\\s+${goType}\\s*=\\s*"([^"]+)"`, "g");
  for (const match of source.matchAll(constPattern)) goValues.set(match[1], match[2]);
  if (goValues.size === 0) {
    throw new Error(`TypeScript content-capability generation found no "<Name> ${goType} = \"...\"" const declarations in content_capability.go; the closed inventory would be empty; keep the canonical Go consts in the expected declaration form or update typescript/scripts/generate-contract-support.mjs.`);
  }
  validateGoInventory(source, "content_capability.go", goType, goAllVar, goValues, allValues, "content_capabilities.yaml");

  const renderedMembers = members.map((member) => {
    if (typeof member?.name !== "string" || typeof member?.value !== "string" || typeof member?.go_const !== "string") {
      throw new Error("TypeScript content-capability generation found a member without a string name, value, and go_const in content_capabilities.yaml; fix the fixture before regenerating.");
    }
    if (member.go_const !== `${goType}${member.name}`) {
      throw new Error(`TypeScript content-capability generation found member ${member.name} whose go_const ${member.go_const} is not ${goType}${member.name}; the TypeScript member name cannot be derived; keep the canonical Go naming convention or update the manifest.`);
    }
    if (goValues.get(member.go_const) !== member.value) {
      throw new Error(`TypeScript content-capability generation found member ${member.name} value ${JSON.stringify(member.value)} that does not match Go const ${member.go_const} (${JSON.stringify(goValues.get(member.go_const))}); update the canonical Go closed set and its manifest together.`);
    }
    return `  ${member.name}: ${JSON.stringify(member.value)},`;
  }).join("\n");
  const allMembers = allValues.map((value) => {
    const member = members.find((candidate) => candidate.value === value);
    if (member === undefined) {
      throw new Error(`TypeScript content-capability generation found ${JSON.stringify(value)} in all_values without a matching member; the inventory cannot be rendered; add the member or remove the unsupported value.`);
    }
    return `${name}.${member.name}`;
  }).join(", ");

  const doc = `/**\n * ${name} is the closed inventory of content-capability tokens known to this\n * pinned schema release. It is intentionally distinct from the OPEN discovery\n * wire alias ${known.wire_alias} (an arbitrary string): SchemaVersionResponse's\n * contentCapabilities parses unknown future tokens so an older client keeps\n * working, while these constants give strongly typed access to known tokens.\n * ${guard} narrows an arbitrary string to a ${name}, so consumers can filter a\n * discovered list down to the tokens they understand without stringly typing.\n */\n`;
  return `${header()}import type { SessionDetailPayload, TurnDetail } from "./contract/zod.gen.js";

${doc}export const ${name} = Object.freeze({
${renderedMembers}
} as const);
export type ${name} = (typeof ${name})[keyof typeof ${name}];
export const ${allName} = Object.freeze([${allMembers}]) as readonly ${name}[];
export function ${guard}(value: unknown): value is ${name} {
  return typeof value === "string" && (${allName} as readonly string[]).includes(value);
}

export function knownContentCapabilities(values: readonly string[]): ${name}[] {
  return [...new Set(values.filter(${guard}))].sort();
}

export function missingContentCapabilities(advertised: readonly string[], required: readonly ${name}[]): ${name}[] {
  const present = new Set(knownContentCapabilities(advertised));
  return [...new Set(required)].filter((token) => !present.has(token)).sort();
}

export function validateContentCapabilityAdvertisements(values: readonly string[]): void {
  for (let index = 0; index < values.length; index++) {
    const token = values[index];
    if (token === undefined || !${guard}(token)) throw new TypeError(\`content capability producer validation failed at @peasant-labs/schema validateContentCapabilityAdvertisements: unknown token \${JSON.stringify(token)}; callers cannot advertise unimplemented preservation; emit only AllContentCapabilities after deployment support is proven\`);
    const previous = values[index - 1];
    if (previous !== undefined && previous === token) throw new TypeError("content capability producer validation failed at @peasant-labs/schema validateContentCapabilityAdvertisements: token is duplicated; callers cannot emit a canonical advertisement; deduplicate and sort the known inventory");
    if (previous !== undefined && previous > token) throw new TypeError("content capability producer validation failed at @peasant-labs/schema validateContentCapabilityAdvertisements: tokens are not in canonical lexicographic order; callers cannot emit a canonical advertisement; sort the unique known inventory");
  }
}

function visitTurns(turns: readonly TurnDetail[] | null | undefined, found: Set<${name}>): void {
  for (const turn of turns ?? []) {
    if ((turn.observedModel ?? "") !== "") found.add(${name}.ObservedModelV1);
    if ((turn.thinkingLevel ?? "") !== "" || (turn.thinkingLevelRaw ?? "") !== "") found.add(${name}.ThinkingLevelV1);
    if ((turn.contentParts?.length ?? 0) > 0) found.add(${name}.ContentPartsV1);
    if (turn.contentParts?.some(part => (part.image?.data ?? "") !== "")) found.add(${name}.PublishedImagesV1);
    if (turn.toolCalls?.some((tool) => tool.namespace !== undefined)) found.add(${name}.ToolNamespaceV1);
    if (turn.usage != null || turn.toolCalls?.some((tool) => tool.usage != null)) found.add(${name}.DetailedUsageV1);
    if (turn.provenance != null || turn.toolCalls?.some((tool) => tool.callProvenance != null || tool.resultProvenance != null)) found.add(${name}.SessionGraphProvenanceV1);
  }
}

export function requiredContentCapabilities(detail: SessionDetailPayload): ${name}[] {
  const found = new Set<${name}>();
  if (detail.inputSubmissionCount !== undefined || detail.rootSessionId != null || (detail.purpose ?? "") !== "" || (detail.relationships?.length ?? 0) > 0 || (detail.earlierHistory?.length ?? 0) > 0) found.add(${name}.SessionGraphProvenanceV1);
  if ((detail.nativeMetadata?.length ?? 0) > 0) found.add(${name}.NativeMetadataV1);
  if ((detail.thinkingLevel ?? "") !== "" || (detail.thinkingLevelRaw ?? "") !== "") found.add(${name}.ThinkingLevelV1);
  if ((detail.retainedUnknown?.length ?? 0) > 0 || detail.diagnostics !== undefined) found.add(${name}.RetainedUnknownV1);
  visitTurns(detail.turns, found);
  for (const section of detail.earlierHistory ?? []) {
    if ((section.nativeMetadata?.length ?? 0) > 0) found.add(${name}.NativeMetadataV1);
    visitTurns(section.turns, found);
  }
  return [...found].sort();
}
`;
}

async function renderPublicContract(catalog) {
  const source = await readFile(join(generatedRoot, "contract", "zod.gen.ts"), "utf8");
  const schemaNames = [...source.matchAll(/^export const (z[A-Za-z0-9_]+)\s*=/gm)].map((match) => match[1]);
  const typeNames = [...source.matchAll(/^export type ([A-Za-z0-9_]+)\s*=/gm)].map((match) => match[1]);
  const enumNames = new Set(catalog.enums.map((enumCase) => enumCase.name));
  const contractTypes = typeNames.filter((name) => !enumNames.has(name));

  // The Types OpenAPI catalog (not the just-generated zod.gen.ts text) is the
  // authoritative expected export set: every catalog component must produce
  // exactly one zSchema const and, for non-enum components, exactly one
  // exported type. Cross-checking against it (rather than only asserting the
  // regex-scraped set is non-empty) catches a future Hey API output-format
  // change that silently narrows or duplicates the facade while still
  // producing well-formed, non-empty source.
  const catalogNames = Object.keys(spec?.components?.schemas ?? {});
  if (catalogNames.length === 0) {
    throw new Error(`TypeScript contract generation found no components.schemas in ${specPath}; the public contract facade cannot be checked for completeness; regenerate the Types OpenAPI spec from Go.`);
  }
  const expectedSchemaNames = new Set(catalogNames.map((name) => `z${name}`));
  const expectedTypeNames = new Set(catalogNames.filter((name) => !enumNames.has(name)));
  const actualSchemaNames = new Set(schemaNames);
  const actualTypeNames = new Set(contractTypes);
  const missingSchemas = [...expectedSchemaNames].filter((name) => !actualSchemaNames.has(name));
  const extraSchemas = [...actualSchemaNames].filter((name) => !expectedSchemaNames.has(name));
  const missingTypes = [...expectedTypeNames].filter((name) => !actualTypeNames.has(name));
  const extraTypes = [...actualTypeNames].filter((name) => !expectedTypeNames.has(name));
  if (missingSchemas.length > 0 || extraSchemas.length > 0 || missingTypes.length > 0 || extraTypes.length > 0) {
    throw new Error(`TypeScript contract generation found src/internal/generated/contract/zod.gen.ts's exports do not exactly match the ${catalogNames.length}-component Types OpenAPI catalog at ${specPath}; the public contract facade would silently drop or add names; missing schema export(s): [${missingSchemas.join(", ") || "none"}]; unexpected schema export(s): [${extraSchemas.join(", ") || "none"}]; missing type export(s): [${missingTypes.join(", ") || "none"}]; unexpected type export(s): [${extraTypes.join(", ") || "none"}]; inspect the pinned Hey API output before updating the generator parser.`);
  }

  return `${header()}export { ${schemaNames.join(", ")} } from "./contract/zod.gen.js";\nexport type { ${contractTypes.join(", ")} } from "./contract/zod.gen.js";\n`;
}

// renderTestcaseModel generates the closed Classification and ProvenanceSource
// sets from testcase/testcase.go's AllClassifications/AllProvenanceSources, so
// the TypeScript meta-testing vocabulary can never silently drift from the Go
// source it mirrors (a real regression class: this package's own review
// history landed and then lost this generation once already). These are test
// classification vocabulary, not wire types, so they are generated directly
// from Go source text rather than routed through the Types OpenAPI catalog.
function renderTestcaseModel(source) {
  const models = [
    { goType: "Classification", allVar: "AllClassifications", tsPrefix: "" },
    { goType: "ProvenanceSource", allVar: "AllProvenanceSources", tsPrefix: "Source" },
  ];
  const blocks = models.map((model) => renderTestcaseClosedSet(source, model));
  return `${header()}${blocks.join("\n\n")}\n`;
}

function renderTestcaseClosedSet(source, model) {
  const constPattern = new RegExp(`(\\w+)\\s+${model.goType}\\s*=\\s*"([^"]+)"`, "g");
  const values = new Map();
  for (const match of source.matchAll(constPattern)) values.set(match[1], match[2]);
  if (values.size === 0) {
    throw new Error(`TypeScript testcase generation found no "<Name> ${model.goType} = \"...\"" const declarations in testcase/testcase.go; the ${model.goType} closed set would be empty; keep the canonical Go consts in the expected declaration form or update typescript/scripts/generate-contract-support.mjs.`);
  }

  const allPattern = new RegExp(`var\\s+${model.allVar}\\s*=\\s*\\[\\]${model.goType}\\{([^}]*)\\}`, "s");
  const allMatch = allPattern.exec(source);
  if (allMatch === null) {
    throw new Error(`TypeScript testcase generation could not find "var ${model.allVar} = []${model.goType}{...}" in testcase/testcase.go; the ${model.goType} member order cannot be trusted; keep the canonical Go slice in the expected declaration form or update typescript/scripts/generate-contract-support.mjs.`);
  }
  const order = allMatch[1].split(",").map((entry) => entry.trim()).filter((entry) => entry.length > 0);
  if (order.length === 0) {
    throw new Error(`TypeScript testcase generation found an empty ${model.allVar} in testcase/testcase.go; the ${model.goType} closed set would be empty; add at least one member.`);
  }

  const members = order.map((goName) => {
    const value = values.get(goName);
    if (value === undefined) {
      throw new Error(`TypeScript testcase generation found ${model.allVar} member ${goName} in testcase/testcase.go without a matching "${goName} ${model.goType} = \"...\"" const; the runtime inventory cannot be rendered; add the const or remove the unsupported member.`);
    }
    if (model.tsPrefix !== "" && !goName.startsWith(model.tsPrefix)) {
      throw new Error(`TypeScript testcase generation found ${model.goType} member ${goName} in testcase/testcase.go without the expected "${model.tsPrefix}" prefix; the TypeScript member name cannot be derived; keep the canonical Go naming convention or update typescript/scripts/generate-contract-support.mjs.`);
    }
    const tsName = model.tsPrefix === "" ? goName : goName.slice(model.tsPrefix.length);
    return { tsName, value };
  });

  const renderedMembers = members.map((member) => `  ${member.tsName}: ${JSON.stringify(member.value)},`).join("\n");
  const allMembers = members.map((member) => `${model.goType}.${member.tsName}`).join(", ");
  return `export const ${model.goType} = Object.freeze({\n${renderedMembers}\n} as const);\nexport type ${model.goType} = (typeof ${model.goType})[keyof typeof ${model.goType}];\nexport const ${model.allVar} = Object.freeze([${allMembers}]) as readonly ${model.goType}[];\nexport function is${model.goType}(value: unknown): value is ${model.goType} {\n  return typeof value === "string" && (${model.allVar} as readonly string[]).includes(value);\n}`;
}

function renderQualityFixtures(source) {
  const fixtures = {
    sessions: source.quality_sessions,
    sets: source.quality_fixture_sets,
    variations: {
      outcomes: source.quality_variations?.outcomes,
      projects: source.quality_variations?.projects,
      scopes: source.quality_variations?.scopes,
      taskTitles: source.quality_variations?.task_titles,
      tokenRatios: source.quality_variations?.token_ratios,
      metrics: {
        retryLoops: source.quality_variations?.metrics?.retry_loops,
        signalDensity: source.quality_variations?.metrics?.signal_density,
        specQualityScore: source.quality_variations?.metrics?.spec_quality_score,
        filesTouched: source.quality_variations?.metrics?.files_touched,
        linesChanged: source.quality_variations?.metrics?.lines_changed,
      },
    },
    medians: source.medians ?? [],
    requiredMedianNames: source.required_median_names ?? [],
  };
  return `${header()}import type { QualityFixtures } from "../../fixtures/quality.js";\n\nexport const canonicalQualityFixtures: QualityFixtures = ${JSON.stringify(fixtures, null, 2)};\n`;
}

function renderTimelineFixtures(source) {
  const fixtures = mapKeys(source, { error_contains: "errorContains" });
  for (const testCase of fixtures.cases ?? []) {
    for (const commit of testCase.input?.commits ?? []) {
      if (!("sessionIds" in commit)) commit.sessionIds = null;
      if (!("associations" in commit)) commit.associations = null;
    }
  }
  return `${header()}import type { TimelineFixtureCorpus } from "../../fixtures/timeline.js";\n\nexport const canonicalTimelineFixtures: TimelineFixtureCorpus = ${JSON.stringify(fixtures, null, 2)};\n`;
}

function renderFixtureConstant(name, source) {
  return `${header()}export const ${name} = ${JSON.stringify(mapKeys(source, { detail_json: "detailJSON", read_json: "readJSON", rejected_durable_json: "rejectedDurableJSON", error_contains: "errorContains", required_names: "requiredNames", typescript_constraints: "typescriptConstraints", count_carriers: "countCarriers", strict_objects: "strictObjects", rawJson: "rawJSON" }), null, 2)} as const;\n`;
}

async function generateOperationContracts(surface, filename, outputName) {
  const apiPath = join(moduleRoot, "generated", filename);
  const apiSpec = JSON.parse(await readFile(apiPath, "utf8"));
  const aliases = canonicalOperationAliases(surface, apiSpec, spec);
  const ast = await openapiTS(apiSpec, {
    inject: 'import type * as Schema from "../../index.js";',
    silent: true,
    transform(_schemaObject, metadata) {
      const prefix = "#/components/schemas/";
      if (!metadata.path.startsWith(prefix) || metadata.path.slice(prefix.length).includes("/")) return;
      const rootName = aliases.get(metadata.path.slice(prefix.length));
      return rootName === undefined ? undefined : schemaTypeReference(rootName);
    },
  });
  await writeFile(join(generatedRoot, outputName), `${header()}${astToString(ast)}`);
}

function schemaTypeReference(name) {
  return ts.factory.createTypeReferenceNode(
    ts.factory.createQualifiedName(ts.factory.createIdentifier("Schema"), ts.factory.createIdentifier(name)),
  );
}

function mapKeys(value, mapping) {
  if (Array.isArray(value)) return value.map((item) => mapKeys(item, mapping));
  if (typeof value !== "object" || value === null) return value;
  return Object.fromEntries(Object.entries(value).map(([key, item]) => [mapping[key] ?? key, mapKeys(item, mapping)]));
}

function requiredMatch(source, pattern, field, location) {
  const match = pattern.exec(source);
  if (match?.[1] !== undefined) return match[1];
  throw new Error(`TypeScript contract generation could not read ${field} from ${location}; generated version metadata would drift from Go; keep the canonical Go constant in the expected assignment form or update typescript/scripts/generate-contract-support.mjs.`);
}

function header() {
  return "// Code generated from the canonical Go/OpenAPI contract. DO NOT EDIT.\n";
}
