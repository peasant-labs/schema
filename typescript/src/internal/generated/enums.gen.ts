// Code generated from the canonical Go/OpenAPI contract. DO NOT EDIT.
import { zVillageAttestationType } from "./contract/zod.gen.js";
import { zTranscriptEntryReferenceKind } from "./contract/zod.gen.js";
import { zTranscriptReadTransportKind } from "./contract/zod.gen.js";
import { zTranscriptRecordedIndexState } from "./contract/zod.gen.js";
import { zTranscriptRetainedState } from "./contract/zod.gen.js";
import { zTranscriptViewerProjection } from "./contract/zod.gen.js";
import { zTranscriptReadValidation } from "./contract/zod.gen.js";
import { zTranscriptNativePresence } from "./contract/zod.gen.js";
import { zTranscriptUsagePresence } from "./contract/zod.gen.js";
import { zTranscriptSegmentPartitionKind } from "./contract/zod.gen.js";
import { zCollectiveObservationReason } from "./contract/zod.gen.js";
import { zCollectiveObservationState } from "./contract/zod.gen.js";
import { zCollectiveOperation } from "./contract/zod.gen.js";
import { zOperationIssueCode } from "./contract/zod.gen.js";
import { zLocalContributionEvidenceKind } from "./contract/zod.gen.js";
import { zCollectiveEvidenceCoverage } from "./contract/zod.gen.js";
import { zLocalConfirmedContributionOutcome } from "./contract/zod.gen.js";
import { zLocalOperationDiagnosticOutcome } from "./contract/zod.gen.js";
import { zPullAssociationMetadataState } from "./contract/zod.gen.js";
import { zCollectiveFetchDomain } from "./contract/zod.gen.js";
import { zCollectiveFetchState } from "./contract/zod.gen.js";
import { zCollectiveFetchCommit } from "./contract/zod.gen.js";
import { zCollectiveFetchOutcome } from "./contract/zod.gen.js";
import { zCollectiveObservationSource } from "./contract/zod.gen.js";
import { zCollectiveSourceOutcome } from "./contract/zod.gen.js";
import { zLocalSyncPublicationFilter } from "./contract/zod.gen.js";
import { zPageSize } from "./contract/zod.gen.js";
import { zPublishOperationKind } from "./contract/zod.gen.js";
import { zVisibilityIntent } from "./contract/zod.gen.js";
import { zAnnotationAxis } from "./contract/zod.gen.js";
import { zAnnotationDatatype } from "./contract/zod.gen.js";
import { zAnnotationPushStatus } from "./contract/zod.gen.js";
import { zAnnotationStatus } from "./contract/zod.gen.js";
import { zAnnotatorKind } from "./contract/zod.gen.js";
import { zAssociationConclusion } from "./contract/zod.gen.js";
import { zAssociationEvidenceKind } from "./contract/zod.gen.js";
import { zBuiltinCommand } from "./contract/zod.gen.js";
import { zChangeBinding } from "./contract/zod.gen.js";
import { zChannelTopic } from "./contract/zod.gen.js";
import { zConfidence } from "./contract/zod.gen.js";
import { zContentKind } from "./contract/zod.gen.js";
import { zDecayLevel } from "./contract/zod.gen.js";
import { zDiffLineKind } from "./contract/zod.gen.js";
import { zEdgeViolationKind } from "./contract/zod.gen.js";
import { zEntryType } from "./contract/zod.gen.js";
import { zTurnPartType } from "./contract/zod.gen.js";
import { zImageMediaType } from "./contract/zod.gen.js";
import { zOmittedReason } from "./contract/zod.gen.js";
import { zFileChangeStatus } from "./contract/zod.gen.js";
import { zHarness } from "./contract/zod.gen.js";
import { zInsightKind } from "./contract/zod.gen.js";
import { zInsightProvenance } from "./contract/zod.gen.js";
import { zInteractionType } from "./contract/zod.gen.js";
import { zLicense } from "./contract/zod.gen.js";
import { zMapNodeKind } from "./contract/zod.gen.js";
import { zMessageType } from "./contract/zod.gen.js";
import { zReadAttributionState } from "./contract/zod.gen.js";
import { zReadStateGrade } from "./contract/zod.gen.js";
import { zRewriteMethod } from "./contract/zod.gen.js";
import { zRewriteResolution } from "./contract/zod.gen.js";
import { zRole } from "./contract/zod.gen.js";
import { zScaleKind } from "./contract/zod.gen.js";
import { zSessionOrigin } from "./contract/zod.gen.js";
import { zSessionOutcome } from "./contract/zod.gen.js";
import { zSourceFormat } from "./contract/zod.gen.js";
import { zStopReason } from "./contract/zod.gen.js";
import { zTargetKind } from "./contract/zod.gen.js";
import { zToolCallKind } from "./contract/zod.gen.js";
import { zTypeOrigin } from "./contract/zod.gen.js";
import { zValueDomainKind } from "./contract/zod.gen.js";
import { zTranscriptUpdateLicense } from "./contract/zod.gen.js";
import { zTranscriptUpdateVisibility } from "./contract/zod.gen.js";
import { zVillageAssignableCollectiveRole } from "./contract/zod.gen.js";
import { zVillageContributionStatus } from "./contract/zod.gen.js";
import { zVillageCollectiveAcceptanceMode } from "./contract/zod.gen.js";
import { zVillageCollectiveDataAccess } from "./contract/zod.gen.js";
import { zVillageCollectiveRole } from "./contract/zod.gen.js";
import { zVillageCollectiveViewerRole } from "./contract/zod.gen.js";
import { zVillageContributableView } from "./contract/zod.gen.js";
import { zVillageContributionErrorCode } from "./contract/zod.gen.js";
import { zVillageProjectNameSource } from "./contract/zod.gen.js";
import { zVillageReviewDecision } from "./contract/zod.gen.js";
import { zVillageShareEventActor } from "./contract/zod.gen.js";
import { zVillageShareStatus } from "./contract/zod.gen.js";
import { zVillageTranscriptDeletionPolicy } from "./contract/zod.gen.js";
import { zVillageTranscriptVisibility } from "./contract/zod.gen.js";
import { zVisibility } from "./contract/zod.gen.js";
import { zUsageScope } from "./contract/zod.gen.js";
import { zUsageCompleteness } from "./contract/zod.gen.js";
import { zNativeMetadataKind } from "./contract/zod.gen.js";
import { zNativeMetadataSourceType } from "./contract/zod.gen.js";
import { zNativePiMessageRole } from "./contract/zod.gen.js";
import { zClaudeCodeCompactionTrigger } from "./contract/zod.gen.js";
import { zDigestItemKind } from "./contract/zod.gen.js";
import { zVillagePullRequestAttachmentState } from "./contract/zod.gen.js";
import { zVillagePromptsCheckMode } from "./contract/zod.gen.js";
import { zVillagePublicOwnerKind } from "./contract/zod.gen.js";
import { zSessionRelationshipKind } from "./contract/zod.gen.js";
import { zRelationshipTargetState } from "./contract/zod.gen.js";
import { zEvidenceKind } from "./contract/zod.gen.js";
import { zSessionTeammateEvidence } from "./contract/zod.gen.js";
import { zLocalArtifactIdentityKind } from "./contract/zod.gen.js";
import { zLocalClaimSource } from "./contract/zod.gen.js";
import { zLocalOwnerPromptState } from "./contract/zod.gen.js";
import { zSessionPurpose } from "./contract/zod.gen.js";
import { zContentOrigin } from "./contract/zod.gen.js";
import { zActorOrigin } from "./contract/zod.gen.js";
import { zDeliveryOrigin } from "./contract/zod.gen.js";
import { zContentOwnership } from "./contract/zod.gen.js";
import { zInputModality } from "./contract/zod.gen.js";
import { zPublicSourceAnchorKind } from "./contract/zod.gen.js";
import { zEarlierHistoryState } from "./contract/zod.gen.js";
import { zRelationshipNavigationStatus } from "./contract/zod.gen.js";
import { zSessionListItemKind } from "./contract/zod.gen.js";
import { zSyncStatus } from "./contract/zod.gen.js";
import { zSyncHoldReason } from "./contract/zod.gen.js";
import { zSyncPushSessionStatus } from "./contract/zod.gen.js";
import { zSyncPushStep } from "./contract/zod.gen.js";
import { zSyncPushStepOutcome } from "./contract/zod.gen.js";
import { zSyncJobStep } from "./contract/zod.gen.js";
import { zSyncJobErrorCode } from "./contract/zod.gen.js";
import { zRedactionMark } from "./contract/zod.gen.js";
import { zPrivacyReviewGroup } from "./contract/zod.gen.js";
import { zPrivacyReviewChoice } from "./contract/zod.gen.js";
import { zPrivacyReviewAgentState } from "./contract/zod.gen.js";
import { zPrivacyReviewErrorCode } from "./contract/zod.gen.js";
import { zSyncLoginFailure } from "./contract/zod.gen.js";
import { zSyncLoginStatus } from "./contract/zod.gen.js";
import { zSyncLogoutStatus } from "./contract/zod.gen.js";
import { zLocalPublicationState } from "./contract/zod.gen.js";
import { zLocalCollectiveSuggestionReason } from "./contract/zod.gen.js";
import { zLocalSettingKind } from "./contract/zod.gen.js";
import { zLocalKickstartScope } from "./contract/zod.gen.js";
import { zLocalKickstartStopKind } from "./contract/zod.gen.js";
import { zLocalKickstartFieldKind } from "./contract/zod.gen.js";
import { zLocalKickstartLineKind } from "./contract/zod.gen.js";
import { zLocalKickstartNodeKind } from "./contract/zod.gen.js";
import { zLocalKickstartNodeState } from "./contract/zod.gen.js";
import { zLocalKickstartScanState } from "./contract/zod.gen.js";
import { zLocalKickstartIngestState } from "./contract/zod.gen.js";
import { zLocalKickstartResolution } from "./contract/zod.gen.js";
import { zLocalKickstartNextStep } from "./contract/zod.gen.js";
import { zLocalKickstartDiffLineType } from "./contract/zod.gen.js";
import { zLocalKickstartEventKind } from "./contract/zod.gen.js";
import { zLocalKickstartPreviewOp } from "./contract/zod.gen.js";
import { zLocalKickstartPreviewContinuation } from "./contract/zod.gen.js";
import { zLocalKickstartPreviewEventKind } from "./contract/zod.gen.js";
import { zLocalKickstartPreviewCutReason } from "./contract/zod.gen.js";
import { zLocalKickstartPreviewCloseReason } from "./contract/zod.gen.js";
import { zLocalKickstartCloseReason } from "./contract/zod.gen.js";
import { zLocalKickstartConnectAnswer } from "./contract/zod.gen.js";
import { zLocalKickstartErrorCode } from "./contract/zod.gen.js";
import { zSyncRedactionsErrorCode } from "./contract/zod.gen.js";
import { zAutoPublishEvent } from "./contract/zod.gen.js";
import { zAutoPublishHookStatus } from "./contract/zod.gen.js";
import { zAutoPublishRuleKind } from "./contract/zod.gen.js";
import { zThinkingLevel } from "./contract/zod.gen.js";
import { zScryVerdict } from "./contract/zod.gen.js";

export const VillageAttestationType = /*#__PURE__*/ Object.freeze({
  UsedInTraining: "used_in_training",
  Referenced: "referenced",
  Evaluated: "evaluated",
  Deployed: "deployed",
} as const);
export type VillageAttestationType = (typeof VillageAttestationType)[keyof typeof VillageAttestationType];
export const AllVillageAttestationTypes = /*#__PURE__*/ Object.freeze([VillageAttestationType.UsedInTraining, VillageAttestationType.Referenced, VillageAttestationType.Evaluated, VillageAttestationType.Deployed]) as readonly VillageAttestationType[];
export function isVillageAttestationType(value: unknown): value is VillageAttestationType {
  return zVillageAttestationType.safeParse(value).success;
}

export const TranscriptEntryReferenceKind = /*#__PURE__*/ Object.freeze({
  Source: "source",
  ToolCall: "tool_call",
  ToolResult: "tool_result",
} as const);
export type TranscriptEntryReferenceKind = (typeof TranscriptEntryReferenceKind)[keyof typeof TranscriptEntryReferenceKind];
export const AllTranscriptEntryReferenceKinds = /*#__PURE__*/ Object.freeze([TranscriptEntryReferenceKind.Source, TranscriptEntryReferenceKind.ToolCall, TranscriptEntryReferenceKind.ToolResult]) as readonly TranscriptEntryReferenceKind[];
export function isTranscriptEntryReferenceKind(value: unknown): value is TranscriptEntryReferenceKind {
  return zTranscriptEntryReferenceKind.safeParse(value).success;
}

export const TranscriptReadTransportKind = /*#__PURE__*/ Object.freeze({
  LocalSession: "local_session",
  VillageTranscript: "village_transcript",
} as const);
export type TranscriptReadTransportKind = (typeof TranscriptReadTransportKind)[keyof typeof TranscriptReadTransportKind];
export const AllTranscriptReadTransportKinds = /*#__PURE__*/ Object.freeze([TranscriptReadTransportKind.LocalSession, TranscriptReadTransportKind.VillageTranscript]) as readonly TranscriptReadTransportKind[];
export function isTranscriptReadTransportKind(value: unknown): value is TranscriptReadTransportKind {
  return zTranscriptReadTransportKind.safeParse(value).success;
}

export const TranscriptRecordedIndexState = /*#__PURE__*/ Object.freeze({
  Present: "present",
  Absent: "absent",
  Invalid: "invalid",
} as const);
export type TranscriptRecordedIndexState = (typeof TranscriptRecordedIndexState)[keyof typeof TranscriptRecordedIndexState];
export const AllTranscriptRecordedIndexStates = /*#__PURE__*/ Object.freeze([TranscriptRecordedIndexState.Present, TranscriptRecordedIndexState.Absent, TranscriptRecordedIndexState.Invalid]) as readonly TranscriptRecordedIndexState[];
export function isTranscriptRecordedIndexState(value: unknown): value is TranscriptRecordedIndexState {
  return zTranscriptRecordedIndexState.safeParse(value).success;
}

export const TranscriptRetainedState = /*#__PURE__*/ Object.freeze({
  Absent: "absent",
  Deferred: "deferred",
} as const);
export type TranscriptRetainedState = (typeof TranscriptRetainedState)[keyof typeof TranscriptRetainedState];
export const AllTranscriptRetainedStates = /*#__PURE__*/ Object.freeze([TranscriptRetainedState.Absent, TranscriptRetainedState.Deferred]) as readonly TranscriptRetainedState[];
export function isTranscriptRetainedState(value: unknown): value is TranscriptRetainedState {
  return zTranscriptRetainedState.safeParse(value).success;
}

export const TranscriptViewerProjection = /*#__PURE__*/ Object.freeze({
  Anonymous: "anonymous",
  Authenticated: "authenticated",
} as const);
export type TranscriptViewerProjection = (typeof TranscriptViewerProjection)[keyof typeof TranscriptViewerProjection];
export const AllTranscriptViewerProjections = /*#__PURE__*/ Object.freeze([TranscriptViewerProjection.Anonymous, TranscriptViewerProjection.Authenticated]) as readonly TranscriptViewerProjection[];
export function isTranscriptViewerProjection(value: unknown): value is TranscriptViewerProjection {
  return zTranscriptViewerProjection.safeParse(value).success;
}

export const TranscriptReadValidation = /*#__PURE__*/ Object.freeze({
  PublishedStrict: "published_strict",
  ServedLegacy: "served_legacy",
  Migrated: "migrated",
} as const);
export type TranscriptReadValidation = (typeof TranscriptReadValidation)[keyof typeof TranscriptReadValidation];
export const AllTranscriptReadValidations = /*#__PURE__*/ Object.freeze([TranscriptReadValidation.PublishedStrict, TranscriptReadValidation.ServedLegacy, TranscriptReadValidation.Migrated]) as readonly TranscriptReadValidation[];
export function isTranscriptReadValidation(value: unknown): value is TranscriptReadValidation {
  return zTranscriptReadValidation.safeParse(value).success;
}

