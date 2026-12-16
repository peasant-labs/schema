package schema

import (
	"fmt"
	"reflect"
	"sort"
	"time"

	jsonschema "github.com/swaggest/jsonschema-go"
)

// VillageUUID is the canonical lowercase UUID string form the Village emits for
// users, collectives, repositories, and other server-owned rows.
type VillageUUID string

func (id VillageUUID) String() string { return string(id) }

// JSONSchema implements jsonschema.Exposer.
func (VillageUUID) JSONSchema() (jsonschema.Schema, error) {
	s := jsonschema.Schema{}
	s.AddType(jsonschema.String)
	s.WithFormat("uuid")
	s.WithTitle("Village UUID")
	s.WithDescription("Village-side canonical lowercase UUID identifier")
	s.WithPattern(`^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$`)
	s.WithExamples("123e4567-e89b-12d3-a456-426614174000")
	return s, nil
}

// VillageErrorResponse is the common JSON refusal envelope emitted by Village
// handlers through writeError.
type VillageErrorResponse struct {
	Error string `json:"error"`
}

// VillageGroupAcceptanceMode is the closed acceptance policy menu for a
// collective.
type VillageCollectiveAcceptanceMode string

const (
	VillageGroupAcceptanceOpen         VillageGroupAcceptanceMode = "open"
	VillageGroupAcceptanceVerifiedOnly VillageGroupAcceptanceMode = "verified_only"
	VillageGroupAcceptanceCurated      VillageGroupAcceptanceMode = "curated"
)

var AllVillageGroupAcceptanceModes = []VillageGroupAcceptanceMode{
	VillageGroupAcceptanceOpen,
	VillageGroupAcceptanceVerifiedOnly,
	VillageGroupAcceptanceCurated,
}

func (VillageGroupAcceptanceMode) JSONSchema() (jsonschema.Schema, error) {
	return closedStringEnumSchema("Village Group Acceptance Mode", "How a collective accepts new members and contributions", AllVillageGroupAcceptanceModes), nil
}

// VillageCollectiveJoinPolicy is the closed menu of who may join a collective
// by their own act. AllVillageCollectiveJoinPolicies lists it from the least
// permissive value to the most permissive value; that order is part of the
// contract.
type VillageCollectiveJoinPolicy string

const (
	// VillageCollectiveJoinPolicyInviteOnly admits only a person an owner invited.
	VillageCollectiveJoinPolicyInviteOnly VillageCollectiveJoinPolicy = "invite_only"
	// VillageCollectiveJoinPolicyOrgMembers admits a member of the linked organization.
	VillageCollectiveJoinPolicyOrgMembers VillageCollectiveJoinPolicy = "org_members"
	// VillageCollectiveJoinPolicyPublic admits any signed-in person.
	VillageCollectiveJoinPolicyPublic VillageCollectiveJoinPolicy = "public"
)

// AllVillageCollectiveJoinPolicies is ordered from least to most permissive.
var AllVillageCollectiveJoinPolicies = []VillageCollectiveJoinPolicy{
	VillageCollectiveJoinPolicyInviteOnly,
	VillageCollectiveJoinPolicyOrgMembers,
	VillageCollectiveJoinPolicyPublic,
}

func (p VillageCollectiveJoinPolicy) IsValid() bool {
	return inSet(p, AllVillageCollectiveJoinPolicies)
}

// NewVillageCollectiveJoinPolicy parses a wire value and refuses a value
// outside the closed menu.
func NewVillageCollectiveJoinPolicy(raw string) (VillageCollectiveJoinPolicy, error) {
	p := VillageCollectiveJoinPolicy(raw)
	if !p.IsValid() {
		return "", fmt.Errorf("collective join policy validation failed at schema.NewVillageCollectiveJoinPolicy while parsing a join_policy value: %q is outside the closed menu; the caller cannot tell who may join the collective; send one of invite_only, org_members or public", raw)
	}
	return p, nil
}

func (VillageCollectiveJoinPolicy) JSONSchema() (jsonschema.Schema, error) {
	return closedStringEnumSchema("Village Collective Join Policy", "Who may join a collective by their own act, from the least permissive value to the most permissive value", AllVillageCollectiveJoinPolicies), nil
}

// VillageCollectiveReviewPolicy is the closed menu of whether a new session
// contributed to a collective waits for an owner's approval.
// AllVillageCollectiveReviewPolicies lists it from the least permissive value
// to the most permissive value; that order is part of the contract.
type VillageCollectiveReviewPolicy string

const (
	// VillageCollectiveReviewPolicyApprovalRequired holds each new session for an owner's approval.
	VillageCollectiveReviewPolicyApprovalRequired VillageCollectiveReviewPolicy = "approval_required"
	// VillageCollectiveReviewPolicyAutoAccept accepts each new session from a member at once.
	VillageCollectiveReviewPolicyAutoAccept VillageCollectiveReviewPolicy = "auto_accept"
)

// AllVillageCollectiveReviewPolicies is ordered from least to most permissive.
var AllVillageCollectiveReviewPolicies = []VillageCollectiveReviewPolicy{
	VillageCollectiveReviewPolicyApprovalRequired,
	VillageCollectiveReviewPolicyAutoAccept,
}

func (p VillageCollectiveReviewPolicy) IsValid() bool {
	return inSet(p, AllVillageCollectiveReviewPolicies)
}

// NewVillageCollectiveReviewPolicy parses a wire value and refuses a value
// outside the closed menu.
func NewVillageCollectiveReviewPolicy(raw string) (VillageCollectiveReviewPolicy, error) {
	p := VillageCollectiveReviewPolicy(raw)
	if !p.IsValid() {
		return "", fmt.Errorf("collective review policy validation failed at schema.NewVillageCollectiveReviewPolicy while parsing a review_policy value: %q is outside the closed menu; the caller cannot tell whether new sessions wait for approval; send one of approval_required or auto_accept", raw)
	}
	return p, nil
}

func (VillageCollectiveReviewPolicy) JSONSchema() (jsonschema.Schema, error) {
	return closedStringEnumSchema("Village Collective Review Policy", "Whether a new session contributed to a collective waits for an owner's approval, from the least permissive value to the most permissive value", AllVillageCollectiveReviewPolicies), nil
}

// VillageGroupDataAccess is the closed read policy menu for a collective's
// pooled transcript data.
type VillageCollectiveDataAccess string

const (
	VillageGroupDataAccessMembersOnly  VillageGroupDataAccess = "members_only"
	VillageGroupDataAccessContributors VillageGroupDataAccess = "contributors"
	VillageGroupDataAccessPublic       VillageGroupDataAccess = "public"
)

var AllVillageGroupDataAccessPolicies = []VillageGroupDataAccess{
	VillageGroupDataAccessMembersOnly,
	VillageGroupDataAccessContributors,
	VillageGroupDataAccessPublic,
}

func (VillageGroupDataAccess) JSONSchema() (jsonschema.Schema, error) {
	return closedStringEnumSchema("Village Group Data Access", "Who may read a collective's pooled transcript data", AllVillageGroupDataAccessPolicies), nil
}

// VillageTranscriptDeletionPolicy is the closed policy menu used when a member
// leaves a collective.
type VillageTranscriptDeletionPolicy string

const (
	VillageTranscriptDeletionUserChoice VillageTranscriptDeletionPolicy = "user_choice"
	VillageTranscriptDeletionMandatory  VillageTranscriptDeletionPolicy = "mandatory"
)

var AllVillageTranscriptDeletionPolicies = []VillageTranscriptDeletionPolicy{
	VillageTranscriptDeletionUserChoice,
	VillageTranscriptDeletionMandatory,
}

func (VillageTranscriptDeletionPolicy) JSONSchema() (jsonschema.Schema, error) {
	return closedStringEnumSchema("Village Transcript Deletion Policy", "Whether leaving a collective retracts contributed transcripts by default", AllVillageTranscriptDeletionPolicies), nil
}

// VillageGroupRole is the role stored for a user in one collective.
type VillageCollectiveRole string

const (
	VillageGroupRoleOwner       VillageGroupRole = "owner"
	VillageGroupRoleMember      VillageGroupRole = "member"
	VillageGroupRoleContributor VillageGroupRole = "contributor"
	VillageGroupRolePending     VillageGroupRole = "pending"
)

var AllVillageGroupRoles = []VillageGroupRole{
	VillageGroupRoleOwner,
	VillageGroupRoleMember,
	VillageGroupRoleContributor,
	VillageGroupRolePending,
}

func (VillageGroupRole) JSONSchema() (jsonschema.Schema, error) {
	return closedStringEnumSchema("Village Group Role", "A user's role in one collective", AllVillageGroupRoles), nil
}

// VillageAssignableGroupRole is the smaller role menu accepted by the member
// role update endpoint.
type VillageAssignableCollectiveRole string

const (
	VillageAssignableGroupRoleContributor VillageAssignableGroupRole = "contributor"
	VillageAssignableGroupRoleMember      VillageAssignableGroupRole = "member"
)

var AllVillageAssignableGroupRoles = []VillageAssignableGroupRole{
	VillageAssignableGroupRoleContributor,
	VillageAssignableGroupRoleMember,
}

func (VillageAssignableGroupRole) JSONSchema() (jsonschema.Schema, error) {
	return closedStringEnumSchema("Village Assignable Group Role", "Collective roles an owner may assign through the member role endpoint", AllVillageAssignableGroupRoles), nil
}

// VillageGroupViewerRole is the viewer's role in one collective. The empty
// value is the current wire value for a signed-out or non-member viewer on the
// group-detail response.
type VillageCollectiveViewerRole string

const (
	VillageGroupViewerRoleNone        VillageGroupViewerRole = ""
	VillageGroupViewerRoleOwner       VillageGroupViewerRole = "owner"
	VillageGroupViewerRoleMember      VillageGroupViewerRole = "member"
	VillageGroupViewerRoleContributor VillageGroupViewerRole = "contributor"
	VillageGroupViewerRolePending     VillageGroupViewerRole = "pending"
)

var AllVillageGroupViewerRoles = []VillageGroupViewerRole{
	VillageGroupViewerRoleNone,
	VillageGroupViewerRoleOwner,
	VillageGroupViewerRoleMember,
	VillageGroupViewerRoleContributor,
	VillageGroupViewerRolePending,
}

func (VillageGroupViewerRole) JSONSchema() (jsonschema.Schema, error) {
	return closedStringEnumSchema("Village Group Viewer Role", "The caller's role in a collective, or an empty string when the caller has none", AllVillageGroupViewerRoles), nil
}

// VillageProjectNameSource is the closed set of tiers that can produce a
// resolved project display name.
type VillageProjectNameSource string

const (
	VillageProjectNameSourceOverride  VillageProjectNameSource = "override"
	VillageProjectNameSourceConsented VillageProjectNameSource = "consented"
	VillageProjectNameSourceRemote    VillageProjectNameSource = "remote"
	VillageProjectNameSourcePath      VillageProjectNameSource = "path"
	VillageProjectNameSourcePrivacy   VillageProjectNameSource = "privacy"
)

var AllVillageProjectNameSources = []VillageProjectNameSource{
	VillageProjectNameSourceOverride,
	VillageProjectNameSourceConsented,
	VillageProjectNameSourceRemote,
	VillageProjectNameSourcePath,
	VillageProjectNameSourcePrivacy,
}

func (VillageProjectNameSource) JSONSchema() (jsonschema.Schema, error) {
	return closedStringEnumSchema("Village Project Name Source", "Which source tier produced a resolved project display name", AllVillageProjectNameSources), nil
}

// VillageTranscriptVisibility is the current Village transcript visibility menu.
// It deliberately uses the Village token shared, not the publish-contract token
// group used by Visibility.
type VillageTranscriptVisibility string

const (
	VillageTranscriptVisibilityPrivate VillageTranscriptVisibility = "private"
	VillageTranscriptVisibilityShared  VillageTranscriptVisibility = "shared"
	VillageTranscriptVisibilityPublic  VillageTranscriptVisibility = "public"
)

var AllVillageTranscriptVisibilities = []VillageTranscriptVisibility{
	VillageTranscriptVisibilityPrivate,
	VillageTranscriptVisibilityShared,
	VillageTranscriptVisibilityPublic,
}

func (VillageTranscriptVisibility) JSONSchema() (jsonschema.Schema, error) {
	return closedStringEnumSchema("Village Transcript Visibility", "Village transcript visibility as stored and served by web routes", AllVillageTranscriptVisibilities), nil
}

