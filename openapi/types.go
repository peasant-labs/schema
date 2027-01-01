package openapi

import (
	"fmt"
	"reflect"
	"strings"

	schema "github.com/peasant-labs/schema"
	jsonschema "github.com/swaggest/jsonschema-go"
	"github.com/swaggest/openapi-go/openapi31"
)

// TypeCatalogEntry is one canonical public Go contract type registered in the
// language-neutral Types document. It is the production source of truth used by
// both OpenAPI generation and the TypeScript facade generator.
type TypeCatalogEntry struct {
	Name  string
	Value interface{}
}

// TypeCatalogEntries returns the complete public wire/domain catalog. Test-only
// fixture structs and registry/service interfaces deliberately do not belong to
// this language-neutral contract surface.
func TypeCatalogEntries() []TypeCatalogEntry {
	return []TypeCatalogEntry{
		{"VillageAttestationType", new(schema.VillageAttestationType)},
		{"VillageDiscoverabilityRequest", new(schema.VillageDiscoverabilityRequest)},
		{"VillageUsernameRequest", new(schema.VillageUsernameRequest)},
		{"VillageCreateAPIKeyRequest", new(schema.VillageCreateAPIKeyRequest)},
		{"VillageCreatedAPIKey", new(schema.VillageCreatedAPIKey)},
		{"VillageAPIKey", new(schema.VillageAPIKey)},
		{"VillageOrganizationVisibilityRequest", new(schema.VillageOrganizationVisibilityRequest)},
		{"VillageOrganizationVisibilityResponse", new(schema.VillageOrganizationVisibilityResponse)},
		{"VillageOrganizationSearchResult", new(schema.VillageOrganizationSearchResult)},
		{"VillageOrganizationSearchResponse", new(schema.VillageOrganizationSearchResponse)},
		{"VillageTagUsage", new(schema.VillageTagUsage)},
		{"VillageResolvedProject", new(schema.VillageResolvedProject)},
		{"VillageProjectCollective", new(schema.VillageProjectCollective)},
		{"VillageUserProjectResponse", new(schema.VillageUserProjectResponse)},
		{"VillageProjectDisplayNameRequest", new(schema.VillageProjectDisplayNameRequest)},
		{"VillageCreateAttestationRequest", new(schema.VillageCreateAttestationRequest)},
		{"VillageManualAnnotationRequest", new(schema.VillageManualAnnotationRequest)},
		{"VillageTranscriptAnnotationsResponse", new(schema.VillageTranscriptAnnotationsResponse)},
		{"VillageTranscriptCommit", new(schema.VillageTranscriptCommit)},
		{"VillageTranscriptCommitsResponse", new(schema.VillageTranscriptCommitsResponse)},
		{"VillageHealthResponse", new(schema.VillageHealthResponse)},

		{"VillageOrganizationCollective", new(schema.VillageOrganizationCollective)}, {"VillageOrganizationCollectivesResponse", new(schema.VillageOrganizationCollectivesResponse)},
		{"CollectiveObservationScope", new(schema.CollectiveObservationScope)}, {"CollectiveObservationReason", new(schema.CollectiveObservationReason)}, {"CollectiveObservationState", new(schema.CollectiveObservationState)}, {"CollectiveObservation", new(schema.CollectiveObservation)},
		{"CollectiveOperation", new(schema.CollectiveOperation)}, {"OperationIssueCode", new(schema.OperationIssueCode)}, {"OperationIssue", new(schema.OperationIssue)},
		{"LocalContributionEvidenceKind", new(schema.LocalContributionEvidenceKind)}, {"ContributionTraversalRevision", new(schema.ContributionTraversalRevision)}, {"CollectiveEvidenceCoverage", new(schema.CollectiveEvidenceCoverage)},
		{"LocalConfirmedContributionOutcome", new(schema.LocalConfirmedContributionOutcome)}, {"LocalConfirmedContributionReceipt", new(schema.LocalConfirmedContributionReceipt)}, {"LocalOperationDiagnosticOutcome", new(schema.LocalOperationDiagnosticOutcome)}, {"LocalOperationDiagnostic", new(schema.LocalOperationDiagnostic)},
		{"PullAssociationMetadataState", new(schema.PullAssociationMetadataState)}, {"PullAssociationMetadataResult", new(schema.PullAssociationMetadataResult)},
		{"CollectiveFetchDomain", new(schema.CollectiveFetchDomain)}, {"CollectiveFetchState", new(schema.CollectiveFetchState)}, {"CollectiveFetchCommit", new(schema.CollectiveFetchCommit)}, {"CollectiveFetchOutcome", new(schema.CollectiveFetchOutcome)}, {"CollectiveObservationSource", new(schema.CollectiveObservationSource)}, {"CollectiveSourceOutcome", new(schema.CollectiveSourceOutcome)},
		{"CollectiveFetchSourceResult", new(schema.CollectiveFetchSourceResult)}, {"CollectiveFetchAssociationScopeResult", new(schema.CollectiveFetchAssociationScopeResult)}, {"CollectiveFetchAssociationResults", new(schema.CollectiveFetchAssociationResults)}, {"CollectiveFetchDomainResult", new(schema.CollectiveFetchDomainResult)}, {"CollectiveFetchReport", new(schema.CollectiveFetchReport)},
		{"CollectiveFetchDomainSummary", new(schema.CollectiveFetchDomainSummary)}, {"CollectiveFetchSummary", new(schema.CollectiveFetchSummary)}, {"CollectiveObservationResponse", new(schema.CollectiveObservationResponse)}, {"LocalContributionHistoryResponse", new(schema.LocalContributionHistoryResponse)}, {"LocalContributionTraversalConflict", new(schema.LocalContributionTraversalConflict)},
		{"LocalRemoteContributionAttempt", new(schema.LocalRemoteContributionAttempt)},
		{"PageSize", new(schema.PageSize)},
		{"LocalSyncPublicationFilter", new(schema.LocalSyncPublicationFilter)},
		{"LocalSyncSessionRow", new(schema.LocalSyncSessionRow)},
		{"LocalSyncSessionTotals", new(schema.LocalSyncSessionTotals)},
		{"LocalSyncSessionPage", new(schema.LocalSyncSessionPage)},
		{"LocalSessionPage", new(schema.LocalSessionPage)},
		{"LocalSyncProjectOption", new(schema.LocalSyncProjectOption)},
		{"LocalSyncProjectOptions", new(schema.LocalSyncProjectOptions)},
		{"ActivityEdge", new(schema.ActivityEdge)}, {"AnnotationAxis", new(schema.AnnotationAxis)},
		{"AnnotationDatatype", new(schema.AnnotationDatatype)}, {"AnnotationEntryTarget", new(schema.AnnotationEntryTarget)},
		{"AnnotationManifestResponse", new(schema.AnnotationManifestResponse)}, {"AnnotationPushItem", new(schema.AnnotationPushItem)},
		{"AnnotationPushRequest", new(schema.AnnotationPushRequest)}, {"AnnotationPushResponse", new(schema.AnnotationPushResponse)},
		{"AnnotationPushResult", new(schema.AnnotationPushResult)}, {"AnnotationPushStatus", new(schema.AnnotationPushStatus)},
		{"AnnotationStatus", new(schema.AnnotationStatus)}, {"AnnotationSummary", new(schema.AnnotationSummary)},
		{"LocalAnnotationRow", new(schema.LocalAnnotationRow)},
		{"AnnotationTypeSummary", new(schema.AnnotationTypeSummary)}, {"AnnotationsPayload", new(schema.AnnotationsPayload)},
		{"AnnotatorKind", new(schema.AnnotatorKind)},
		{"AnnotatorSummary", new(schema.AnnotatorSummary)}, {"AssociationConclusion", new(schema.AssociationConclusion)},
		{"AssociationEvidenceKind", new(schema.AssociationEvidenceKind)}, {"AssociationEvidenceObservation", new(schema.AssociationEvidenceObservation)},
		{"AssociationID", new(schema.AssociationID)}, {"BatchCreateAnnotationsErrorResponse", new(schema.BatchCreateAnnotationsErrorResponse)},
		{"BatchCreateAnnotationsRequest", new(schema.BatchCreateAnnotationsRequest)}, {"BatchCreateAnnotationsResponse", new(schema.BatchCreateAnnotationsResponse)},
		{"BuiltinCommand", new(schema.BuiltinCommand)}, {"ChangeBinding", new(schema.ChangeBinding)},
		{"ChangeDetailPayload", new(schema.ChangeDetailPayload)}, {"ChangeDiffPayload", new(schema.ChangeDiffPayload)},
		{"ChangeSession", new(schema.ChangeSession)}, {"ChangeSummary", new(schema.ChangeSummary)},
		{"ChannelSubscription", new(schema.ChannelSubscription)}, {"ChannelTopic", new(schema.ChannelTopic)},
		{"ChildSessionRef", new(schema.ChildSessionRef)}, {"ChildSessionSummary", new(schema.ChildSessionSummary)}, {"ChildSessionPage", new(schema.ChildSessionPage)}, {"CLILoginQuery", new(schema.CLILoginQuery)},
		{"ClientMessage", new(schema.ClientMessage)},
		{"CommandInvocation", new(schema.CommandInvocation)},
		{"CommitInfo", new(schema.CommitInfo)},
		{"CommitRef", new(schema.CommitRef)}, {"Confidence", new(schema.Confidence)},
		{"ContentCapability", new(schema.ContentCapability)}, {"ContentKind", new(schema.ContentKind)},
		{"ContractVersion", new(schema.ContractVersion)}, {"CreateAnnotationRequest", new(schema.CreateAnnotationRequest)},
		{"CreateAnnotationResponse", new(schema.CreateAnnotationResponse)}, {"DashboardPayload", new(schema.DashboardPayload)},
		{"DayStats", new(schema.DayStats)}, {"DecayLevel", new(schema.DecayLevel)},
		{"DiagnosticEntry", new(schema.DiagnosticEntry)}, {"DiagnosticsInfo", new(schema.DiagnosticsInfo)},
		{"DiffHunk", new(schema.DiffHunk)}, {"DiffLine", new(schema.DiffLine)}, {"DiffLineKind", new(schema.DiffLineKind)},
		{"DigestItemKind", new(schema.DigestItemKind)},
		{"EdgeViolation", new(schema.EdgeViolation)}, {"EdgeViolationKind", new(schema.EdgeViolationKind)},
		{"EntryType", new(schema.EntryType)}, {"ExchangeCodeRequest", new(schema.ExchangeCodeRequest)},
		{"ExchangeCodeResponse", new(schema.ExchangeCodeResponse)}, {"FamiliarityPayload", new(schema.FamiliarityPayload)},
		{"FileChange", new(schema.FileChange)}, {"FileChangeStatus", new(schema.FileChangeStatus)},
		{"FileFamiliarity", new(schema.FileFamiliarity)}, {"FrictionCluster", new(schema.FrictionCluster)},
		{"GitContext", new(schema.GitContext)}, {"Harness", new(schema.Harness)},
		{"HealthResponse", new(schema.HealthResponse)}, {"HostSlug", new(schema.HostSlug)},
		{"InsightClassification", new(schema.InsightClassification)}, {"InsightEvidence", new(schema.InsightEvidence)},
		{"InsightKind", new(schema.InsightKind)}, {"InsightProvenance", new(schema.InsightProvenance)},
		{"InteractionType", new(schema.InteractionType)}, {"License", new(schema.License)},
		{"MapEdge", new(schema.MapEdge)}, {"MapGraphPayload", new(schema.MapGraphPayload)},
		{"MapNode", new(schema.MapNode)}, {"MapNodeDetailPayload", new(schema.MapNodeDetailPayload)},
		{"MapNodeKind", new(schema.MapNodeKind)}, {"MapSlice", new(schema.MapSlice)},
		{"MessageType", new(schema.MessageType)}, {"MockConfigResponse", new(schema.MockConfigResponse)},
		{"UsageScope", new(schema.UsageScope)}, {"UsageCompleteness", new(schema.UsageCompleteness)}, {"UsageOwnerID", new(schema.UsageOwnerID)}, {"RecordedCostAmount", new(schema.RecordedCostAmount)}, {"TokenUsageDetail", new(schema.TokenUsageDetail)}, {"RecordedCostDetail", new(schema.RecordedCostDetail)}, {"UsageDetail", new(schema.UsageDetail)},
		{"NativeMetadataKind", new(schema.NativeMetadataKind)}, {"NativeMetadataSourceType", new(schema.NativeMetadataSourceType)}, {"NativePiMessageRole", new(schema.NativePiMessageRole)}, {"NativeSourceRef", new(schema.NativeSourceRef)}, {"NativeAttachmentRef", new(schema.NativeAttachmentRef)}, {"NativeMetadataRecord", new(schema.NativeMetadataRecord)},
		{"ClaudeCodeCompactionTrigger", new(schema.ClaudeCodeCompactionTrigger)}, {"ClaudeCodeCompactionDetails", new(schema.ClaudeCodeCompactionDetails)},
		{"ModelID", new(schema.ModelID)}, {"ModelInfo", new(schema.ModelInfo)}, {"ObservedModelID", new(schema.ObservedModelID)},
		{"ThinkingLevel", new(schema.ThinkingLevel)}, {"ThinkingLevelRaw", new(schema.ThinkingLevelRaw)}, {"ThinkingLevelChange", new(schema.ThinkingLevelChange)},
		{"ProjectContext", new(schema.ProjectContext)}, {"ProjectHash", new(schema.ProjectHash)},
		{"CanonicalPublishGitContext", new(schema.CanonicalPublishGitContext)}, {"CanonicalPublishReplacement", new(schema.CanonicalPublishReplacement)},
		{"AuthoritativeSessionIdentity", new(schema.AuthoritativeSessionIdentity)}, {"AuthoritativeModelInfo", new(schema.AuthoritativeModelInfo)},
		{"AuthoritativeTimestampInfo", new(schema.AuthoritativeTimestampInfo)}, {"AuthoritativeSourceInfo", new(schema.AuthoritativeSourceInfo)},
		{"AuthoritativeCommitInfo", new(schema.AuthoritativeCommitInfo)}, {"AuthoritativeGitContext", new(schema.AuthoritativeGitContext)},
		{"AuthoritativeProjectContext", new(schema.AuthoritativeProjectContext)}, {"AuthoritativeSessionStats", new(schema.AuthoritativeSessionStats)},
		{"AuthoritativeQualityMetrics", new(schema.AuthoritativeQualityMetrics)}, {"AuthoritativeSessionEntry", new(schema.AuthoritativeSessionEntry)},
		{"AuthoritativeSubagentRef", new(schema.AuthoritativeSubagentRef)}, {"AuthoritativeDiagnosticEntry", new(schema.AuthoritativeDiagnosticEntry)}, {"AuthoritativeDiagnosticsInfo", new(schema.AuthoritativeDiagnosticsInfo)},
		{"AuthoritativePublishRequest", new(schema.AuthoritativePublishRequest)}, {"AuthoritativeClientInfo", new(schema.AuthoritativeClientInfo)},
		{"ScryVerdict", new(schema.ScryVerdict)}, {"ScryCheckRequest", new(schema.ScryCheckRequest)}, {"ScryTranscriptRecord", new(schema.ScryTranscriptRecord)}, {"ScryCheckResponse", new(schema.ScryCheckResponse)}, {"ScryHealthResponse", new(schema.ScryHealthResponse)},
		{"VillageTranscriptIntegrity", new(schema.VillageTranscriptIntegrity)},
		{"CanonicalPublishOperation", new(schema.CanonicalPublishOperation)}, {"PublishLicenseOperation", new(schema.PublishLicenseOperation)},
		{"PublishAssociationOperation", new(schema.PublishAssociationOperation)}, {"PublishOperationKind", new(schema.PublishOperationKind)},
		{"VisibilityIntent", new(schema.VisibilityIntent)}, {"TranscriptContentHash", new(schema.TranscriptContentHash)},
		{"PublishRequestFingerprint", new(schema.PublishRequestFingerprint)}, {"PublishAppliedState", new(schema.PublishAppliedState)},
		{"PublishNormalizedValues", new(schema.PublishNormalizedValues)},
		{"AuthoritativePublishResponse", new(schema.AuthoritativePublishResponse)},
		{"ProjectResolutionPayload", new(schema.ProjectResolutionPayload)},
		{"ProjectSummariesPayload", new(schema.ProjectSummariesPayload)}, {"ProjectSummary", new(schema.ProjectSummary)},
		{"ProjectTasksPayload", new(schema.ProjectTasksPayload)},
		{"PromptDigest", new(schema.PromptDigest)},
		{"PromptDigestHeader", new(schema.PromptDigestHeader)},
		{"PromptDigestItem", new(schema.PromptDigestItem)},
		{"PromptDigestSkill", new(schema.PromptDigestSkill)},
		{"Provenance", new(schema.Provenance)},
		{"PublishRequest", new(schema.PublishRequest)}, {"PublishResponse", new(schema.PublishResponse)},
		{"PublishedAssociation", new(schema.PublishedAssociation)}, {"PullAnnotation", new(schema.PullAnnotation)}, {"PullListResponse", new(schema.PullListResponse)},
		{"PullSkipGateItem", new(schema.PullSkipGateItem)}, {"PullSkipGateRequest", new(schema.PullSkipGateRequest)},
		{"PullSkipGateResponse", new(schema.PullSkipGateResponse)}, {"PullSkipGateResult", new(schema.PullSkipGateResult)},
		{"PullTranscriptInfo", new(schema.PullTranscriptInfo)}, {"LegacyPullTranscriptInfo", new(schema.LegacyPullTranscriptInfo)}, {"LegacyPullListResponse", new(schema.LegacyPullListResponse)}, {"LegacyPullAnnotation", new(schema.LegacyPullAnnotation)}, {"QualityMetrics", new(schema.QualityMetrics)},
		{"QualityPayload", new(schema.QualityPayload)}, {"QualitySession", new(schema.QualitySession)},
		{"PersonalMedians", new(schema.PersonalMedians)}, {"ProjectAnalytics", new(schema.ProjectAnalytics)}, {"QualityPage", new(schema.QualityPage)},
		{"WeekCount", new(schema.WeekCount)}, {"WeekContributors", new(schema.WeekContributors)}, {"ReturningContributorRate", new(schema.ReturningContributorRate)},
		{"LongestStreak", new(schema.LongestStreak)}, {"WeekNewContributors", new(schema.WeekNewContributors)}, {"SessionToCommitRate", new(schema.SessionToCommitRate)},
		{"WeekAvgDuration", new(schema.WeekAvgDuration)}, {"OutcomeDistribution", new(schema.OutcomeDistribution)}, {"MedianP90", new(schema.MedianP90)},
		{"AnalyticsSessionStats", new(schema.AnalyticsSessionStats)}, {"ContributorBreakdown", new(schema.ContributorBreakdown)},
		{"ReadAttributionState", new(schema.ReadAttributionState)}, {"ReadStateGrade", new(schema.ReadStateGrade)},
		{"RedactionInfo", new(schema.RedactionInfo)}, {"ReviewListPayload", new(schema.ReviewListPayload)},
		{"ReviewSuggestion", new(schema.ReviewSuggestion)}, {"RewriteMethod", new(schema.RewriteMethod)},
		{"RewriteResolution", new(schema.RewriteResolution)}, {"RewrittenCommit", new(schema.RewrittenCommit)},
		{"Role", new(schema.Role)},
		{"ScaleKind", new(schema.ScaleKind)}, {"SchemaVersionResponse", new(schema.SchemaVersionResponse)},
		{"SearchPayload", new(schema.SearchPayload)}, {"SearchResult", new(schema.SearchResult)},
		{"ServerMessage", new(schema.ServerMessage)}, {"SessionAssociation", new(schema.SessionAssociation)},
		{"SessionDetailPayload", new(schema.SessionDetailPayload)},
		{"RetainedUnknownRecord", new(schema.RetainedUnknownRecord)},
		{"InterpretationDiagnostics", new(schema.InterpretationDiagnostics)},
		{"SourceEntryRef", new(schema.SourceEntryRef)}, {"SubmissionRef", new(schema.SubmissionRef)},
		{"PublicRevisionRef", new(schema.PublicRevisionRef)}, {"SessionRelationshipKind", new(schema.SessionRelationshipKind)},
		{"RelationshipTargetState", new(schema.RelationshipTargetState)}, {"EvidenceKind", new(schema.EvidenceKind)},
		{"SessionPurpose", new(schema.SessionPurpose)}, {"ContentOrigin", new(schema.ContentOrigin)},
		{"ActorOrigin", new(schema.ActorOrigin)}, {"DeliveryOrigin", new(schema.DeliveryOrigin)},
		{"ContentOwnership", new(schema.ContentOwnership)}, {"InputModality", new(schema.InputModality)},
		{"PublicSourceAnchorKind", new(schema.PublicSourceAnchorKind)}, {"EarlierHistoryState", new(schema.EarlierHistoryState)},
		{"PublicSourceAnchor", new(schema.PublicSourceAnchor)}, {"SessionRelationship", new(schema.SessionRelationship)},
		{"ContentProvenance", new(schema.ContentProvenance)}, {"EarlierHistorySection", new(schema.EarlierHistorySection)},
		{"RelationshipNavigationStatus", new(schema.RelationshipNavigationStatus)}, {"SessionRelationshipNavigation", new(schema.SessionRelationshipNavigation)},
		{"SessionListItemKind", new(schema.SessionListItemKind)}, {"HelperGroupSummary", new(schema.HelperGroupSummary)},
		{"HelperContextSummary", new(schema.HelperContextSummary)}, {"SessionDetailReadPayload", new(schema.SessionDetailReadPayload)},
		{"SessionDetailHeader", new(schema.SessionDetailHeader)}, {"SessionDetailHeaderPayload", new(schema.SessionDetailHeaderPayload)},
		{"TranscriptSegmentDirectory", new(schema.TranscriptSegmentDirectory)}, {"TranscriptSegmentRef", new(schema.TranscriptSegmentRef)},
		{"ConversationTurnSpan", new(schema.ConversationTurnSpan)},
		{"TranscriptSegment", new(schema.TranscriptSegment)}, {"TranscriptTurn", new(schema.TranscriptTurn)},
		{"TranscriptWindow", new(schema.TranscriptWindow)},
		{"TranscriptReadTransportKind", new(schema.TranscriptReadTransportKind)},
		{"TranscriptReadTransport", new(schema.TranscriptReadTransport)},
		{"TranscriptRecordedIndexState", new(schema.TranscriptRecordedIndexState)},
		{"TranscriptReadValidation", new(schema.TranscriptReadValidation)},
		{"TranscriptNativePresence", new(schema.TranscriptNativePresence)},
		{"TranscriptUsagePresence", new(schema.TranscriptUsagePresence)},
		{"TranscriptReadContext", new(schema.TranscriptReadContext)},
		{"TranscriptSegmentPartitionKind", new(schema.TranscriptSegmentPartitionKind)},
		{"TranscriptSegmentPartition", new(schema.TranscriptSegmentPartition)},
		{"TranscriptHistorySection", new(schema.TranscriptHistorySection)},
		{"PositionedSegmentRef", new(schema.PositionedSegmentRef)},
		{"TranscriptSegmentRow", new(schema.TranscriptSegmentRow)},
		{"PositionedDirectory", new(schema.PositionedDirectory)},
		{"PositionedSegment", new(schema.PositionedSegment)},
		{"PositionedWindow", new(schema.PositionedWindow)},
		{"TurnOutlineSubagentStub", new(schema.TurnOutlineSubagentStub)},
		{"TurnOutlineRow", new(schema.TurnOutlineRow)},
		{"TranscriptPageOutline", new(schema.TranscriptPageOutline)},
		{"TranscriptEntryReferenceKind", new(schema.TranscriptEntryReferenceKind)},
		{"TranscriptEntryLocateRequest", new(schema.TranscriptEntryLocateRequest)},
		{"TranscriptEntryMatch", new(schema.TranscriptEntryMatch)},
		{"TranscriptFlaggedTurn", new(schema.TranscriptFlaggedTurn)},
		{"TranscriptServedTurn", new(schema.TranscriptServedTurn)},
		{"TranscriptSessionHeader", new(schema.TranscriptSessionHeader)},
		{"TranscriptContentHeader", new(schema.TranscriptContentHeader)},
		{"TranscriptRetainedState", new(schema.TranscriptRetainedState)},
		{"TranscriptViewerProjection", new(schema.TranscriptViewerProjection)},
		{"SessionTeammate", new(schema.SessionTeammate)}, {"SessionTeammateEvidence", new(schema.SessionTeammateEvidence)},
		{"LocalOwner", new(schema.LocalOwner)}, {"LocalClaimSource", new(schema.LocalClaimSource)},
		{"LocalClaimEntry", new(schema.LocalClaimEntry)},
		{"LocalOwnerClaimRequest", new(schema.LocalOwnerClaimRequest)}, {"LocalOwnerClaimResult", new(schema.LocalOwnerClaimResult)},
		{"LocalOwnerPromptState", new(schema.LocalOwnerPromptState)}, {"LocalOwnerClaimPrompt", new(schema.LocalOwnerClaimPrompt)},
		{"LocalOwnerStatus", new(schema.LocalOwnerStatus)},
		{"LocalOwnerOwnership", new(schema.LocalOwnerOwnership)}, {"LocalOwnerOwnershipCounts", new(schema.LocalOwnerOwnershipCounts)},
		{"LocalArtifactIdentityKind", new(schema.LocalArtifactIdentityKind)}, {"LocalArtifactIdentity", new(schema.LocalArtifactIdentity)},
		{"LocalSyncSummary", new(schema.LocalSyncSummary)}, {"LocalSyncSessionsPayload", new(schema.LocalSyncSessionsPayload)},
		{"LocalSessionRow", new(schema.LocalSessionRow)}, {"LocalSessionListItem", new(schema.LocalSessionListItem)},
		{"LocalSessionListPayload", new(schema.LocalSessionListPayload)}, {"LocalHelperMembersPayload", new(schema.LocalHelperMembersPayload)},
		{"SessionCommitsResponse", new(schema.SessionCommitsResponse)},
		{"SessionEntry", new(schema.SessionEntry)}, {"SessionID", new(schema.SessionID)},
		{"SessionIdentity", new(schema.SessionIdentity)}, {"SessionInsight", new(schema.SessionInsight)},
		{"SessionOrigin", new(schema.SessionOrigin)},
		{"SessionOutcome", new(schema.SessionOutcome)},
		{"UnverifiedPullRequestSource", new(schema.UnverifiedPullRequestSource)}, {"UnverifiedPullRequest", new(schema.UnverifiedPullRequest)}, {"SessionPullRequest", new(schema.SessionPullRequest)}, {"SessionPullRequestsResponse", new(schema.SessionPullRequestsResponse)},
		{"SessionScorecard", new(schema.SessionScorecard)}, {"SessionStats", new(schema.SessionStats)},
		{"SessionSummary", new(schema.SessionSummary)}, {"SessionsPayload", new(schema.SessionsPayload)},
		{"ShutdownResponse", new(schema.ShutdownResponse)}, {"SourceFormat", new(schema.SourceFormat)},
		{"SourceInfo", new(schema.SourceInfo)},
		{"StopReason", new(schema.StopReason)}, {"SubagentRef", new(schema.SubagentRef)},
		{"TargetKind", new(schema.TargetKind)}, {"TaskSummary", new(schema.TaskSummary)},
		{"TaxonomyFamilyNode", new(schema.TaxonomyFamilyNode)}, {"TaxonomyNode", new(schema.TaxonomyNode)},
		{"TimestampInfo", new(schema.TimestampInfo)}, {"ToolCallDetail", new(schema.ToolCallDetail)},
		{"ToolCallKind", new(schema.ToolCallKind)}, {"TranscriptContent", new(schema.TranscriptContent)},
		{"TranscriptID", new(schema.TranscriptID)},
		{"TranscriptUpdateLicense", new(schema.TranscriptUpdateLicense)},
		{"TranscriptUpdateRequest", new(schema.TranscriptUpdateRequest)},
		{"TranscriptUpdateVisibility", new(schema.TranscriptUpdateVisibility)},
		{"OwnerUpdateLicenseIntent", new(schema.OwnerUpdateLicenseIntent)},
		{"OwnerTranscriptUpdateRequest", new(schema.OwnerTranscriptUpdateRequest)},
		{"OwnerTranscriptUpdateResponse", new(schema.OwnerTranscriptUpdateResponse)},
		{"TrendsPayload", new(schema.TrendsPayload)},
		{"UICapabilitiesResponse", new(schema.UICapabilitiesResponse)},
		{"VillageAssignableCollectiveRole", new(schema.VillageAssignableCollectiveRole)},
		{"VillageAvailableRepositoriesResponse", new(schema.VillageAvailableRepositoriesResponse)}, {"VillageAvailableRepository", new(schema.VillageAvailableRepository)},
		{"VillageBatchReviewRequest", new(schema.VillageBatchReviewRequest)}, {"VillageBatchReviewResponse", new(schema.VillageBatchReviewResponse)},
		{"VillageBatchShareEntry", new(schema.VillageBatchShareEntry)}, {"VillageBatchShareRequest", new(schema.VillageBatchShareRequest)},
		{"VillageBatchShareResponse", new(schema.VillageBatchShareResponse)}, {"VillageCollectiveSearchResponse", new(schema.VillageCollectiveSearchResponse)},
		{"VillageCollectiveSearchResult", new(schema.VillageCollectiveSearchResult)}, {"VillageCollectiveSubmission", new(schema.VillageCollectiveSubmission)},
		{"VillageContributableResponse", new(schema.VillageContributableResponse)}, {"VillageContributableTranscript", new(schema.VillageContributableTranscript)},
		{"VillageContributedCollective", new(schema.VillageContributedCollective)}, {"VillageContributedCollectivesResponse", new(schema.VillageContributedCollectivesResponse)},
		{"VillageContributableView", new(schema.VillageContributableView)},
		{"VillageContributionErrorCode", new(schema.VillageContributionErrorCode)}, {"VillageContributionErrorDetail", new(schema.VillageContributionErrorDetail)},
		{"VillageContributionErrorResponse", new(schema.VillageContributionErrorResponse)},
		{"VillageContributionFamilyMember", new(schema.VillageContributionFamilyMember)}, {"VillageContributionPageItem", new(schema.VillageContributionPageItem)},
		{"VillageContributionPageResponse", new(schema.VillageContributionPageResponse)}, {"VillageContributionProjectPage", new(schema.VillageContributionProjectPage)},
		{"VillageContributionProjectSummary", new(schema.VillageContributionProjectSummary)}, {"VillageContributionProviderFacet", new(schema.VillageContributionProviderFacet)},
		{"VillageContributionSnapshotRecord", new(schema.VillageContributionSnapshotRecord)}, {"VillageContributionSnapshotResponse", new(schema.VillageContributionSnapshotResponse)},
		{"VillageBatchShareSelectionRequest", new(schema.VillageBatchShareSelectionRequest)},
		{"VillageContributionStatus", new(schema.VillageContributionStatus)}, {"VillageCreateCollectiveRequest", new(schema.VillageCreateCollectiveRequest)},
		{"VillageErrorResponse", new(schema.VillageErrorResponse)},
		{"VillageGitHubWebhookPayload", new(schema.VillageGitHubWebhookPayload)},
		{"VillageCollective", new(schema.VillageCollective)},
		{"VillageCollectiveAcceptanceMode", new(schema.VillageCollectiveAcceptanceMode)}, {"VillageCollectiveContributor", new(schema.VillageCollectiveContributor)},
		{"VillageCollectiveDataAccess", new(schema.VillageCollectiveDataAccess)}, {"VillageCollectiveDetailResponse", new(schema.VillageCollectiveDetailResponse)},
		{"VillageCollectiveDetailRecord", new(schema.VillageCollectiveDetailRecord)},
		{"VillageCollectiveMember", new(schema.VillageCollectiveMember)}, {"VillageCollectiveMemberRoleRequest", new(schema.VillageCollectiveMemberRoleRequest)},
		{"VillageCollectiveMemberUsernameRequest", new(schema.VillageCollectiveMemberUsernameRequest)}, {"VillageCollectiveModelBreakdown", new(schema.VillageCollectiveModelBreakdown)},
		{"VillageCollectiveRole", new(schema.VillageCollectiveRole)}, {"VillageCollectiveStatusRoleResponse", new(schema.VillageCollectiveStatusRoleResponse)},
		{"VillageCollectiveTranscript", new(schema.VillageCollectiveTranscript)}, {"VillageCollectiveTranscriptStats", new(schema.VillageCollectiveTranscriptStats)}, {"VillageCollectiveWeek", new(schema.VillageCollectiveWeek)},
		{"VillageCollectiveViewerRole", new(schema.VillageCollectiveViewerRole)}, {"VillageLinkRepositoryRequest", new(schema.VillageLinkRepositoryRequest)},
		{"VillageLinkedRepositoriesResponse", new(schema.VillageLinkedRepositoriesResponse)}, {"VillageLinkedRepository", new(schema.VillageLinkedRepository)},
		{"VillagePendingShare", new(schema.VillagePendingShare)}, {"VillageProjectNameSource", new(schema.VillageProjectNameSource)},
		{"VillagePromptRequest", new(schema.VillagePromptRequest)}, {"VillagePromptRequestsResponse", new(schema.VillagePromptRequestsResponse)},
		{"VillagePromptsCheckMode", new(schema.VillagePromptsCheckMode)},
		{"VillagePublicCollective", new(schema.VillagePublicCollective)},
		{"VillagePullRequestAttachedTranscript", new(schema.VillagePullRequestAttachedTranscript)}, {"VillagePullRequestAttachment", new(schema.VillagePullRequestAttachment)},
		{"VillagePullRequestAttachmentResponse", new(schema.VillagePullRequestAttachmentResponse)}, {"VillagePullRequestAttachmentState", new(schema.VillagePullRequestAttachmentState)},
		{"VillageRemoveCollectiveMemberResponse", new(schema.VillageRemoveCollectiveMemberResponse)},
		{"VillageRepositoryCommit", new(schema.VillageRepositoryCommit)}, {"VillageRepositoryCommitsResponse", new(schema.VillageRepositoryCommitsResponse)},
		{"VillageReviewDecision", new(schema.VillageReviewDecision)}, {"VillageReviewShareRequest", new(schema.VillageReviewShareRequest)},
		{"VillageReviewShareResponse", new(schema.VillageReviewShareResponse)},
		{"VillageShareEvent", new(schema.VillageShareEvent)}, {"VillageShareEventActor", new(schema.VillageShareEventActor)},
		{"VillageShareStatus", new(schema.VillageShareStatus)}, {"VillageShareTranscriptRequest", new(schema.VillageShareTranscriptRequest)},
		{"VillageStatusResponse", new(schema.VillageStatusResponse)}, {"VillageTranscript", new(schema.VillageTranscript)},
		{"VillageTranscriptMetadataResponse", new(schema.VillageTranscriptMetadataResponse)}, {"VillageTag", new(schema.VillageTag)},
		{"VillageUser", new(schema.VillageUser)}, {"VillagePublicOwner", new(schema.VillagePublicOwner)}, {"VillagePublicOwnerKind", new(schema.VillagePublicOwnerKind)}, {"VillageMetadataUserOrganization", new(schema.VillageMetadataUserOrganization)},
		{"VillageListUserOrganization", new(schema.VillageListUserOrganization)}, {"VillageEnrichedTranscriptShare", new(schema.VillageEnrichedTranscriptShare)},
		{"VillageTranscriptAttestation", new(schema.VillageTranscriptAttestation)}, {"VillageListTranscriptAttestation", new(schema.VillageListTranscriptAttestation)},
		{"VillageTranscriptListRow", new(schema.VillageTranscriptListRow)}, {"VillageTranscriptListResponse", new(schema.VillageTranscriptListResponse)},
		{"VillageSessionRow", new(schema.VillageSessionRow)}, {"VillageSessionListItem", new(schema.VillageSessionListItem)},
		{"VillageSessionListPayload", new(schema.VillageSessionListPayload)}, {"VillageHelperMembersPayload", new(schema.VillageHelperMembersPayload)},
		{"VillageGroupedCollectiveDetailResponse", new(schema.VillageGroupedCollectiveDetailResponse)}, {"VillageGroupedContributableResponse", new(schema.VillageGroupedContributableResponse)},
		{"VillageDeprecatedGroupedContributableResponse", new(schema.VillageDeprecatedGroupedContributableResponse)},
		{"VillageTranscriptCollective", new(schema.VillageTranscriptCollective)}, {"VillageTranscriptCollectivesResponse", new(schema.VillageTranscriptCollectivesResponse)},
		{"VillageTranscriptDeletionPolicy", new(schema.VillageTranscriptDeletionPolicy)}, {"VillageTranscriptShare", new(schema.VillageTranscriptShare)},
		{"VillageTranscriptVisibility", new(schema.VillageTranscriptVisibility)}, {"VillageUpdateCollectiveRequest", new(schema.VillageUpdateCollectiveRequest)},
		{"VillageUpdateUserSettingsRequest", new(schema.VillageUpdateUserSettingsRequest)},
		{"VillageUserCollective", new(schema.VillageUserCollective)}, {"VillageUserCollectiveShare", new(schema.VillageUserCollectiveShare)},
		{"VillageUserSettings", new(schema.VillageUserSettings)},
		{"VillageNotificationEmail", new(schema.VillageNotificationEmail)}, {"VillageSetNotificationEmailRequest", new(schema.VillageSetNotificationEmailRequest)},
		{"VillageVerifyNotificationEmailRequest", new(schema.VillageVerifyNotificationEmailRequest)},
		{"VillageCollectiveInvitationRequest", new(schema.VillageCollectiveInvitationRequest)}, {"VillageCollectiveInvitationSent", new(schema.VillageCollectiveInvitationSent)},
		{"VillageCollectiveInvitationsSentResponse", new(schema.VillageCollectiveInvitationsSentResponse)}, {"VillageInvitedCollective", new(schema.VillageInvitedCollective)},
		{"VillageCollectiveInvitation", new(schema.VillageCollectiveInvitation)}, {"VillageMyInvitationsResponse", new(schema.VillageMyInvitationsResponse)},
		{"VillageUUID", new(schema.VillageUUID)}, {"VillageVisibleCollective", new(schema.VillageVisibleCollective)},
		{"VillagePullRequestRef", new(schema.VillagePullRequestRef)}, {"VillagePullRequestsSummary", new(schema.VillagePullRequestsSummary)},
		{"VillageTranscriptPullRequest", new(schema.VillageTranscriptPullRequest)}, {"VillageTranscriptPullRequestsResponse", new(schema.VillageTranscriptPullRequestsResponse)},
		{"VillageUserStats", new(schema.VillageUserStats)},
		{"VillageTranscriptUploadRequest", new(schema.VillageTranscriptUploadRequest)}, {"VillageTranscriptUpload", new(schema.VillageTranscriptUpload)},
		{"SyncStatus", new(schema.SyncStatus)}, {"SyncHoldReason", new(schema.SyncHoldReason)},
		{"SyncPushCollectives", new(schema.SyncPushCollectives)}, {"SyncPushRequest", new(schema.SyncPushRequest)},
		{"SyncPushSessionStatus", new(schema.SyncPushSessionStatus)}, {"SyncPushStep", new(schema.SyncPushStep)},
		{"SyncPushStepOutcome", new(schema.SyncPushStepOutcome)}, {"SyncPushStepResult", new(schema.SyncPushStepResult)},
		{"SyncPushSessionResult", new(schema.SyncPushSessionResult)}, {"SyncPushResponse", new(schema.SyncPushResponse)},
		{"SyncJobStep", new(schema.SyncJobStep)}, {"SyncJobBytes", new(schema.SyncJobBytes)},
		{"SyncJob", new(schema.SyncJob)}, {"SyncJobsResponse", new(schema.SyncJobsResponse)},
		{"SyncJobErrorCode", new(schema.SyncJobErrorCode)},
		{"RedactionMark", new(schema.RedactionMark)},
		{"PrivacyReviewGroup", new(schema.PrivacyReviewGroup)},
		{"PrivacyReviewChoice", new(schema.PrivacyReviewChoice)},
		{"PrivacyReviewAgentState", new(schema.PrivacyReviewAgentState)},
		{"PrivacyReviewPlace", new(schema.PrivacyReviewPlace)},
		{"PrivacyReviewImage", new(schema.PrivacyReviewImage)},
		{"PrivacyReviewItem", new(schema.PrivacyReviewItem)},
		{"PrivacyReviewSession", new(schema.PrivacyReviewSession)},
		{"PrivacyReviewLoadedFiles", new(schema.PrivacyReviewLoadedFiles)},
		{"PrivacyReviewFile", new(schema.PrivacyReviewFile)},
		{"PrivacyReviewFiles", new(schema.PrivacyReviewFiles)},
		{"PrivacyReview", new(schema.PrivacyReview)},
		{"PrivacyReviewAnswer", new(schema.PrivacyReviewAnswer)},
		{"PrivacyReviewChoicesRequest", new(schema.PrivacyReviewChoicesRequest)},
		{"PrivacyReviewResult", new(schema.PrivacyReviewResult)},
		{"PrivacyReviewAgentRequest", new(schema.PrivacyReviewAgentRequest)},
		{"SyncPushReview", new(schema.SyncPushReview)},
		{"AutoPublishedSession", new(schema.AutoPublishedSession)},
		{"AutoPublishedCheck", new(schema.AutoPublishedCheck)},
		{"AutoPublishedSessionsResponse", new(schema.AutoPublishedSessionsResponse)},
		{"PrivacyReviewErrorCode", new(schema.PrivacyReviewErrorCode)},
		{"SyncAuthResponse", new(schema.SyncAuthResponse)}, {"SyncLoginFailure", new(schema.SyncLoginFailure)}, {"SyncLoginStatus", new(schema.SyncLoginStatus)},
		{"SyncLoginResponse", new(schema.SyncLoginResponse)}, {"SyncLogoutStatus", new(schema.SyncLogoutStatus)},
		{"SyncLogoutResponse", new(schema.SyncLogoutResponse)}, {"SyncRedactionItem", new(schema.SyncRedactionItem)},
		{"SyncRedactionRuleGroup", new(schema.SyncRedactionRuleGroup)}, {"SyncRedactionCategoryGroup", new(schema.SyncRedactionCategoryGroup)},
		{"SyncRedactionsResponse", new(schema.SyncRedactionsResponse)},
		{"SyncRedactionsErrorCode", new(schema.SyncRedactionsErrorCode)},
		{"LocalPublicationState", new(schema.LocalPublicationState)}, {"LocalPublicationAttemptFailure", new(schema.LocalPublicationAttemptFailure)},
		{"LocalPublicationAudienceMember", new(schema.LocalPublicationAudienceMember)}, {"LocalPublication", new(schema.LocalPublication)},
		{"LocalPublicationsResponse", new(schema.LocalPublicationsResponse)},
		{"LocalCollectiveSuggestionReason", new(schema.LocalCollectiveSuggestionReason)}, {"LocalCollectiveSuggestion", new(schema.LocalCollectiveSuggestion)},
		{"LocalVillageCollective", new(schema.LocalVillageCollective)}, {"LocalVillageCollectivesResponse", new(schema.LocalVillageCollectivesResponse)},
		{"LocalSettingKind", new(schema.LocalSettingKind)}, {"LocalSettingValue", new(schema.LocalSettingValue)},
		{"LocalSetting", new(schema.LocalSetting)}, {"LocalSettingUpdateRequest", new(schema.LocalSettingUpdateRequest)},
		{"LocalSettingRefusal", new(schema.LocalSettingRefusal)}, {"LocalSettingsResponse", new(schema.LocalSettingsResponse)},
		{"LocalKickstartScope", new(schema.LocalKickstartScope)}, {"LocalKickstartStopKind", new(schema.LocalKickstartStopKind)},
		{"LocalKickstartFieldKind", new(schema.LocalKickstartFieldKind)}, {"LocalKickstartLineKind", new(schema.LocalKickstartLineKind)},
		{"LocalKickstartNodeKind", new(schema.LocalKickstartNodeKind)}, {"LocalKickstartNodeState", new(schema.LocalKickstartNodeState)},
		{"LocalKickstartScanState", new(schema.LocalKickstartScanState)}, {"LocalKickstartIngestState", new(schema.LocalKickstartIngestState)},
		{"LocalKickstartResolution", new(schema.LocalKickstartResolution)}, {"LocalKickstartNextStep", new(schema.LocalKickstartNextStep)},
		{"LocalKickstartDiffLineType", new(schema.LocalKickstartDiffLineType)}, {"LocalKickstartEventKind", new(schema.LocalKickstartEventKind)},
		{"LocalKickstartCloseReason", new(schema.LocalKickstartCloseReason)}, {"LocalKickstartConnectAnswer", new(schema.LocalKickstartConnectAnswer)},
		{"LocalKickstartStatus", new(schema.LocalKickstartStatus)}, {"LocalKickstartOpenRequest", new(schema.LocalKickstartOpenRequest)},
		{"LocalKickstartGuide", new(schema.LocalKickstartGuide)}, {"LocalKickstartOption", new(schema.LocalKickstartOption)},
		{"LocalKickstartLine", new(schema.LocalKickstartLine)}, {"LocalKickstartSummary", new(schema.LocalKickstartSummary)},
		{"LocalKickstartDiffLine", new(schema.LocalKickstartDiffLine)}, {"LocalKickstartHunk", new(schema.LocalKickstartHunk)},
		{"LocalKickstartDiff", new(schema.LocalKickstartDiff)}, {"LocalKickstartConnect", new(schema.LocalKickstartConnect)},
		{"LocalKickstartField", new(schema.LocalKickstartField)}, {"LocalKickstartStop", new(schema.LocalKickstartStop)},
		{"LocalKickstartConflict", new(schema.LocalKickstartConflict)}, {"LocalKickstartScan", new(schema.LocalKickstartScan)},
		{"LocalKickstartVillage", new(schema.LocalKickstartVillage)}, {"LocalKickstartIngest", new(schema.LocalKickstartIngest)},
		{"LocalKickstartSession", new(schema.LocalKickstartSession)}, {"LocalKickstartNode", new(schema.LocalKickstartNode)},
		{"LocalKickstartTree", new(schema.LocalKickstartTree)}, {"LocalKickstartPreview", new(schema.LocalKickstartPreview)},
		{"LocalKickstartAnswers", new(schema.LocalKickstartAnswers)}, {"LocalKickstartOverwrite", new(schema.LocalKickstartOverwrite)},
		{"LocalKickstartPatchResult", new(schema.LocalKickstartPatchResult)}, {"LocalKickstartCommitted", new(schema.LocalKickstartCommitted)},
		{"LocalKickstartCommitRefusal", new(schema.LocalKickstartCommitRefusal)}, {"LocalKickstartEvent", new(schema.LocalKickstartEvent)},
		{"LocalKickstartPreviewOp", new(schema.LocalKickstartPreviewOp)}, {"LocalKickstartPreviewContinuation", new(schema.LocalKickstartPreviewContinuation)},
		{"LocalKickstartPreviewEventKind", new(schema.LocalKickstartPreviewEventKind)}, {"LocalKickstartPreviewCutReason", new(schema.LocalKickstartPreviewCutReason)}, {"LocalKickstartPreviewCloseReason", new(schema.LocalKickstartPreviewCloseReason)},
		{"LocalKickstartPreviewRequest", new(schema.LocalKickstartPreviewRequest)}, {"LocalKickstartPreviewEvent", new(schema.LocalKickstartPreviewEvent)},
		{"LocalKickstartPreviewDirectory", new(schema.LocalKickstartPreviewDirectory)}, {"LocalKickstartPreviewSegment", new(schema.LocalKickstartPreviewSegment)},
		{"LocalKickstartErrorCode", new(schema.LocalKickstartErrorCode)}, {"LocalKickstartErrorResponse", new(schema.LocalKickstartErrorResponse)},
		{"AutoPublishEvent", new(schema.AutoPublishEvent)}, {"AutoPublishHookStatus", new(schema.AutoPublishHookStatus)},
		{"AutoPublishHookRemedy", new(schema.AutoPublishHookRemedy)}, {"AutoPublishHook", new(schema.AutoPublishHook)},
		{"AutoPublishRepository", new(schema.AutoPublishRepository)}, {"AutoPublishRuleKind", new(schema.AutoPublishRuleKind)}, {"AutoPublishRuleRequest", new(schema.AutoPublishRuleRequest)},
		{"AutoPublishRule", new(schema.AutoPublishRule)}, {"AutoPublishInstallRequest", new(schema.AutoPublishInstallRequest)},
		{"AutoPublishRemovalResponse", new(schema.AutoPublishRemovalResponse)},
		{"TimelineSessionRef", new(schema.TimelineSessionRef)}, {"TurnDetail", new(schema.TurnDetail)},
		{"TurnContentPart", new(schema.TurnContentPart)}, {"TurnPartType", new(schema.TurnPartType)},
		{"ImagePart", new(schema.ImagePart)}, {"ImageMediaType", new(schema.ImageMediaType)}, {"OmittedReason", new(schema.OmittedReason)},
		{"TypeOrigin", new(schema.TypeOrigin)},
		{"UnifiedMetadata", new(schema.UnifiedMetadata)}, {"UnusualSignal", new(schema.UnusualSignal)},
		{"ValueDomain", new(schema.ValueDomain)}, {"ValueDomainKind", new(schema.ValueDomainKind)},
		{"Visibility", new(schema.Visibility)}, {"WalkthroughStep", new(schema.WalkthroughStep)},
		{"WalkthroughTrail", new(schema.WalkthroughTrail)},
	}
}