export const TranscriptNativePresence = /*#__PURE__*/ Object.freeze({
  Absent: "absent",
  Present: "present",
  Withheld: "withheld",
} as const);
export type TranscriptNativePresence = (typeof TranscriptNativePresence)[keyof typeof TranscriptNativePresence];
export const AllTranscriptNativePresences = /*#__PURE__*/ Object.freeze([TranscriptNativePresence.Absent, TranscriptNativePresence.Present, TranscriptNativePresence.Withheld]) as readonly TranscriptNativePresence[];
export function isTranscriptNativePresence(value: unknown): value is TranscriptNativePresence {
  return zTranscriptNativePresence.safeParse(value).success;
}

export const TranscriptUsagePresence = /*#__PURE__*/ Object.freeze({
  Present: "present",
  Empty: "empty",
  Unknown: "unknown",
} as const);
export type TranscriptUsagePresence = (typeof TranscriptUsagePresence)[keyof typeof TranscriptUsagePresence];
export const AllTranscriptUsagePresences = /*#__PURE__*/ Object.freeze([TranscriptUsagePresence.Present, TranscriptUsagePresence.Empty, TranscriptUsagePresence.Unknown]) as readonly TranscriptUsagePresence[];
export function isTranscriptUsagePresence(value: unknown): value is TranscriptUsagePresence {
  return zTranscriptUsagePresence.safeParse(value).success;
}

export const TranscriptSegmentPartitionKind = /*#__PURE__*/ Object.freeze({
  Main: "main",
  History: "history",
} as const);
export type TranscriptSegmentPartitionKind = (typeof TranscriptSegmentPartitionKind)[keyof typeof TranscriptSegmentPartitionKind];
export const AllTranscriptSegmentPartitionKinds = /*#__PURE__*/ Object.freeze([TranscriptSegmentPartitionKind.Main, TranscriptSegmentPartitionKind.History]) as readonly TranscriptSegmentPartitionKind[];
export function isTranscriptSegmentPartitionKind(value: unknown): value is TranscriptSegmentPartitionKind {
  return zTranscriptSegmentPartitionKind.safeParse(value).success;
}

export const CollectiveObservationReason = /*#__PURE__*/ Object.freeze({
  Membership: "membership",
  Contribution: "contribution",
  Organization: "organization",
  Explicit: "explicit",
} as const);
export type CollectiveObservationReason = (typeof CollectiveObservationReason)[keyof typeof CollectiveObservationReason];
export const AllCollectiveObservationReasons = /*#__PURE__*/ Object.freeze([CollectiveObservationReason.Membership, CollectiveObservationReason.Contribution, CollectiveObservationReason.Organization, CollectiveObservationReason.Explicit]) as readonly CollectiveObservationReason[];
export function isCollectiveObservationReason(value: unknown): value is CollectiveObservationReason {
  return zCollectiveObservationReason.safeParse(value).success;
}

export const CollectiveObservationState = /*#__PURE__*/ Object.freeze({
  Observed: "observed",
  Unavailable: "unavailable",
  Invalidated: "invalidated",
} as const);
export type CollectiveObservationState = (typeof CollectiveObservationState)[keyof typeof CollectiveObservationState];
export const AllCollectiveObservationStates = /*#__PURE__*/ Object.freeze([CollectiveObservationState.Observed, CollectiveObservationState.Unavailable, CollectiveObservationState.Invalidated]) as readonly CollectiveObservationState[];
export function isCollectiveObservationState(value: unknown): value is CollectiveObservationState {
  return zCollectiveObservationState.safeParse(value).success;
}

export const CollectiveOperation = /*#__PURE__*/ Object.freeze({
  Publish: "publish",
  Share: "share",
  Fetch: "fetch",
  Pull: "pull",
} as const);
export type CollectiveOperation = (typeof CollectiveOperation)[keyof typeof CollectiveOperation];
export const AllCollectiveOperations = /*#__PURE__*/ Object.freeze([CollectiveOperation.Publish, CollectiveOperation.Share, CollectiveOperation.Fetch, CollectiveOperation.Pull]) as readonly CollectiveOperation[];
export function isCollectiveOperation(value: unknown): value is CollectiveOperation {
  return zCollectiveOperation.safeParse(value).success;
}

export const OperationIssueCode = /*#__PURE__*/ Object.freeze({
  Auth: "auth",
  Remote: "remote",
  Contract: "contract",
  Deadline: "deadline",
  Persistence: "persistence",
  Superseded: "superseded",
} as const);
export type OperationIssueCode = (typeof OperationIssueCode)[keyof typeof OperationIssueCode];
export const AllOperationIssueCodes = /*#__PURE__*/ Object.freeze([OperationIssueCode.Auth, OperationIssueCode.Remote, OperationIssueCode.Contract, OperationIssueCode.Deadline, OperationIssueCode.Persistence, OperationIssueCode.Superseded]) as readonly OperationIssueCode[];
export function isOperationIssueCode(value: unknown): value is OperationIssueCode {
  return zOperationIssueCode.safeParse(value).success;
}

export const LocalContributionEvidenceKind = /*#__PURE__*/ Object.freeze({
  RemoteAttempts: "remote-attempts",
  Receipts: "receipts",
  OperationDiagnostics: "operation-diagnostics",
} as const);
export type LocalContributionEvidenceKind = (typeof LocalContributionEvidenceKind)[keyof typeof LocalContributionEvidenceKind];
export const AllLocalContributionEvidenceKinds = /*#__PURE__*/ Object.freeze([LocalContributionEvidenceKind.RemoteAttempts, LocalContributionEvidenceKind.Receipts, LocalContributionEvidenceKind.OperationDiagnostics]) as readonly LocalContributionEvidenceKind[];
export function isLocalContributionEvidenceKind(value: unknown): value is LocalContributionEvidenceKind {
  return zLocalContributionEvidenceKind.safeParse(value).success;
}

export const CollectiveEvidenceCoverage = /*#__PURE__*/ Object.freeze({
  Available: "available",
  Unknown: "unknown",
} as const);
export type CollectiveEvidenceCoverage = (typeof CollectiveEvidenceCoverage)[keyof typeof CollectiveEvidenceCoverage];
export const AllCollectiveEvidenceCoverages = /*#__PURE__*/ Object.freeze([CollectiveEvidenceCoverage.Available, CollectiveEvidenceCoverage.Unknown]) as readonly CollectiveEvidenceCoverage[];
export function isCollectiveEvidenceCoverage(value: unknown): value is CollectiveEvidenceCoverage {
  return zCollectiveEvidenceCoverage.safeParse(value).success;
}

export const LocalConfirmedContributionOutcome = /*#__PURE__*/ Object.freeze({
  Published: "published",
  Submitted: "submitted",
} as const);
export type LocalConfirmedContributionOutcome = (typeof LocalConfirmedContributionOutcome)[keyof typeof LocalConfirmedContributionOutcome];
export const AllLocalConfirmedContributionOutcomes = /*#__PURE__*/ Object.freeze([LocalConfirmedContributionOutcome.Published, LocalConfirmedContributionOutcome.Submitted]) as readonly LocalConfirmedContributionOutcome[];
export function isLocalConfirmedContributionOutcome(value: unknown): value is LocalConfirmedContributionOutcome {
  return zLocalConfirmedContributionOutcome.safeParse(value).success;
}

export const LocalOperationDiagnosticOutcome = /*#__PURE__*/ Object.freeze({
  Failed: "failed",
  Uncertain: "uncertain",
} as const);
export type LocalOperationDiagnosticOutcome = (typeof LocalOperationDiagnosticOutcome)[keyof typeof LocalOperationDiagnosticOutcome];
export const AllLocalOperationDiagnosticOutcomes = /*#__PURE__*/ Object.freeze([LocalOperationDiagnosticOutcome.Failed, LocalOperationDiagnosticOutcome.Uncertain]) as readonly LocalOperationDiagnosticOutcome[];
export function isLocalOperationDiagnosticOutcome(value: unknown): value is LocalOperationDiagnosticOutcome {
  return zLocalOperationDiagnosticOutcome.safeParse(value).success;
}

export const PullAssociationMetadataState = /*#__PURE__*/ Object.freeze({
  Observed: "observed",
  Stale: "stale",
  Unknown: "unknown",
  Invalidated: "invalidated",
} as const);
export type PullAssociationMetadataState = (typeof PullAssociationMetadataState)[keyof typeof PullAssociationMetadataState];
export const AllPullAssociationMetadataStates = /*#__PURE__*/ Object.freeze([PullAssociationMetadataState.Observed, PullAssociationMetadataState.Stale, PullAssociationMetadataState.Unknown, PullAssociationMetadataState.Invalidated]) as readonly PullAssociationMetadataState[];
export function isPullAssociationMetadataState(value: unknown): value is PullAssociationMetadataState {
  return zPullAssociationMetadataState.safeParse(value).success;
}

export const CollectiveFetchDomain = /*#__PURE__*/ Object.freeze({
  Catalog: "catalog",
  History: "history",
  Associations: "associations",
} as const);
export type CollectiveFetchDomain = (typeof CollectiveFetchDomain)[keyof typeof CollectiveFetchDomain];
export const AllCollectiveFetchDomains = /*#__PURE__*/ Object.freeze([CollectiveFetchDomain.Catalog, CollectiveFetchDomain.History, CollectiveFetchDomain.Associations]) as readonly CollectiveFetchDomain[];
export function isCollectiveFetchDomain(value: unknown): value is CollectiveFetchDomain {
  return zCollectiveFetchDomain.safeParse(value).success;
}

export const CollectiveFetchState = /*#__PURE__*/ Object.freeze({
  Complete: "complete",
  Failed: "failed",
  Cancelled: "cancelled",
  Superseded: "superseded",
  NotRequested: "not_requested",
} as const);
export type CollectiveFetchState = (typeof CollectiveFetchState)[keyof typeof CollectiveFetchState];
export const AllCollectiveFetchStates = /*#__PURE__*/ Object.freeze([CollectiveFetchState.Complete, CollectiveFetchState.Failed, CollectiveFetchState.Cancelled, CollectiveFetchState.Superseded, CollectiveFetchState.NotRequested]) as readonly CollectiveFetchState[];
export function isCollectiveFetchState(value: unknown): value is CollectiveFetchState {
  return zCollectiveFetchState.safeParse(value).success;
}

export const CollectiveFetchCommit = /*#__PURE__*/ Object.freeze({
  Updated: "updated",
  Unchanged: "unchanged",
  Retained: "retained",
} as const);
export type CollectiveFetchCommit = (typeof CollectiveFetchCommit)[keyof typeof CollectiveFetchCommit];
export const AllCollectiveFetchCommits = /*#__PURE__*/ Object.freeze([CollectiveFetchCommit.Updated, CollectiveFetchCommit.Unchanged, CollectiveFetchCommit.Retained]) as readonly CollectiveFetchCommit[];
export function isCollectiveFetchCommit(value: unknown): value is CollectiveFetchCommit {
  return zCollectiveFetchCommit.safeParse(value).success;
}

export const CollectiveFetchOutcome = /*#__PURE__*/ Object.freeze({
  Complete: "complete",
  Partial: "partial",
  Failed: "failed",
} as const);
export type CollectiveFetchOutcome = (typeof CollectiveFetchOutcome)[keyof typeof CollectiveFetchOutcome];
export const AllCollectiveFetchOutcomes = /*#__PURE__*/ Object.freeze([CollectiveFetchOutcome.Complete, CollectiveFetchOutcome.Partial, CollectiveFetchOutcome.Failed]) as readonly CollectiveFetchOutcome[];
export function isCollectiveFetchOutcome(value: unknown): value is CollectiveFetchOutcome {
  return zCollectiveFetchOutcome.safeParse(value).success;
}

export const CollectiveObservationSource = /*#__PURE__*/ Object.freeze({
  Membership: "membership",
  ContributionDiscovery: "contribution-discovery",
  Organization: "organization",
  Explicit: "explicit",
  Submissions: "submissions",
  Attempts: "attempts",
  Associations: "associations",
} as const);
export type CollectiveObservationSource = (typeof CollectiveObservationSource)[keyof typeof CollectiveObservationSource];
export const AllCollectiveObservationSources = /*#__PURE__*/ Object.freeze([CollectiveObservationSource.Membership, CollectiveObservationSource.ContributionDiscovery, CollectiveObservationSource.Organization, CollectiveObservationSource.Explicit, CollectiveObservationSource.Submissions, CollectiveObservationSource.Attempts, CollectiveObservationSource.Associations]) as readonly CollectiveObservationSource[];
export function isCollectiveObservationSource(value: unknown): value is CollectiveObservationSource {
  return zCollectiveObservationSource.safeParse(value).success;
}

export const CollectiveSourceOutcome = /*#__PURE__*/ Object.freeze({
  Disclosed: "disclosed",
  NotDisclosed: "not_disclosed",
  Failed: "failed",
} as const);
export type CollectiveSourceOutcome = (typeof CollectiveSourceOutcome)[keyof typeof CollectiveSourceOutcome];
export const AllCollectiveSourceOutcomes = /*#__PURE__*/ Object.freeze([CollectiveSourceOutcome.Disclosed, CollectiveSourceOutcome.NotDisclosed, CollectiveSourceOutcome.Failed]) as readonly CollectiveSourceOutcome[];
export function isCollectiveSourceOutcome(value: unknown): value is CollectiveSourceOutcome {
  return zCollectiveSourceOutcome.safeParse(value).success;
}

export const LocalSyncPublicationFilter = /*#__PURE__*/ Object.freeze({
  All: "all",
  NotPublished: "not-published",
  Published: "published",
  Auto: "auto",
} as const);
export type LocalSyncPublicationFilter = (typeof LocalSyncPublicationFilter)[keyof typeof LocalSyncPublicationFilter];
export const AllLocalSyncPublicationFilters = /*#__PURE__*/ Object.freeze([LocalSyncPublicationFilter.All, LocalSyncPublicationFilter.NotPublished, LocalSyncPublicationFilter.Published, LocalSyncPublicationFilter.Auto]) as readonly LocalSyncPublicationFilter[];
export function isLocalSyncPublicationFilter(value: unknown): value is LocalSyncPublicationFilter {
  return zLocalSyncPublicationFilter.safeParse(value).success;
}

export const PageSize = /*#__PURE__*/ Object.freeze({
  P25: 25,
  P50: 50,
  P100: 100,
} as const);
export type PageSize = (typeof PageSize)[keyof typeof PageSize];
export const AllPageSizes = /*#__PURE__*/ Object.freeze([PageSize.P25, PageSize.P50, PageSize.P100]) as readonly PageSize[];
export function isPageSize(value: unknown): value is PageSize {
  return zPageSize.safeParse(value).success;
}

export const PublishOperationKind = /*#__PURE__*/ Object.freeze({
  Preserve: "preserve",
  Replace: "replace",
  Append: "append",
} as const);
export type PublishOperationKind = (typeof PublishOperationKind)[keyof typeof PublishOperationKind];
export const AllPublishOperationKinds = /*#__PURE__*/ Object.freeze([PublishOperationKind.Preserve, PublishOperationKind.Replace, PublishOperationKind.Append]) as readonly PublishOperationKind[];
export function isPublishOperationKind(value: unknown): value is PublishOperationKind {
  return zPublishOperationKind.safeParse(value).success;
}

export const VisibilityIntent = /*#__PURE__*/ Object.freeze({
  Private: "private",
  Public: "public",
} as const);
export type VisibilityIntent = (typeof VisibilityIntent)[keyof typeof VisibilityIntent];
export const AllVisibilityIntents = /*#__PURE__*/ Object.freeze([VisibilityIntent.Private, VisibilityIntent.Public]) as readonly VisibilityIntent[];
export function isVisibilityIntent(value: unknown): value is VisibilityIntent {
  return zVisibilityIntent.safeParse(value).success;
}

export const AnnotationAxis = /*#__PURE__*/ Object.freeze({
  Type: "type",
  Session: "session",
  Project: "project",
} as const);
export type AnnotationAxis = (typeof AnnotationAxis)[keyof typeof AnnotationAxis];
export const AllAnnotationAxes = /*#__PURE__*/ Object.freeze([AnnotationAxis.Type, AnnotationAxis.Session, AnnotationAxis.Project]) as readonly AnnotationAxis[];
export function isAnnotationAxis(value: unknown): value is AnnotationAxis {
  return zAnnotationAxis.safeParse(value).success;
}

