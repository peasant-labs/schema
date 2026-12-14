// Renders the legacy mapping between a collective's acceptance mode and its
// join and review settings from testdata/village_collective_settings.yaml.
// The functions only look rows up in the generated tables; they do not
// restate the rule, and the Go tests hold the tables equal to the Go mapping.
export function renderCollectiveSettings(fixture, header) {
  const row = (r, where) => {
    for (const key of ["acceptance_mode", "join_policy", "review_policy"]) {
      if (typeof r?.[key] !== "string") throw new Error(`TypeScript collective settings generation found a ${where} row without a string ${key} in testdata/village_collective_settings.yaml; the mapping table cannot be rendered; fix the fixture before regenerating.`);
    }
    return { acceptance_mode: r.acceptance_mode, join_policy: r.join_policy, review_policy: r.review_policy };
  };
  if (!Array.isArray(fixture?.legacy_rows) || !Array.isArray(fixture?.pair_table)) {
    throw new Error("TypeScript collective settings generation found no legacy_rows or pair_table sequence in testdata/village_collective_settings.yaml; the mapping cannot be rendered; restore both tables before regenerating.");
  }
  const legacy = JSON.stringify(fixture.legacy_rows.map((r) => row(r, "legacy_rows")));
  const table = JSON.stringify(fixture.pair_table.map((r) => row(r, "pair_table")));
  return `${header}import type { VillageCollectiveAcceptanceMode, VillageCollectiveJoinPolicy, VillageCollectiveReviewPolicy } from "./enums.gen.js";

/** One row of the mapping between the deprecated acceptance mode and the join and review settings of a collective. */
export interface VillageCollectivePolicyRow {
  readonly acceptance_mode: VillageCollectiveAcceptanceMode;
  readonly join_policy: VillageCollectiveJoinPolicy;
  readonly review_policy: VillageCollectiveReviewPolicy;
}

/** The pair each legacy acceptance mode stands for. */
export const VillageCollectiveLegacyPolicies = /*#__PURE__*/ Object.freeze(${legacy}.map((row) => Object.freeze(row))) as readonly VillageCollectivePolicyRow[];

/** Every join and review pair and the acceptance mode an old reader sees: the legacy pairs map back exactly, every other pair reads as curated. */
export const VillageCollectivePolicyTable = /*#__PURE__*/ Object.freeze(${table}.map((row) => Object.freeze(row))) as readonly VillageCollectivePolicyRow[];

/** Returns the join and review settings a legacy acceptance mode stands for. Throws on a value outside the closed set. */
export function villageCollectivePoliciesForAcceptanceMode(mode: VillageCollectiveAcceptanceMode): { readonly join_policy: VillageCollectiveJoinPolicy; readonly review_policy: VillageCollectiveReviewPolicy } {
  const row = VillageCollectiveLegacyPolicies.find((candidate) => candidate.acceptance_mode === mode);
  if (row === undefined) {
    throw new TypeError("collective settings mapping failed at @peasant-labs/schema villageCollectivePoliciesForAcceptanceMode while reading a legacy acceptance_mode: " + JSON.stringify(mode) + " is outside the closed menu; the join and review settings of the collective cannot be derived; pass one of open, verified_only or curated");
  }
  return Object.freeze({ join_policy: row.join_policy, review_policy: row.review_policy });
}

/** Returns the legacy acceptance mode an old reader sees for a join and review pair. Throws on a value outside either closed set. */
export function villageCollectiveAcceptanceModeForPolicies(join: VillageCollectiveJoinPolicy, review: VillageCollectiveReviewPolicy): VillageCollectiveAcceptanceMode {
  if (!VillageCollectivePolicyTable.some((row) => row.join_policy === join)) {
    throw new TypeError("collective settings mapping failed at @peasant-labs/schema villageCollectiveAcceptanceModeForPolicies while deriving acceptance_mode: join_policy " + JSON.stringify(join) + " is outside the closed menu; the legacy value cannot be derived; pass one of invite_only, org_members or public");
  }
  const row = VillageCollectivePolicyTable.find((candidate) => candidate.join_policy === join && candidate.review_policy === review);
  if (row === undefined) {
    throw new TypeError("collective settings mapping failed at @peasant-labs/schema villageCollectiveAcceptanceModeForPolicies while deriving acceptance_mode: review_policy " + JSON.stringify(review) + " is outside the closed menu; the legacy value cannot be derived; pass one of approval_required or auto_accept");
  }
  return row.acceptance_mode;
}
`;
}