// VillageContributionStatus is the status a new contribution can open in.
type VillageContributionStatus string

const (
	VillageContributionStatusApproved VillageContributionStatus = "approved"
	VillageContributionStatusPending  VillageContributionStatus = "pending"
)

var AllVillageContributionStatuses = []VillageContributionStatus{
	VillageContributionStatusApproved,
	VillageContributionStatusPending,
}

func (VillageContributionStatus) JSONSchema() (jsonschema.Schema, error) {
	return closedStringEnumSchema("Village Contribution Status", "Status assigned when a new collective contribution is opened", AllVillageContributionStatuses), nil
}

// VillageReviewDecision is the closed decision menu for collective review
// actions.
type VillageReviewDecision string

const (
	VillageReviewDecisionApproved VillageReviewDecision = "approved"
	VillageReviewDecisionRejected VillageReviewDecision = "rejected"
)

var AllVillageReviewDecisions = []VillageReviewDecision{
	VillageReviewDecisionApproved,
	VillageReviewDecisionRejected,
}

func (VillageReviewDecision) JSONSchema() (jsonschema.Schema, error) {
	return closedStringEnumSchema("Village Review Decision", "Decision applied by a collective owner to pending submissions", AllVillageReviewDecisions), nil
}

// VillageShareStatus is the full share-attempt ledger status menu. Pending,
// approved, and rejected can appear in current projections; retracted and
// revoked are terminal states kept for the historical event ledger.
type VillageShareStatus string

const (
	VillageShareStatusPending   VillageShareStatus = "pending"
	VillageShareStatusApproved  VillageShareStatus = "approved"
	VillageShareStatusRejected  VillageShareStatus = "rejected"
	VillageShareStatusRetracted VillageShareStatus = "retracted"
	VillageShareStatusRevoked   VillageShareStatus = "revoked"
)

var AllVillageShareStatuses = []VillageShareStatus{
	VillageShareStatusPending,
	VillageShareStatusApproved,
	VillageShareStatusRejected,
	VillageShareStatusRetracted,
	VillageShareStatusRevoked,
}

func (VillageShareStatus) JSONSchema() (jsonschema.Schema, error) {
	return closedStringEnumSchema(
		"Village Share Status",
		"Status of one collective share-attempt event. Pending, approved, and rejected can appear in current projections; retracted and revoked are terminal ledger states.",
		AllVillageShareStatuses,
	), nil
}

// VillageShareEventActor is the actor class attached to one share event. It is
// an actor class, not a user identity.
type VillageShareEventActor string

const (
	VillageShareEventActorNone       VillageShareEventActor = ""
	VillageShareEventActorOwner      VillageShareEventActor = "owner"
	VillageShareEventActorCollective VillageShareEventActor = "collective"
	VillageShareEventActorModerator  VillageShareEventActor = "moderator"
)

var AllVillageShareEventActors = []VillageShareEventActor{
	VillageShareEventActorNone,
	VillageShareEventActorOwner,
	VillageShareEventActorCollective,
	VillageShareEventActorModerator,
}

func (VillageShareEventActor) JSONSchema() (jsonschema.Schema, error) {
	return closedStringEnumSchema("Village Share Event Actor", "Actor class that decided one collective share event", AllVillageShareEventActors), nil
}

// VillageGroup is the full collective row returned by create, update, and detail
// routes. Creator is the person who created the collective as this viewer may
// see them, resolved by the server per viewer; the same holds on every
// collective row.
type VillageCollective struct {
	ID                       VillageUUID                     `json:"id"`
	Name                     string                          `json:"name"`
	Description              *string                         `json:"description"`
	Creator                  VillagePublicOwner              `json:"creator"`
	CreatedAt                time.Time                       `json:"created_at"`
	UpdatedAt                time.Time                       `json:"updated_at"`
	AcceptanceMode           VillageGroupAcceptanceMode      `json:"acceptance_mode" description:"Deprecated: use join_policy and review_policy instead. This field stays for readers that predate them. The three legacy pairs map one to one: open is join_policy public with review_policy auto_accept; verified_only is join_policy org_members with review_policy auto_accept; curated is join_policy invite_only with review_policy approval_required. Any other pair of join_policy and review_policy reads as curated. The value set of this field does not change."`
	JoinPolicy               VillageCollectiveJoinPolicy     `json:"join_policy,omitempty" description:"Who may join the collective by their own act. With review_policy it replaces acceptance_mode. Send both join_policy and review_policy or neither; omit the field instead of sending an empty string. Absent means an older server: read acceptance_mode through the legacy mapping. A later release may make this field required on records once every server in service sends it. Request members stay optional."`
	ReviewPolicy             VillageCollectiveReviewPolicy   `json:"review_policy,omitempty" description:"Whether a new session contributed to the collective waits for an owner's approval. With join_policy it replaces acceptance_mode. Send both join_policy and review_policy or neither; omit the field instead of sending an empty string. Absent means an older server: read acceptance_mode through the legacy mapping. A later release may make this field required on records once every server in service sends it. Request members stay optional."`
	DataAccess               VillageGroupDataAccess          `json:"data_access"`
	LinkedGithubOrg          *string                         `json:"linked_github_org"`
	DisplayMembers           bool                            `json:"display_members"`
	TranscriptDeletionPolicy VillageTranscriptDeletionPolicy `json:"transcript_deletion_policy"`
	// PostPromptsCheck controls whether the prompts check is created on pull
	// requests in this collective's linked repositories. Defaults to true.
	PostPromptsCheck bool `json:"post_prompts_check"`
	// PromptsCheckMode decides the check conclusion when no prompts are attached.
	PromptsCheckMode VillagePromptsCheckMode `json:"prompts_check_mode"`
}

// VillageGroupDetailRecord preserves the released collective detail fields.
// Optional prompts settings are facts supplied by a capable producer, not defaults.
type VillageCollectiveDetailRecord struct {
	ID                       VillageUUID                     `json:"id"`
	Name                     string                          `json:"name"`
	Description              *string                         `json:"description"`
	Creator                  VillagePublicOwner              `json:"creator"`
	CreatedAt                time.Time                       `json:"created_at"`
	UpdatedAt                time.Time                       `json:"updated_at"`
	AcceptanceMode           VillageGroupAcceptanceMode      `json:"acceptance_mode" description:"Deprecated: use join_policy and review_policy instead. This field stays for readers that predate them. The three legacy pairs map one to one: open is join_policy public with review_policy auto_accept; verified_only is join_policy org_members with review_policy auto_accept; curated is join_policy invite_only with review_policy approval_required. Any other pair of join_policy and review_policy reads as curated. The value set of this field does not change."`
	JoinPolicy               VillageCollectiveJoinPolicy     `json:"join_policy,omitempty" description:"Who may join the collective by their own act. With review_policy it replaces acceptance_mode. Send both join_policy and review_policy or neither; omit the field instead of sending an empty string. Absent means an older server: read acceptance_mode through the legacy mapping. A later release may make this field required on records once every server in service sends it. Request members stay optional."`
	ReviewPolicy             VillageCollectiveReviewPolicy   `json:"review_policy,omitempty" description:"Whether a new session contributed to the collective waits for an owner's approval. With join_policy it replaces acceptance_mode. Send both join_policy and review_policy or neither; omit the field instead of sending an empty string. Absent means an older server: read acceptance_mode through the legacy mapping. A later release may make this field required on records once every server in service sends it. Request members stay optional."`
	DataAccess               VillageGroupDataAccess          `json:"data_access"`
	LinkedGithubOrg          *string                         `json:"linked_github_org"`
	DisplayMembers           bool                            `json:"display_members"`
	TranscriptDeletionPolicy VillageTranscriptDeletionPolicy `json:"transcript_deletion_policy"`
	PostPromptsCheck         *bool                           `json:"post_prompts_check,omitempty"`
	PromptsCheckMode         *VillagePromptsCheckMode        `json:"prompts_check_mode,omitempty"`
}

func (r VillageGroupDetailRecord) Validate() error {
	if r.PromptsCheckMode != nil && !r.PromptsCheckMode.IsValid() {
		return fmt.Errorf("collective detail validation failed at schema.VillageGroupDetailRecord.Validate during read projection: prompts_check_mode is outside the closed set; clients cannot interpret this supplied setting; omit unavailable settings or emit a canonical VillagePromptsCheckMode")
	}
	return nil
}

// VillagePublicGroup is the compact row returned by GET /api/v1/groups/public.
type VillagePublicCollective struct {
	ID              VillageUUID                   `json:"id"`
	Name            string                        `json:"name"`
	Description     *string                       `json:"description"`
	AcceptanceMode  VillageGroupAcceptanceMode    `json:"acceptance_mode" description:"Deprecated: use join_policy and review_policy instead. This field stays for readers that predate them. The three legacy pairs map one to one: open is join_policy public with review_policy auto_accept; verified_only is join_policy org_members with review_policy auto_accept; curated is join_policy invite_only with review_policy approval_required. Any other pair of join_policy and review_policy reads as curated. The value set of this field does not change."`
	JoinPolicy      VillageCollectiveJoinPolicy   `json:"join_policy,omitempty" description:"Who may join the collective by their own act. With review_policy it replaces acceptance_mode. Send both join_policy and review_policy or neither; omit the field instead of sending an empty string. Absent means an older server: read acceptance_mode through the legacy mapping. A later release may make this field required on records once every server in service sends it. Request members stay optional."`
	ReviewPolicy    VillageCollectiveReviewPolicy `json:"review_policy,omitempty" description:"Whether a new session contributed to the collective waits for an owner's approval. With join_policy it replaces acceptance_mode. Send both join_policy and review_policy or neither; omit the field instead of sending an empty string. Absent means an older server: read acceptance_mode through the legacy mapping. A later release may make this field required on records once every server in service sends it. Request members stay optional."`
	DataAccess      VillageGroupDataAccess        `json:"data_access"`
	LinkedGithubOrg *string                       `json:"linked_github_org"`
	CreatedAt       time.Time                     `json:"created_at"`
	MemberCount     int32                         `json:"member_count"`
	TranscriptCount int32                         `json:"transcript_count"`
}

// VillageUserGroup is one collective the signed-in caller belongs to.
type VillageUserCollective struct {
	ID                       VillageUUID                     `json:"id"`
	Name                     string                          `json:"name"`
	Description              *string                         `json:"description"`
	Creator                  VillagePublicOwner              `json:"creator"`
	CreatedAt                time.Time                       `json:"created_at"`
	UpdatedAt                time.Time                       `json:"updated_at"`
	AcceptanceMode           VillageGroupAcceptanceMode      `json:"acceptance_mode" description:"Deprecated: use join_policy and review_policy instead. This field stays for readers that predate them. The three legacy pairs map one to one: open is join_policy public with review_policy auto_accept; verified_only is join_policy org_members with review_policy auto_accept; curated is join_policy invite_only with review_policy approval_required. Any other pair of join_policy and review_policy reads as curated. The value set of this field does not change."`
	JoinPolicy               VillageCollectiveJoinPolicy     `json:"join_policy,omitempty" description:"Who may join the collective by their own act. With review_policy it replaces acceptance_mode. Send both join_policy and review_policy or neither; omit the field instead of sending an empty string. Absent means an older server: read acceptance_mode through the legacy mapping. A later release may make this field required on records once every server in service sends it. Request members stay optional."`
	ReviewPolicy             VillageCollectiveReviewPolicy   `json:"review_policy,omitempty" description:"Whether a new session contributed to the collective waits for an owner's approval. With join_policy it replaces acceptance_mode. Send both join_policy and review_policy or neither; omit the field instead of sending an empty string. Absent means an older server: read acceptance_mode through the legacy mapping. A later release may make this field required on records once every server in service sends it. Request members stay optional."`
	DataAccess               VillageGroupDataAccess          `json:"data_access"`
	LinkedGithubOrg          *string                         `json:"linked_github_org"`
	DisplayMembers           bool                            `json:"display_members"`
	TranscriptDeletionPolicy VillageTranscriptDeletionPolicy `json:"transcript_deletion_policy"`
	Role                     VillageGroupRole                `json:"role"`
	MemberSince              time.Time                       `json:"member_since"`
	MemberCount              int32                           `json:"member_count"`
	TranscriptCount          int32                           `json:"transcript_count"`
}