export const AnnotationDatatype = /*#__PURE__*/ Object.freeze({
  Text: "text",
  Integer: "integer",
  Real: "real",
  Boolean: "boolean",
} as const);
export type AnnotationDatatype = (typeof AnnotationDatatype)[keyof typeof AnnotationDatatype];
export const AllAnnotationDatatypes = /*#__PURE__*/ Object.freeze([AnnotationDatatype.Text, AnnotationDatatype.Integer, AnnotationDatatype.Real, AnnotationDatatype.Boolean]) as readonly AnnotationDatatype[];
export function isAnnotationDatatype(value: unknown): value is AnnotationDatatype {
  return zAnnotationDatatype.safeParse(value).success;
}

export const AnnotationPushStatus = /*#__PURE__*/ Object.freeze({
  Created: "created",
  Updated: "updated",
  Skipped: "skipped",
  Error: "error",
} as const);
export type AnnotationPushStatus = (typeof AnnotationPushStatus)[keyof typeof AnnotationPushStatus];
export const AllAnnotationPushStatuses = /*#__PURE__*/ Object.freeze([AnnotationPushStatus.Created, AnnotationPushStatus.Updated, AnnotationPushStatus.Skipped, AnnotationPushStatus.Error]) as readonly AnnotationPushStatus[];
export function isAnnotationPushStatus(value: unknown): value is AnnotationPushStatus {
  return zAnnotationPushStatus.safeParse(value).success;
}

export const AnnotationStatus = /*#__PURE__*/ Object.freeze({
  Proposed: "proposed",
  Active: "active",
  Deprecated: "deprecated",
  Retired: "retired",
} as const);
export type AnnotationStatus = (typeof AnnotationStatus)[keyof typeof AnnotationStatus];
export const AllAnnotationStatuses = /*#__PURE__*/ Object.freeze([AnnotationStatus.Proposed, AnnotationStatus.Active, AnnotationStatus.Deprecated, AnnotationStatus.Retired]) as readonly AnnotationStatus[];
export function isAnnotationStatus(value: unknown): value is AnnotationStatus {
  return zAnnotationStatus.safeParse(value).success;
}

export const AnnotatorKind = /*#__PURE__*/ Object.freeze({
  Human: "human",
  Agent: "agent",
  Rule: "rule",
} as const);
export type AnnotatorKind = (typeof AnnotatorKind)[keyof typeof AnnotatorKind];
export const AllAnnotatorKinds = /*#__PURE__*/ Object.freeze([AnnotatorKind.Human, AnnotatorKind.Agent, AnnotatorKind.Rule]) as readonly AnnotatorKind[];
export function isAnnotatorKind(value: unknown): value is AnnotatorKind {
  return zAnnotatorKind.safeParse(value).success;
}

export const AssociationConclusion = /*#__PURE__*/ Object.freeze({
  Confirmed: "confirmed",
  Candidate: "candidate",
} as const);
export type AssociationConclusion = (typeof AssociationConclusion)[keyof typeof AssociationConclusion];
export const AllAssociationConclusions = /*#__PURE__*/ Object.freeze([AssociationConclusion.Confirmed, AssociationConclusion.Candidate]) as readonly AssociationConclusion[];
export function isAssociationConclusion(value: unknown): value is AssociationConclusion {
  return zAssociationConclusion.safeParse(value).success;
}

export const AssociationEvidenceKind = /*#__PURE__*/ Object.freeze({
  RecordedCommit: "recorded_commit",
  TouchedFile: "touched_file",
  BranchMembership: "branch_membership",
  TimeWindow: "time_window",
} as const);
export type AssociationEvidenceKind = (typeof AssociationEvidenceKind)[keyof typeof AssociationEvidenceKind];
export const AllAssociationEvidenceKinds = /*#__PURE__*/ Object.freeze([AssociationEvidenceKind.RecordedCommit, AssociationEvidenceKind.TouchedFile, AssociationEvidenceKind.BranchMembership, AssociationEvidenceKind.TimeWindow]) as readonly AssociationEvidenceKind[];
export function isAssociationEvidenceKind(value: unknown): value is AssociationEvidenceKind {
  return zAssociationEvidenceKind.safeParse(value).success;
}

export const BuiltinCommand = /*#__PURE__*/ Object.freeze({
  Exit: "exit",
  Compact: "compact",
  Clear: "clear",
  New: "new",
  Model: "model",
  Usage: "usage",
  Cost: "cost",
  Context: "context",
  Plugin: "plugin",
  Permissions: "permissions",
  Login: "login",
  Resume: "resume",
  Plan: "plan",
  Fast: "fast",
  Voice: "voice",
  Todos: "todos",
  ReloadPlugins: "reload-plugins",
  Sandbox: "sandbox",
  Config: "config",
  Statusline: "statusline",
  Upgrade: "upgrade",
  ExtraUsage: "extra-usage",
  RateLimitOptions: "rate-limit-options",
  PrivacySettings: "privacy-settings",
  Help: "help",
  Commands: "commands",
} as const);
export type BuiltinCommand = (typeof BuiltinCommand)[keyof typeof BuiltinCommand];
export const AllClaudeBuiltinCmds = /*#__PURE__*/ Object.freeze([BuiltinCommand.Exit, BuiltinCommand.Compact, BuiltinCommand.Clear, BuiltinCommand.New, BuiltinCommand.Model, BuiltinCommand.Usage, BuiltinCommand.Cost, BuiltinCommand.Context, BuiltinCommand.Plugin, BuiltinCommand.Permissions, BuiltinCommand.Login, BuiltinCommand.Resume, BuiltinCommand.Plan, BuiltinCommand.Fast, BuiltinCommand.Voice, BuiltinCommand.Todos, BuiltinCommand.ReloadPlugins, BuiltinCommand.Sandbox, BuiltinCommand.Config, BuiltinCommand.Statusline, BuiltinCommand.Upgrade, BuiltinCommand.ExtraUsage, BuiltinCommand.RateLimitOptions, BuiltinCommand.PrivacySettings, BuiltinCommand.Help, BuiltinCommand.Commands]) as readonly BuiltinCommand[];
export function isBuiltinCommand(value: unknown): value is BuiltinCommand {
  return zBuiltinCommand.safeParse(value).success;
}

export const ChangeBinding = /*#__PURE__*/ Object.freeze({
  Bound: "bound",
  Candidate: "candidate",
} as const);
export type ChangeBinding = (typeof ChangeBinding)[keyof typeof ChangeBinding];
export const AllChangeBindings = /*#__PURE__*/ Object.freeze([ChangeBinding.Bound, ChangeBinding.Candidate]) as readonly ChangeBinding[];
export function isChangeBinding(value: unknown): value is ChangeBinding {
  return zChangeBinding.safeParse(value).success;
}

export const ChannelTopic = /*#__PURE__*/ Object.freeze({
  Dashboard: "dashboard",
  Sessions: "sessions",
  SessionDetail: "session_detail",
  Trends: "trends",
  Quality: "quality",
  Annotations: "annotations",
  ProjectFamiliarity: "project_familiarity",
  Kickstart: "kickstart",
} as const);
export type ChannelTopic = (typeof ChannelTopic)[keyof typeof ChannelTopic];
export const AllChannelTopics = /*#__PURE__*/ Object.freeze([ChannelTopic.Dashboard, ChannelTopic.Sessions, ChannelTopic.SessionDetail, ChannelTopic.Trends, ChannelTopic.Quality, ChannelTopic.Annotations, ChannelTopic.ProjectFamiliarity, ChannelTopic.Kickstart]) as readonly ChannelTopic[];
export function isChannelTopic(value: unknown): value is ChannelTopic {
  return zChannelTopic.safeParse(value).success;
}

export const Confidence = /*#__PURE__*/ Object.freeze({
  High: "high",
  Medium: "medium",
  Low: "low",
} as const);
export type Confidence = (typeof Confidence)[keyof typeof Confidence];
export const AllConfidences = /*#__PURE__*/ Object.freeze([Confidence.High, Confidence.Medium, Confidence.Low]) as readonly Confidence[];
export function isConfidence(value: unknown): value is Confidence {
  return zConfidence.safeParse(value).success;
}

export const ContentKind = /*#__PURE__*/ Object.freeze({
  SessionDetail: "session_detail",
} as const);
export type ContentKind = (typeof ContentKind)[keyof typeof ContentKind];
export const AllContentKinds = /*#__PURE__*/ Object.freeze([ContentKind.SessionDetail]) as readonly ContentKind[];
export function isContentKind(value: unknown): value is ContentKind {
  return zContentKind.safeParse(value).success;
}

export const DecayLevel = /*#__PURE__*/ Object.freeze({
  Fresh: "fresh",
  Fading: "fading",
  Stale: "stale",
  Unexplored: "unexplored",
} as const);
export type DecayLevel = (typeof DecayLevel)[keyof typeof DecayLevel];
export const AllDecayLevels = /*#__PURE__*/ Object.freeze([DecayLevel.Fresh, DecayLevel.Fading, DecayLevel.Stale, DecayLevel.Unexplored]) as readonly DecayLevel[];
export function isDecayLevel(value: unknown): value is DecayLevel {
  return zDecayLevel.safeParse(value).success;
}

export const DiffLineKind = /*#__PURE__*/ Object.freeze({
  Context: "context",
  Add: "add",
  Delete: "del",
} as const);
export type DiffLineKind = (typeof DiffLineKind)[keyof typeof DiffLineKind];
export const AllDiffLineKinds = /*#__PURE__*/ Object.freeze([DiffLineKind.Context, DiffLineKind.Add, DiffLineKind.Delete]) as readonly DiffLineKind[];
export function isDiffLineKind(value: unknown): value is DiffLineKind {
  return zDiffLineKind.safeParse(value).success;
}

export const EdgeViolationKind = /*#__PURE__*/ Object.freeze({
  Cycle: "cycle",
  WrongWay: "wrong_way",
} as const);
export type EdgeViolationKind = (typeof EdgeViolationKind)[keyof typeof EdgeViolationKind];
export const AllEdgeViolationKinds = /*#__PURE__*/ Object.freeze([EdgeViolationKind.Cycle, EdgeViolationKind.WrongWay]) as readonly EdgeViolationKind[];
export function isEdgeViolationKind(value: unknown): value is EdgeViolationKind {
  return zEdgeViolationKind.safeParse(value).success;
}

export const EntryType = /*#__PURE__*/ Object.freeze({
  Text: "text",
  ToolUse: "tool_use",
  ToolResult: "tool_result",
  Thinking: "thinking",
  System: "system",
  Error: "error",
  Result: "result",
  Image: "image",
} as const);
export type EntryType = (typeof EntryType)[keyof typeof EntryType];
export const AllEntryTypes = /*#__PURE__*/ Object.freeze([EntryType.Text, EntryType.ToolUse, EntryType.ToolResult, EntryType.Thinking, EntryType.System, EntryType.Error, EntryType.Result, EntryType.Image]) as readonly EntryType[];
export function isEntryType(value: unknown): value is EntryType {
  return zEntryType.safeParse(value).success;
}

export const TurnPartType = /*#__PURE__*/ Object.freeze({
  Text: "text",
  Image: "image",
} as const);
export type TurnPartType = (typeof TurnPartType)[keyof typeof TurnPartType];
export const AllTurnPartTypes = /*#__PURE__*/ Object.freeze([TurnPartType.Text, TurnPartType.Image]) as readonly TurnPartType[];
export function isTurnPartType(value: unknown): value is TurnPartType {
  return zTurnPartType.safeParse(value).success;
}

export const ImageMediaType = /*#__PURE__*/ Object.freeze({
  Png: "image/png",
  Jpeg: "image/jpeg",
} as const);
export type ImageMediaType = (typeof ImageMediaType)[keyof typeof ImageMediaType];
export const AllImageMediaTypes = /*#__PURE__*/ Object.freeze([ImageMediaType.Png, ImageMediaType.Jpeg]) as readonly ImageMediaType[];
export function isImageMediaType(value: unknown): value is ImageMediaType {
  return zImageMediaType.safeParse(value).success;
}

export const OmittedReason = /*#__PURE__*/ Object.freeze({
  TooLarge: "too_large",
  Unsupported: "unsupported",
  Missing: "missing",
  NotPublished: "not_published",
} as const);
export type OmittedReason = (typeof OmittedReason)[keyof typeof OmittedReason];
export const AllOmittedReasons = /*#__PURE__*/ Object.freeze([OmittedReason.TooLarge, OmittedReason.Unsupported, OmittedReason.Missing, OmittedReason.NotPublished]) as readonly OmittedReason[];
export function isOmittedReason(value: unknown): value is OmittedReason {
  return zOmittedReason.safeParse(value).success;
}

export const FileChangeStatus = /*#__PURE__*/ Object.freeze({
  Modified: "M",
  Added: "A",
  Deleted: "D",
  Renamed: "R",
} as const);
export type FileChangeStatus = (typeof FileChangeStatus)[keyof typeof FileChangeStatus];
export const AllFileChangeStatuses = /*#__PURE__*/ Object.freeze([FileChangeStatus.Modified, FileChangeStatus.Added, FileChangeStatus.Deleted, FileChangeStatus.Renamed]) as readonly FileChangeStatus[];
export function isFileChangeStatus(value: unknown): value is FileChangeStatus {
  return zFileChangeStatus.safeParse(value).success;
}

export const Harness = /*#__PURE__*/ Object.freeze({
  ClaudeCode: "claude-code",
  GeminiCLI: "gemini-cli",
  Codex: "codex",
  OpenCode: "opencode",
  Cursor: "cursor",
  Antigravity: "antigravity",
  Strike: "strike",
  Pi: "pi",
  GrokBuild: "grok-build",
  DevinDesktop: "devin-desktop",
  Cline: "cline",
  Kiro: "kiro",
  KiroCLI: "kiro-cli",
  KiroCrew: "kiro-crew",
  AntigravityCLI: "antigravity-cli",
  AntigravityIDE: "antigravity-ide",
} as const);
export type Harness = (typeof Harness)[keyof typeof Harness];
/**
 * AllHarnesses is the declared subset of Harness, not the full
 * known set. It includes archived Gemini CLI, which has no harvester. Each
 * Peasant build's adapter registry owns which harnesses it can harvest. Every
 * Harness member remains individually valid and accepted by isHarness.
 */
export const AllHarnesses = /*#__PURE__*/ Object.freeze([Harness.ClaudeCode, Harness.GeminiCLI, Harness.Codex, Harness.OpenCode, Harness.Cursor, Harness.Strike, Harness.Pi, Harness.AntigravityCLI]) as readonly Harness[];
export function isHarness(value: unknown): value is Harness {
  return zHarness.safeParse(value).success;
}

export const InsightKind = /*#__PURE__*/ Object.freeze({
  Decision: "decision",
  Friction: "friction",
  Unusual: "unusual",
  RetryLoop: "retry_loop",
} as const);
export type InsightKind = (typeof InsightKind)[keyof typeof InsightKind];
export const AllInsightKinds = /*#__PURE__*/ Object.freeze([InsightKind.Decision, InsightKind.Friction, InsightKind.Unusual, InsightKind.RetryLoop]) as readonly InsightKind[];
export function isInsightKind(value: unknown): value is InsightKind {
  return zInsightKind.safeParse(value).success;
}

export const InsightProvenance = /*#__PURE__*/ Object.freeze({
  Mechanical: "mechanical",
  Mined: "mined",
} as const);
export type InsightProvenance = (typeof InsightProvenance)[keyof typeof InsightProvenance];
export const AllInsightProvenances = /*#__PURE__*/ Object.freeze([InsightProvenance.Mechanical, InsightProvenance.Mined]) as readonly InsightProvenance[];
export function isInsightProvenance(value: unknown): value is InsightProvenance {
  return zInsightProvenance.safeParse(value).success;
}

export const InteractionType = /*#__PURE__*/ Object.freeze({
  Mentioned: "mentioned",
  Read: "read",
  Discussed: "discussed",
  Questioned: "questioned",
} as const);
export type InteractionType = (typeof InteractionType)[keyof typeof InteractionType];
export const AllInteractionTypes = /*#__PURE__*/ Object.freeze([InteractionType.Mentioned, InteractionType.Read, InteractionType.Discussed, InteractionType.Questioned]) as readonly InteractionType[];
export function isInteractionType(value: unknown): value is InteractionType {
  return zInteractionType.safeParse(value).success;
}

export const License = /*#__PURE__*/ Object.freeze({
  CC0: "CC0-1.0",
  CCBY: "CC-BY-4.0",
  CCBYSA: "CC-BY-SA-4.0",
} as const);
export type License = (typeof License)[keyof typeof License];
export const AllLicenses = /*#__PURE__*/ Object.freeze([License.CC0, License.CCBY, License.CCBYSA]) as readonly License[];
export function isLicense(value: unknown): value is License {
  return zLicense.safeParse(value).success;
}

