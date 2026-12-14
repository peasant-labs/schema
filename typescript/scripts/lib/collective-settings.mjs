// Renders the mapping between a collective's deprecated acceptance mode and
// its join and review settings. The rule is stated once, in Go
// (village_collective_settings.go): this module reads the Go legacy table and
// the Go fallback value, resolves their constants to wire values, and expands
// every join and review pair from the closed sets in the enum catalog. The
// emitted functions only look rows up; they do not restate the rule.

const fail = (what, fix) => {
  throw new Error(`TypeScript collective settings generation failed reading village_collective_settings.go: ${what}; the mapping cannot be rendered; ${fix}.`);
};

// goStringConstants resolves Go string constants, following plain aliases
// such as `VillageCollectiveAcceptanceOpen = VillageGroupAcceptanceOpen`.
function goStringConstants(sources) {
  const literal = new Map(), alias = new Map();
  for (const source of sources) {
    for (const match of source.matchAll(/^\s*(\w+)\s+\w+\s*=\s*"([^"]*)"\s*$/gm)) literal.set(match[1], match[2]);
    for (const match of source.matchAll(/^\s*(\w+)\s*=\s*([A-Z]\w*)\s*$/gm)) alias.set(match[1], match[2]);
  }
  return (name) => {
    const seen = new Set();
    while (!literal.has(name)) {
      if (seen.has(name) || !alias.has(name)) fail(`constant ${name} does not resolve to a string literal`, "declare it as a string constant or an alias of one");
      seen.add(name);
      name = alias.get(name);
    }
    return literal.get(name);
  };
}

export function collectiveSettingsTables(settingsSource, constantSources, catalog) {
  const resolve = goStringConstants([settingsSource, ...constantSources]);
  const block = settingsSource.match(/^var villageCollectiveLegacyPolicies = \[\]struct \{[^}]*\}\{\n([\s\S]*?)\n\}$/m);
  if (block === null) fail("no villageCollectiveLegacyPolicies table", "restore the Go legacy table or update this parser");
  const legacy = [...block[1].matchAll(/^\s*\{(\w+), (\w+), (\w+)\},$/gm)].map((m) => ({ acceptance_mode: resolve(m[1]), join_policy: resolve(m[2]), review_policy: resolve(m[3]) }));
  const fallbackName = settingsSource.match(/^const villageCollectiveFallbackAcceptanceMode = (\w+)$/m);
  if (fallbackName === null) fail("no villageCollectiveFallbackAcceptanceMode constant", "restore the Go fallback constant or update this parser");
  const fallback = resolve(fallbackName[1]);
  const values = (name) => {
    const row = catalog.enums.find((candidate) => candidate.name === name);
    if (row === undefined) fail(`the enum catalog has no ${name}`, "add the closed set to testdata/typescript/enums.yaml");
    return row.all_values;
  };
  const modes = values("VillageCollectiveAcceptanceMode"), joins = values("VillageCollectiveJoinPolicy"), reviews = values("VillageCollectiveReviewPolicy");
  if (legacy.length !== modes.length || new Set(legacy.map((row) => row.acceptance_mode)).size !== modes.length) fail(`the legacy table has ${legacy.length} rows for ${modes.length} acceptance modes`, "give each acceptance mode exactly one row");
  for (const row of legacy) {
    if (!modes.includes(row.acceptance_mode) || !joins.includes(row.join_policy) || !reviews.includes(row.review_policy)) fail(`legacy row ${JSON.stringify(row)} names a value outside a closed set`, "use members of the closed sets");
  }
  if (!modes.includes(fallback)) fail(`fallback ${JSON.stringify(fallback)} is outside the acceptance mode set`, "use a member of the closed set");
  const table = joins.flatMap((join) => reviews.map((review) => ({
    acceptance_mode: legacy.find((row) => row.join_policy === join && row.review_policy === review)?.acceptance_mode ?? fallback,
    join_policy: join,
    review_policy: review,
  })));
  return { legacy, table };
}