// VillageVisibleGroup is one collective the signed-in caller may see. Role and
// member_since are null when the caller can see the collective but is not a
// member.
type VillageVisibleCollective struct {
	ID                       VillageUUID                     `json:"id"`
	Name                     string                          `json:"name"`
	Description              *string                         `json:"description"`
	Creator                  VillagePublicOwner              `json:"creator"`
	CreatedAt                time.Time                       `json:"created_at"`
	UpdatedAt                time.Time                       `json:"updated_at"`
	AcceptanceMode           VillageGroupAcceptanceMode      `json:"acceptance_mode" description:"Deprecated: use join_policy and review_policy instead. This field stays for readers that predate them. The three legacy pairs map one to one: open is join_policy public with review_policy auto_accept; verified_only is join_policy org_members with review_policy auto_accept; curated is join_policy invite_only with review_policy approval_required. Any other pair of join_policy and review_policy reads as curated. The value set of this field does not change."`
	JoinPolicy               VillageCollectiveJoinPolicy     `json:"join_policy,omitempty" description:"Who may join the collective by their own act. With review_policy it replaces acceptance_mode. Send both join_policy and review_policy or neither; omit the field instead of sending an empty string. Absent means an older server: read acceptance_mode through the legacy mapping. A later release may make this field required on records once every server in service sends it. Request members stay optional."`
	ReviewPolicy             VillageCollectiveReviewPolicy   `json:"review_policy,omitempty" description:"Whether a new session contributed to the collective waits for an owner's approval. With join_policy it replaces acceptance_mode. Send both join_policy and review_policy or neither; omit the field instead of sending an empty string. Absent means an older server: read acceptance_mode through the legacy mapping. A later release may make this field required on records once every server in service sends it. Request members stay optional."`
	DataAccess               VillageGroupDataAccess          `json:"data_access"`
	LinkedGithubOrg          *string                         `json:"linked_github_org"`
	DisplayMembers           bool                            `json:"display_members"`
	TranscriptDeletionPolicy VillageTranscriptDeletionPolicy `json:"transcript_deletion_policy"`
	Role                     *VillageGroupRole               `json:"role"`
	MemberSince              *time.Time                      `json:"member_since"`
	MemberCount              int32                           `json:"member_count"`
	TranscriptCount          int32                           `json:"transcript_count"`
}

// VillageCollectiveSearchResult is one collective returned by search surfaces.
type VillageCollectiveSearchResult struct {
	ID              VillageUUID `json:"id"`
	Name            string      `json:"name"`
	Description     *string     `json:"description"`
	LinkedGithubOrg *string     `json:"linked_github_org"`
	MemberCount     int32       `json:"member_count"`
	TranscriptCount int32       `json:"transcript_count"`
}

type VillageCollectiveSearchResponse struct {
	Collectives []VillageCollectiveSearchResult `json:"collectives" nullable:"false"`
}

// VillageCreateGroupRequest creates a collective. LinkedGithubOrg accepts null
// as "no organization", exactly as the update request does.
type VillageCreateCollectiveRequest struct {
	Name            string                        `json:"name"`
	Description     string                        `json:"description,omitempty"`
	AcceptanceMode  VillageGroupAcceptanceMode    `json:"acceptance_mode,omitempty" description:"Deprecated: use join_policy and review_policy instead. This field stays for readers that predate them. The three legacy pairs map one to one: open is join_policy public with review_policy auto_accept; verified_only is join_policy org_members with review_policy auto_accept; curated is join_policy invite_only with review_policy approval_required. Any other pair of join_policy and review_policy reads as curated. The value set of this field does not change."`
	JoinPolicy      VillageCollectiveJoinPolicy   `json:"join_policy,omitempty" description:"Who may join the collective by their own act. With review_policy it replaces acceptance_mode. Optional. Send both join_policy and review_policy or neither; a lone setting is refused (400); omit the field instead of sending an empty string. When acceptance_mode is also sent, the pair must agree with it: the pair agrees when the acceptance_mode it maps to equals the one sent, and every pair outside the three legacy pairs maps to curated; a request that disagrees is refused (400) and nothing is written. The server and the Go Validate check these rules; the generated TypeScript validators do not."`
	ReviewPolicy    VillageCollectiveReviewPolicy `json:"review_policy,omitempty" description:"Whether a new session contributed to the collective waits for an owner's approval. With join_policy it replaces acceptance_mode. Optional. Send both join_policy and review_policy or neither; a lone setting is refused (400); omit the field instead of sending an empty string. When acceptance_mode is also sent, the pair must agree with it: the pair agrees when the acceptance_mode it maps to equals the one sent, and every pair outside the three legacy pairs maps to curated; a request that disagrees is refused (400) and nothing is written. The server and the Go Validate check these rules; the generated TypeScript validators do not."`
	DataAccess      VillageGroupDataAccess        `json:"data_access,omitempty"`
	LinkedGithubOrg *string                       `json:"linked_github_org,omitempty"`
}

// VillageUpdateGroupRequest mirrors the current update handler. Name and
// description are decoded as strings and are written even when omitted, so a
// caller that wants to preserve them must send their current values.
type VillageUpdateCollectiveRequest struct {
	Name                     string                          `json:"name,omitempty"`
	Description              string                          `json:"description,omitempty"`
	DataAccess               VillageGroupDataAccess          `json:"data_access,omitempty"`
	AcceptanceMode           VillageGroupAcceptanceMode      `json:"acceptance_mode,omitempty" description:"Deprecated: use join_policy and review_policy instead. This field stays for readers that predate them. The three legacy pairs map one to one: open is join_policy public with review_policy auto_accept; verified_only is join_policy org_members with review_policy auto_accept; curated is join_policy invite_only with review_policy approval_required. Any other pair of join_policy and review_policy reads as curated. The value set of this field does not change."`
	JoinPolicy               VillageCollectiveJoinPolicy     `json:"join_policy,omitempty" description:"Who may join the collective by their own act. With review_policy it replaces acceptance_mode. Optional. Send both join_policy and review_policy or neither; a lone setting is refused (400); omit the field instead of sending an empty string. A client that changes one setting sends both, with the current value for the other. When acceptance_mode is also sent, the pair must agree with it: the pair agrees when the acceptance_mode it maps to equals the one sent, and every pair outside the three legacy pairs maps to curated; a request that disagrees is refused (400) and nothing is written. The server and the Go Validate check these rules; the generated TypeScript validators do not."`
	ReviewPolicy             VillageCollectiveReviewPolicy   `json:"review_policy,omitempty" description:"Whether a new session contributed to the collective waits for an owner's approval. With join_policy it replaces acceptance_mode. Optional. Send both join_policy and review_policy or neither; a lone setting is refused (400); omit the field instead of sending an empty string. A client that changes one setting sends both, with the current value for the other. When acceptance_mode is also sent, the pair must agree with it: the pair agrees when the acceptance_mode it maps to equals the one sent, and every pair outside the three legacy pairs maps to curated; a request that disagrees is refused (400) and nothing is written. The server and the Go Validate check these rules; the generated TypeScript validators do not."`
	LinkedGithubOrg          *string                         `json:"linked_github_org,omitempty"`
	DisplayMembers           *bool                           `json:"display_members,omitempty"`
	TranscriptDeletionPolicy VillageTranscriptDeletionPolicy `json:"transcript_deletion_policy,omitempty"`
	PostPromptsCheck         *bool                           `json:"post_prompts_check,omitempty"`
	PromptsCheckMode         VillagePromptsCheckMode         `json:"prompts_check_mode,omitempty"`
}

type VillageStatusResponse struct {
	Status string `json:"status"`
}

type VillageCollectiveStatusRoleResponse struct {
	Status string           `json:"status"`
	Role   VillageGroupRole `json:"role"`
}

type VillageRemoveCollectiveMemberResponse struct {
	Status    string `json:"status"`
	Retracted bool   `json:"retracted"`
}

// VillageCollectiveMemberUsernameRequest was the body of the removed owner
// add-member operation.
//
// Deprecated: no operation accepts it. An owner invites a person with
// VillageCollectiveInvitationRequest instead. It stays exported, with its
// deprecated alias, for the released alias window.
type VillageCollectiveMemberUsernameRequest struct {
	Username string `json:"username"`
}

type VillageCollectiveMemberRoleRequest struct {
	Role VillageAssignableGroupRole `json:"role"`
}

// VillageGroupMember is one member row in a collective roster. Member is the
// person as the viewer may see them: the server resolves anonymity per viewer
// (collective owners see every member's profile). GithubOrgs is empty when
// Member is anonymous, because an organization login can identify a person.
type VillageCollectiveMember struct {
	Role       VillageGroupRole   `json:"role"`
	JoinedAt   time.Time          `json:"joined_at"`
	Member     VillagePublicOwner `json:"member"`
	GithubOrgs []string           `json:"github_orgs" nullable:"false"`
}

// VillageGroupTranscriptStats totals a collective's transcripts.
// PullRequestCount counts the distinct pull requests whose attachment is in
// state attached, includes a transcript counted in TotalTranscripts, and that
// the caller may read under the visibility rule of
// VillageTranscriptPullRequestsResponse, failing closed; detached pull
// requests are not counted.
type VillageCollectiveTranscriptStats struct {
	TotalTranscripts int32 `json:"total_transcripts"`
	ContributorCount int32 `json:"contributor_count"`
	// TotalTurns sums displayed_turn_count over the collective's transcripts.
	TotalTurns       int64 `json:"total_turns"`
	TotalDurationMs  int64 `json:"total_duration_ms"`
	TotalTokens      int64 `json:"total_tokens"`
	PullRequestCount int32 `json:"pull_request_count" minimum:"0"`
}

type VillageCollectiveModelBreakdown struct {
	ModelProvider   string `json:"model_provider"`
	TranscriptCount int32  `json:"transcript_count"`
}

// VillageCollectiveContributor is one contributor row with its transcript
// count. Contributor is the person as the viewer may see them; the server
// resolves anonymity per viewer.
type VillageCollectiveContributor struct {
	Contributor     VillagePublicOwner `json:"contributor"`
	TranscriptCount int32              `json:"transcript_count"`
}

type VillageCollectiveDetailResponse struct {
	Group          VillageGroupDetailRecord     `json:"group"`
	Members        []VillageGroupMember         `json:"members" nullable:"false"`
	Stats          VillageGroupTranscriptStats  `json:"stats"`
	Models         []VillageGroupModelBreakdown `json:"models" nullable:"false"`
	Contributors   []VillageGroupContributor    `json:"contributors" nullable:"false"`
	CanRead        bool                         `json:"can_read"`
	YourRole       VillageGroupViewerRole       `json:"your_role"`
	Transcripts    []VillageGroupTranscript     `json:"transcripts" nullable:"false"`
	PendingMembers []VillageGroupMember         `json:"pending_members,omitempty" nullable:"false"`
}