export const MapNodeKind = /*#__PURE__*/ Object.freeze({
  Module: "module",
  Package: "package",
  File: "file",
} as const);
export type MapNodeKind = (typeof MapNodeKind)[keyof typeof MapNodeKind];
export const AllMapNodeKinds = /*#__PURE__*/ Object.freeze([MapNodeKind.Module, MapNodeKind.Package, MapNodeKind.File]) as readonly MapNodeKind[];
export function isMapNodeKind(value: unknown): value is MapNodeKind {
  return zMapNodeKind.safeParse(value).success;
}

export const MessageType = /*#__PURE__*/ Object.freeze({
  Subscribe: "subscribe",
  Unsubscribe: "unsubscribe",
  Dashboard: "dashboard",
  Sessions: "sessions",
  SessionDetail: "session_detail",
  Trends: "trends",
  Quality: "quality",
  Annotations: "annotations",
  ProjectFamiliarity: "project_familiarity",
  Connected: "connected",
  Error: "error",
  Kickstart: "kickstart",
  KickstartPreview: "kickstart_preview",
} as const);
export type MessageType = (typeof MessageType)[keyof typeof MessageType];
export const AllMessageTypes = /*#__PURE__*/ Object.freeze([MessageType.Subscribe, MessageType.Unsubscribe, MessageType.Dashboard, MessageType.Sessions, MessageType.SessionDetail, MessageType.Trends, MessageType.Quality, MessageType.Annotations, MessageType.ProjectFamiliarity, MessageType.Connected, MessageType.Error, MessageType.Kickstart, MessageType.KickstartPreview]) as readonly MessageType[];
export function isMessageType(value: unknown): value is MessageType {
  return zMessageType.safeParse(value).success;
}

export const ReadAttributionState = /*#__PURE__*/ Object.freeze({
  Complete: "complete",
  Partial: "partial",
  Unavailable: "unavailable",
} as const);
export type ReadAttributionState = (typeof ReadAttributionState)[keyof typeof ReadAttributionState];
export const AllReadAttributionStates = /*#__PURE__*/ Object.freeze([ReadAttributionState.Complete, ReadAttributionState.Partial, ReadAttributionState.Unavailable]) as readonly ReadAttributionState[];
export function isReadAttributionState(value: unknown): value is ReadAttributionState {
  return zReadAttributionState.safeParse(value).success;
}

export const ReadStateGrade = /*#__PURE__*/ Object.freeze({
  None: "none",
  Viewed: "viewed",
  Reviewed: "reviewed",
  ReviewedInDetail: "reviewed_in_detail",
} as const);
export type ReadStateGrade = (typeof ReadStateGrade)[keyof typeof ReadStateGrade];
export const AllReadStateGrades = /*#__PURE__*/ Object.freeze([ReadStateGrade.None, ReadStateGrade.Viewed, ReadStateGrade.Reviewed, ReadStateGrade.ReviewedInDetail]) as readonly ReadStateGrade[];
export function isReadStateGrade(value: unknown): value is ReadStateGrade {
  return zReadStateGrade.safeParse(value).success;
}

export const RewriteMethod = /*#__PURE__*/ Object.freeze({
  Hash: "hash",
  PatchID: "patch_id",
  AuthorIdentity: "author_identity",
  MessageEmbedded: "message_embedded",
  Temporal: "temporal",
  None: "none",
} as const);
export type RewriteMethod = (typeof RewriteMethod)[keyof typeof RewriteMethod];
export const AllRewriteMethods = /*#__PURE__*/ Object.freeze([RewriteMethod.Hash, RewriteMethod.PatchID, RewriteMethod.AuthorIdentity, RewriteMethod.MessageEmbedded, RewriteMethod.Temporal, RewriteMethod.None]) as readonly RewriteMethod[];
export function isRewriteMethod(value: unknown): value is RewriteMethod {
  return zRewriteMethod.safeParse(value).success;
}

export const RewriteResolution = /*#__PURE__*/ Object.freeze({
  Live: "live",
  Rewritten: "rewritten",
  Unresolved: "unresolved",
} as const);
export type RewriteResolution = (typeof RewriteResolution)[keyof typeof RewriteResolution];
export const AllRewriteResolutions = /*#__PURE__*/ Object.freeze([RewriteResolution.Live, RewriteResolution.Rewritten, RewriteResolution.Unresolved]) as readonly RewriteResolution[];
export function isRewriteResolution(value: unknown): value is RewriteResolution {
  return zRewriteResolution.safeParse(value).success;
}

export const Role = /*#__PURE__*/ Object.freeze({
  User: "user",
  Assistant: "assistant",
  Tool: "tool",
  System: "system",
} as const);
export type Role = (typeof Role)[keyof typeof Role];
export const AllRoles = /*#__PURE__*/ Object.freeze([Role.User, Role.Assistant, Role.Tool, Role.System]) as readonly Role[];
export function isRole(value: unknown): value is Role {
  return zRole.safeParse(value).success;
}

export const ScaleKind = /*#__PURE__*/ Object.freeze({
  Nominal: "nominal",
  Ordinal: "ordinal",
  Continuous: "continuous",
} as const);
export type ScaleKind = (typeof ScaleKind)[keyof typeof ScaleKind];
export const AllScaleKinds = /*#__PURE__*/ Object.freeze([ScaleKind.Nominal, ScaleKind.Ordinal, ScaleKind.Continuous]) as readonly ScaleKind[];
export function isScaleKind(value: unknown): value is ScaleKind {
  return zScaleKind.safeParse(value).success;
}

export const SessionOrigin = /*#__PURE__*/ Object.freeze({
  User: "user",
  Agent: "agent",
  Unknown: "unknown",
} as const);
export type SessionOrigin = (typeof SessionOrigin)[keyof typeof SessionOrigin];
export const AllSessionOrigins = /*#__PURE__*/ Object.freeze([SessionOrigin.User, SessionOrigin.Agent, SessionOrigin.Unknown]) as readonly SessionOrigin[];
export function isSessionOrigin(value: unknown): value is SessionOrigin {
  return zSessionOrigin.safeParse(value).success;
}

export const SessionOutcome = /*#__PURE__*/ Object.freeze({
  Resolved: "resolved",
  Partial: "partial",
  Failed: "failed",
} as const);
export type SessionOutcome = (typeof SessionOutcome)[keyof typeof SessionOutcome];
export const AllOutcomes = /*#__PURE__*/ Object.freeze([SessionOutcome.Resolved, SessionOutcome.Partial, SessionOutcome.Failed]) as readonly SessionOutcome[];
export function isSessionOutcome(value: unknown): value is SessionOutcome {
  return zSessionOutcome.safeParse(value).success;
}

export const SourceFormat = /*#__PURE__*/ Object.freeze({
  JSONL: "jsonl",
  JSON: "json",
} as const);
export type SourceFormat = (typeof SourceFormat)[keyof typeof SourceFormat];
export const AllSourceFormats = /*#__PURE__*/ Object.freeze([SourceFormat.JSONL, SourceFormat.JSON]) as readonly SourceFormat[];
export function isSourceFormat(value: unknown): value is SourceFormat {
  return zSourceFormat.safeParse(value).success;
}

export const StopReason = /*#__PURE__*/ Object.freeze({
  EndTurn: "end_turn",
  Cancelled: "cancelled",
  MaxTokens: "max_tokens",
  MaxTurnRequests: "max_turn_requests",
  Refusal: "refusal",
} as const);
export type StopReason = (typeof StopReason)[keyof typeof StopReason];
export const AllStopReasons = /*#__PURE__*/ Object.freeze([StopReason.EndTurn, StopReason.Cancelled, StopReason.MaxTokens, StopReason.MaxTurnRequests, StopReason.Refusal]) as readonly StopReason[];
export function isStopReason(value: unknown): value is StopReason {
  return zStopReason.safeParse(value).success;
}

export const TargetKind = /*#__PURE__*/ Object.freeze({
  Session: "session",
  Entry: "entry",
  Annotation: "annotation",
  Project: "project",
  FileVersion: "file_version",
  Association: "association",
} as const);
export type TargetKind = (typeof TargetKind)[keyof typeof TargetKind];
export const AllTargetKinds = /*#__PURE__*/ Object.freeze([TargetKind.Session, TargetKind.Entry, TargetKind.Annotation, TargetKind.Project, TargetKind.FileVersion, TargetKind.Association]) as readonly TargetKind[];
export function isTargetKind(value: unknown): value is TargetKind {
  return zTargetKind.safeParse(value).success;
}

export const ToolCallKind = /*#__PURE__*/ Object.freeze({
  Read: "read",
  Edit: "edit",
  Delete: "delete",
  Move: "move",
  Search: "search",
  Execute: "execute",
  Think: "think",
  Fetch: "fetch",
  Other: "other",
} as const);
export type ToolCallKind = (typeof ToolCallKind)[keyof typeof ToolCallKind];
export const AllToolCallKinds = /*#__PURE__*/ Object.freeze([ToolCallKind.Read, ToolCallKind.Edit, ToolCallKind.Delete, ToolCallKind.Move, ToolCallKind.Search, ToolCallKind.Execute, ToolCallKind.Think, ToolCallKind.Fetch, ToolCallKind.Other]) as readonly ToolCallKind[];
export function isToolCallKind(value: unknown): value is ToolCallKind {
  return zToolCallKind.safeParse(value).success;
}

export const TypeOrigin = /*#__PURE__*/ Object.freeze({
  System: "system",
  User: "user",
  Group: "group",
} as const);
export type TypeOrigin = (typeof TypeOrigin)[keyof typeof TypeOrigin];
export const AllTypeOrigins = /*#__PURE__*/ Object.freeze([TypeOrigin.System, TypeOrigin.User, TypeOrigin.Group]) as readonly TypeOrigin[];
export function isTypeOrigin(value: unknown): value is TypeOrigin {
  return zTypeOrigin.safeParse(value).success;
}

export const ValueDomainKind = /*#__PURE__*/ Object.freeze({
  Enumerated: "enumerated",
  Described: "described",
} as const);
export type ValueDomainKind = (typeof ValueDomainKind)[keyof typeof ValueDomainKind];
export const AllValueDomainKinds = /*#__PURE__*/ Object.freeze([ValueDomainKind.Enumerated, ValueDomainKind.Described]) as readonly ValueDomainKind[];
export function isValueDomainKind(value: unknown): value is ValueDomainKind {
  return zValueDomainKind.safeParse(value).success;
}

export const TranscriptUpdateLicense = /*#__PURE__*/ Object.freeze({
  Clear: "",
  CC0: "CC0-1.0",
  CCBY: "CC-BY-4.0",
  CCBYSA: "CC-BY-SA-4.0",
} as const);
export type TranscriptUpdateLicense = (typeof TranscriptUpdateLicense)[keyof typeof TranscriptUpdateLicense];
export const AllTranscriptUpdateLicenses = /*#__PURE__*/ Object.freeze([TranscriptUpdateLicense.Clear, TranscriptUpdateLicense.CC0, TranscriptUpdateLicense.CCBY, TranscriptUpdateLicense.CCBYSA]) as readonly TranscriptUpdateLicense[];
export function isTranscriptUpdateLicense(value: unknown): value is TranscriptUpdateLicense {
  return zTranscriptUpdateLicense.safeParse(value).success;
}

export const TranscriptUpdateVisibility = /*#__PURE__*/ Object.freeze({
  Private: "private",
  Public: "public",
} as const);
export type TranscriptUpdateVisibility = (typeof TranscriptUpdateVisibility)[keyof typeof TranscriptUpdateVisibility];
export const AllTranscriptUpdateVisibilities = /*#__PURE__*/ Object.freeze([TranscriptUpdateVisibility.Private, TranscriptUpdateVisibility.Public]) as readonly TranscriptUpdateVisibility[];
export function isTranscriptUpdateVisibility(value: unknown): value is TranscriptUpdateVisibility {
  return zTranscriptUpdateVisibility.safeParse(value).success;
}

export const VillageAssignableCollectiveRole = /*#__PURE__*/ Object.freeze({
  Contributor: "contributor",
  Member: "member",
} as const);
export type VillageAssignableCollectiveRole = (typeof VillageAssignableCollectiveRole)[keyof typeof VillageAssignableCollectiveRole];
export const AllVillageAssignableCollectiveRoles = /*#__PURE__*/ Object.freeze([VillageAssignableCollectiveRole.Contributor, VillageAssignableCollectiveRole.Member]) as readonly VillageAssignableCollectiveRole[];
export function isVillageAssignableCollectiveRole(value: unknown): value is VillageAssignableCollectiveRole {
  return zVillageAssignableCollectiveRole.safeParse(value).success;
}

export const VillageContributionStatus = /*#__PURE__*/ Object.freeze({
  Approved: "approved",
  Pending: "pending",
} as const);
export type VillageContributionStatus = (typeof VillageContributionStatus)[keyof typeof VillageContributionStatus];
export const AllVillageContributionStatuses = /*#__PURE__*/ Object.freeze([VillageContributionStatus.Approved, VillageContributionStatus.Pending]) as readonly VillageContributionStatus[];
export function isVillageContributionStatus(value: unknown): value is VillageContributionStatus {
  return zVillageContributionStatus.safeParse(value).success;
}

export const VillageCollectiveAcceptanceMode = /*#__PURE__*/ Object.freeze({
  Open: "open",
  VerifiedOnly: "verified_only",
  Curated: "curated",
} as const);
export type VillageCollectiveAcceptanceMode = (typeof VillageCollectiveAcceptanceMode)[keyof typeof VillageCollectiveAcceptanceMode];
export const AllVillageCollectiveAcceptanceModes = /*#__PURE__*/ Object.freeze([VillageCollectiveAcceptanceMode.Open, VillageCollectiveAcceptanceMode.VerifiedOnly, VillageCollectiveAcceptanceMode.Curated]) as readonly VillageCollectiveAcceptanceMode[];
export function isVillageCollectiveAcceptanceMode(value: unknown): value is VillageCollectiveAcceptanceMode {
  return zVillageCollectiveAcceptanceMode.safeParse(value).success;
}

export const VillageCollectiveDataAccess = /*#__PURE__*/ Object.freeze({
  MembersOnly: "members_only",
  Contributors: "contributors",
  Public: "public",
} as const);
export type VillageCollectiveDataAccess = (typeof VillageCollectiveDataAccess)[keyof typeof VillageCollectiveDataAccess];
export const AllVillageCollectiveDataAccessPolicies = /*#__PURE__*/ Object.freeze([VillageCollectiveDataAccess.MembersOnly, VillageCollectiveDataAccess.Contributors, VillageCollectiveDataAccess.Public]) as readonly VillageCollectiveDataAccess[];
export function isVillageCollectiveDataAccess(value: unknown): value is VillageCollectiveDataAccess {
  return zVillageCollectiveDataAccess.safeParse(value).success;
}

export const VillageCollectiveRole = /*#__PURE__*/ Object.freeze({
  Owner: "owner",
  Member: "member",
  Contributor: "contributor",
  Pending: "pending",
} as const);
export type VillageCollectiveRole = (typeof VillageCollectiveRole)[keyof typeof VillageCollectiveRole];
export const AllVillageCollectiveRoles = /*#__PURE__*/ Object.freeze([VillageCollectiveRole.Owner, VillageCollectiveRole.Member, VillageCollectiveRole.Contributor, VillageCollectiveRole.Pending]) as readonly VillageCollectiveRole[];
export function isVillageCollectiveRole(value: unknown): value is VillageCollectiveRole {
  return zVillageCollectiveRole.safeParse(value).success;
}

export const VillageCollectiveViewerRole = /*#__PURE__*/ Object.freeze({
  None: "",
  Owner: "owner",
  Member: "member",
  Contributor: "contributor",
  Pending: "pending",
} as const);
export type VillageCollectiveViewerRole = (typeof VillageCollectiveViewerRole)[keyof typeof VillageCollectiveViewerRole];
export const AllVillageCollectiveViewerRoles = /*#__PURE__*/ Object.freeze([VillageCollectiveViewerRole.None, VillageCollectiveViewerRole.Owner, VillageCollectiveViewerRole.Member, VillageCollectiveViewerRole.Contributor, VillageCollectiveViewerRole.Pending]) as readonly VillageCollectiveViewerRole[];
export function isVillageCollectiveViewerRole(value: unknown): value is VillageCollectiveViewerRole {
  return zVillageCollectiveViewerRole.safeParse(value).success;
}