// BuildTypesSpec builds the comprehensive OpenAPI 3.1 type catalog. It has no
// paths: the named components are the canonical cross-language contract.
func BuildTypesSpec() (*openapi31.Spec, error) {
	r := openapi31.NewReflector()
	registerHarnessSchema(r)
	registerSyncPageName(r)
	r.Spec.Info.
		WithTitle("Peasant Types").
		// Derived from TypesVersion (single source; see package doc).
		WithVersion(TypesVersion).
		WithDescription("Shared domain type catalog for Peasant APIs. No operations; register these " +
			"components for SDK code generation and cross-API type sharing.")

	jsr := r.JSONSchemaReflector()
	directSchemas := make(map[string]map[string]interface{}, len(TypeCatalogEntries()))
	for _, t := range TypeCatalogEntries() {
		var definitionErr error
		s, err := jsr.Reflect(t.Value, jsonschema.CollectDefinitions(
			func(name string, defSchema jsonschema.Schema) {
				// Strip the "Schema" prefix that swaggest derives from the package alias,
				// so transitive types are stored as "Provider", "Role", etc.
				plainName := canonicalTypeName(name)
				sm, smErr := defSchema.ToSchemaOrBool().ToSimpleMap()
				if smErr != nil {
					definitionErr = fmt.Errorf("marshal transitive shared type %s while reflecting %s: %w", plainName, t.Name, smErr)
					return
				}
				r.SpecEns().ComponentsEns().WithSchemasItem(plainName, sm)
			},
		))
		if err != nil {
			return nil, fmt.Errorf("reflect shared type %s: %w", t.Name, err)
		}
		if definitionErr != nil {
			return nil, definitionErr
		}
		sm, err := s.ToSchemaOrBool().ToSimpleMap()
		if err != nil {
			return nil, fmt.Errorf("marshal shared type %s: %w", t.Name, err)
		}
		applyGoRequiredFields(sm, reflect.TypeOf(t.Value), t.Name)
		directSchemas[t.Name] = sm
	}
	// Reflection discovers transitive definitions repeatedly. Re-apply every
	// explicitly catalogued Go type last so discovery order can never overwrite
	// its canonical name or Go-requiredness metadata.
	for name, schemaMap := range directSchemas {
		r.SpecEns().ComponentsEns().WithSchemasItem(name, schemaMap)
	}
	deprecatedGrouped := r.SpecEns().ComponentsEns().Schemas["VillageDeprecatedGroupedContributableResponse"]
	deprecatedGrouped["deprecated"] = true
	deprecatedGrouped["description"] = "Released groupId envelope for GET /api/v1/groups/{id}/contributable during the alias window. Use VillageGroupedContributableResponse on /api/v1/collectives/{id}/contributable."
	if err := closeStrictComponents(r.SpecEns().ComponentsEns().Schemas); err != nil {
		return nil, err
	}
	if err := closeRequestComponents(r.SpecEns().ComponentsEns().Schemas); err != nil {
		return nil, err
	}
	delete(r.SpecEns().ComponentsEns().Schemas, "BestiaryHarness")
	delete(r.SpecEns().ComponentsEns().Schemas, "Provider")

	// Fix $ref values: JSON Schema Draft 4 CollectDefinitions uses "#/definitions/"
	// but OAS 3.1 components live under "#/components/schemas/". Walk all component
	// schemas and rewrite any "#/definitions/SchemaX" ref to "#/components/schemas/X"
	// (stripping the "Schema" prefix to match the plain component names above).
	if comps := r.SpecEns().Components; comps != nil {
		for _, schemaMap := range comps.Schemas {
			fixSharedDefinitionRefs(schemaMap)
		}
	}
	if err := applyAnnotationPushIngressConstraints(r.Spec); err != nil {
		return nil, err
	}
	if err := constrainHelperMemberItems(r.SpecEns().ComponentsEns().Schemas); err != nil {
		return nil, err
	}
	if err := constrainContributionHistory(r.SpecEns().ComponentsEns().Schemas); err != nil {
		return nil, err
	}
	constrainCollectiveTimestamps(r.SpecEns().ComponentsEns().Schemas)

	return r.Spec, nil
}