// VillageTranscript is the current transcript row projection used by Village web
// list and collective routes. Storage object keys and source-machine paths are
// not part of this public projection, and neither is the owner: every envelope
// that carries a transcript carries its owner beside it as a
// VillagePublicOwner, resolved for the viewer.
type VillageTranscript struct {
	ID             TranscriptID                `json:"id"`
	LocalID        SessionID                   `json:"local_id"`
	Title          *string                     `json:"title"`
	Description    *string                     `json:"description"`
	Visibility     VillageTranscriptVisibility `json:"visibility"`
	ModelProvider  string                      `json:"model_provider"`
	ModelName      *string                     `json:"model_name"`
	HarnessVersion *string                     `json:"harness_version"`
	SessionStart   *time.Time                  `json:"session_start"`
	SessionEnd     *time.Time                  `json:"session_end"`
	TurnCount      *int32                      `json:"turn_count" description:"Folded turns as the publishing client sent it: the folded turns of the session's main partition, system and tool rows included, for clients on this contract; clients older than this contract sent other units. Not the count a reader is shown; see displayed_turn_count."`
	// ConversationTurnCount is the number of conversation turns as published;
	// null means unmeasured.
	ConversationTurnCount *int64 `json:"conversation_turn_count" minimum:"0" maximum:"9007199254740991"`
	// DisplayedTurnCount is the count a reader is shown: conversation_turn_count
	// when measured, else turn_count; resolved by the server.
	DisplayedTurnCount *int64     `json:"displayed_turn_count" minimum:"0" maximum:"9007199254740991"`
	TokenCount         *int32     `json:"token_count"`
	BlobSizeBytes      *int64     `json:"blob_size_bytes"`
	SchemaVersion      string     `json:"schema_version"`
	PublishedAt        time.Time  `json:"published_at"`
	UpdatedAt          time.Time  `json:"updated_at"`
	ParentSessionID    *SessionID `json:"parent_session_id"`
	// ParentTranscriptID is the transcript published from the session named by
	// ParentSessionID, resolved by the server at read time within the same
	// owner, because a session id is unique only per owner and the owner's id
	// is not on the wire. It is null when nothing started this session, when
	// that session is not published, or when this viewer may not read it, so
	// it never discloses a transcript the viewer cannot open. Readers group
	// children under parents by this id, never by matching session ids.
	ParentTranscriptID *TranscriptID `json:"parent_transcript_id"`
	IngestedAt         *time.Time    `json:"ingested_at"`
	SourceFormat       *SourceFormat `json:"source_format"`
	// The repository fields below (git_branch, git_remote, project_hash,
	// project_name, project_display_name, project_name_source,
	// project_remote_label) identify the owner's repository, so each is null
	// when the owner is anonymous to this viewer, as well as when it was not
	// recorded. The server decides; Validate refuses any of them beside an
	// anonymous owner.
	GitBranch               *string                   `json:"git_branch"`
	GitRemote               *string                   `json:"git_remote"`
	ProjectHash             *ProjectHash              `json:"project_hash"`
	ProjectName             *string                   `json:"project_name"`
	ProjectDisplayName      *string                   `json:"project_display_name"`
	ProjectNameSource       *VillageProjectNameSource `json:"project_name_source"`
	ProjectRemoteLabel      *string                   `json:"project_remote_label"`
	ToolCallCount           *int32                    `json:"tool_call_count"`
	SubagentCount           *int32                    `json:"subagent_count"`
	DurationMs              *int64                    `json:"duration_ms"`
	Subagents               *[]map[string]interface{} `json:"subagents"`
	DiagnosticsWarnings     *[]DiagnosticEntry        `json:"diagnostics_warnings"`
	DiagnosticsPartial      *bool                     `json:"diagnostics_partial"`
	TokensIn                *int64                    `json:"tokens_in"`
	TokensOut               *int64                    `json:"tokens_out"`
	TitleGenerated          *string                   `json:"title_generated"`
	Outcome                 *SessionOutcome           `json:"outcome"`
	FilesTouched            *int32                    `json:"files_touched"`
	LinesChanged            *int32                    `json:"lines_changed"`
	RetryLoops              *int32                    `json:"retry_loops"`
	RetryTokensWasted       *int32                    `json:"retry_tokens_wasted"`
	WithinSessionReverts    *int32                    `json:"within_session_reverts"`
	SignalDensity           *float32                  `json:"signal_density"`
	SpecQualityScore        *float32                  `json:"spec_quality_score"`
	ExplorationRatio        *float32                  `json:"exploration_ratio"`
	ScopeBreadth            *int32                    `json:"scope_breadth"`
	DiscoveryTurns          *int32                    `json:"discovery_turns"`
	M2TokenOutcomeRatio     *float32                  `json:"m2_token_outcome_ratio"`
	M3UniqueToolCount       *int32                    `json:"m3_unique_tool_count"`
	M4ErrorRecoveryCount    *int32                    `json:"m4_error_recovery_count"`
	M4ConsecutiveErrorMax   *int32                    `json:"m4_consecutive_error_max"`
	M5ContextUtilizationPct *float32                  `json:"m5_context_utilization_pct"`
	M5PeakContextTokens     *int32                    `json:"m5_peak_context_tokens"`
	M5AvgMessageTokens      *int32                    `json:"m5_avg_message_tokens"`
	M6OutputSurvivalPct     *float32                  `json:"m6_output_survival_pct"`
	M6LinesSurvived         *int32                    `json:"m6_lines_survived"`
	M6LinesTotal            *int32                    `json:"m6_lines_total"`
	M7SpecWordCount         *int32                    `json:"m7_spec_word_count"`
	M7SpecHasExamples       *bool                     `json:"m7_spec_has_examples"`
	M7SpecHasConstraints    *bool                     `json:"m7_spec_has_constraints"`
	ComputedAt              *time.Time                `json:"computed_at"`
	ComputeVersion          *int32                    `json:"compute_version"`
	ContentHash             *TranscriptContentHash    `json:"content_hash"`
	LicenseID               *License                  `json:"license_id"`
	SessionOrigin           SessionOrigin             `json:"session_origin"`
	InputSubmissionCount    *int64                    `json:"input_submission_count,omitempty" minimum:"0" maximum:"9007199254740991" nullable:"false"`
	RootSessionID           *SessionID                `json:"root_session_id,omitempty"`
	Purpose                 SessionPurpose            `json:"purpose,omitempty"`
	Relationships           []SessionRelationship     `json:"relationships,omitempty"`
}

// VillageTranscriptMetadataResponse is the existing flat transcript metadata
// response plus viewer-authorized relationship navigation. Durable content
// remains separate on the content endpoint. Owner is the transcript's owner as
// this viewer may see them; OwnerOrgs is empty when Owner is anonymous,
// because an organization login can identify a person.
type VillageTranscriptMetadataResponse struct {
	Transcript             VillageTranscript                 `json:"transcript"`
	Tags                   []VillageTag                      `json:"tags" nullable:"false"`
	Shares                 []VillageTranscriptShare          `json:"shares" nullable:"false"`
	EnrichedShares         []VillageEnrichedTranscriptShare  `json:"enriched_shares" nullable:"false"`
	Owner                  VillagePublicOwner                `json:"owner"`
	OwnerOrgs              []VillageMetadataUserOrganization `json:"owner_orgs" nullable:"false"`
	Attestations           []VillageTranscriptAttestation    `json:"attestations" nullable:"false"`
	RelationshipNavigation []SessionRelationshipNavigation   `json:"relationshipNavigation,omitempty"`
	// Integrity is present only when the transcript has an open scry flag; served
	// to every caller allowed to read the transcript.
	Integrity *VillageTranscriptIntegrity `json:"integrity,omitempty" nullable:"false"`
}

type VillageTag struct {
	ID   VillageUUID `json:"id"`
	Name string      `json:"name"`
}

// VillageUser is the caller's own complete account record, returned only to
// that account (GET /api/v1/auth/me). A response that shows a person to
// anyone else carries a VillagePublicOwner instead.
type VillageUser struct {
	ID                     VillageUUID `json:"id"`
	GithubID               int64       `json:"github_id"`
	GithubUsername         string      `json:"github_username"`
	DisplayName            *string     `json:"display_name"`
	AvatarURL              *string     `json:"avatar_url"`
	CreatedAt              time.Time   `json:"created_at"`
	UpdatedAt              time.Time   `json:"updated_at"`
	IsDiscoverable         bool        `json:"is_discoverable"`
	Provider               string      `json:"provider"`
	ProviderUserID         string      `json:"provider_user_id"`
	UsernameChosen         bool        `json:"username_chosen"`
	ProviderUsername       *string     `json:"provider_username"`
	PreviewBeforeAttach    bool        `json:"preview_before_attach"`
	AutoAttachPullRequests bool        `json:"auto_attach_pull_requests"`
}
type VillageMetadataUserOrganization struct {
	OrgLogin  string    `json:"org_login"`
	OrgID     int64     `json:"org_id"`
	AvatarURL *string   `json:"avatar_url"`
	Visible   bool      `json:"visible"`
	FetchedAt time.Time `json:"fetched_at"`
}

// VillageListUserOrganization is one visible organization of a listed
// transcript's owner. It carries no user id: the row it sits in already names
// its owner as the viewer may see them.
type VillageListUserOrganization struct {
	OrgLogin  string  `json:"org_login"`
	AvatarURL *string `json:"avatar_url"`
}
type VillageEnrichedTranscriptShare struct {
	TranscriptID   TranscriptID                  `json:"transcript_id"`
	GroupID        VillageUUID                   `json:"group_id"`
	GroupName      string                        `json:"group_name"`
	AcceptanceMode VillageGroupAcceptanceMode    `json:"acceptance_mode" description:"Deprecated: use join_policy and review_policy instead. This field stays for readers that predate them. The three legacy pairs map one to one: open is join_policy public with review_policy auto_accept; verified_only is join_policy org_members with review_policy auto_accept; curated is join_policy invite_only with review_policy approval_required. Any other pair of join_policy and review_policy reads as curated. The value set of this field does not change."`
	JoinPolicy     VillageCollectiveJoinPolicy   `json:"join_policy,omitempty" description:"Who may join the collective by their own act. With review_policy it replaces acceptance_mode. Send both join_policy and review_policy or neither; omit the field instead of sending an empty string. Absent means an older server: read acceptance_mode through the legacy mapping. A later release may make this field required on records once every server in service sends it. Request members stay optional."`
	ReviewPolicy   VillageCollectiveReviewPolicy `json:"review_policy,omitempty" description:"Whether a new session contributed to the collective waits for an owner's approval. With join_policy it replaces acceptance_mode. Send both join_policy and review_policy or neither; omit the field instead of sending an empty string. Absent means an older server: read acceptance_mode through the legacy mapping. A later release may make this field required on records once every server in service sends it. Request members stay optional."`
	Status         VillageShareStatus            `json:"status"`
	SharedAt       time.Time                     `json:"shared_at"`
}

// VillageTranscriptAttestation is one organization's attestation on a
// transcript. Attester is the person who made it as this viewer may see them,
// resolved by the server per viewer, so an anonymous owner attesting their own
// transcript stays anonymous here too.
type VillageTranscriptAttestation struct {
	ID              VillageUUID        `json:"id"`
	TranscriptID    TranscriptID       `json:"transcript_id"`
	OrgLogin        string             `json:"org_login"`
	AttestationType string             `json:"attestation_type"`
	Note            *string            `json:"note"`
	CreatedAt       time.Time          `json:"created_at"`
	Attester        VillagePublicOwner `json:"attester"`
}
type VillageListTranscriptAttestation struct {
	TranscriptID    TranscriptID `json:"transcript_id"`
	OrgLogin        string       `json:"org_login"`
	AttestationType string       `json:"attestation_type"`
	CreatedAt       time.Time    `json:"created_at"`
}

// VillageTranscriptListRow is one flat transcript list row. Owner is the
// transcript's owner as this viewer may see them; OwnerOrgs is empty when
// Owner is anonymous, because an organization login can identify a person.
type VillageTranscriptListRow struct {
	Transcript   VillageTranscript                  `json:"transcript"`
	Tags         []VillageTag                       `json:"tags" nullable:"false"`
	Owner        VillagePublicOwner                 `json:"owner"`
	OwnerOrgs    []VillageListUserOrganization      `json:"owner_orgs"`
	Shares       []VillageEnrichedTranscriptShare   `json:"shares"`
	Attestations []VillageListTranscriptAttestation `json:"attestations"`
	// PullRequests is shown even when Owner is anonymous: a pull request the
	// owner attached is public by the owner's own act.
	PullRequests VillagePullRequestsSummary `json:"pull_requests"`
}
type VillageTranscriptListResponse struct {
	Transcripts []VillageTranscriptListRow `json:"transcripts" nullable:"false"`
	// NextItems is the following page's rows, up to per_page of them, so a
	// client can pre-compute the group keys of the next page without a second
	// request. Only an empty NextItems means the traversal is done.
	NextItems  []VillageTranscriptListRow `json:"next_items" nullable:"false"`
	Total      int                        `json:"total"`
	AgentTotal int                        `json:"agent_total"`
	Page       int                        `json:"page"`
	// PerPage is the page size the requested page was read at and the most
	// rows NextItems can carry. The server echoes the requested page and does
	// not clamp it.
	PerPage int `json:"per_page"`
}

func (r VillageTranscriptListResponse) Validate() error {
	if r.Transcripts == nil || r.NextItems == nil || r.Page < 1 || r.PerPage < 1 || r.Total < 0 || r.AgentTotal < 0 {
		return fmt.Errorf("Village transcript list validation failed at schema.VillageTranscriptListResponse.Validate: transcripts and next_items must be initialized, page and per_page must be positive, and totals must be nonnegative; clients cannot page the list without the echoed size or the continuation rows; emit [] for either array and one-based pagination")
	}
	for _, row := range r.Transcripts {
		if err := validateVillageTranscriptListRow(row); err != nil {
			return err
		}
	}
	for _, row := range r.NextItems {
		if err := validateVillageTranscriptListRow(row); err != nil {
			return err
		}
	}
	return nil
}