export const VillageContributableView = /*#__PURE__*/ Object.freeze({
  Grouped: "grouped",
  Paged: "paged",
  Snapshot: "snapshot",
} as const);
export type VillageContributableView = (typeof VillageContributableView)[keyof typeof VillageContributableView];
export const AllVillageContributableViews = /*#__PURE__*/ Object.freeze([VillageContributableView.Grouped, VillageContributableView.Paged, VillageContributableView.Snapshot]) as readonly VillageContributableView[];
export function isVillageContributableView(value: unknown): value is VillageContributableView {
  return zVillageContributableView.safeParse(value).success;
}

export const VillageContributionErrorCode = /*#__PURE__*/ Object.freeze({
  Moved: "moved",
  Missing: "missing",
  PrivateUnapproved: "private_unapproved",
  Conflict: "conflict",
  Policy: "policy",
  Membership: "membership",
  StaleSelection: "stale_selection",
  SnapshotTimeout: "snapshot_timeout",
  SnapshotBusy: "snapshot_busy",
  SnapshotTooLarge: "snapshot_too_large",
} as const);
export type VillageContributionErrorCode = (typeof VillageContributionErrorCode)[keyof typeof VillageContributionErrorCode];
export const AllVillageContributionErrorCodes = /*#__PURE__*/ Object.freeze([VillageContributionErrorCode.Moved, VillageContributionErrorCode.Missing, VillageContributionErrorCode.PrivateUnapproved, VillageContributionErrorCode.Conflict, VillageContributionErrorCode.Policy, VillageContributionErrorCode.Membership, VillageContributionErrorCode.StaleSelection, VillageContributionErrorCode.SnapshotTimeout, VillageContributionErrorCode.SnapshotBusy, VillageContributionErrorCode.SnapshotTooLarge]) as readonly VillageContributionErrorCode[];
export function isVillageContributionErrorCode(value: unknown): value is VillageContributionErrorCode {
  return zVillageContributionErrorCode.safeParse(value).success;
}

export const VillageProjectNameSource = /*#__PURE__*/ Object.freeze({
  Override: "override",
  Consented: "consented",
  Remote: "remote",
  Path: "path",
  Privacy: "privacy",
} as const);
export type VillageProjectNameSource = (typeof VillageProjectNameSource)[keyof typeof VillageProjectNameSource];
export const AllVillageProjectNameSources = /*#__PURE__*/ Object.freeze([VillageProjectNameSource.Override, VillageProjectNameSource.Consented, VillageProjectNameSource.Remote, VillageProjectNameSource.Path, VillageProjectNameSource.Privacy]) as readonly VillageProjectNameSource[];
export function isVillageProjectNameSource(value: unknown): value is VillageProjectNameSource {
  return zVillageProjectNameSource.safeParse(value).success;
}

export const VillageReviewDecision = /*#__PURE__*/ Object.freeze({
  Approved: "approved",
  Rejected: "rejected",
} as const);
export type VillageReviewDecision = (typeof VillageReviewDecision)[keyof typeof VillageReviewDecision];
export const AllVillageReviewDecisions = /*#__PURE__*/ Object.freeze([VillageReviewDecision.Approved, VillageReviewDecision.Rejected]) as readonly VillageReviewDecision[];
export function isVillageReviewDecision(value: unknown): value is VillageReviewDecision {
  return zVillageReviewDecision.safeParse(value).success;
}

export const VillageShareEventActor = /*#__PURE__*/ Object.freeze({
  None: "",
  Owner: "owner",
  Collective: "collective",
  Moderator: "moderator",
} as const);
export type VillageShareEventActor = (typeof VillageShareEventActor)[keyof typeof VillageShareEventActor];
export const AllVillageShareEventActors = /*#__PURE__*/ Object.freeze([VillageShareEventActor.None, VillageShareEventActor.Owner, VillageShareEventActor.Collective, VillageShareEventActor.Moderator]) as readonly VillageShareEventActor[];
export function isVillageShareEventActor(value: unknown): value is VillageShareEventActor {
  return zVillageShareEventActor.safeParse(value).success;
}

export const VillageShareStatus = /*#__PURE__*/ Object.freeze({
  Pending: "pending",
  Approved: "approved",
  Rejected: "rejected",
  Retracted: "retracted",
  Revoked: "revoked",
} as const);
export type VillageShareStatus = (typeof VillageShareStatus)[keyof typeof VillageShareStatus];
export const AllVillageShareStatuses = /*#__PURE__*/ Object.freeze([VillageShareStatus.Pending, VillageShareStatus.Approved, VillageShareStatus.Rejected, VillageShareStatus.Retracted, VillageShareStatus.Revoked]) as readonly VillageShareStatus[];
export function isVillageShareStatus(value: unknown): value is VillageShareStatus {
  return zVillageShareStatus.safeParse(value).success;
}

export const VillageTranscriptDeletionPolicy = /*#__PURE__*/ Object.freeze({
  UserChoice: "user_choice",
  Mandatory: "mandatory",
} as const);
export type VillageTranscriptDeletionPolicy = (typeof VillageTranscriptDeletionPolicy)[keyof typeof VillageTranscriptDeletionPolicy];
export const AllVillageTranscriptDeletionPolicies = /*#__PURE__*/ Object.freeze([VillageTranscriptDeletionPolicy.UserChoice, VillageTranscriptDeletionPolicy.Mandatory]) as readonly VillageTranscriptDeletionPolicy[];
export function isVillageTranscriptDeletionPolicy(value: unknown): value is VillageTranscriptDeletionPolicy {
  return zVillageTranscriptDeletionPolicy.safeParse(value).success;
}

export const VillageTranscriptVisibility = /*#__PURE__*/ Object.freeze({
  Private: "private",
  Shared: "shared",
  Public: "public",
} as const);
export type VillageTranscriptVisibility = (typeof VillageTranscriptVisibility)[keyof typeof VillageTranscriptVisibility];
export const AllVillageTranscriptVisibilities = /*#__PURE__*/ Object.freeze([VillageTranscriptVisibility.Private, VillageTranscriptVisibility.Shared, VillageTranscriptVisibility.Public]) as readonly VillageTranscriptVisibility[];
export function isVillageTranscriptVisibility(value: unknown): value is VillageTranscriptVisibility {
  return zVillageTranscriptVisibility.safeParse(value).success;
}

export const Visibility = /*#__PURE__*/ Object.freeze({
  Private: "private",
  Group: "group",
  Public: "public",
} as const);
export type Visibility = (typeof Visibility)[keyof typeof Visibility];
export const AllVisibilities = /*#__PURE__*/ Object.freeze([Visibility.Private, Visibility.Group, Visibility.Public]) as readonly Visibility[];
export function isVisibility(value: unknown): value is Visibility {
  return zVisibility.safeParse(value).success;
}

export const UsageScope = /*#__PURE__*/ Object.freeze({
  Assistant: "assistant",
  Tool: "tool",
  Summary: "summary",
} as const);
export type UsageScope = (typeof UsageScope)[keyof typeof UsageScope];
export const AllUsageScopes = /*#__PURE__*/ Object.freeze([UsageScope.Assistant, UsageScope.Tool, UsageScope.Summary]) as readonly UsageScope[];
export function isUsageScope(value: unknown): value is UsageScope {
  return zUsageScope.safeParse(value).success;
}

export const UsageCompleteness = /*#__PURE__*/ Object.freeze({
  Complete: "complete",
  Partial: "partial",
  Unknown: "unknown",
} as const);
export type UsageCompleteness = (typeof UsageCompleteness)[keyof typeof UsageCompleteness];
export const AllUsageCompleteness = /*#__PURE__*/ Object.freeze([UsageCompleteness.Complete, UsageCompleteness.Partial, UsageCompleteness.Unknown]) as readonly UsageCompleteness[];
export function isUsageCompleteness(value: unknown): value is UsageCompleteness {
  return zUsageCompleteness.safeParse(value).success;
}

export const NativeMetadataKind = /*#__PURE__*/ Object.freeze({
  PiCustomData: "pi.custom.data",
  PiCustomMessageDetails: "pi.custommessage.details",
  PiToolResultDetails: "pi.toolresult.details",
  PiCompactionDetails: "pi.compaction.details",
  PiBranchSummaryDetails: "pi.branchsummary.details",
  ClaudeCodeCompactionDetails: "claude-code.compaction.details",
} as const);
export type NativeMetadataKind = (typeof NativeMetadataKind)[keyof typeof NativeMetadataKind];
export const AllNativeMetadataKinds = /*#__PURE__*/ Object.freeze([NativeMetadataKind.PiCustomData, NativeMetadataKind.PiCustomMessageDetails, NativeMetadataKind.PiToolResultDetails, NativeMetadataKind.PiCompactionDetails, NativeMetadataKind.PiBranchSummaryDetails, NativeMetadataKind.ClaudeCodeCompactionDetails]) as readonly NativeMetadataKind[];
export function isNativeMetadataKind(value: unknown): value is NativeMetadataKind {
  return zNativeMetadataKind.safeParse(value).success;
}

export const NativeMetadataSourceType = /*#__PURE__*/ Object.freeze({
  PiCustom: "pi.custom",
  PiCustomMessage: "pi.custom_message",
  PiMessage: "pi.message",
  PiCompaction: "pi.compaction",
  PiBranchSummary: "pi.branch_summary",
  ClaudeCodeCompaction: "claude-code.compaction",
} as const);
export type NativeMetadataSourceType = (typeof NativeMetadataSourceType)[keyof typeof NativeMetadataSourceType];
export const AllNativeMetadataSourceTypes = /*#__PURE__*/ Object.freeze([NativeMetadataSourceType.PiCustom, NativeMetadataSourceType.PiCustomMessage, NativeMetadataSourceType.PiMessage, NativeMetadataSourceType.PiCompaction, NativeMetadataSourceType.PiBranchSummary, NativeMetadataSourceType.ClaudeCodeCompaction]) as readonly NativeMetadataSourceType[];
export function isNativeMetadataSourceType(value: unknown): value is NativeMetadataSourceType {
  return zNativeMetadataSourceType.safeParse(value).success;
}

export const NativePiMessageRole = /*#__PURE__*/ Object.freeze({
  ToolResult: "toolResult",
} as const);
export type NativePiMessageRole = (typeof NativePiMessageRole)[keyof typeof NativePiMessageRole];
export const AllNativePiMessageRoles = /*#__PURE__*/ Object.freeze([NativePiMessageRole.ToolResult]) as readonly NativePiMessageRole[];
export function isNativePiMessageRole(value: unknown): value is NativePiMessageRole {
  return zNativePiMessageRole.safeParse(value).success;
}

export const ClaudeCodeCompactionTrigger = /*#__PURE__*/ Object.freeze({
  Auto: "auto",
  Manual: "manual",
} as const);
export type ClaudeCodeCompactionTrigger = (typeof ClaudeCodeCompactionTrigger)[keyof typeof ClaudeCodeCompactionTrigger];
export const AllClaudeCodeCompactionTriggers = /*#__PURE__*/ Object.freeze([ClaudeCodeCompactionTrigger.Auto, ClaudeCodeCompactionTrigger.Manual]) as readonly ClaudeCodeCompactionTrigger[];
export function isClaudeCodeCompactionTrigger(value: unknown): value is ClaudeCodeCompactionTrigger {
  return zClaudeCodeCompactionTrigger.safeParse(value).success;
}

export const DigestItemKind = /*#__PURE__*/ Object.freeze({
  Session: "session",
  Prompt: "prompt",
  Skill: "skill",
  Commit: "commit",
} as const);
export type DigestItemKind = (typeof DigestItemKind)[keyof typeof DigestItemKind];
export const AllDigestItemKinds = /*#__PURE__*/ Object.freeze([DigestItemKind.Session, DigestItemKind.Prompt, DigestItemKind.Skill, DigestItemKind.Commit]) as readonly DigestItemKind[];
export function isDigestItemKind(value: unknown): value is DigestItemKind {
  return zDigestItemKind.safeParse(value).success;
}

export const VillagePullRequestAttachmentState = /*#__PURE__*/ Object.freeze({
  Requested: "requested",
  Waiting: "waiting",
  Preview: "preview",
  Attached: "attached",
  Detached: "detached",
} as const);
export type VillagePullRequestAttachmentState = (typeof VillagePullRequestAttachmentState)[keyof typeof VillagePullRequestAttachmentState];
export const AllVillagePullRequestAttachmentStates = /*#__PURE__*/ Object.freeze([VillagePullRequestAttachmentState.Requested, VillagePullRequestAttachmentState.Waiting, VillagePullRequestAttachmentState.Preview, VillagePullRequestAttachmentState.Attached, VillagePullRequestAttachmentState.Detached]) as readonly VillagePullRequestAttachmentState[];
export function isVillagePullRequestAttachmentState(value: unknown): value is VillagePullRequestAttachmentState {
  return zVillagePullRequestAttachmentState.safeParse(value).success;
}

export const VillagePromptsCheckMode = /*#__PURE__*/ Object.freeze({
  Informational: "informational",
  Required: "required",
} as const);
export type VillagePromptsCheckMode = (typeof VillagePromptsCheckMode)[keyof typeof VillagePromptsCheckMode];
export const AllVillagePromptsCheckModes = /*#__PURE__*/ Object.freeze([VillagePromptsCheckMode.Informational, VillagePromptsCheckMode.Required]) as readonly VillagePromptsCheckMode[];
export function isVillagePromptsCheckMode(value: unknown): value is VillagePromptsCheckMode {
  return zVillagePromptsCheckMode.safeParse(value).success;
}

export const VillagePublicOwnerKind = /*#__PURE__*/ Object.freeze({
  Profile: "profile",
  Anonymous: "anonymous",
} as const);
export type VillagePublicOwnerKind = (typeof VillagePublicOwnerKind)[keyof typeof VillagePublicOwnerKind];
export const AllVillagePublicOwnerKinds = /*#__PURE__*/ Object.freeze([VillagePublicOwnerKind.Profile, VillagePublicOwnerKind.Anonymous]) as readonly VillagePublicOwnerKind[];
export function isVillagePublicOwnerKind(value: unknown): value is VillagePublicOwnerKind {
  return zVillagePublicOwnerKind.safeParse(value).success;
}

export const SessionRelationshipKind = /*#__PURE__*/ Object.freeze({
  StartedBy: "started_by",
  ContextFrom: "context_from",
} as const);
export type SessionRelationshipKind = (typeof SessionRelationshipKind)[keyof typeof SessionRelationshipKind];
export const AllSessionRelationshipKinds = /*#__PURE__*/ Object.freeze([SessionRelationshipKind.StartedBy, SessionRelationshipKind.ContextFrom]) as readonly SessionRelationshipKind[];
export function isSessionRelationshipKind(value: unknown): value is SessionRelationshipKind {
  return zSessionRelationshipKind.safeParse(value).success;
}

export const RelationshipTargetState = /*#__PURE__*/ Object.freeze({
  Known: "target_known",
  KnownRetained: "target_known_retained",
  ExplicitNone: "explicit_none",
  Unknown: "unknown",
  ConflictingCurrentNativeEvidence: "conflicting_current_native_evidence",
} as const);
export type RelationshipTargetState = (typeof RelationshipTargetState)[keyof typeof RelationshipTargetState];
export const AllRelationshipTargetStates = /*#__PURE__*/ Object.freeze([RelationshipTargetState.Known, RelationshipTargetState.KnownRetained, RelationshipTargetState.ExplicitNone, RelationshipTargetState.Unknown, RelationshipTargetState.ConflictingCurrentNativeEvidence]) as readonly RelationshipTargetState[];
export function isRelationshipTargetState(value: unknown): value is RelationshipTargetState {
  return zRelationshipTargetState.safeParse(value).success;
}

export const EvidenceKind = /*#__PURE__*/ Object.freeze({
  NativeTyped: "native_typed",
  LifecycleTyped: "lifecycle_typed",
  ExistingAdapter: "existing_adapter",
  RetainedLastGood: "retained_last_good",
  Unknown: "unknown",
  Conflict: "conflict",
} as const);
export type EvidenceKind = (typeof EvidenceKind)[keyof typeof EvidenceKind];
export const AllEvidenceKinds = /*#__PURE__*/ Object.freeze([EvidenceKind.NativeTyped, EvidenceKind.LifecycleTyped, EvidenceKind.ExistingAdapter, EvidenceKind.RetainedLastGood, EvidenceKind.Unknown, EvidenceKind.Conflict]) as readonly EvidenceKind[];
export function isEvidenceKind(value: unknown): value is EvidenceKind {
  return zEvidenceKind.safeParse(value).success;
}