// A member is the transcript arm of the existing display item, not a second
// row definition. Keeping the reference here preserves nested helper groups
// and route-specific rows in every generated API surface.
func constrainHelperMemberItems(components map[string]map[string]interface{}) error {
	for _, name := range []string{"LocalHelperMembersPayload", "VillageHelperMembersPayload"} {
		properties, _ := components[name]["properties"].(map[string]interface{})
		members, _ := properties["members"].(map[string]interface{})
		item, ok := members["items"].(map[string]interface{})
		if !ok || item["$ref"] == nil {
			return fmt.Errorf("helper member OpenAPI generation failed at %s.members: canonical list item reference is missing; the member contract cannot preserve nested groups; restore the source member array type before generation", name)
		}
		members["items"] = map[string]interface{}{"allOf": []interface{}{item, map[string]interface{}{
			"type": "object", "required": []interface{}{"transcript"},
			"properties": map[string]interface{}{
				"kind":       map[string]interface{}{"type": "string", "enum": []interface{}{"transcript"}},
				"transcript": map[string]interface{}{"$ref": "#/components/schemas/" + strings.TrimSuffix(name, "HelperMembersPayload") + "SessionRow"},
				"context":    map[string]interface{}{"type": "null"},
			},
		}}}
	}
	return nil
}