func validateVillageTranscriptListRow(row VillageTranscriptListRow) error {
	if err := validateVillageOwnerOrganizations(row.Owner, len(row.OwnerOrgs), "schema.VillageTranscriptListResponse.Validate"); err != nil {
		return err
	}
	if err := validateAnonymousRepository(row.Owner, row.Transcript.repositoryFieldsPresent(), "schema.VillageTranscriptListResponse.Validate"); err != nil {
		return err
	}
	if row.Tags == nil {
		return fmt.Errorf("Village transcript list validation failed at schema.VillageTranscriptListResponse.Validate: a nested tags collection is null; the existing handler initializes parsed tags; emit an empty array when no tags match")
	}
	if err := row.PullRequests.Validate(); err != nil {
		return err
	}
	return nil
}

func (r VillageTranscriptMetadataResponse) Validate() error {
	if r.Tags == nil || r.Shares == nil || r.EnrichedShares == nil || r.OwnerOrgs == nil || r.Attestations == nil {
		return fmt.Errorf("Village transcript metadata validation failed at schema.VillageTranscriptMetadataResponse.Validate: tags, shares, enriched_shares, owner_orgs, or attestations is null; the existing metadata envelope requires concrete arrays; initialize every empty collection")
	}
	if err := validateVillageOwnerOrganizations(r.Owner, len(r.OwnerOrgs), "schema.VillageTranscriptMetadataResponse.Validate"); err != nil {
		return err
	}
	if err := validateAnonymousRepository(r.Owner, r.Transcript.repositoryFieldsPresent(), "schema.VillageTranscriptMetadataResponse.Validate"); err != nil {
		return err
	}
	for _, attestation := range r.Attestations {
		if err := attestation.Attester.Validate(); err != nil {
			return err
		}
	}
	for _, navigation := range r.RelationshipNavigation {
		if err := navigation.Validate(); err != nil {
			return err
		}
	}
	if r.Integrity != nil {
		if err := r.Integrity.Validate(); err != nil {
			return err
		}
		if r.Transcript.ContentHash == nil {
			return publicationError("village transcript metadata", "integrity is present but transcript.content_hash is null", "serve integrity only when the positions have a content_hash to refer to")
		}
	}
	return nil
}

// VillageGroupTranscript deliberately lists the transcript fields instead of
// embedding VillageTranscript. Village flattens its embedded response on the
// JSON wire, and this shape preserves required fields in OpenAPI and TypeScript
// generation. Owner is the transcript's owner as this viewer may see them.
type VillageCollectiveTranscript struct {
	ID             TranscriptID                `json:"id"`
	LocalID        SessionID                   `json:"local_id"`
	Title          *string                     `json:"title"`
	Description    *string                     `json:"description"`
	Visibility     VillageTranscriptVisibility `json:"visibility"`
	ModelProvider  string                      `json:"model_provider"`
	ModelName      *string                     `json:"model_name"`
	HarnessVersion *string                     `json:"harness_version"`
	SessionStart   *time.Time                  `json:"session_start"`
	SessionEnd     *time.Time                  `json:"session_end"`
	TurnCount      *int32                      `json:"turn_count" description:"Folded turns as the publishing client sent it: the folded turns of the session's main partition, system and tool rows included, for clients on this contract; clients older than this contract sent other units. Not the count a reader is shown; see displayed_turn_count."`
	// ConversationTurnCount is the number of conversation turns as published;
	// null means unmeasured.
	ConversationTurnCount *int64 `json:"conversation_turn_count" minimum:"0" maximum:"9007199254740991"`
	// DisplayedTurnCount is the count a reader is shown: conversation_turn_count
	// when measured, else turn_count; resolved by the server.
	DisplayedTurnCount *int64     `json:"displayed_turn_count" minimum:"0" maximum:"9007199254740991"`
	TokenCount         *int32     `json:"token_count"`
	BlobSizeBytes      *int64     `json:"blob_size_bytes"`
	SchemaVersion      string     `json:"schema_version"`
	PublishedAt        time.Time  `json:"published_at"`
	UpdatedAt          time.Time  `json:"updated_at"`
	ParentSessionID    *SessionID `json:"parent_session_id"`
	// ParentTranscriptID is the transcript published from the session named by
	// ParentSessionID, resolved by the server at read time within the same
	// owner, because a session id is unique only per owner and the owner's id
	// is not on the wire. It is null when nothing started this session, when
	// that session is not published, or when this viewer may not read it, so
	// it never discloses a transcript the viewer cannot open. Readers group
	// children under parents by this id, never by matching session ids.
	ParentTranscriptID *TranscriptID `json:"parent_transcript_id"`
	IngestedAt         *time.Time    `json:"ingested_at"`
	SourceFormat       *SourceFormat `json:"source_format"`
	// The repository fields below (git_branch, git_remote, project_hash,
	// project_name, project_display_name, project_name_source,
	// project_remote_label) identify the owner's repository, so each is null
	// when the owner is anonymous to this viewer, as well as when it was not
	// recorded. The server decides; Validate refuses any of them beside an
	// anonymous owner.
	GitBranch               *string                   `json:"git_branch"`
	GitRemote               *string                   `json:"git_remote"`
	ProjectHash             *ProjectHash              `json:"project_hash"`
	ProjectName             *string                   `json:"project_name"`
	ProjectDisplayName      *string                   `json:"project_display_name"`
	ProjectNameSource       *VillageProjectNameSource `json:"project_name_source"`
	ProjectRemoteLabel      *string                   `json:"project_remote_label"`
	ToolCallCount           *int32                    `json:"tool_call_count"`
	SubagentCount           *int32                    `json:"subagent_count"`
	DurationMs              *int64                    `json:"duration_ms"`
	Subagents               *[]map[string]interface{} `json:"subagents"`
	DiagnosticsWarnings     *[]DiagnosticEntry        `json:"diagnostics_warnings"`
	DiagnosticsPartial      *bool                     `json:"diagnostics_partial"`
	TokensIn                *int64                    `json:"tokens_in"`
	TokensOut               *int64                    `json:"tokens_out"`
	TitleGenerated          *string                   `json:"title_generated"`
	Outcome                 *SessionOutcome           `json:"outcome"`
	FilesTouched            *int32                    `json:"files_touched"`
	LinesChanged            *int32                    `json:"lines_changed"`
	RetryLoops              *int32                    `json:"retry_loops"`
	RetryTokensWasted       *int32                    `json:"retry_tokens_wasted"`
	WithinSessionReverts    *int32                    `json:"within_session_reverts"`
	SignalDensity           *float32                  `json:"signal_density"`
	SpecQualityScore        *float32                  `json:"spec_quality_score"`
	ExplorationRatio        *float32                  `json:"exploration_ratio"`
	ScopeBreadth            *int32                    `json:"scope_breadth"`
	DiscoveryTurns          *int32                    `json:"discovery_turns"`
	M2TokenOutcomeRatio     *float32                  `json:"m2_token_outcome_ratio"`
	M3UniqueToolCount       *int32                    `json:"m3_unique_tool_count"`
	M4ErrorRecoveryCount    *int32                    `json:"m4_error_recovery_count"`
	M4ConsecutiveErrorMax   *int32                    `json:"m4_consecutive_error_max"`
	M5ContextUtilizationPct *float32                  `json:"m5_context_utilization_pct"`
	M5PeakContextTokens     *int32                    `json:"m5_peak_context_tokens"`
	M5AvgMessageTokens      *int32                    `json:"m5_avg_message_tokens"`
	M6OutputSurvivalPct     *float32                  `json:"m6_output_survival_pct"`
	M6LinesSurvived         *int32                    `json:"m6_lines_survived"`
	M6LinesTotal            *int32                    `json:"m6_lines_total"`
	M7SpecWordCount         *int32                    `json:"m7_spec_word_count"`
	M7SpecHasExamples       *bool                     `json:"m7_spec_has_examples"`
	M7SpecHasConstraints    *bool                     `json:"m7_spec_has_constraints"`
	ComputedAt              *time.Time                `json:"computed_at"`
	ComputeVersion          *int32                    `json:"compute_version"`
	ContentHash             *TranscriptContentHash    `json:"content_hash"`
	LicenseID               *License                  `json:"license_id"`
	SessionOrigin           SessionOrigin             `json:"session_origin"`
	Owner                   VillagePublicOwner        `json:"owner"`
	InputSubmissionCount    *int64                    `json:"input_submission_count,omitempty" minimum:"0" maximum:"9007199254740991" nullable:"false"`
	RootSessionID           *SessionID                `json:"root_session_id,omitempty"`
	Purpose                 SessionPurpose            `json:"purpose,omitempty"`
	Relationships           []SessionRelationship     `json:"relationships,omitempty"`
	// PullRequests is shown even when Owner is anonymous: a pull request the
	// owner attached is public by the owner's own act.
	PullRequests VillagePullRequestsSummary `json:"pull_requests"`
}

type VillageTranscriptShare struct {
	GroupID   VillageUUID `json:"group_id"`
	GroupName string      `json:"group_name"`
	SharedAt  time.Time   `json:"shared_at"`
	// PublicReadRecorded is the server's public-read record, for the owner only.
	PublicReadRecorded *bool `json:"public_read_recorded,omitempty" nullable:"false" description:"The server's record for the current submission of this transcript to this collective (the latest attempt of this transcript in this collective; an attempt is one submission of the transcript to the collective, with its own status): true when consent to public read was recorded with the contributor's confirmation; false when no consent was recorded, because no statement arrived for this collective or the collective was not public when the submission arrived. Sent to the transcript's owner only. Absent means the server did not say: it is older than this member, or the viewer is not the owner. Absent is not false. It does not say that anyone can read the transcript now."`
}

type VillageShareTranscriptRequest struct {
	GroupIDs []VillageUUID `json:"group_ids" nullable:"false"`
	// PublicReadConfirmedGroupIDs is the public-read consent statement.
	PublicReadConfirmedGroupIDs []VillageUUID `json:"public_read_confirmed_group_ids,omitempty" nullable:"false" description:"The collectives of group_ids for which the contributor was shown a notice (the client's text that says anyone can read what is shared to a public collective) and accepted it. A set: an id named twice counts once. Ids are canonical lowercase UUIDs, and each id must be one of this request's target collectives in group_ids; the server checks both rules, and the generated TypeScript validators do not check the second. Absent and an empty set mean no consent for any collective; never null. An automatic publish rule never carries this member. A server that advertises public_read_confirmed_v1 records consent only for a collective that is public when the submission arrives (a submission is one request that offers a transcript to a collective). Send this member only to a server that advertises public_read_confirmed_v1: a server without it can refuse (400) a request that carries the member, also when it is an empty set."`
}

type VillageContributedCollective struct {
	ID                    VillageUUID `json:"id"`
	Name                  string      `json:"name"`
	Description           *string     `json:"description"`
	LinkedGithubOrg       *string     `json:"linked_github_org"`
	ApprovedCount         int32       `json:"approved_count" minimum:"0"`
	PendingCount          int32       `json:"pending_count" minimum:"0"`
	RejectedAttemptCount  int32       `json:"rejected_attempt_count" minimum:"0"`
	WithdrawnAttemptCount int32       `json:"withdrawn_attempt_count" minimum:"0"`
}

type VillageContributedCollectivesResponse struct {
	Collectives []VillageContributedCollective `json:"collectives" nullable:"false"`
}

func (v VillageContributedCollective) Validate() error {
	if !transcriptIDUUID.MatchString(string(v.ID)) || v.ApprovedCount < 0 || v.PendingCount < 0 || v.RejectedAttemptCount < 0 || v.WithdrawnAttemptCount < 0 {
		return observationError("contribution discovery requires canonical collective identity and nonnegative int32 counters")
	}
	return nil
}
func (v VillageContributedCollectivesResponse) Validate() error {
	if v.Collectives == nil {
		return observationError("contribution discovery requires a complete nonnull collective array")
	}
	seen := map[VillageUUID]bool{}
	for _, row := range v.Collectives {
		if err := row.Validate(); err != nil {
			return err
		}
		if seen[row.ID] {
			return observationError("contribution discovery repeats a collective identity")
		}
		seen[row.ID] = true
	}
	return nil
}