export const SessionTeammateEvidence = /*#__PURE__*/ Object.freeze({
  NativeDynamicWorkflow: "native_dynamic_workflow",
} as const);
export type SessionTeammateEvidence = (typeof SessionTeammateEvidence)[keyof typeof SessionTeammateEvidence];
export const AllSessionTeammateEvidences = /*#__PURE__*/ Object.freeze([SessionTeammateEvidence.NativeDynamicWorkflow]) as readonly SessionTeammateEvidence[];
export function isSessionTeammateEvidence(value: unknown): value is SessionTeammateEvidence {
  return zSessionTeammateEvidence.safeParse(value).success;
}

export const LocalArtifactIdentityKind = /*#__PURE__*/ Object.freeze({
  Local: "local",
  Village: "village",
  Foreign: "foreign",
  Unknown: "unknown",
} as const);
export type LocalArtifactIdentityKind = (typeof LocalArtifactIdentityKind)[keyof typeof LocalArtifactIdentityKind];
export const AllLocalArtifactIdentityKinds = /*#__PURE__*/ Object.freeze([LocalArtifactIdentityKind.Local, LocalArtifactIdentityKind.Village, LocalArtifactIdentityKind.Foreign, LocalArtifactIdentityKind.Unknown]) as readonly LocalArtifactIdentityKind[];
export function isLocalArtifactIdentityKind(value: unknown): value is LocalArtifactIdentityKind {
  return zLocalArtifactIdentityKind.safeParse(value).success;
}

export const LocalClaimSource = /*#__PURE__*/ Object.freeze({
  Manual: "manual",
  SignInPrompt: "sign_in_prompt",
  Automatic: "automatic",
} as const);
export type LocalClaimSource = (typeof LocalClaimSource)[keyof typeof LocalClaimSource];
export const AllLocalClaimSources = /*#__PURE__*/ Object.freeze([LocalClaimSource.Manual, LocalClaimSource.SignInPrompt, LocalClaimSource.Automatic]) as readonly LocalClaimSource[];
export function isLocalClaimSource(value: unknown): value is LocalClaimSource {
  return zLocalClaimSource.safeParse(value).success;
}

export const LocalOwnerPromptState = /*#__PURE__*/ Object.freeze({
  NotApplicable: "not_applicable",
  Due: "due",
  Declined: "declined",
  Completed: "completed",
} as const);
export type LocalOwnerPromptState = (typeof LocalOwnerPromptState)[keyof typeof LocalOwnerPromptState];
export const AllLocalOwnerPromptStates = /*#__PURE__*/ Object.freeze([LocalOwnerPromptState.NotApplicable, LocalOwnerPromptState.Due, LocalOwnerPromptState.Declined, LocalOwnerPromptState.Completed]) as readonly LocalOwnerPromptState[];
export function isLocalOwnerPromptState(value: unknown): value is LocalOwnerPromptState {
  return zLocalOwnerPromptState.safeParse(value).success;
}

export const SessionPurpose = /*#__PURE__*/ Object.freeze({
  Interaction: "interaction",
  DelegatedWork: "delegated_work",
  HelperReview: "helper_review",
  Unknown: "unknown",
} as const);
export type SessionPurpose = (typeof SessionPurpose)[keyof typeof SessionPurpose];
export const AllSessionPurposes = /*#__PURE__*/ Object.freeze([SessionPurpose.Interaction, SessionPurpose.DelegatedWork, SessionPurpose.HelperReview, SessionPurpose.Unknown]) as readonly SessionPurpose[];
export function isSessionPurpose(value: unknown): value is SessionPurpose {
  return zSessionPurpose.safeParse(value).success;
}

export const ContentOrigin = /*#__PURE__*/ Object.freeze({
  SubmittedInput: "submitted_input",
  HarnessContext: "harness_context",
  AgentOutput: "agent_output",
  AgentCommunication: "agent_communication",
  ToolActivity: "tool_activity",
  SystemControl: "system_control",
  GeneratedSummary: "generated_summary",
  Unknown: "unknown",
} as const);
export type ContentOrigin = (typeof ContentOrigin)[keyof typeof ContentOrigin];
export const AllContentOrigins = /*#__PURE__*/ Object.freeze([ContentOrigin.SubmittedInput, ContentOrigin.HarnessContext, ContentOrigin.AgentOutput, ContentOrigin.AgentCommunication, ContentOrigin.ToolActivity, ContentOrigin.SystemControl, ContentOrigin.GeneratedSummary, ContentOrigin.Unknown]) as readonly ContentOrigin[];
export function isContentOrigin(value: unknown): value is ContentOrigin {
  return zContentOrigin.safeParse(value).success;
}

export const ActorOrigin = /*#__PURE__*/ Object.freeze({
  Operator: "operator",
  AgentDelegate: "agent_delegate",
  Harness: "harness",
  Unknown: "unknown",
} as const);
export type ActorOrigin = (typeof ActorOrigin)[keyof typeof ActorOrigin];
export const AllActorOrigins = /*#__PURE__*/ Object.freeze([ActorOrigin.Operator, ActorOrigin.AgentDelegate, ActorOrigin.Harness, ActorOrigin.Unknown]) as readonly ActorOrigin[];
export function isActorOrigin(value: unknown): value is ActorOrigin {
  return zActorOrigin.safeParse(value).success;
}

export const DeliveryOrigin = /*#__PURE__*/ Object.freeze({
  SessionAdmission: "session_admission",
  GuardianReview: "guardian_review",
  SubagentDelivery: "subagent_delivery",
  InheritedContext: "inherited_context",
  ToolDelivery: "tool_delivery",
  SystemLifecycle: "system_lifecycle",
  Unknown: "unknown",
} as const);
export type DeliveryOrigin = (typeof DeliveryOrigin)[keyof typeof DeliveryOrigin];
export const AllDeliveryOrigins = /*#__PURE__*/ Object.freeze([DeliveryOrigin.SessionAdmission, DeliveryOrigin.GuardianReview, DeliveryOrigin.SubagentDelivery, DeliveryOrigin.InheritedContext, DeliveryOrigin.ToolDelivery, DeliveryOrigin.SystemLifecycle, DeliveryOrigin.Unknown]) as readonly DeliveryOrigin[];
export function isDeliveryOrigin(value: unknown): value is DeliveryOrigin {
  return zDeliveryOrigin.safeParse(value).success;
}

export const ContentOwnership = /*#__PURE__*/ Object.freeze({
  Local: "local",
  Inherited: "inherited",
  Uncertain: "uncertain",
} as const);
export type ContentOwnership = (typeof ContentOwnership)[keyof typeof ContentOwnership];
export const AllContentOwnerships = /*#__PURE__*/ Object.freeze([ContentOwnership.Local, ContentOwnership.Inherited, ContentOwnership.Uncertain]) as readonly ContentOwnership[];
export function isContentOwnership(value: unknown): value is ContentOwnership {
  return zContentOwnership.safeParse(value).success;
}

export const InputModality = /*#__PURE__*/ Object.freeze({
  None: "none",
  Text: "text",
  Media: "media",
  UserAction: "user_action",
  Mixed: "mixed",
  Unknown: "unknown",
} as const);
export type InputModality = (typeof InputModality)[keyof typeof InputModality];
export const AllInputModalities = /*#__PURE__*/ Object.freeze([InputModality.None, InputModality.Text, InputModality.Media, InputModality.UserAction, InputModality.Mixed, InputModality.Unknown]) as readonly InputModality[];
export function isInputModality(value: unknown): value is InputModality {
  return zInputModality.safeParse(value).success;
}

export const PublicSourceAnchorKind = /*#__PURE__*/ Object.freeze({
  General: "general_source_session",
  Before: "before_redacted_entry",
  Through: "through_redacted_entry",
} as const);
export type PublicSourceAnchorKind = (typeof PublicSourceAnchorKind)[keyof typeof PublicSourceAnchorKind];
export const AllPublicSourceAnchorKinds = /*#__PURE__*/ Object.freeze([PublicSourceAnchorKind.General, PublicSourceAnchorKind.Before, PublicSourceAnchorKind.Through]) as readonly PublicSourceAnchorKind[];
export function isPublicSourceAnchorKind(value: unknown): value is PublicSourceAnchorKind {
  return zPublicSourceAnchorKind.safeParse(value).success;
}

export const EarlierHistoryState = /*#__PURE__*/ Object.freeze({
  UncertainMigrated: "uncertain_migrated",
  UncertainUnresolved: "uncertain_unresolved",
} as const);
export type EarlierHistoryState = (typeof EarlierHistoryState)[keyof typeof EarlierHistoryState];
export const AllEarlierHistoryStates = /*#__PURE__*/ Object.freeze([EarlierHistoryState.UncertainMigrated, EarlierHistoryState.UncertainUnresolved]) as readonly EarlierHistoryState[];
export function isEarlierHistoryState(value: unknown): value is EarlierHistoryState {
  return zEarlierHistoryState.safeParse(value).success;
}

export const RelationshipNavigationStatus = /*#__PURE__*/ Object.freeze({
  Resolved: "resolved",
  GeneralLinkOnly: "general_link_only",
  KnownUnavailable: "known_unavailable",
  Inaccessible: "inaccessible",
  Unknown: "unknown",
  Conflicting: "conflicting",
} as const);
export type RelationshipNavigationStatus = (typeof RelationshipNavigationStatus)[keyof typeof RelationshipNavigationStatus];
export const AllRelationshipNavigationStatuses = /*#__PURE__*/ Object.freeze([RelationshipNavigationStatus.Resolved, RelationshipNavigationStatus.GeneralLinkOnly, RelationshipNavigationStatus.KnownUnavailable, RelationshipNavigationStatus.Inaccessible, RelationshipNavigationStatus.Unknown, RelationshipNavigationStatus.Conflicting]) as readonly RelationshipNavigationStatus[];
export function isRelationshipNavigationStatus(value: unknown): value is RelationshipNavigationStatus {
  return zRelationshipNavigationStatus.safeParse(value).success;
}

export const SessionListItemKind = /*#__PURE__*/ Object.freeze({
  Transcript: "transcript",
  ContextContainer: "context_container",
} as const);
export type SessionListItemKind = (typeof SessionListItemKind)[keyof typeof SessionListItemKind];
export const AllSessionListItemKinds = /*#__PURE__*/ Object.freeze([SessionListItemKind.Transcript, SessionListItemKind.ContextContainer]) as readonly SessionListItemKind[];
export function isSessionListItemKind(value: unknown): value is SessionListItemKind {
  return zSessionListItemKind.safeParse(value).success;
}

export const SyncStatus = /*#__PURE__*/ Object.freeze({
  New: "new",
  Updated: "updated",
  Synced: "synced",
  Held: "held",
} as const);
export type SyncStatus = (typeof SyncStatus)[keyof typeof SyncStatus];
export const AllSyncStatuses = /*#__PURE__*/ Object.freeze([SyncStatus.New, SyncStatus.Updated, SyncStatus.Synced, SyncStatus.Held]) as readonly SyncStatus[];
export function isSyncStatus(value: unknown): value is SyncStatus {
  return zSyncStatus.safeParse(value).success;
}

export const SyncHoldReason = /*#__PURE__*/ Object.freeze({
  MetricsMissing: "metrics_missing",
  MetadataMissing: "metadata_missing",
} as const);
export type SyncHoldReason = (typeof SyncHoldReason)[keyof typeof SyncHoldReason];
export const AllSyncHoldReasons = /*#__PURE__*/ Object.freeze([SyncHoldReason.MetricsMissing, SyncHoldReason.MetadataMissing]) as readonly SyncHoldReason[];
export function isSyncHoldReason(value: unknown): value is SyncHoldReason {
  return zSyncHoldReason.safeParse(value).success;
}

export const SyncPushSessionStatus = /*#__PURE__*/ Object.freeze({
  New: "new",
  Updated: "updated",
  Skipped: "skipped",
  Error: "error",
  Held: "held",
} as const);
export type SyncPushSessionStatus = (typeof SyncPushSessionStatus)[keyof typeof SyncPushSessionStatus];
export const AllSyncPushSessionStatuses = /*#__PURE__*/ Object.freeze([SyncPushSessionStatus.New, SyncPushSessionStatus.Updated, SyncPushSessionStatus.Skipped, SyncPushSessionStatus.Error, SyncPushSessionStatus.Held]) as readonly SyncPushSessionStatus[];
export function isSyncPushSessionStatus(value: unknown): value is SyncPushSessionStatus {
  return zSyncPushSessionStatus.safeParse(value).success;
}

export const SyncPushStep = /*#__PURE__*/ Object.freeze({
  Content: "content",
  AddCollective: "add_collective",
  RemoveCollective: "remove_collective",
} as const);
export type SyncPushStep = (typeof SyncPushStep)[keyof typeof SyncPushStep];
export const AllSyncPushSteps = /*#__PURE__*/ Object.freeze([SyncPushStep.Content, SyncPushStep.AddCollective, SyncPushStep.RemoveCollective]) as readonly SyncPushStep[];
export function isSyncPushStep(value: unknown): value is SyncPushStep {
  return zSyncPushStep.safeParse(value).success;
}

export const SyncPushStepOutcome = /*#__PURE__*/ Object.freeze({
  Succeeded: "succeeded",
  PendingApproval: "pending_approval",
  Skipped: "skipped",
  Failed: "failed",
  NotAttempted: "not_attempted",
} as const);
export type SyncPushStepOutcome = (typeof SyncPushStepOutcome)[keyof typeof SyncPushStepOutcome];
export const AllSyncPushStepOutcomes = /*#__PURE__*/ Object.freeze([SyncPushStepOutcome.Succeeded, SyncPushStepOutcome.PendingApproval, SyncPushStepOutcome.Skipped, SyncPushStepOutcome.Failed, SyncPushStepOutcome.NotAttempted]) as readonly SyncPushStepOutcome[];
export function isSyncPushStepOutcome(value: unknown): value is SyncPushStepOutcome {
  return zSyncPushStepOutcome.safeParse(value).success;
}

export const SyncJobStep = /*#__PURE__*/ Object.freeze({
  Checking: "checking",
  Waiting: "waiting",
  Preparing: "preparing",
  Uploading: "uploading",
  Confirming: "confirming",
  Sharing: "sharing",
} as const);
export type SyncJobStep = (typeof SyncJobStep)[keyof typeof SyncJobStep];
export const AllSyncJobSteps = /*#__PURE__*/ Object.freeze([SyncJobStep.Checking, SyncJobStep.Waiting, SyncJobStep.Preparing, SyncJobStep.Uploading, SyncJobStep.Confirming, SyncJobStep.Sharing]) as readonly SyncJobStep[];
export function isSyncJobStep(value: unknown): value is SyncJobStep {
  return zSyncJobStep.safeParse(value).success;
}

export const SyncJobErrorCode = /*#__PURE__*/ Object.freeze({
  NotFound: "sync_job_not_found",
  PushRunning: "sync_push_running",
  LookAgain: "sync_push_look_again",
  Undecided: "sync_push_undecided",
} as const);
export type SyncJobErrorCode = (typeof SyncJobErrorCode)[keyof typeof SyncJobErrorCode];
export const AllSyncJobErrorCodes = /*#__PURE__*/ Object.freeze([SyncJobErrorCode.NotFound, SyncJobErrorCode.PushRunning, SyncJobErrorCode.LookAgain, SyncJobErrorCode.Undecided]) as readonly SyncJobErrorCode[];
export function isSyncJobErrorCode(value: unknown): value is SyncJobErrorCode {
  return zSyncJobErrorCode.safeParse(value).success;
}

export const RedactionMark = /*#__PURE__*/ Object.freeze({
  Text: "[redacted]",
  Image: "[image redacted]",
} as const);
export type RedactionMark = (typeof RedactionMark)[keyof typeof RedactionMark];
export const AllRedactionMarks = /*#__PURE__*/ Object.freeze([RedactionMark.Text, RedactionMark.Image]) as readonly RedactionMark[];
export function isRedactionMark(value: unknown): value is RedactionMark {
  return zRedactionMark.safeParse(value).success;
}