// expandedEmbeddedRequired names catalog components whose named embedded struct
// contributes its own required fields to the component's required list. The
// default is the Go field name of the embedded struct, which keeps a frozen
// legacy envelope's released requiredness unchanged (LegacyPullAnnotation). A
// component opts in when its embedding is the wire shape itself rather than a
// nested object, so the promoted properties are the fields a consumer receives.
var expandedEmbeddedRequired = map[string]struct{}{
	"SessionDetailReadPayload":     {},
	"SessionDetailHeaderPayload":   {},
	"TranscriptTurn":               {},
	"LocalKickstartPreviewSegment": {},
	"LocalAnnotationRow":           {},
}

// copiedEmbeddedProperties names catalog components whose embedded struct is a
// shared wire summary and whose promoted property schemas must be copied
// exactly as the summary's own component declares them. LocalAnnotationRow adds
// owner and author to AnnotationSummary without changing it; without this copy
// the flattening leaves the summary's optional fields in reflection's raw
// nullable form (type: [null, string] and a $ref with no null arm), which is the
// same value set but reads as a rewrite of every optional field.
var copiedEmbeddedProperties = map[string]struct{}{
	"LocalAnnotationRow": {},
}

// applyGoRequiredFields preserves Go's JSON presence contract in the canonical
// Types document. API operation documents may intentionally have distinct
// validation policy; the language binding catalog mirrors the Go wire shape:
// every exported JSON field without omitempty is present.
func applyGoRequiredFields(schemaMap map[string]interface{}, valueType reflect.Type, componentName string) {
	for valueType.Kind() == reflect.Pointer {
		valueType = valueType.Elem()
	}
	if valueType.Kind() != reflect.Struct {
		return
	}
	var required []interface{}
	properties, _ := schemaMap["properties"].(map[string]interface{})
	for i := 0; i < valueType.NumField(); i++ {
		field := valueType.Field(i)
		if !field.IsExported() {
			continue
		}
		if field.Anonymous {
			// The reflector promotes an embedded struct's JSON fields into this
			// schema's properties but records the Go field name as required. For an
			// instantiated generic (whose promoted property names are the wire
			// contract and whose type name is not a property at all), and for a
			// component that opts into wire-shaped embedding, expand the embedded
			// struct's own required fields. A defined embedded struct keeps the
			// released single-name behavior so a frozen legacy envelope does not
			// drift.
			embedded := field.Type
			for embedded.Kind() == reflect.Pointer {
				embedded = embedded.Elem()
			}
			_, expandEmbedded := expandedEmbeddedRequired[componentName]
			_, copyProperties := copiedEmbeddedProperties[componentName]
			if embedded.Kind() == reflect.Struct && (expandEmbedded || strings.Contains(embedded.Name(), "[")) {
				for j := 0; j < embedded.NumField(); j++ {
					inner := embedded.Field(j)
					if !inner.IsExported() {
						continue
					}
					innerTag := inner.Tag.Get("json")
					innerParts := strings.Split(innerTag, ",")
					innerName := innerParts[0]
					if innerName == "-" {
						continue
					}
					if innerName == "" {
						innerName = inner.Name
					}
					innerOptional := false
					for _, option := range innerParts[1:] {
						innerOptional = innerOptional || option == "omitempty"
					}
					if !innerOptional {
						required = append(required, innerName)
					}
					if copyProperties && inner.Type.Kind() == reflect.Pointer {
						if property, ok := properties[innerName].(map[string]interface{}); ok {
							if inner.Tag.Get("nullable") == "false" {
								properties[innerName] = dropNullArm(property)
							} else {
								properties[innerName] = nullableSchema(property)
							}
						}
					}
				}
				continue
			}
		}
		tag := field.Tag.Get("json")
		parts := strings.Split(tag, ",")
		name := parts[0]
		if name == "-" {
			continue
		}
		if name == "" {
			name = field.Name
		}
		optional := false
		for _, option := range parts[1:] {
			optional = optional || option == "omitempty"
		}
		if !optional {
			required = append(required, name)
		}
		if field.Type.Kind() == reflect.Pointer {
			if property, ok := properties[name].(map[string]interface{}); ok {
				if field.Tag.Get("nullable") == "false" {
					// Explicit non-null optional values use omission, not JSON null,
					// for absence (for example a successful adapter revision).
					properties[name] = dropNullArm(property)
				} else {
					properties[name] = nullableSchema(property)
				}
			}
		}
	}
	if len(required) > 0 {
		schemaMap["required"] = required
	} else {
		delete(schemaMap, "required")
	}
}

