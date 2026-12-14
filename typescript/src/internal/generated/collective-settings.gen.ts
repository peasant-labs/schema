// Code generated from the canonical Go/OpenAPI contract. DO NOT EDIT.
import type { VillageCollectiveAcceptanceMode, VillageCollectiveJoinPolicy, VillageCollectiveReviewPolicy } from "./enums.gen.js";

/** One row of the mapping between the deprecated acceptance mode and the join and review settings of a collective. */
export interface VillageCollectivePolicyRow {
  readonly acceptance_mode: VillageCollectiveAcceptanceMode;
  readonly join_policy: VillageCollectiveJoinPolicy;
  readonly review_policy: VillageCollectiveReviewPolicy;
}

/** The pair each legacy acceptance mode stands for. */
export const VillageCollectiveLegacyPolicies = /*#__PURE__*/ Object.freeze([{"acceptance_mode":"open","join_policy":"public","review_policy":"auto_accept"},{"acceptance_mode":"verified_only","join_policy":"org_members","review_policy":"auto_accept"},{"acceptance_mode":"curated","join_policy":"invite_only","review_policy":"approval_required"}].map((row) => Object.freeze(row))) as readonly VillageCollectivePolicyRow[];

/** Every join and review pair and the acceptance mode an old reader sees: the legacy pairs map back exactly, every other pair reads as curated. */
export const VillageCollectivePolicyTable = /*#__PURE__*/ Object.freeze([{"acceptance_mode":"curated","join_policy":"invite_only","review_policy":"approval_required"},{"acceptance_mode":"curated","join_policy":"invite_only","review_policy":"auto_accept"},{"acceptance_mode":"curated","join_policy":"org_members","review_policy":"approval_required"},{"acceptance_mode":"verified_only","join_policy":"org_members","review_policy":"auto_accept"},{"acceptance_mode":"curated","join_policy":"public","review_policy":"approval_required"},{"acceptance_mode":"open","join_policy":"public","review_policy":"auto_accept"}].map((row) => Object.freeze(row))) as readonly VillageCollectivePolicyRow[];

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