export const PrivacyReviewGroup = /*#__PURE__*/ Object.freeze({
  Images: "images",
  OwnImages: "own_images",
  PossiblePasswords: "possible_passwords",
  Emails: "emails",
  Links: "links",
  PersonalDetails: "personal_details",
  Other: "other",
  Instructions: "instructions",
  Memory: "memory",
  Suggestions: "suggestions",
  Redacted: "redacted",
  Added: "added",
} as const);
export type PrivacyReviewGroup = (typeof PrivacyReviewGroup)[keyof typeof PrivacyReviewGroup];
export const AllPrivacyReviewGroups = /*#__PURE__*/ Object.freeze([PrivacyReviewGroup.Images, PrivacyReviewGroup.OwnImages, PrivacyReviewGroup.PossiblePasswords, PrivacyReviewGroup.Emails, PrivacyReviewGroup.Links, PrivacyReviewGroup.PersonalDetails, PrivacyReviewGroup.Other, PrivacyReviewGroup.Instructions, PrivacyReviewGroup.Memory, PrivacyReviewGroup.Suggestions, PrivacyReviewGroup.Redacted, PrivacyReviewGroup.Added]) as readonly PrivacyReviewGroup[];
export function isPrivacyReviewGroup(value: unknown): value is PrivacyReviewGroup {
  return zPrivacyReviewGroup.safeParse(value).success;
}

export const PrivacyReviewChoice = /*#__PURE__*/ Object.freeze({
  Redact: "redact",
  LeaveIn: "leave-in",
} as const);
export type PrivacyReviewChoice = (typeof PrivacyReviewChoice)[keyof typeof PrivacyReviewChoice];
export const AllPrivacyReviewChoices = /*#__PURE__*/ Object.freeze([PrivacyReviewChoice.Redact, PrivacyReviewChoice.LeaveIn]) as readonly PrivacyReviewChoice[];
export function isPrivacyReviewChoice(value: unknown): value is PrivacyReviewChoice {
  return zPrivacyReviewChoice.safeParse(value).success;
}

export const PrivacyReviewAgentState = /*#__PURE__*/ Object.freeze({
  NotAsked: "not-asked",
  Waiting: "waiting",
  Reading: "agent-reading",
  Done: "done",
  NotWaiting: "not-waiting",
} as const);
export type PrivacyReviewAgentState = (typeof PrivacyReviewAgentState)[keyof typeof PrivacyReviewAgentState];
export const AllPrivacyReviewAgentStates = /*#__PURE__*/ Object.freeze([PrivacyReviewAgentState.NotAsked, PrivacyReviewAgentState.Waiting, PrivacyReviewAgentState.Reading, PrivacyReviewAgentState.Done, PrivacyReviewAgentState.NotWaiting]) as readonly PrivacyReviewAgentState[];
export function isPrivacyReviewAgentState(value: unknown): value is PrivacyReviewAgentState {
  return zPrivacyReviewAgentState.safeParse(value).success;
}

export const PrivacyReviewErrorCode = /*#__PURE__*/ Object.freeze({
  NotFound: "review_not_found",
  LookAgain: "review_look_again",
  ItemGone: "review_item_gone",
  NotPublishable: "review_not_publishable",
  TooLarge: "review_too_large",
} as const);
export type PrivacyReviewErrorCode = (typeof PrivacyReviewErrorCode)[keyof typeof PrivacyReviewErrorCode];
export const AllPrivacyReviewErrorCodes = /*#__PURE__*/ Object.freeze([PrivacyReviewErrorCode.NotFound, PrivacyReviewErrorCode.LookAgain, PrivacyReviewErrorCode.ItemGone, PrivacyReviewErrorCode.NotPublishable, PrivacyReviewErrorCode.TooLarge]) as readonly PrivacyReviewErrorCode[];
export function isPrivacyReviewErrorCode(value: unknown): value is PrivacyReviewErrorCode {
  return zPrivacyReviewErrorCode.safeParse(value).success;
}

export const SyncLoginFailure = /*#__PURE__*/ Object.freeze({
  NoAnswer: "no-answer",
  RefusedOnProvider: "refused-on-provider",
  OnlineFailed: "online-failed",
  OnlineUnreachable: "online-unreachable",
  NotSaved: "not-saved",
} as const);
export type SyncLoginFailure = (typeof SyncLoginFailure)[keyof typeof SyncLoginFailure];
export const AllSyncLoginFailures = /*#__PURE__*/ Object.freeze([SyncLoginFailure.NoAnswer, SyncLoginFailure.RefusedOnProvider, SyncLoginFailure.OnlineFailed, SyncLoginFailure.OnlineUnreachable, SyncLoginFailure.NotSaved]) as readonly SyncLoginFailure[];
export function isSyncLoginFailure(value: unknown): value is SyncLoginFailure {
  return zSyncLoginFailure.safeParse(value).success;
}

export const SyncLoginStatus = /*#__PURE__*/ Object.freeze({
  Pending: "pending",
  AlreadyAuthenticated: "already_authenticated",
} as const);
export type SyncLoginStatus = (typeof SyncLoginStatus)[keyof typeof SyncLoginStatus];
export const AllSyncLoginStatuses = /*#__PURE__*/ Object.freeze([SyncLoginStatus.Pending, SyncLoginStatus.AlreadyAuthenticated]) as readonly SyncLoginStatus[];
export function isSyncLoginStatus(value: unknown): value is SyncLoginStatus {
  return zSyncLoginStatus.safeParse(value).success;
}

export const SyncLogoutStatus = /*#__PURE__*/ Object.freeze({
  LoggedOut: "logged_out",
  AlreadyLoggedOut: "already_logged_out",
} as const);
export type SyncLogoutStatus = (typeof SyncLogoutStatus)[keyof typeof SyncLogoutStatus];
export const AllSyncLogoutStatuses = /*#__PURE__*/ Object.freeze([SyncLogoutStatus.LoggedOut, SyncLogoutStatus.AlreadyLoggedOut]) as readonly SyncLogoutStatus[];
export function isSyncLogoutStatus(value: unknown): value is SyncLogoutStatus {
  return zSyncLogoutStatus.safeParse(value).success;
}

export const LocalPublicationState = /*#__PURE__*/ Object.freeze({
  Unpublished: "unpublished",
  Published: "published",
} as const);
export type LocalPublicationState = (typeof LocalPublicationState)[keyof typeof LocalPublicationState];
export const AllLocalPublicationStates = /*#__PURE__*/ Object.freeze([LocalPublicationState.Unpublished, LocalPublicationState.Published]) as readonly LocalPublicationState[];
export function isLocalPublicationState(value: unknown): value is LocalPublicationState {
  return zLocalPublicationState.safeParse(value).success;
}

export const LocalCollectiveSuggestionReason = /*#__PURE__*/ Object.freeze({
  LinkedRepository: "linked_repository",
  LinkedGithubOrg: "linked_github_org",
} as const);
export type LocalCollectiveSuggestionReason = (typeof LocalCollectiveSuggestionReason)[keyof typeof LocalCollectiveSuggestionReason];
export const AllLocalCollectiveSuggestionReasons = /*#__PURE__*/ Object.freeze([LocalCollectiveSuggestionReason.LinkedRepository, LocalCollectiveSuggestionReason.LinkedGithubOrg]) as readonly LocalCollectiveSuggestionReason[];
export function isLocalCollectiveSuggestionReason(value: unknown): value is LocalCollectiveSuggestionReason {
  return zLocalCollectiveSuggestionReason.safeParse(value).success;
}

export const LocalSettingKind = /*#__PURE__*/ Object.freeze({
  Boolean: "boolean",
  Integer: "integer",
  String: "string",
  StringList: "string_list",
  Choice: "choice",
  Structured: "structured",
} as const);
export type LocalSettingKind = (typeof LocalSettingKind)[keyof typeof LocalSettingKind];
export const AllLocalSettingKinds = /*#__PURE__*/ Object.freeze([LocalSettingKind.Boolean, LocalSettingKind.Integer, LocalSettingKind.String, LocalSettingKind.StringList, LocalSettingKind.Choice, LocalSettingKind.Structured]) as readonly LocalSettingKind[];
export function isLocalSettingKind(value: unknown): value is LocalSettingKind {
  return zLocalSettingKind.safeParse(value).success;
}

export const LocalKickstartScope = /*#__PURE__*/ Object.freeze({
  Full: "full",
  Selection: "selection",
} as const);
export type LocalKickstartScope = (typeof LocalKickstartScope)[keyof typeof LocalKickstartScope];
export const AllLocalKickstartScopes = /*#__PURE__*/ Object.freeze([LocalKickstartScope.Full, LocalKickstartScope.Selection]) as readonly LocalKickstartScope[];
export function isLocalKickstartScope(value: unknown): value is LocalKickstartScope {
  return zLocalKickstartScope.safeParse(value).success;
}

export const LocalKickstartStopKind = /*#__PURE__*/ Object.freeze({
  Connection: "connection",
  Config: "config",
  Review: "review",
  Ingest: "ingest",
} as const);
export type LocalKickstartStopKind = (typeof LocalKickstartStopKind)[keyof typeof LocalKickstartStopKind];
export const AllLocalKickstartStopKinds = /*#__PURE__*/ Object.freeze([LocalKickstartStopKind.Connection, LocalKickstartStopKind.Config, LocalKickstartStopKind.Review, LocalKickstartStopKind.Ingest]) as readonly LocalKickstartStopKind[];
export function isLocalKickstartStopKind(value: unknown): value is LocalKickstartStopKind {
  return zLocalKickstartStopKind.safeParse(value).success;
}

export const LocalKickstartFieldKind = /*#__PURE__*/ Object.freeze({
  Toggle: "toggle",
  Choice: "choice",
  Action: "action",
  Tree: "tree",
  Notice: "notice",
} as const);
export type LocalKickstartFieldKind = (typeof LocalKickstartFieldKind)[keyof typeof LocalKickstartFieldKind];
export const AllLocalKickstartFieldKinds = /*#__PURE__*/ Object.freeze([LocalKickstartFieldKind.Toggle, LocalKickstartFieldKind.Choice, LocalKickstartFieldKind.Action, LocalKickstartFieldKind.Tree, LocalKickstartFieldKind.Notice]) as readonly LocalKickstartFieldKind[];
export function isLocalKickstartFieldKind(value: unknown): value is LocalKickstartFieldKind {
  return zLocalKickstartFieldKind.safeParse(value).success;
}

export const LocalKickstartLineKind = /*#__PURE__*/ Object.freeze({
  Text: "text",
  Label: "label",
  Before: "before",
  After: "after",
  Spacer: "spacer",
} as const);
export type LocalKickstartLineKind = (typeof LocalKickstartLineKind)[keyof typeof LocalKickstartLineKind];
export const AllLocalKickstartLineKinds = /*#__PURE__*/ Object.freeze([LocalKickstartLineKind.Text, LocalKickstartLineKind.Label, LocalKickstartLineKind.Before, LocalKickstartLineKind.After, LocalKickstartLineKind.Spacer]) as readonly LocalKickstartLineKind[];
export function isLocalKickstartLineKind(value: unknown): value is LocalKickstartLineKind {
  return zLocalKickstartLineKind.safeParse(value).success;
}

export const LocalKickstartNodeKind = /*#__PURE__*/ Object.freeze({
  Project: "project",
  Group: "group",
  Branch: "branch",
  Session: "session",
} as const);
export type LocalKickstartNodeKind = (typeof LocalKickstartNodeKind)[keyof typeof LocalKickstartNodeKind];
export const AllLocalKickstartNodeKinds = /*#__PURE__*/ Object.freeze([LocalKickstartNodeKind.Project, LocalKickstartNodeKind.Group, LocalKickstartNodeKind.Branch, LocalKickstartNodeKind.Session]) as readonly LocalKickstartNodeKind[];
export function isLocalKickstartNodeKind(value: unknown): value is LocalKickstartNodeKind {
  return zLocalKickstartNodeKind.safeParse(value).success;
}

export const LocalKickstartNodeState = /*#__PURE__*/ Object.freeze({
  None: "none",
  Some: "some",
  All: "all",
} as const);
export type LocalKickstartNodeState = (typeof LocalKickstartNodeState)[keyof typeof LocalKickstartNodeState];
export const AllLocalKickstartNodeStates = /*#__PURE__*/ Object.freeze([LocalKickstartNodeState.None, LocalKickstartNodeState.Some, LocalKickstartNodeState.All]) as readonly LocalKickstartNodeState[];
export function isLocalKickstartNodeState(value: unknown): value is LocalKickstartNodeState {
  return zLocalKickstartNodeState.safeParse(value).success;
}

export const LocalKickstartScanState = /*#__PURE__*/ Object.freeze({
  Idle: "idle",
  Running: "running",
  Done: "done",
  Error: "error",
} as const);
export type LocalKickstartScanState = (typeof LocalKickstartScanState)[keyof typeof LocalKickstartScanState];
export const AllLocalKickstartScanStates = /*#__PURE__*/ Object.freeze([LocalKickstartScanState.Idle, LocalKickstartScanState.Running, LocalKickstartScanState.Done, LocalKickstartScanState.Error]) as readonly LocalKickstartScanState[];
export function isLocalKickstartScanState(value: unknown): value is LocalKickstartScanState {
  return zLocalKickstartScanState.safeParse(value).success;
}

export const LocalKickstartIngestState = /*#__PURE__*/ Object.freeze({
  Idle: "idle",
  Running: "running",
  Busy: "busy",
  Failed: "failed",
} as const);
export type LocalKickstartIngestState = (typeof LocalKickstartIngestState)[keyof typeof LocalKickstartIngestState];
export const AllLocalKickstartIngestStates = /*#__PURE__*/ Object.freeze([LocalKickstartIngestState.Idle, LocalKickstartIngestState.Running, LocalKickstartIngestState.Busy, LocalKickstartIngestState.Failed]) as readonly LocalKickstartIngestState[];
export function isLocalKickstartIngestState(value: unknown): value is LocalKickstartIngestState {
  return zLocalKickstartIngestState.safeParse(value).success;
}

export const LocalKickstartResolution = /*#__PURE__*/ Object.freeze({
  Mine: "mine",
  Theirs: "theirs",
} as const);
export type LocalKickstartResolution = (typeof LocalKickstartResolution)[keyof typeof LocalKickstartResolution];
export const AllLocalKickstartResolutions = /*#__PURE__*/ Object.freeze([LocalKickstartResolution.Mine, LocalKickstartResolution.Theirs]) as readonly LocalKickstartResolution[];
export function isLocalKickstartResolution(value: unknown): value is LocalKickstartResolution {
  return zLocalKickstartResolution.safeParse(value).success;
}

export const LocalKickstartNextStep = /*#__PURE__*/ Object.freeze({
  Config: "config",
  WebStart: "web-start",
  VillageLogin: "village-login",
  VillagePush: "village-push",
  AutoPublish: "auto-publish-settings",
} as const);
export type LocalKickstartNextStep = (typeof LocalKickstartNextStep)[keyof typeof LocalKickstartNextStep];
export const AllLocalKickstartNextSteps = /*#__PURE__*/ Object.freeze([LocalKickstartNextStep.Config, LocalKickstartNextStep.WebStart, LocalKickstartNextStep.VillageLogin, LocalKickstartNextStep.VillagePush, LocalKickstartNextStep.AutoPublish]) as readonly LocalKickstartNextStep[];
export function isLocalKickstartNextStep(value: unknown): value is LocalKickstartNextStep {
  return zLocalKickstartNextStep.safeParse(value).success;
}

export const LocalKickstartDiffLineType = /*#__PURE__*/ Object.freeze({
  Add: "add",
  Del: "del",
  Ctx: "ctx",
} as const);
export type LocalKickstartDiffLineType = (typeof LocalKickstartDiffLineType)[keyof typeof LocalKickstartDiffLineType];
export const AllLocalKickstartDiffLineTypes = /*#__PURE__*/ Object.freeze([LocalKickstartDiffLineType.Add, LocalKickstartDiffLineType.Del, LocalKickstartDiffLineType.Ctx]) as readonly LocalKickstartDiffLineType[];
export function isLocalKickstartDiffLineType(value: unknown): value is LocalKickstartDiffLineType {
  return zLocalKickstartDiffLineType.safeParse(value).success;
}