func nullableSchema(property map[string]interface{}) map[string]interface{} {
	if propertyType, ok := property["type"].(string); ok {
		copy := make(map[string]interface{}, len(property))
		for key, value := range property {
			copy[key] = value
		}
		copy["type"] = []interface{}{propertyType, "null"}
		return copy
	}
	return map[string]interface{}{"anyOf": []interface{}{property, map[string]interface{}{"type": "null"}}}
}

func canonicalTypeName(name string) string {
	name = strings.TrimPrefix(name, "Schema")
	if name == "BestiaryHarness" || name == "Provider" {
		return "Harness"
	}
	return name
}

// fixSharedDefinitionRefs is like fixDefinitionRefs but also strips the "Schema"
// prefix from definition names, normalizing "#/definitions/SchemaX" to
// "#/components/schemas/X". Used by BuildTypesSpec where all components
// are stored under plain names (no "Schema" prefix).
func fixSharedDefinitionRefs(m map[string]interface{}) {
	const oldPrefix = "#/definitions/"
	const newPrefix = "#/components/schemas/"
	for k, v := range m {
		switch val := v.(type) {
		case string:
			if k == "$ref" && strings.HasPrefix(val, oldPrefix) {
				name := canonicalTypeName(strings.TrimPrefix(val, oldPrefix))
				m[k] = newPrefix + name
			}
		case map[string]interface{}:
			fixSharedDefinitionRefs(val)
		case []interface{}:
			for _, item := range val {
				if itemMap, ok := item.(map[string]interface{}); ok {
					fixSharedDefinitionRefs(itemMap)
				}
			}
		}
	}
}

