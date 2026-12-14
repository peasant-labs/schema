package schema

// The descriptions of the three collective setting fields. Struct tags cannot
// name a constant, so each tag repeats one of these texts and a test holds
// every tag byte-equal to its constant.
const (
	villageCollectiveAcceptanceModeDescription      = "Deprecated: use join_policy and review_policy instead. This field stays for readers that predate them. The three legacy pairs map one to one: open is join_policy public with review_policy auto_accept; verified_only is join_policy org_members with review_policy auto_accept; curated is join_policy invite_only with review_policy approval_required. Any other pair of join_policy and review_policy reads as curated. The value set of this field does not change."
	villageCollectiveJoinPolicyRecordDescription    = "Who may join the collective by their own act. With review_policy it replaces acceptance_mode. Absent means an older server: read acceptance_mode through the legacy mapping."
	villageCollectiveReviewPolicyRecordDescription  = "Whether a new session contributed to the collective waits for an owner's approval. With join_policy it replaces acceptance_mode. Absent means an older server: read acceptance_mode through the legacy mapping."
	villageCollectiveJoinPolicyRequestDescription   = "Who may join the collective by their own act. With review_policy it replaces acceptance_mode. Optional."
	villageCollectiveReviewPolicyRequestDescription = "Whether a new session contributed to the collective waits for an owner's approval. With join_policy it replaces acceptance_mode. Optional."
)