export const LocalKickstartEventKind = /*#__PURE__*/ Object.freeze({
  Session: "session",
  Answers: "answers",
  Conflicts: "conflicts",
  Scan: "scan",
  Ingest: "ingest",
  Closed: "closed",
} as const);
export type LocalKickstartEventKind = (typeof LocalKickstartEventKind)[keyof typeof LocalKickstartEventKind];
export const AllLocalKickstartEventKinds = /*#__PURE__*/ Object.freeze([LocalKickstartEventKind.Session, LocalKickstartEventKind.Answers, LocalKickstartEventKind.Conflicts, LocalKickstartEventKind.Scan, LocalKickstartEventKind.Ingest, LocalKickstartEventKind.Closed]) as readonly LocalKickstartEventKind[];
export function isLocalKickstartEventKind(value: unknown): value is LocalKickstartEventKind {
  return zLocalKickstartEventKind.safeParse(value).success;
}

export const LocalKickstartPreviewOp = /*#__PURE__*/ Object.freeze({
  Open: "open",
  More: "more",
  Close: "close",
} as const);
export type LocalKickstartPreviewOp = (typeof LocalKickstartPreviewOp)[keyof typeof LocalKickstartPreviewOp];
export const AllLocalKickstartPreviewOps = /*#__PURE__*/ Object.freeze([LocalKickstartPreviewOp.Open, LocalKickstartPreviewOp.More, LocalKickstartPreviewOp.Close]) as readonly LocalKickstartPreviewOp[];
export function isLocalKickstartPreviewOp(value: unknown): value is LocalKickstartPreviewOp {
  return zLocalKickstartPreviewOp.safeParse(value).success;
}

export const LocalKickstartPreviewContinuation = /*#__PURE__*/ Object.freeze({
  More: "more",
  End: "end",
  Cut: "cut",
} as const);
export type LocalKickstartPreviewContinuation = (typeof LocalKickstartPreviewContinuation)[keyof typeof LocalKickstartPreviewContinuation];
export const AllLocalKickstartPreviewContinuations = /*#__PURE__*/ Object.freeze([LocalKickstartPreviewContinuation.More, LocalKickstartPreviewContinuation.End, LocalKickstartPreviewContinuation.Cut]) as readonly LocalKickstartPreviewContinuation[];
export function isLocalKickstartPreviewContinuation(value: unknown): value is LocalKickstartPreviewContinuation {
  return zLocalKickstartPreviewContinuation.safeParse(value).success;
}

export const LocalKickstartPreviewEventKind = /*#__PURE__*/ Object.freeze({
  Opened: "opened",
  Segment: "segment",
  Closed: "closed",
} as const);
export type LocalKickstartPreviewEventKind = (typeof LocalKickstartPreviewEventKind)[keyof typeof LocalKickstartPreviewEventKind];
export const AllLocalKickstartPreviewEventKinds = /*#__PURE__*/ Object.freeze([LocalKickstartPreviewEventKind.Opened, LocalKickstartPreviewEventKind.Segment, LocalKickstartPreviewEventKind.Closed]) as readonly LocalKickstartPreviewEventKind[];
export function isLocalKickstartPreviewEventKind(value: unknown): value is LocalKickstartPreviewEventKind {
  return zLocalKickstartPreviewEventKind.safeParse(value).success;
}

export const LocalKickstartPreviewCutReason = /*#__PURE__*/ Object.freeze({
  SourceBudget: "source_budget",
  SerializedBudget: "serialized_budget",
  TurnBudget: "turn_budget",
  OversizedRecord: "oversized_record",
  OriginNotResumable: "origin_not_resumable",
} as const);
export type LocalKickstartPreviewCutReason = (typeof LocalKickstartPreviewCutReason)[keyof typeof LocalKickstartPreviewCutReason];
export const AllLocalKickstartPreviewCutReasons = /*#__PURE__*/ Object.freeze([LocalKickstartPreviewCutReason.SourceBudget, LocalKickstartPreviewCutReason.SerializedBudget, LocalKickstartPreviewCutReason.TurnBudget, LocalKickstartPreviewCutReason.OversizedRecord, LocalKickstartPreviewCutReason.OriginNotResumable]) as readonly LocalKickstartPreviewCutReason[];
export function isLocalKickstartPreviewCutReason(value: unknown): value is LocalKickstartPreviewCutReason {
  return zLocalKickstartPreviewCutReason.safeParse(value).success;
}

export const LocalKickstartPreviewCloseReason = /*#__PURE__*/ Object.freeze({
  ClosedByClient: "closed_by_client",
  Replaced: "replaced",
  SessionClosed: "session_closed",
  Rescanned: "rescanned",
  Idle: "idle",
  Evicted: "evicted",
  Shutdown: "shutdown",
  SourceChanged: "source_changed",
  LateResult: "late_result",
  Unreadable: "unreadable",
  OutOfOrder: "out_of_order",
  SlowClient: "slow_client",
  RowNotFound: "row_not_found",
  NotASessionRow: "not_a_session_row",
  Unavailable: "unavailable",
  NoTurns: "no_turns",
  Capacity: "capacity",
} as const);
export type LocalKickstartPreviewCloseReason = (typeof LocalKickstartPreviewCloseReason)[keyof typeof LocalKickstartPreviewCloseReason];
export const AllLocalKickstartPreviewCloseReasons = /*#__PURE__*/ Object.freeze([LocalKickstartPreviewCloseReason.ClosedByClient, LocalKickstartPreviewCloseReason.Replaced, LocalKickstartPreviewCloseReason.SessionClosed, LocalKickstartPreviewCloseReason.Rescanned, LocalKickstartPreviewCloseReason.Idle, LocalKickstartPreviewCloseReason.Evicted, LocalKickstartPreviewCloseReason.Shutdown, LocalKickstartPreviewCloseReason.SourceChanged, LocalKickstartPreviewCloseReason.LateResult, LocalKickstartPreviewCloseReason.Unreadable, LocalKickstartPreviewCloseReason.OutOfOrder, LocalKickstartPreviewCloseReason.SlowClient, LocalKickstartPreviewCloseReason.RowNotFound, LocalKickstartPreviewCloseReason.NotASessionRow, LocalKickstartPreviewCloseReason.Unavailable, LocalKickstartPreviewCloseReason.NoTurns, LocalKickstartPreviewCloseReason.Capacity]) as readonly LocalKickstartPreviewCloseReason[];
export function isLocalKickstartPreviewCloseReason(value: unknown): value is LocalKickstartPreviewCloseReason {
  return zLocalKickstartPreviewCloseReason.safeParse(value).success;
}

export const LocalKickstartCloseReason = /*#__PURE__*/ Object.freeze({
  Committed: "committed",
  Expired: "expired",
} as const);
export type LocalKickstartCloseReason = (typeof LocalKickstartCloseReason)[keyof typeof LocalKickstartCloseReason];
export const AllLocalKickstartCloseReasons = /*#__PURE__*/ Object.freeze([LocalKickstartCloseReason.Committed, LocalKickstartCloseReason.Expired]) as readonly LocalKickstartCloseReason[];
export function isLocalKickstartCloseReason(value: unknown): value is LocalKickstartCloseReason {
  return zLocalKickstartCloseReason.safeParse(value).success;
}

export const LocalKickstartConnectAnswer = /*#__PURE__*/ Object.freeze({
  Accept: "accept",
  Skip: "skip",
} as const);
export type LocalKickstartConnectAnswer = (typeof LocalKickstartConnectAnswer)[keyof typeof LocalKickstartConnectAnswer];
export const AllLocalKickstartConnectAnswers = /*#__PURE__*/ Object.freeze([LocalKickstartConnectAnswer.Accept, LocalKickstartConnectAnswer.Skip]) as readonly LocalKickstartConnectAnswer[];
export function isLocalKickstartConnectAnswer(value: unknown): value is LocalKickstartConnectAnswer {
  return zLocalKickstartConnectAnswer.safeParse(value).success;
}

export const LocalKickstartErrorCode = /*#__PURE__*/ Object.freeze({
  BodyMissing: "kickstart_body_missing",
  BodyInvalid: "kickstart_body_invalid",
  ScopeInvalid: "kickstart_scope_invalid",
  AnswersInvalid: "kickstart_answers_invalid",
  SessionCommitting: "kickstart_session_committing",
  RevisionAhead: "kickstart_revision_ahead",
  AnswerRefused: "kickstart_answer_refused",
  ScanNotDone: "kickstart_scan_not_done",
  FieldUnknown: "kickstart_field_unknown",
  FieldOutOfScope: "kickstart_field_out_of_scope",
  FieldHidden: "kickstart_field_hidden",
  TreeAnswerShape: "kickstart_tree_answer_shape",
  ConnectOutOfScope: "kickstart_connect_out_of_scope",
  ConnectNotConnected: "kickstart_connect_not_connected",
  ConnectUnknown: "kickstart_connect_unknown",
  CommitRefused: "kickstart_commit_refused",
  SessionNotFound: "kickstart_session_not_found",
  PreviewRowNotFound: "kickstart_preview_row_not_found",
  PreviewCaptureNotFound: "kickstart_preview_capture_not_found",
  PreviewSourceChanged: "kickstart_preview_source_changed",
  PreviewLateResult: "kickstart_preview_late_result",
  PreviewCapacity: "kickstart_preview_capacity",
  PreviewOutOfOrder: "kickstart_preview_out_of_order",
  Failed: "kickstart_failed",
  StatusUnreadable: "kickstart_status_unreadable",
  ConfigUnreadable: "kickstart_config_unreadable",
  ConfigUnwritable: "kickstart_config_unwritable",
  SessionUnbuildable: "kickstart_session_unbuildable",
  AnswerUnencodable: "kickstart_answer_unencodable",
  PreviewUnreadable: "kickstart_preview_unreadable",
  ContractBreach: "publishing_contract_breach",
  Unavailable: "kickstart_unavailable",
  ConfigBusy: "kickstart_config_busy",
  ConfigChanging: "kickstart_config_changing",
} as const);
export type LocalKickstartErrorCode = (typeof LocalKickstartErrorCode)[keyof typeof LocalKickstartErrorCode];
export const AllLocalKickstartErrorCodes = /*#__PURE__*/ Object.freeze([LocalKickstartErrorCode.BodyMissing, LocalKickstartErrorCode.BodyInvalid, LocalKickstartErrorCode.ScopeInvalid, LocalKickstartErrorCode.AnswersInvalid, LocalKickstartErrorCode.SessionCommitting, LocalKickstartErrorCode.RevisionAhead, LocalKickstartErrorCode.AnswerRefused, LocalKickstartErrorCode.ScanNotDone, LocalKickstartErrorCode.FieldUnknown, LocalKickstartErrorCode.FieldOutOfScope, LocalKickstartErrorCode.FieldHidden, LocalKickstartErrorCode.TreeAnswerShape, LocalKickstartErrorCode.ConnectOutOfScope, LocalKickstartErrorCode.ConnectNotConnected, LocalKickstartErrorCode.ConnectUnknown, LocalKickstartErrorCode.CommitRefused, LocalKickstartErrorCode.SessionNotFound, LocalKickstartErrorCode.PreviewRowNotFound, LocalKickstartErrorCode.PreviewCaptureNotFound, LocalKickstartErrorCode.PreviewSourceChanged, LocalKickstartErrorCode.PreviewLateResult, LocalKickstartErrorCode.PreviewCapacity, LocalKickstartErrorCode.PreviewOutOfOrder, LocalKickstartErrorCode.Failed, LocalKickstartErrorCode.StatusUnreadable, LocalKickstartErrorCode.ConfigUnreadable, LocalKickstartErrorCode.ConfigUnwritable, LocalKickstartErrorCode.SessionUnbuildable, LocalKickstartErrorCode.AnswerUnencodable, LocalKickstartErrorCode.PreviewUnreadable, LocalKickstartErrorCode.ContractBreach, LocalKickstartErrorCode.Unavailable, LocalKickstartErrorCode.ConfigBusy, LocalKickstartErrorCode.ConfigChanging]) as readonly LocalKickstartErrorCode[];
export function isLocalKickstartErrorCode(value: unknown): value is LocalKickstartErrorCode {
  return zLocalKickstartErrorCode.safeParse(value).success;
}

export const SyncRedactionsErrorCode = /*#__PURE__*/ Object.freeze({
  SessionNotFound: "session_not_found",
  TooLargeToPublish: "too_large_to_publish",
  NeedsReindex: "session_needs_reindex",
  NoModelReply: "no_model_reply",
  ScanFailed: "scan_failed",
} as const);
export type SyncRedactionsErrorCode = (typeof SyncRedactionsErrorCode)[keyof typeof SyncRedactionsErrorCode];
export const AllSyncRedactionsErrorCodes = /*#__PURE__*/ Object.freeze([SyncRedactionsErrorCode.SessionNotFound, SyncRedactionsErrorCode.TooLargeToPublish, SyncRedactionsErrorCode.NeedsReindex, SyncRedactionsErrorCode.NoModelReply, SyncRedactionsErrorCode.ScanFailed]) as readonly SyncRedactionsErrorCode[];
export function isSyncRedactionsErrorCode(value: unknown): value is SyncRedactionsErrorCode {
  return zSyncRedactionsErrorCode.safeParse(value).success;
}

export const AutoPublishEvent = /*#__PURE__*/ Object.freeze({
  PrePush: "pre-push",
  PostCommit: "post-commit",
} as const);
export type AutoPublishEvent = (typeof AutoPublishEvent)[keyof typeof AutoPublishEvent];
export const AllAutoPublishEvents = /*#__PURE__*/ Object.freeze([AutoPublishEvent.PrePush, AutoPublishEvent.PostCommit]) as readonly AutoPublishEvent[];
export function isAutoPublishEvent(value: unknown): value is AutoPublishEvent {
  return zAutoPublishEvent.safeParse(value).success;
}

export const AutoPublishHookStatus = /*#__PURE__*/ Object.freeze({
  Absent: "absent",
  Installed: "installed",
  Blocked: "blocked",
  Failed: "failed",
} as const);
export type AutoPublishHookStatus = (typeof AutoPublishHookStatus)[keyof typeof AutoPublishHookStatus];
export const AllAutoPublishHookStatuses = /*#__PURE__*/ Object.freeze([AutoPublishHookStatus.Absent, AutoPublishHookStatus.Installed, AutoPublishHookStatus.Blocked, AutoPublishHookStatus.Failed]) as readonly AutoPublishHookStatus[];
export function isAutoPublishHookStatus(value: unknown): value is AutoPublishHookStatus {
  return zAutoPublishHookStatus.safeParse(value).success;
}

export const AutoPublishRuleKind = /*#__PURE__*/ Object.freeze({
  Folder: "folder",
  Remote: "remote",
} as const);
export type AutoPublishRuleKind = (typeof AutoPublishRuleKind)[keyof typeof AutoPublishRuleKind];
export const AllAutoPublishRuleKinds = /*#__PURE__*/ Object.freeze([AutoPublishRuleKind.Folder, AutoPublishRuleKind.Remote]) as readonly AutoPublishRuleKind[];
export function isAutoPublishRuleKind(value: unknown): value is AutoPublishRuleKind {
  return zAutoPublishRuleKind.safeParse(value).success;
}

export const ThinkingLevel = /*#__PURE__*/ Object.freeze({
  Off: "off",
  Minimal: "minimal",
  Low: "low",
  Medium: "medium",
  High: "high",
  XHigh: "xhigh",
  Max: "max",
  Ultra: "ultra",
  Ultracode: "ultracode",
} as const);
export type ThinkingLevel = (typeof ThinkingLevel)[keyof typeof ThinkingLevel];
export const AllThinkingLevels = /*#__PURE__*/ Object.freeze([ThinkingLevel.Off, ThinkingLevel.Minimal, ThinkingLevel.Low, ThinkingLevel.Medium, ThinkingLevel.High, ThinkingLevel.XHigh, ThinkingLevel.Max, ThinkingLevel.Ultra, ThinkingLevel.Ultracode]) as readonly ThinkingLevel[];
export function isThinkingLevel(value: unknown): value is ThinkingLevel {
  return zThinkingLevel.safeParse(value).success;
}

export const ScryVerdict = /*#__PURE__*/ Object.freeze({
  Checked: "checked",
  Unchecked: "unchecked",
} as const);
export type ScryVerdict = (typeof ScryVerdict)[keyof typeof ScryVerdict];
export const AllScryVerdicts = /*#__PURE__*/ Object.freeze([ScryVerdict.Checked, ScryVerdict.Unchecked]) as readonly ScryVerdict[];
export function isScryVerdict(value: unknown): value is ScryVerdict {
  return zScryVerdict.safeParse(value).success;
}