// fixDefinitionRefs recursively walks a schema map and rewrites any $ref values
// that use the JSON Schema Draft 4 "#/definitions/" prefix to the OAS 3.1
// "#/components/schemas/" prefix.
func fixDefinitionRefs(m map[string]interface{}) {
	const oldPrefix = "#/definitions/"
	const newPrefix = "#/components/schemas/"
	for k, v := range m {
		switch val := v.(type) {
		case string:
			if k == "$ref" && strings.HasPrefix(val, oldPrefix) {
				m[k] = newPrefix + strings.TrimPrefix(val, oldPrefix)
			}
		case map[string]interface{}:
			fixDefinitionRefs(val)
		case []interface{}:
			for _, item := range val {
				if itemMap, ok := item.(map[string]interface{}); ok {
					fixDefinitionRefs(itemMap)
				}
			}
		}
	}
}

// addComponentSchema reflects a Go type and registers it as a named component schema
// in the OpenAPI spec. Use this for types not naturally referenced by any operation.
func addComponentSchema(r *openapi31.Reflector, name string, val interface{}) error {
	jsr := r.JSONSchemaReflector()
	s, err := jsr.Reflect(val)
	if err != nil {
		return fmt.Errorf("reflect component schema %s: %w", name, err)
	}
	sm, err := s.ToSchemaOrBool().ToSimpleMap()
	if err != nil {
		return fmt.Errorf("marshal component schema %s: %w", name, err)
	}
	r.SpecEns().ComponentsEns().WithSchemasItem(name, sm)
	return nil
}