type VillageTranscriptCollective struct {
	ID              VillageUUID `json:"id"`
	Name            string      `json:"name"`
	Description     *string     `json:"description"`
	LinkedGithubOrg *string     `json:"linked_github_org"`
	SharedAt        time.Time   `json:"shared_at"`
}

type VillageTranscriptCollectivesResponse struct {
	Collectives []VillageTranscriptCollective `json:"collectives" nullable:"false"`
}

// VillagePendingShare is one submission awaiting a collective owner's review.
// Owner is the submitter as this viewer may see them.
type VillagePendingShare struct {
	TranscriptID    TranscriptID       `json:"transcript_id"`
	Title           *string            `json:"title"`
	ModelProvider   string             `json:"model_provider"`
	Owner           VillagePublicOwner `json:"owner"`
	LocalID         SessionID          `json:"local_id"`
	ParentSessionID *SessionID         `json:"parent_session_id"`
	// ParentTranscriptID follows VillageTranscript.ParentTranscriptID.
	ParentTranscriptID *TranscriptID `json:"parent_transcript_id"`
	// ProjectHash, ProjectName and Branch identify the owner's repository, so
	// each is null when the owner is anonymous to this viewer, as well as when
	// it was not recorded.
	ProjectHash          *ProjectHash          `json:"project_hash"`
	ProjectName          *string               `json:"project_name"`
	Branch               *string               `json:"branch"`
	SharedAt             time.Time             `json:"shared_at"`
	InputSubmissionCount *int64                `json:"input_submission_count,omitempty" minimum:"0" maximum:"9007199254740991" nullable:"false"`
	RootSessionID        *SessionID            `json:"root_session_id,omitempty"`
	Purpose              SessionPurpose        `json:"purpose,omitempty"`
	Relationships        []SessionRelationship `json:"relationships,omitempty"`
}

// VillageUserCollectiveShare is one of the caller's own live submissions.
// Owner is the caller's own profile.
type VillageUserCollectiveShare struct {
	ID            TranscriptID                `json:"id"`
	Title         *string                     `json:"title"`
	ModelProvider string                      `json:"model_provider"`
	ModelName     *string                     `json:"model_name"`
	Visibility    VillageTranscriptVisibility `json:"visibility"`
	PublishedAt   time.Time                   `json:"published_at"`
	TurnCount     *int32                      `json:"turn_count" description:"Folded turns as the publishing client sent it: the folded turns of the session's main partition, system and tool rows included, for clients on this contract; clients older than this contract sent other units. Not the count a reader is shown; see displayed_turn_count."`
	// ConversationTurnCount is the number of conversation turns as published;
	// null means unmeasured.
	ConversationTurnCount *int64 `json:"conversation_turn_count" minimum:"0" maximum:"9007199254740991"`
	// DisplayedTurnCount is the count a reader is shown: conversation_turn_count
	// when measured, else turn_count; resolved by the server.
	DisplayedTurnCount *int64             `json:"displayed_turn_count" minimum:"0" maximum:"9007199254740991"`
	TokensIn           *int64             `json:"tokens_in"`
	TokensOut          *int64             `json:"tokens_out"`
	Owner              VillagePublicOwner `json:"owner"`
	LocalID            SessionID          `json:"local_id"`
	ParentSessionID    *SessionID         `json:"parent_session_id"`
	// ParentTranscriptID follows VillageTranscript.ParentTranscriptID.
	ParentTranscriptID *TranscriptID `json:"parent_transcript_id"`
	// Status uses the shared lifecycle enum. Current my-shares responses emit the
	// live subset today; terminal values are reserved for ledger history.
	Status               VillageShareStatus    `json:"status"`
	SharedAt             time.Time             `json:"shared_at"`
	InputSubmissionCount *int64                `json:"input_submission_count,omitempty" minimum:"0" maximum:"9007199254740991" nullable:"false"`
	RootSessionID        *SessionID            `json:"root_session_id,omitempty"`
	Purpose              SessionPurpose        `json:"purpose,omitempty"`
	Relationships        []SessionRelationship `json:"relationships,omitempty"`
}

type VillageBatchShareRequest struct {
	ProjectHash         ProjectHash    `json:"project_hash"`
	TranscriptIDs       []TranscriptID `json:"transcript_ids,omitempty"`
	VisibilityConfirmed bool           `json:"visibility_confirmed"`
	// PublicReadConfirmed is the public-read consent statement.
	PublicReadConfirmed *bool `json:"public_read_confirmed,omitempty" nullable:"false" description:"The contributor was shown a notice (the client's text that says anyone can read what is shared to a public collective) and accepted it, for the collective in the path. Send true only to state that consent. Absent and false mean no consent; never null. An automatic publish rule never carries this member. A server that advertises public_read_confirmed_v1 records consent only when the collective is public when the submission arrives (a submission is one request that offers a transcript to a collective). Send this member only to a server that advertises public_read_confirmed_v1: a server without it can refuse (400) a request that carries the member, also when the value is false."`
}

type VillageBatchShareEntry struct {
	TranscriptID TranscriptID              `json:"transcript_id"`
	Status       VillageContributionStatus `json:"status"`
}

type VillageBatchShareResponse struct {
	ProjectHash   ProjectHash              `json:"project_hash"`
	Shared        []VillageBatchShareEntry `json:"shared" nullable:"false"`
	AlreadyShared []TranscriptID           `json:"already_shared" nullable:"false"`
}

type VillageBatchReviewRequest struct {
	TranscriptIDs []TranscriptID        `json:"transcript_ids" nullable:"false"`
	Status        VillageReviewDecision `json:"status"`
}

type VillageBatchReviewResponse struct {
	Decided        []TranscriptID `json:"decided" nullable:"false"`
	AlreadyDecided []TranscriptID `json:"already_decided" nullable:"false"`
}

type VillageReviewShareResponse struct {
	Status VillageReviewDecision `json:"status"`
}

type VillageReviewShareRequest struct {
	Status VillageReviewDecision `json:"status"`
}

// VillageContributableTranscript is one of the caller's own transcripts it may
// offer to a collective. Its owner is always the caller, shown their own
// profile, so its repository fields are never withheld.
type VillageContributableTranscript struct {
	ID                   TranscriptID                `json:"id"`
	LocalID              SessionID                   `json:"local_id"`
	Title                *string                     `json:"title"`
	Visibility           VillageTranscriptVisibility `json:"visibility"`
	ProjectHash          ProjectHash                 `json:"project_hash"`
	ProjectDisplayName   string                      `json:"project_display_name"`
	ProjectNameSource    VillageProjectNameSource    `json:"project_name_source"`
	GitBranch            *string                     `json:"git_branch"`
	ParentSessionID      *SessionID                  `json:"parent_session_id"`
	SessionOrigin        SessionOrigin               `json:"session_origin"`
	ModelProvider        string                      `json:"model_provider"`
	PublishedAt          time.Time                   `json:"published_at"`
	AlreadyShared        bool                        `json:"already_shared"`
	InputSubmissionCount *int64                      `json:"input_submission_count,omitempty" minimum:"0" maximum:"9007199254740991" nullable:"false"`
	RootSessionID        *SessionID                  `json:"root_session_id,omitempty"`
	Purpose              SessionPurpose              `json:"purpose,omitempty"`
	Relationships        []SessionRelationship       `json:"relationships,omitempty"`
	// SessionStart is when the session began. It is absent when unknown.
	SessionStart *time.Time `json:"session_start,omitempty" nullable:"false" description:"When the session began. Absent when unknown."`
	// SessionEnd is when the session's last turn happened. It is absent when
	// unknown.
	SessionEnd *time.Time `json:"session_end,omitempty" nullable:"false" description:"When the session's last turn happened. Absent when unknown."`
	// ParentTranscriptID is the published transcript of the parent session. It
	// is absent for a root, and for a helper whose parent is not published.
	ParentTranscriptID *TranscriptID `json:"parent_transcript_id,omitempty" nullable:"false" description:"The published transcript of the parent session. Absent for a root, and for a helper whose parent is not published."`
	// LatestStatus is the status of the latest contribution attempt in this
	// collective; absence means no attempt. already_shared stays and is true
	// only for pending and approved.
	LatestStatus *VillageShareStatus `json:"latest_status,omitempty" nullable:"false" description:"The status of the latest contribution attempt in this collective. Absent means no attempt. already_shared stays and is true only for pending and approved."`
}

type VillageContributableResponse struct {
	GroupID     VillageUUID                      `json:"group_id"`
	Transcripts []VillageContributableTranscript `json:"transcripts" nullable:"false"`
}

// VillageSessionRow preserves the complete transcript summary, its owner as
// this viewer may see them, and the one route-specific projection that
// produced it. A route arm that carries an owner mirrors Owner exactly.
type VillageSessionRow struct {
	Session       VillageTranscript               `json:"session"`
	Owner         VillagePublicOwner              `json:"owner"`
	Collective    *VillageGroupTranscript         `json:"collective,omitempty"`
	Pending       *VillagePendingShare            `json:"pending,omitempty"`
	MyShare       *VillageUserGroupShare          `json:"myShare,omitempty"`
	Contributable *VillageContributableTranscript `json:"contributable,omitempty"`
}

// countMirror is one optional count that two copies of a grouped row carry.
type countMirror struct {
	field         string
	copy, session *int64
}

// disagreeingCountMirror names the first count whose copies differ, or "".
func disagreeingCountMirror(mirrors ...countMirror) string {
	for _, mirror := range mirrors {
		if !equalOptionalInt64(mirror.copy, mirror.session) {
			return mirror.field
		}
	}
	return ""
}

