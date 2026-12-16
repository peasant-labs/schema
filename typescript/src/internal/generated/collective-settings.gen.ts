// Code generated from the canonical Go/OpenAPI contract. DO NOT EDIT.
import { AllVillageCollectiveJoinPolicies, AllVillageCollectiveReviewPolicies, type VillageCollectiveAcceptanceMode, type VillageCollectiveJoinPolicy, type VillageCollectiveReviewPolicy } from "./enums.gen.js";

// Internal to the package: only the two functions below are public.
interface VillageCollectivePolicyRow {
  readonly acceptance_mode: VillageCollectiveAcceptanceMode;
  readonly join_policy: VillageCollectiveJoinPolicy;
  readonly review_policy: VillageCollectiveReviewPolicy;
}

// The pair each legacy acceptance mode stands for, from the Go legacy table.
const VillageCollectiveLegacyPolicies = /*#__PURE__*/ Object.freeze([
  {
    "acceptance_mode": "open",
    "join_policy": "public",
    "review_policy": "auto_accept"
  },
  {
    "acceptance_mode": "verified_only",
    "join_policy": "org_members",
    "review_policy": "auto_accept"
  },
  {
    "acceptance_mode": "curated",
    "join_policy": "invite_only",
    "review_policy": "approval_required"
  }
].map((row) => Object.freeze(row))) as readonly VillageCollectivePolicyRow[];

// Every join and review pair and the acceptance mode an old reader sees: the
// legacy pairs map back exactly, every other pair reads as the Go fallback.
const VillageCollectivePolicyTable = /*#__PURE__*/ Object.freeze([
  {
    "acceptance_mode": "curated",
    "join_policy": "invite_only",
    "review_policy": "approval_required"
  },
  {
    "acceptance_mode": "curated",
    "join_policy": "invite_only",
    "review_policy": "auto_accept"
  },
  {
    "acceptance_mode": "curated",
    "join_policy": "org_members",
    "review_policy": "approval_required"
  },
  {
    "acceptance_mode": "verified_only",
    "join_policy": "org_members",
    "review_policy": "auto_accept"
  },
  {
    "acceptance_mode": "curated",
    "join_policy": "public",
    "review_policy": "approval_required"
  },
  {
    "acceptance_mode": "open",
    "join_policy": "public",
    "review_policy": "auto_accept"
  }
].map((row) => Object.freeze(row))) as readonly VillageCollectivePolicyRow[];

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