// addRESTOp adds a REST operation to the reflector.
func addRESTOp(r *openapi31.Reflector, method, path, opID, desc string, tags []string, req, resp interface{}) error {
	oc, err := r.NewOperationContext(method, path)
	if err != nil {
		return fmt.Errorf("new operation %s %s: %w", method, path, err)
	}
	if req != nil {
		oc.AddReqStructure(req)
	}
	if resp != nil {
		oc.AddRespStructure(resp)
	}
	oc.SetDescription(desc)
	oc.SetID(opID)
	for _, tag := range tags {
		oc.SetTags(tag)
	}
	if err := r.AddOperation(oc); err != nil {
		return fmt.Errorf("add operation %s %s: %w", method, path, err)
	}
	return nil
}

// strictComponents names the components whose reflected schema is deliberately
// TIGHTER than Go reflection produces on its own: unknown properties are
// rejected rather than ignored, and nullability is kept only for fields whose
// wire semantics explicitly distinguish null from a missing or concrete value.
//
// This is an explicit, source-owned list rather than a blanket rule because
// closing a component is a contract promise, not a style preference: most of
// this catalog is intentionally open so a producer can add a field without
// breaking every consumer. Only a request body whose whole purpose is to say
// exactly what changed belongs here, where an unrecognized field means the
// caller asked for something the server will silently drop. Kickstart is an
// explicit exception: its views are closed, so additive response fields are
// breaking changes for consumers pinned to this contract.
var strictComponents = []string{"TranscriptUpdateRequest", "AuthoritativePublishRequest", "AuthoritativeSessionIdentity", "AuthoritativeModelInfo", "AuthoritativeTimestampInfo", "AuthoritativeSourceInfo", "AuthoritativeCommitInfo", "AuthoritativeGitContext", "AuthoritativeProjectContext", "AuthoritativeSessionStats", "AuthoritativeQualityMetrics", "AuthoritativeSessionEntry", "AuthoritativeSubagentRef", "AuthoritativeDiagnosticEntry", "AuthoritativeDiagnosticsInfo", "AuthoritativeClientInfo", "ScryCheckRequest", "ScryTranscriptRecord", "ScryCheckResponse", "ScryHealthResponse", "VillageTranscriptIntegrity", "CanonicalPublishGitContext", "CanonicalPublishReplacement", "CanonicalPublishOperation", "PublishLicenseOperation", "PublishAssociationOperation", "PublishAppliedState", "PublishNormalizedValues", "AuthoritativePublishResponse", "PublishedAssociation", "OwnerTranscriptUpdateRequest", "OwnerTranscriptUpdateResponse", "UICapabilitiesResponse", "PublicSourceAnchor", "SessionRelationship", "ContentProvenance", "EarlierHistorySection", "SessionRelationshipNavigation", "SyncPushRequest", "SyncPushCollectives", "LocalSettingUpdateRequest", "AutoPublishRuleRequest", "AutoPublishInstallRequest", "LocalKickstartStatus", "LocalKickstartOpenRequest", "LocalKickstartGuide", "LocalKickstartOption", "LocalKickstartLine", "LocalKickstartSummary", "LocalKickstartDiffLine", "LocalKickstartHunk", "LocalKickstartDiff", "LocalKickstartConnect", "LocalKickstartField", "LocalKickstartStop", "LocalKickstartConflict", "LocalKickstartScan", "LocalKickstartVillage", "LocalKickstartIngest", "LocalKickstartSession", "LocalKickstartNode", "LocalKickstartTree", "LocalKickstartPreview", "LocalKickstartAnswers", "LocalKickstartOverwrite", "LocalKickstartPatchResult", "LocalKickstartCommitted", "LocalKickstartCommitRefusal", "LocalKickstartEvent", "LocalKickstartErrorResponse"}