export function renderCollectiveSettings(settingsSource, constantSources, catalog, header) {
  const { legacy, table } = collectiveSettingsTables(settingsSource, constantSources, catalog);
  return `${header}import { AllVillageCollectiveJoinPolicies, AllVillageCollectiveReviewPolicies, type VillageCollectiveAcceptanceMode, type VillageCollectiveJoinPolicy, type VillageCollectiveReviewPolicy } from "./enums.gen.js";

// Internal to the package: only the two functions below are public.
interface VillageCollectivePolicyRow {
  readonly acceptance_mode: VillageCollectiveAcceptanceMode;
  readonly join_policy: VillageCollectiveJoinPolicy;
  readonly review_policy: VillageCollectiveReviewPolicy;
}

// The pair each legacy acceptance mode stands for, from the Go legacy table.
const VillageCollectiveLegacyPolicies = /*#__PURE__*/ Object.freeze(${JSON.stringify(legacy, null, 2)}.map((row) => Object.freeze(row))) as readonly VillageCollectivePolicyRow[];

// Every join and review pair and the acceptance mode an old reader sees: the
// legacy pairs map back exactly, every other pair reads as the Go fallback.
const VillageCollectivePolicyTable = /*#__PURE__*/ Object.freeze(${JSON.stringify(table, null, 2)}.map((row) => Object.freeze(row))) as readonly VillageCollectivePolicyRow[];

/** Returns the join and review settings a legacy acceptance mode stands for. Throws a TypeError on a value outside the closed set. */
export function villageCollectivePoliciesForAcceptanceMode(mode: VillageCollectiveAcceptanceMode): { readonly join_policy: VillageCollectiveJoinPolicy; readonly review_policy: VillageCollectiveReviewPolicy } {
  const row = VillageCollectiveLegacyPolicies.find((candidate) => candidate.acceptance_mode === mode);
  if (row === undefined) {
    throw new TypeError("collective settings mapping failed at @peasant-labs/schema villageCollectivePoliciesForAcceptanceMode while reading a legacy acceptance_mode: " + JSON.stringify(mode) + " is outside the closed menu; the join and review settings of the collective cannot be derived; pass one of open, verified_only or curated");
  }
  return Object.freeze({ join_policy: row.join_policy, review_policy: row.review_policy });
}

/** Returns the legacy acceptance mode an old reader sees for a join and review pair. Throws a TypeError on a value outside either closed set. */
export function villageCollectiveAcceptanceModeForPolicies(join: VillageCollectiveJoinPolicy, review: VillageCollectiveReviewPolicy): VillageCollectiveAcceptanceMode {
  if (!AllVillageCollectiveJoinPolicies.includes(join)) {
    throw new TypeError("collective settings mapping failed at @peasant-labs/schema villageCollectiveAcceptanceModeForPolicies while deriving acceptance_mode: join_policy " + JSON.stringify(join) + " is outside the closed menu; the legacy value cannot be derived; pass one of invite_only, org_members or public");
  }
  if (!AllVillageCollectiveReviewPolicies.includes(review)) {
    throw new TypeError("collective settings mapping failed at @peasant-labs/schema villageCollectiveAcceptanceModeForPolicies while deriving acceptance_mode: review_policy " + JSON.stringify(review) + " is outside the closed menu; the legacy value cannot be derived; pass one of approval_required or auto_accept");
  }
  const row = VillageCollectivePolicyTable.find((candidate) => candidate.join_policy === join && candidate.review_policy === review);
  if (row === undefined) {
    throw new TypeError("collective settings mapping failed at @peasant-labs/schema villageCollectiveAcceptanceModeForPolicies while deriving acceptance_mode: the pair " + JSON.stringify([join, review]) + " is missing from the generated table; the package is out of date with its closed sets; regenerate the package");
  }
  return row.acceptance_mode;
}
`;
}