// Validate checks the route arm and the shared identity and count mirrors.
func (r VillageSessionRow) Validate() error {
	if err := validateAnonymousRepository(r.Owner, r.Session.repositoryFieldsPresent(), "schema.VillageSessionRow.Validate"); err != nil {
		return err
	}
	if r.Collective != nil {
		if err := r.Collective.Validate(); err != nil {
			return err
		}
	}
	if r.Pending != nil {
		if err := r.Pending.Validate(); err != nil {
			return err
		}
	}
	if r.Session.ParentTranscriptID != nil && (r.Session.ParentSessionID == nil || *r.Session.ParentTranscriptID == r.Session.ID) {
		return fmt.Errorf("Village grouped row validation failed at schema.VillageSessionRow.Validate: parent_transcript_id is set without a parent_session_id or names the row itself; readers would fold the session under the wrong parent; resolve the parent from parent_session_id within the same owner, or emit null")
	}
	if err := ValidateInputSubmissionCount(r.Session.InputSubmissionCount, "VillageSessionRow.session.input_submission_count"); err != nil {
		return err
	}
	if err := ValidateConversationTurnCount(r.Session.ConversationTurnCount, "VillageSessionRow.session.conversation_turn_count"); err != nil {
		return err
	}
	if err := validateSafeCount(r.Session.DisplayedTurnCount, displayedTurnCountLabel, "VillageSessionRow.session.displayed_turn_count"); err != nil {
		return err
	}
	arms := 0
	if r.Collective != nil {
		arms++
		if err := ValidateInputSubmissionCount(r.Collective.InputSubmissionCount, "VillageSessionRow.collective.input_submission_count"); err != nil {
			return err
		}
		if err := ValidateConversationTurnCount(r.Collective.ConversationTurnCount, "VillageSessionRow.collective.conversation_turn_count"); err != nil {
			return err
		}
		if err := validateSafeCount(r.Collective.DisplayedTurnCount, displayedTurnCountLabel, "VillageSessionRow.collective.displayed_turn_count"); err != nil {
			return err
		}
		if err := r.Collective.PullRequests.Validate(); err != nil {
			return err
		}
		if field := disagreeingCountMirror(countMirror{"conversation_turn_count", r.Collective.ConversationTurnCount, r.Session.ConversationTurnCount}, countMirror{"displayed_turn_count", r.Collective.DisplayedTurnCount, r.Session.DisplayedTurnCount}); field != "" {
			return fmt.Errorf("Village grouped row validation failed at schema.VillageSessionRow.Validate: collective %s differs from session; the route would display two turn counts for one transcript; project both copies from the same transcript row", field)
		}
		if r.Collective.ID != r.Session.ID || !reflect.DeepEqual(r.Collective.Owner, r.Owner) || r.Collective.LocalID != r.Session.LocalID || !reflect.DeepEqual(r.Collective.Title, r.Session.Title) || !reflect.DeepEqual(r.Collective.Description, r.Session.Description) || r.Collective.Visibility != r.Session.Visibility || !equalOptionalInt64(r.Collective.InputSubmissionCount, r.Session.InputSubmissionCount) || r.Collective.ModelProvider != r.Session.ModelProvider || !reflect.DeepEqual(r.Collective.ModelName, r.Session.ModelName) || !reflect.DeepEqual(r.Collective.HarnessVersion, r.Session.HarnessVersion) || !reflect.DeepEqual(r.Collective.TurnCount, r.Session.TurnCount) || !reflect.DeepEqual(r.Collective.TokenCount, r.Session.TokenCount) || !reflect.DeepEqual(r.Collective.TokensIn, r.Session.TokensIn) || !reflect.DeepEqual(r.Collective.TokensOut, r.Session.TokensOut) || !reflect.DeepEqual(r.Collective.DurationMs, r.Session.DurationMs) || !reflect.DeepEqual(r.Collective.ProjectHash, r.Session.ProjectHash) || !reflect.DeepEqual(r.Collective.ProjectName, r.Session.ProjectName) || !reflect.DeepEqual(r.Collective.ProjectDisplayName, r.Session.ProjectDisplayName) || !reflect.DeepEqual(r.Collective.ProjectNameSource, r.Session.ProjectNameSource) || !reflect.DeepEqual(r.Collective.ProjectRemoteLabel, r.Session.ProjectRemoteLabel) || !reflect.DeepEqual(r.Collective.GitBranch, r.Session.GitBranch) || !reflect.DeepEqual(r.Collective.ParentSessionID, r.Session.ParentSessionID) || !reflect.DeepEqual(r.Collective.ParentTranscriptID, r.Session.ParentTranscriptID) || !reflect.DeepEqual(r.Collective.RootSessionID, r.Session.RootSessionID) || r.Collective.Purpose != r.Session.Purpose || !reflect.DeepEqual(r.Collective.Relationships, r.Session.Relationships) || r.Collective.SessionOrigin != r.Session.SessionOrigin {
			return fmt.Errorf("Village grouped row validation failed at schema.VillageSessionRow.Validate: collective identity or inputSubmissionCount differs from session; the route would display contradictory data; project both values from the same transcript row")
		}
	}
	if r.Pending != nil {
		arms++
		if err := ValidateInputSubmissionCount(r.Pending.InputSubmissionCount, "VillageSessionRow.pending.input_submission_count"); err != nil {
			return err
		}
		if r.Pending.TranscriptID != r.Session.ID || !reflect.DeepEqual(r.Pending.Owner, r.Owner) || r.Pending.LocalID != r.Session.LocalID || !reflect.DeepEqual(r.Pending.Title, r.Session.Title) || !equalOptionalInt64(r.Pending.InputSubmissionCount, r.Session.InputSubmissionCount) || r.Pending.ModelProvider != r.Session.ModelProvider || !reflect.DeepEqual(r.Pending.ProjectHash, r.Session.ProjectHash) || !reflect.DeepEqual(r.Pending.ProjectName, r.Session.ProjectName) || !reflect.DeepEqual(r.Pending.Branch, r.Session.GitBranch) || !reflect.DeepEqual(r.Pending.ParentSessionID, r.Session.ParentSessionID) || !reflect.DeepEqual(r.Pending.ParentTranscriptID, r.Session.ParentTranscriptID) || !reflect.DeepEqual(r.Pending.RootSessionID, r.Session.RootSessionID) || r.Pending.Purpose != r.Session.Purpose || !reflect.DeepEqual(r.Pending.Relationships, r.Session.Relationships) {
			return fmt.Errorf("Village grouped row validation failed at schema.VillageSessionRow.Validate: pending identity or inputSubmissionCount differs from session; the review route would display contradictory data; project both values from the same transcript row")
		}
	}
	if r.MyShare != nil {
		arms++
		if err := ValidateInputSubmissionCount(r.MyShare.InputSubmissionCount, "VillageSessionRow.myShare.input_submission_count"); err != nil {
			return err
		}
		if err := ValidateConversationTurnCount(r.MyShare.ConversationTurnCount, "VillageSessionRow.myShare.conversation_turn_count"); err != nil {
			return err
		}
		if err := validateSafeCount(r.MyShare.DisplayedTurnCount, displayedTurnCountLabel, "VillageSessionRow.myShare.displayed_turn_count"); err != nil {
			return err
		}
		if field := disagreeingCountMirror(countMirror{"conversation_turn_count", r.MyShare.ConversationTurnCount, r.Session.ConversationTurnCount}, countMirror{"displayed_turn_count", r.MyShare.DisplayedTurnCount, r.Session.DisplayedTurnCount}); field != "" {
			return fmt.Errorf("Village grouped row validation failed at schema.VillageSessionRow.Validate: myShare %s differs from session; the share route would display two turn counts for one transcript; project both copies from the same transcript row", field)
		}
		if r.MyShare.ID != r.Session.ID || !reflect.DeepEqual(r.MyShare.Owner, r.Owner) || r.MyShare.LocalID != r.Session.LocalID || !reflect.DeepEqual(r.MyShare.Title, r.Session.Title) || r.MyShare.Visibility != r.Session.Visibility || !r.MyShare.PublishedAt.Equal(r.Session.PublishedAt) || !equalOptionalInt64(r.MyShare.InputSubmissionCount, r.Session.InputSubmissionCount) || r.MyShare.ModelProvider != r.Session.ModelProvider || !reflect.DeepEqual(r.MyShare.ModelName, r.Session.ModelName) || !reflect.DeepEqual(r.MyShare.TurnCount, r.Session.TurnCount) || !reflect.DeepEqual(r.MyShare.TokensIn, r.Session.TokensIn) || !reflect.DeepEqual(r.MyShare.TokensOut, r.Session.TokensOut) || !reflect.DeepEqual(r.MyShare.ParentSessionID, r.Session.ParentSessionID) || !reflect.DeepEqual(r.MyShare.ParentTranscriptID, r.Session.ParentTranscriptID) || !reflect.DeepEqual(r.MyShare.RootSessionID, r.Session.RootSessionID) || r.MyShare.Purpose != r.Session.Purpose || !reflect.DeepEqual(r.MyShare.Relationships, r.Session.Relationships) {
			return fmt.Errorf("Village grouped row validation failed at schema.VillageSessionRow.Validate: myShare identity or inputSubmissionCount differs from session; the share route would display contradictory data; project both values from the same transcript row")
		}
	}
	if r.Contributable != nil {
		arms++
		if err := ValidateInputSubmissionCount(r.Contributable.InputSubmissionCount, "VillageSessionRow.contributable.input_submission_count"); err != nil {
			return err
		}
		if r.Contributable.ID != r.Session.ID || r.Contributable.LocalID != r.Session.LocalID || !reflect.DeepEqual(r.Contributable.Title, r.Session.Title) || r.Contributable.Visibility != r.Session.Visibility || !equalOptionalInt64(r.Contributable.InputSubmissionCount, r.Session.InputSubmissionCount) || r.Contributable.ModelProvider != r.Session.ModelProvider || r.Session.ProjectHash == nil || r.Contributable.ProjectHash != *r.Session.ProjectHash || r.Session.ProjectDisplayName == nil || r.Contributable.ProjectDisplayName != *r.Session.ProjectDisplayName || r.Session.ProjectNameSource == nil || r.Contributable.ProjectNameSource != *r.Session.ProjectNameSource || !reflect.DeepEqual(r.Contributable.GitBranch, r.Session.GitBranch) || !r.Contributable.PublishedAt.Equal(r.Session.PublishedAt) || !reflect.DeepEqual(r.Contributable.ParentSessionID, r.Session.ParentSessionID) || !reflect.DeepEqual(r.Contributable.RootSessionID, r.Session.RootSessionID) || r.Contributable.Purpose != r.Session.Purpose || !reflect.DeepEqual(r.Contributable.Relationships, r.Session.Relationships) || r.Contributable.SessionOrigin != r.Session.SessionOrigin {
			return fmt.Errorf("Village grouped row validation failed at schema.VillageSessionRow.Validate: contributable identity or inputSubmissionCount differs from session; the contribution route would display contradictory data; project both values from the same transcript row")
		}
	}
	if arms > 1 {
		return fmt.Errorf("Village grouped row validation failed at schema.VillageSessionRow.Validate: more than one route-specific summary is present; clients cannot identify the originating route variant; emit at most one of collective, pending, myShare, or contributable")
	}
	return nil
}

type VillageSessionListItem struct {
	Kind         SessionListItemKind   `json:"kind"`
	Transcript   *VillageSessionRow    `json:"transcript,omitempty"`
	Context      *HelperContextSummary `json:"context,omitempty"`
	HelperGroups []HelperGroupSummary  `json:"helperGroups,omitempty" nullable:"false"`
}

func (i VillageSessionListItem) Validate() error {
	if !i.Kind.IsValid() || (i.Kind == SessionListItemTranscript) != (i.Transcript != nil) || (i.Kind == SessionListItemContextContainer) != (i.Context != nil) {
		return fmt.Errorf("Village grouped item validation failed at schema.VillageSessionListItem.Validate: kind does not select exactly one transcript or context arm; clients cannot render a deterministic row; match kind to one arm and omit the other")
	}
	if i.Transcript != nil {
		if err := i.Transcript.Validate(); err != nil {
			return err
		}
	} else if err := i.Context.Validate(); err != nil {
		return err
	}
	return validateHelperGroups(i.HelperGroups)
}

type VillageSessionListPayload struct {
	Items                []VillageSessionListItem `json:"items" nullable:"false"`
	Page                 int                      `json:"page" minimum:"1" maximum:"9007199254740991"`
	Limit                int                      `json:"limit" minimum:"1" maximum:"9007199254740991"`
	TotalItems           int                      `json:"totalItems" minimum:"0" maximum:"9007199254740991"`
	OrdinarySessionTotal int                      `json:"ordinarySessionTotal" minimum:"0" maximum:"9007199254740991"`
	HelperThreadTotal    int                      `json:"helperThreadTotal" minimum:"0" maximum:"9007199254740991"`
}

func (p VillageSessionListPayload) Validate() error {
	if err := validateGroupedPagination(p.Page, p.Limit, p.TotalItems, p.OrdinarySessionTotal, p.HelperThreadTotal); err != nil {
		return err
	}
	if p.Items == nil || p.Page < 1 || p.Limit < 1 || p.TotalItems < 0 || p.OrdinarySessionTotal < 0 || p.HelperThreadTotal < 0 {
		return fmt.Errorf("Village grouped list validation failed at schema.VillageSessionListPayload.Validate: pagination or totals are negative; clients cannot represent the selected result set; emit nonnegative page, limit, and totals")
	}
	for _, item := range p.Items {
		if err := item.Validate(); err != nil {
			return err
		}
	}
	return nil
}

type VillageHelperMembersPayload struct {
	Members []VillageSessionListItem `json:"members" nullable:"false"`
	Page    int                      `json:"page" minimum:"1" maximum:"9007199254740991"`
	Limit   int                      `json:"limit" minimum:"1" maximum:"9007199254740991"`
	Total   int                      `json:"total" minimum:"0" maximum:"9007199254740991"`
}

func (p VillageHelperMembersPayload) Validate() error {
	if err := validateGroupedPagination(p.Page, p.Limit, p.Total); err != nil {
		return err
	}
	if len(p.Members) > p.Limit || len(p.Members) > p.Total {
		return fmt.Errorf("Village helper members validation failed at schema.VillageHelperMembersPayload.Validate during paging: member count exceeds limit or direct total; clients cannot page this scope; count direct saved helpers before paging")
	}
	if p.Members == nil || p.Page < 1 || p.Limit < 1 || p.Total < 0 {
		return fmt.Errorf("Village helper members validation failed at schema.VillageHelperMembersPayload.Validate: pagination or total is negative; clients cannot page the authorized helper set; emit nonnegative values")
	}
	seen := make(map[TranscriptID]bool)
	groups := make(map[string]bool)
	for _, member := range p.Members {
		if member.Kind != SessionListItemTranscript || member.Transcript == nil || member.Context != nil {
			return fmt.Errorf("Village helper members validation failed at schema.VillageHelperMembersPayload.Validate during scoped response construction: member is not a transcript; containers are not saved helpers; emit only transcript items with their immediate helper groups")
		}
		if err := member.Validate(); err != nil {
			return err
		}
		id := member.Transcript.Session.ID
		if seen[id] {
			return fmt.Errorf("Village helper members validation failed at schema.VillageHelperMembersPayload.Validate during scoped response construction: duplicate member identity; paging would count one helper twice; emit each saved transcript once")
		}
		seen[id] = true
		for _, group := range member.HelperGroups {
			if groups[group.GroupID] {
				return fmt.Errorf("Village helper members validation failed at schema.VillageHelperMembersPayload.Validate during paging: a groupId appears under multiple members; clients cannot assign its owner; emit each immediate-owner group once")
			}
			groups[group.GroupID] = true
		}
	}
	return nil
}