var strictNullableProperties = map[string]map[string]struct{}{
	"AuthoritativeTimestampInfo":    {"ingested": {}},
	"AuthoritativeGitContext":       {"branch": {}, "remote": {}, "worktree": {}, "tracking": {}},
	"AuthoritativeSessionStats":     {"thoughtTokens": {}, "cachedReadTokens": {}, "cachedWriteTokens": {}},
	"AuthoritativeQualityMetrics":   {"turnCount": {}, "subagentCount": {}, "totalTokens": {}, "inputTokens": {}, "outputTokens": {}, "toolCalls": {}, "titleGenerated": {}, "outcome": {}, "filesTouched": {}, "linesChanged": {}, "retryLoops": {}, "retryTokensWasted": {}, "withinSessionReverts": {}, "signalDensity": {}, "specQualityScore": {}, "explorationRatio": {}, "scopeBreadth": {}, "discoveryTurns": {}, "durationMinutes": {}, "m2TokenOutcomeRatio": {}, "m3UniqueToolCount": {}, "m4ErrorRecoveryCount": {}, "m4ConsecutiveErrorMax": {}, "m5ContextUtilizationPct": {}, "m5PeakContextTokens": {}, "m5AvgMessageTokens": {}, "m6OutputSurvivalPct": {}, "m6LinesSurvived": {}, "m6LinesTotal": {}, "m7SpecWordCount": {}, "m7SpecHasExamples": {}, "m7SpecHasConstraints": {}, "costInputUsd": {}, "costOutputUsd": {}, "costReasoningUsd": {}, "costCacheReadUsd": {}, "costCacheWriteUsd": {}, "costTotalUsd": {}, "costModelId": {}, "scope": {}, "computedAt": {}, "computeVersion": {}},
	"AuthoritativeSessionEntry":     {"timestampMs": {}, "contentPreview": {}, "tokensIn": {}, "tokensOut": {}, "toolKind": {}, "toolNamesCsv": {}, "stopReason": {}, "rawByteLength": {}, "toolCallId": {}, "entryId": {}, "parentEntryId": {}, "parentIndex": {}, "toolInput": {}, "toolOutput": {}, "extra": {}, "partType": {}},
	"AuthoritativeDiagnosticsInfo":  {"partial": {}},
	"CanonicalPublishGitContext":    {"branch": {}, "remote": {}, "worktree": {}, "tracking": {}},
	"CanonicalPublishReplacement":   {"quality": {}},
	"PublishLicenseOperation":       {"license": {}},
	"PublishAppliedState":           {"license": {}},
	"PublishNormalizedValues":       {"derivedTitle": {}},
	"OwnerTranscriptUpdateRequest":  {"license": {}},
	"OwnerTranscriptUpdateResponse": {"title": {}, "description": {}, "license": {}},
}

// closeStrictComponents applies that tightening after reflection and
// requiredness. Reflection maps a Go pointer to a nullable schema, which is the
// right default for a payload where null and absent mean the same thing; on
// these components they do not, so the null arm is removed and the object is
// closed. Component harmonization then carries the tightened schema into every
// API document that references the same canonical type, so the Types catalog and
// the operation cannot disagree about what the body accepts.
func closeStrictComponents(components map[string]map[string]interface{}) error {
	names := append(append([]string(nil), strictComponents...), "LocalKickstartPreviewRequest", "LocalKickstartPreviewEvent", "LocalKickstartPreviewDirectory", "LocalKickstartPreviewSegment")
	for _, name := range names {
		component, ok := components[name]
		if !ok {
			return fmt.Errorf("close strict component %s: it is named as strict but absent from the Types catalog; either add it to TypeCatalogEntries or remove it from strictComponents, because a strict name that matches nothing would silently stop closing anything", name)
		}
		component["additionalProperties"] = false
		properties, ok := component["properties"].(map[string]interface{})
		if !ok {
			return fmt.Errorf("close strict component %s: it declares no properties map, so the non-nullable tightening below would silently apply to nothing", name)
		}
		for propertyName, raw := range properties {
			property, ok := raw.(map[string]interface{})
			if !ok {
				return fmt.Errorf("close strict component %s property %s: the property schema is not an object and cannot be tightened", name, propertyName)
			}
			if _, nullable := strictNullableProperties[name][propertyName]; !nullable {
				properties[propertyName] = dropNullArm(property)
			}
		}
	}
	return nil
}

// closedRequestComponents names the Village plain JSON request-body components
// that must reject unknown fields (additionalProperties: false) without
// altering property nullability.
var closedRequestComponents = []string{
	"ExchangeCodeRequest",
	"TranscriptEntryLocateRequest",
	"VillageBatchReviewRequest",
	"VillageBatchShareRequest",
	"VillageBatchShareSelectionRequest",
	"VillageCollectiveInvitationRequest",
	"VillageCollectiveMemberRoleRequest",
	"VillageCreateAPIKeyRequest",
	"VillageCreateAttestationRequest",
	"VillageCreateCollectiveRequest",
	"VillageDiscoverabilityRequest",
	"VillageLinkRepositoryRequest",
	"VillageManualAnnotationRequest",
	"VillageOrganizationVisibilityRequest",
	"VillageProjectDisplayNameRequest",
	"VillageReviewShareRequest",
	"VillageSetNotificationEmailRequest",
	"VillageShareTranscriptRequest",
	"VillageTranscriptUploadRequest",
	"VillageUpdateCollectiveRequest",
	"VillageUpdateUserSettingsRequest",
	"VillageUsernameRequest",
	"VillageVerifyNotificationEmailRequest",
}

func closeRequestComponents(components map[string]map[string]interface{}) error {
	for _, name := range closedRequestComponents {
		component, ok := components[name]
		if !ok {
			return fmt.Errorf("close request component %s: absent from Types catalog", name)
		}
		visited := map[string]bool{name: true}
		closeObjectSchemaTree(component, components, visited)
	}
	return nil
}

func closeObjectSchemaTree(node map[string]interface{}, components map[string]map[string]interface{}, visited map[string]bool) {
	if node == nil {
		return
	}
	if isObjectSchema(node) {
		node["additionalProperties"] = false
	}
	switch ref := node["$ref"].(type) {
	case string:
		const prefix = "#/components/schemas/"
		if strings.HasPrefix(ref, prefix) {
			target := strings.TrimPrefix(ref, prefix)
			if !visited[target] {
				visited[target] = true
				if targetSchema, ok := components[target]; ok {
					closeObjectSchemaTree(targetSchema, components, visited)
				}
			}
		}
	}
	switch props := node["properties"].(type) {
	case map[string]interface{}:
		for _, raw := range props {
			if propMap, ok := raw.(map[string]interface{}); ok {
				closeObjectSchemaTree(propMap, components, visited)
			}
		}
	}
	switch items := node["items"].(type) {
	case map[string]interface{}:
		closeObjectSchemaTree(items, components, visited)
	}
	for _, key := range []string{"anyOf", "oneOf", "allOf"} {
		switch arms := node[key].(type) {
		case []interface{}:
			for _, rawArm := range arms {
				if arm, ok := rawArm.(map[string]interface{}); ok {
					closeObjectSchemaTree(arm, components, visited)
				}
			}
		}
	}
}

func isObjectSchema(node map[string]interface{}) bool {
	switch t := node["type"].(type) {
	case string:
		if t == "object" {
			return true
		}
	case []interface{}:
		for _, item := range t {
			if item == "object" {
				return true
			}
		}
	}
	_, hasProps := node["properties"]
	return hasProps
}

// dropNullArm removes the null alternative reflection adds for a Go pointer,
// collapsing anyOf[X, null] back to X and ["null","string"] back to "string".
// A property that carries no null arm is returned unchanged.
func dropNullArm(property map[string]interface{}) map[string]interface{} {
	if arms, ok := property["anyOf"].([]interface{}); ok {
		var kept []interface{}
		for _, arm := range arms {
			if armMap, ok := arm.(map[string]interface{}); ok && isNullOnly(armMap) {
				continue
			}
			kept = append(kept, arm)
		}
		if len(kept) == 1 {
			if only, ok := kept[0].(map[string]interface{}); ok {
				return dropNullArm(only)
			}
		}
		property["anyOf"] = kept
		return property
	}
	if types, ok := property["type"].([]interface{}); ok {
		var kept []interface{}
		for _, t := range types {
			if t != "null" {
				kept = append(kept, t)
			}
		}
		if len(kept) == 1 {
			property["type"] = kept[0]
		} else {
			property["type"] = kept
		}
	}
	return property
}

// isNullOnly reports whether a schema arm is the bare null type reflection emits
// as the second alternative for a pointer.
func isNullOnly(arm map[string]interface{}) bool {
	if len(arm) != 1 {
		return false
	}
	return arm["type"] == "null"
}
