package schema

import "fmt"

// The rule between the deprecated acceptance mode of a collective and its
// join and review settings. Every server and every client reads the pair
// through these two functions and never restates the rule.
//
// The three legacy acceptance modes each map to one pair, and back. Each
// other pair maps to curated: an old client that reads only acceptance_mode
// then refuses a join by its own act and holds each submission, so it grants
// less than the pair, never more.

// villageCollectiveLegacyPolicies is the one table of the three legacy pairs.
var villageCollectiveLegacyPolicies = []struct {
	mode   VillageCollectiveAcceptanceMode
	join   VillageCollectiveJoinPolicy
	review VillageCollectiveReviewPolicy
}{
	{VillageCollectiveAcceptanceOpen, VillageCollectiveJoinPolicyPublic, VillageCollectiveReviewPolicyAutoAccept},
	{VillageCollectiveAcceptanceVerifiedOnly, VillageCollectiveJoinPolicyOrgMembers, VillageCollectiveReviewPolicyAutoAccept},
	{VillageCollectiveAcceptanceCurated, VillageCollectiveJoinPolicyInviteOnly, VillageCollectiveReviewPolicyApprovalRequired},
}

// villageCollectiveFallbackAcceptanceMode is the legacy value of every pair
// that is not one of the three legacy pairs: the strictest legacy value.
const villageCollectiveFallbackAcceptanceMode = VillageCollectiveAcceptanceCurated

// VillageCollectivePoliciesForAcceptanceMode returns the join and review
// settings that a legacy acceptance mode stands for. A reader uses it when a
// server sends acceptance_mode without join_policy and review_policy.
func VillageCollectivePoliciesForAcceptanceMode(mode VillageCollectiveAcceptanceMode) (VillageCollectiveJoinPolicy, VillageCollectiveReviewPolicy, error) {
	for _, row := range villageCollectiveLegacyPolicies {
		if row.mode == mode {
			return row.join, row.review, nil
		}
	}
	return "", "", fmt.Errorf("collective settings mapping failed at schema.VillageCollectivePoliciesForAcceptanceMode while reading a legacy acceptance_mode: %q is outside the closed menu; the join and review settings of the collective cannot be derived; pass one of open, verified_only or curated", mode)
}

// VillageCollectiveAcceptanceModeForPolicies returns the legacy acceptance
// mode that an old reader sees for a pair of join and review settings. The
// three legacy pairs map back exactly; every other pair maps to curated.
func VillageCollectiveAcceptanceModeForPolicies(join VillageCollectiveJoinPolicy, review VillageCollectiveReviewPolicy) (VillageCollectiveAcceptanceMode, error) {
	if !join.IsValid() {
		return "", fmt.Errorf("collective settings mapping failed at schema.VillageCollectiveAcceptanceModeForPolicies while deriving acceptance_mode: join_policy %q is outside the closed menu; the legacy value cannot be derived; pass one of invite_only, org_members or public", join)
	}
	if !review.IsValid() {
		return "", fmt.Errorf("collective settings mapping failed at schema.VillageCollectiveAcceptanceModeForPolicies while deriving acceptance_mode: review_policy %q is outside the closed menu; the legacy value cannot be derived; pass one of approval_required or auto_accept", review)
	}
	for _, row := range villageCollectiveLegacyPolicies {
		if row.join == join && row.review == review {
			return row.mode, nil
		}
	}
	return villageCollectiveFallbackAcceptanceMode, nil
}

// The descriptions of the three collective setting fields. Struct tags cannot
// name a constant, so each tag repeats one of these texts and a test holds
// every tag byte-equal to its constant.
//
// join_policy and review_policy are optional on every record and request: a
// producer sends both or neither, and omits a field instead of sending an
// empty string. A later release may make the two fields required on records
// once every server in service sends them.
const (
	villageCollectiveAcceptanceModeDescription      = "Deprecated: use join_policy and review_policy instead. This field stays for readers that predate them. The three legacy pairs map one to one: open is join_policy public with review_policy auto_accept; verified_only is join_policy org_members with review_policy auto_accept; curated is join_policy invite_only with review_policy approval_required. Any other pair of join_policy and review_policy reads as curated. The value set of this field does not change."
	villageCollectiveJoinPolicyRecordDescription    = "Who may join the collective by their own act. With review_policy it replaces acceptance_mode. Send both join_policy and review_policy or neither; omit the field instead of sending an empty string. Absent means an older server: read acceptance_mode through the legacy mapping. A later release may make this field required on records once every server in service sends it."
	villageCollectiveReviewPolicyRecordDescription  = "Whether a new session contributed to the collective waits for an owner's approval. With join_policy it replaces acceptance_mode. Send both join_policy and review_policy or neither; omit the field instead of sending an empty string. Absent means an older server: read acceptance_mode through the legacy mapping. A later release may make this field required on records once every server in service sends it."
	villageCollectiveJoinPolicyRequestDescription   = "Who may join the collective by their own act. With review_policy it replaces acceptance_mode. Optional. Send both join_policy and review_policy or neither; omit the field instead of sending an empty string."
	villageCollectiveReviewPolicyRequestDescription = "Whether a new session contributed to the collective waits for an owner's approval. With join_policy it replaces acceptance_mode. Optional. Send both join_policy and review_policy or neither; omit the field instead of sending an empty string."
)