type VillageGroupedCollectiveDetailResponse struct {
	Group          VillageGroupDetailRecord     `json:"group"`
	Members        []VillageGroupMember         `json:"members" nullable:"false"`
	Stats          VillageGroupTranscriptStats  `json:"stats"`
	Models         []VillageGroupModelBreakdown `json:"models" nullable:"false"`
	Contributors   []VillageGroupContributor    `json:"contributors" nullable:"false"`
	CanRead        bool                         `json:"can_read"`
	YourRole       VillageGroupViewerRole       `json:"your_role"`
	TranscriptList VillageSessionListPayload    `json:"transcriptList"`
	PendingMembers []VillageGroupMember         `json:"pending_members,omitempty" nullable:"false"`
}

func (r VillageGroupedGroupDetailResponse) Validate() error {
	if err := r.Group.Validate(); err != nil {
		return err
	}
	if r.Members == nil || r.Models == nil || r.Contributors == nil {
		return fmt.Errorf("Village grouped collective validation failed at schema.VillageGroupedGroupDetailResponse.Validate: members, models, or contributors is null; the retained collective envelope requires concrete arrays; initialize every empty collection")
	}
	if err := validateVillageCollectivePeople(r.Members, r.PendingMembers, r.Contributors, "schema.VillageGroupedGroupDetailResponse.Validate"); err != nil {
		return err
	}
	return r.TranscriptList.Validate()
}

// Validate checks the people the flat collective detail shows: every member,
// pending member, contributor, and transcript owner is a declared public
// owner shape, and an anonymous member lists no organizations.
func (r VillageCollectiveDetailResponse) Validate() error {
	if err := validateVillageCollectivePeople(r.Members, r.PendingMembers, r.Contributors, "schema.VillageCollectiveDetailResponse.Validate"); err != nil {
		return err
	}
	for _, transcript := range r.Transcripts {
		if err := transcript.Validate(); err != nil {
			return err
		}
	}
	return nil
}

// repositoryFields maps each repository field a transcript row carries to
// whether it is present. The fields identify the owner's repository, so none
// may sit beside an anonymous owner. These maps are the only Go statement of
// which fields are withheld; VillageWithheldRepositoryFields reads them.
func (t VillageTranscript) repositoryFields() map[string]bool {
	return map[string]bool{"git_branch": t.GitBranch != nil, "git_remote": t.GitRemote != nil, "project_hash": t.ProjectHash != nil, "project_name": t.ProjectName != nil, "project_display_name": t.ProjectDisplayName != nil, "project_name_source": t.ProjectNameSource != nil, "project_remote_label": t.ProjectRemoteLabel != nil}
}

func (t VillageCollectiveTranscript) repositoryFields() map[string]bool {
	return map[string]bool{"git_branch": t.GitBranch != nil, "git_remote": t.GitRemote != nil, "project_hash": t.ProjectHash != nil, "project_name": t.ProjectName != nil, "project_display_name": t.ProjectDisplayName != nil, "project_name_source": t.ProjectNameSource != nil, "project_remote_label": t.ProjectRemoteLabel != nil}
}

func (p VillagePendingShare) repositoryFields() map[string]bool {
	return map[string]bool{"project_hash": p.ProjectHash != nil, "project_name": p.ProjectName != nil, "branch": p.Branch != nil}
}

func (t VillageTranscript) repositoryFieldsPresent() []string {
	return presentFieldNames(t.repositoryFields())
}

func (t VillageCollectiveTranscript) repositoryFieldsPresent() []string {
	return presentFieldNames(t.repositoryFields())
}

func (p VillagePendingShare) repositoryFieldsPresent() []string {
	return presentFieldNames(p.repositoryFields())
}

// VillageWithheldRepositoryFields returns, per holder, the JSON names of the
// repository fields Validate refuses beside an anonymous owner. A withheld
// field is null or absent; an empty string is present and is refused too.
func VillageWithheldRepositoryFields() map[string][]string {
	return map[string][]string{
		"VillageTranscript":           fieldNames(VillageTranscript{}.repositoryFields()),
		"VillageCollectiveTranscript": fieldNames(VillageCollectiveTranscript{}.repositoryFields()),
		"VillagePendingShare":         fieldNames(VillagePendingShare{}.repositoryFields()),
		"PullTranscriptInfo":          fieldNames(PullTranscriptInfo{}.repositoryFields()),
	}
}

func fieldNames(fields map[string]bool) []string {
	names := make([]string, 0, len(fields))
	for name := range fields {
		names = append(names, name)
	}
	sort.Strings(names)
	return names
}

func presentFieldNames(fields map[string]bool) []string {
	var present []string
	for name, set := range fields {
		if set {
			present = append(present, name)
		}
	}
	sort.Strings(present)
	return present
}

// validateAnonymousRepository refuses repository fields beside an owner who
// is not shown: a remote, label, project name, hash, or branch identifies the
// owner's repository and, for a personal repository, the owner.
func validateAnonymousRepository(owner VillagePublicOwner, present []string, at string) error {
	if err := owner.Validate(); err != nil {
		return err
	}
	if !owner.IsProfile() && len(present) > 0 {
		return fmt.Errorf("Village owner validation failed at %s: %v identify the repository of an anonymous owner; the viewer could find who it is; withhold every repository field (null, or omitted on the pull envelope) when the owner is anonymous", at, present)
	}
	return nil
}

// Validate checks the owner and that an anonymous owner's repository fields
// are null.
func (t VillageCollectiveTranscript) Validate() error {
	return validateAnonymousRepository(t.Owner, t.repositoryFieldsPresent(), "schema.VillageCollectiveTranscript.Validate")
}

// Validate checks the submitter and that an anonymous submitter's repository
// fields are null.
func (p VillagePendingShare) Validate() error {
	return validateAnonymousRepository(p.Owner, p.repositoryFieldsPresent(), "schema.VillagePendingShare.Validate")
}

// validateVillageOwnerOrganizations refuses organizations beside an owner who
// is not shown: an organization login can identify the person.
func validateVillageOwnerOrganizations(owner VillagePublicOwner, organizations int, at string) error {
	if err := owner.Validate(); err != nil {
		return err
	}
	if !owner.IsProfile() && organizations > 0 {
		return fmt.Errorf("Village owner validation failed at %s: an anonymous owner lists organizations; an organization login can identify the person; emit an empty owner_orgs for an anonymous owner", at)
	}
	return nil
}

func validateVillageCollectivePeople(members, pending []VillageCollectiveMember, contributors []VillageCollectiveContributor, at string) error {
	for _, roster := range [][]VillageCollectiveMember{members, pending} {
		for _, member := range roster {
			if err := member.Member.Validate(); err != nil {
				return err
			}
			if !member.Member.IsProfile() && len(member.GithubOrgs) > 0 {
				return fmt.Errorf("Village collective validation failed at %s: an anonymous member lists organizations; an organization login can identify the person; emit empty github_orgs for an anonymous member", at)
			}
		}
	}
	for _, contributor := range contributors {
		if err := contributor.Contributor.Validate(); err != nil {
			return err
		}
	}
	return nil
}

type VillageGroupedContributableResponse struct {
	GroupID        VillageUUID               `json:"group_id"`
	TranscriptList VillageSessionListPayload `json:"transcriptList"`
}

// VillageDeprecatedGroupedContributableResponse preserves the released grouped
// envelope on GET /api/v1/groups/{id}/contributable during the alias window.
//
// Deprecated: use VillageGroupedContributableResponse on the collectives route.
type VillageDeprecatedGroupedContributableResponse struct {
	GroupID        VillageUUID               `json:"groupId"`
	TranscriptList VillageSessionListPayload `json:"transcriptList"`
}

func (r VillageDeprecatedGroupedContributableResponse) Validate() error {
	return (VillageGroupedContributableResponse{GroupID: r.GroupID, TranscriptList: r.TranscriptList}).Validate()
}

func (r VillageGroupedContributableResponse) Validate() error {
	if r.GroupID == "" {
		return fmt.Errorf("Village grouped contribution validation failed at schema.VillageGroupedContributableResponse.Validate: groupId is empty; the selected collective cannot be identified; emit the requested collective ID")
	}
	return r.TranscriptList.Validate()
}

type VillageShareEvent struct {
	EventNum       int32                  `json:"event_num"`
	Status         VillageShareStatus     `json:"status"`
	RecordedAt     time.Time              `json:"recorded_at"`
	DecidedAt      *time.Time             `json:"decided_at"`
	DecidedByActor VillageShareEventActor `json:"decided_by_actor"`
}

type VillageCollectiveSubmission struct {
	TranscriptID TranscriptID       `json:"transcript_id"`
	GroupID      VillageUUID        `json:"group_id"`
	Title        *string            `json:"title"`
	EventNum     int32              `json:"event_num"`
	Status       VillageShareStatus `json:"status"`
	RecordedAt   time.Time          `json:"recorded_at"`
}

type VillageLinkRepositoryRequest struct {
	Owner string `json:"owner"`
	Name  string `json:"name"`
	// InstallationID is the GitHub App installation that grants the App access
	// to the repository. It is OPTIONAL: Village resolves the installation from
	// the repository using the App's own credentials, so a caller that does not
	// already know the id (for example a repository chosen from a picker) omits
	// it. Supplying it is still accepted and is used as given.
	InstallationID *int64 `json:"installation_id,omitempty"`
}

// VillageLinkedRepository is one repository linked to a collective. LinkedBy
// is the person who linked it as this viewer may see them, resolved by the
// server per viewer.
type VillageLinkedRepository struct {
	ID             VillageUUID        `json:"id"`
	GroupID        VillageUUID        `json:"group_id"`
	Owner          string             `json:"owner"`
	Name           string             `json:"name"`
	InstallationID int64              `json:"installation_id"`
	IsPrivate      bool               `json:"is_private"`
	LinkedBy       VillagePublicOwner `json:"linked_by"`
	LastSyncedAt   *time.Time         `json:"last_synced_at"`
	CreatedAt      *time.Time         `json:"created_at"`
}

type VillageLinkedRepositoriesResponse struct {
	Repositories []VillageLinkedRepository `json:"repositories" nullable:"false"`
}

// VillageAvailableRepository is one repository the App can offer a collective,
// used to populate the repository picker before a link is created.
// PublisherCount counts the distinct members who shared a transcript from this
// repository with this collective; transcripts not shared with it are not
// counted.
type VillageAvailableRepository struct {
	Owner          string `json:"owner"`
	Name           string `json:"name"`
	IsPrivate      bool   `json:"is_private"`
	PublisherCount int32  `json:"publisher_count" minimum:"0"`
}

type VillageAvailableRepositoriesResponse struct {
	Repositories []VillageAvailableRepository `json:"repositories" nullable:"false"`
}

type VillageRepositoryCommit struct {
	SHA         string     `json:"sha"`
	Message     *string    `json:"message"`
	AuthorName  *string    `json:"author_name"`
	AuthorEmail *string    `json:"author_email"`
	AuthoredAt  *time.Time `json:"authored_at"`
	CommittedAt *time.Time `json:"committed_at"`
}

type VillageRepositoryCommitsResponse struct {
	Owner       string                    `json:"owner"`
	Name        string                    `json:"name"`
	Refreshed   bool                      `json:"refreshed"`
	LastSynced  *time.Time                `json:"last_synced"`
	CommitCount int                       `json:"commit_count"`
	Commits     []VillageRepositoryCommit `json:"commits" nullable:"false"`
}
