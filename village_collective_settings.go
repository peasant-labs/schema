package schema

import (
	"fmt"
	"slices"
)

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
	villageCollectiveJoinPolicyRecordDescription    = "Who may join the collective by their own act. With review_policy it replaces acceptance_mode. Send both join_policy and review_policy or neither; omit the field instead of sending an empty string. Absent means an older server: read acceptance_mode through the legacy mapping. A later release may make this field required on records once every server in service sends it. Request members stay optional."
	villageCollectiveReviewPolicyRecordDescription  = "Whether a new session contributed to the collective waits for an owner's approval. With join_policy it replaces acceptance_mode. Send both join_policy and review_policy or neither; omit the field instead of sending an empty string. Absent means an older server: read acceptance_mode through the legacy mapping. A later release may make this field required on records once every server in service sends it. Request members stay optional."
	villageCollectiveJoinPolicyRequestDescription   = "Who may join the collective by their own act. With review_policy it replaces acceptance_mode. Optional. Send both join_policy and review_policy or neither; a lone setting is refused (400); omit the field instead of sending an empty string. When acceptance_mode is also sent, the pair must agree with it: the pair agrees when the acceptance_mode it maps to equals the one sent, and every pair outside the three legacy pairs maps to curated; a request that disagrees is refused (400) and nothing is written. The server and the Go Validate check these rules; the generated TypeScript validators do not."
	villageCollectiveJoinPolicyUpdateDescription    = "Who may join the collective by their own act. With review_policy it replaces acceptance_mode. Optional. Send both join_policy and review_policy or neither; a lone setting is refused (400); omit the field instead of sending an empty string. A client that changes one setting sends both, with the current value for the other. When acceptance_mode is also sent, the pair must agree with it: the pair agrees when the acceptance_mode it maps to equals the one sent, and every pair outside the three legacy pairs maps to curated; a request that disagrees is refused (400) and nothing is written. The server and the Go Validate check these rules; the generated TypeScript validators do not."
	villageCollectiveReviewPolicyUpdateDescription  = "Whether a new session contributed to the collective waits for an owner's approval. With join_policy it replaces acceptance_mode. Optional. Send both join_policy and review_policy or neither; a lone setting is refused (400); omit the field instead of sending an empty string. A client that changes one setting sends both, with the current value for the other. When acceptance_mode is also sent, the pair must agree with it: the pair agrees when the acceptance_mode it maps to equals the one sent, and every pair outside the three legacy pairs maps to curated; a request that disagrees is refused (400) and nothing is written. The server and the Go Validate check these rules; the generated TypeScript validators do not."
	villageCollectiveReviewPolicyRequestDescription = "Whether a new session contributed to the collective waits for an owner's approval. With join_policy it replaces acceptance_mode. Optional. Send both join_policy and review_policy or neither; a lone setting is refused (400); omit the field instead of sending an empty string. When acceptance_mode is also sent, the pair must agree with it: the pair agrees when the acceptance_mode it maps to equals the one sent, and every pair outside the three legacy pairs maps to curated; a request that disagrees is refused (400) and nothing is written. The server and the Go Validate check these rules; the generated TypeScript validators do not."
)

// validateCollectiveSettings checks the collective settings of a create or
// update request. An empty string counts as absent. It refuses, in order:
//   - acceptance_mode, join_policy or review_policy present with a value
//     outside its closed menu, whether or not the others are present;
//   - join_policy without review_policy, or review_policy without join_policy;
//   - a full pair together with acceptance_mode when the pair does not agree.
//
// The pair agrees when the acceptance_mode it maps to equals the one sent;
// every pair outside the three legacy pairs maps to curated. It accepts no
// settings, acceptance_mode alone, the pair alone, and all three in agreement.
// The server answers a refused request with 400 and writes nothing.
func validateCollectiveSettings(at string, mode VillageCollectiveAcceptanceMode, join VillageCollectiveJoinPolicy, review VillageCollectiveReviewPolicy) error {
	if mode != "" && !slices.Contains(AllVillageCollectiveAcceptanceModes, mode) {
		return fmt.Errorf("collective settings validation failed at %s: acceptance_mode %q is outside the closed menu; the server cannot store it; send one of open, verified_only or curated, or omit acceptance_mode", at, mode)
	}
	if join != "" && !join.IsValid() {
		return fmt.Errorf("collective settings validation failed at %s: join_policy %q is outside the closed menu; the server cannot store it; send one of invite_only, org_members or public", at, join)
	}
	if review != "" && !review.IsValid() {
		return fmt.Errorf("collective settings validation failed at %s: review_policy %q is outside the closed menu; the server cannot store it; send one of approval_required or auto_accept", at, review)
	}
	if (join == "") != (review == "") {
		return fmt.Errorf("collective settings validation failed at %s: join_policy %q and review_policy %q must be sent together; a lone setting leaves the other undefined; send both or neither, with the current value for the one you do not change", at, join, review)
	}
	if mode == "" || join == "" {
		return nil
	}
	legacy, err := VillageCollectiveAcceptanceModeForPolicies(join, review)
	if err != nil {
		return fmt.Errorf("collective settings validation failed at %s: %w", at, err)
	}
	if legacy != mode {
		return fmt.Errorf("collective settings validation failed at %s: acceptance_mode %q disagrees with join_policy %q and review_policy %q, which map to %q; the server cannot tell which setting the client means and writes nothing; send acceptance_mode %q, or omit acceptance_mode", at, mode, join, review, legacy, legacy)
	}
	return nil
}

// Validate checks the collective settings of the request: each present value
// is in its menu, join_policy and review_policy are sent together or not at
// all, and a present acceptance_mode agrees with a present pair. It checks no
// other member, so a partial update that names only other fields is valid.
func (r VillageCreateCollectiveRequest) Validate() error {
	return validateCollectiveSettings("schema.VillageCreateCollectiveRequest.Validate", r.AcceptanceMode, r.JoinPolicy, r.ReviewPolicy)
}

// Validate checks the collective settings of the request: each present value
// is in its menu, join_policy and review_policy are sent together or not at
// all, and a present acceptance_mode agrees with a present pair. It checks no
// other member, so a partial update that names only other fields is valid.
func (r VillageUpdateCollectiveRequest) Validate() error {
	return validateCollectiveSettings("schema.VillageUpdateCollectiveRequest.Validate", r.AcceptanceMode, r.JoinPolicy, r.ReviewPolicy)
}
