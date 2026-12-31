export * from "./internal/generated/public-contract.gen.js";
export * from "./internal/generated/enums.gen.js";
export * from "./internal/generated/collective-compatibility.gen.js";
export * from "./internal/generated/redaction-categories.gen.js";
export * from "./internal/generated/content-capabilities.gen.js";
export * from "./internal/generated/versions.gen.js";
export * from "./internal/generated/kickstart-limits.gen.js";
export { reconcileVillageContributionAttempt, villageContributionAttemptActor, type VillageContributionAttemptReconciliation } from "./contribution-attempt.js";
export { normalizeCollectiveObservationScope, encodeContributionTraversalRevision, parseContributionTraversalRevision, validateContributionHistoryQuery, type ContributionTraversalIdentity, type LocalContributionHistoryQuery } from "./collective-validation.js";
export { collectiveFetchHTTPStatus } from "./collective-status.js";
export { isConversationTurn } from "./conversation-turn.js";
export { isTranscriptDirectoryPositionsValid, isPositionedDirectoryPositionsValid } from "./transcript-directory-positions.js";
export { readTranscriptServedTurn, type TranscriptServedTurn } from "./transcript-served-turn.js";
import { requiredContentCapabilities, KnownContentCapability } from "./internal/generated/content-capabilities.gen.js";
import { NativeMetadataKindHarness } from "./internal/generated/native-metadata-harness.gen.js";

import { zHarness, zObservedModelID, zNativeMetadataRecord, zTurnDetail, zProjectHash, zServerMessage, zSessionDetailPayload, zSessionDetailReadPayload, zTranscriptContent, type ProjectHash } from "./internal/generated/contract/zod.gen.js";
import { zLocalKickstartPreview, zLocalKickstartPreviewRequest, zLocalKickstartPreviewEvent, type LocalKickstartPreview, type LocalKickstartPreviewRequest, type LocalKickstartPreviewEvent, type LocalKickstartPreviewDirectory, type LocalKickstartPreviewSegment } from "./internal/generated/contract/zod.gen.js";
import { LocalKickstartPreviewOp, LocalKickstartPreviewEventKind, LocalKickstartPreviewContinuation, MessageType, OmittedReason, isClaudeCodeCompactionTrigger } from "./internal/generated/enums.gen.js";
import { MaxLocalKickstartPreviewNodeIDBytes, MaxTranscriptDirectoryRefs } from "./internal/generated/kickstart-limits.gen.js";
import { isConversationTurn } from "./conversation-turn.js";
import { maxNativeMetadataStringBytes, maxPublishedImageBytes } from "./internal/generated/metadata-limits.gen.js";
import { wireAliasShapes } from "./internal/generated/wire-alias-shapes.gen.js";

function assertProjectHash(value: unknown, operation: "newProjectHash" | "validateProjectHash"): asserts value is ProjectHash {
  if (!isProjectHash(value)) {
    const rendered = renderProjectHashInput(value);
    throw new TypeError("ProjectHash validation failed for " + rendered + " at @peasant-labs/schema ProjectHash during " + operation + ": the value is not a 64-character lowercase hexadecimal string; callers cannot use it as a canonical project identity; pass the lowercase SHA-256 hex digest of the project origin URL or local path.");
  }
}

function renderProjectHashInput(value: unknown): string {
  try {
    const json = JSON.stringify(value);
    if (json !== undefined) return json;
  } catch {
    // Fall through to String for values whose JSON hooks throw.
  }
  try {
    return String(value);
  } catch {
    return "<unrenderable value>";
  }
}

export function isProjectHash(value: unknown): value is ProjectHash {
  return zProjectHash.safeParse(value).success;
}

export function validateProjectHash(value: unknown): asserts value is ProjectHash {
  assertProjectHash(value, "validateProjectHash");
}

export function newProjectHash(raw: string): ProjectHash {
  assertProjectHash(raw, "newProjectHash");
  return raw;
}

export type PushContractVersion = import("./internal/generated/contract/zod.gen.js").ContractVersion;

export interface RawJsonPathPolicy {
  maxDocumentBytes?: number;
  maxDocumentDepth?: number;
  opaqueMetadataPointers?: readonly string[];
}

export type TranscriptContentReadPolicy = RawJsonPathPolicy;

/** The existing envelope source scan; its bounds and selected paths stay unchanged. */
export const TranscriptSourceReadPolicy: TranscriptContentReadPolicy = {
  maxDocumentBytes: 128 << 20, maxDocumentDepth: 64,
  opaqueMetadataPointers: ["/sessionDetail/nativeMetadata/*/data"],
};

/** The existing bare-detail source scan; its selected path stays unchanged. */
export const TranscriptSourceDetailReadPolicy: TranscriptContentReadPolicy = {
  maxDocumentBytes: 128 << 20, maxDocumentDepth: 64,
  opaqueMetadataPointers: ["/nativeMetadata/*/data"],
};

/** Download scan with no additional outer byte limit and both root shapes. */
export const TranscriptDownloadPolicy: TranscriptContentReadPolicy = {
  maxDocumentDepth: 64,
  opaqueMetadataPointers: [
    "/sessionDetail/nativeMetadata/*/data",
    "/sessionDetail/earlierHistory/*/nativeMetadata/*/data",
    "/nativeMetadata/*/data",
    "/earlierHistory/*/nativeMetadata/*/data",
  ],
};

export function scanRawJsonText(text: string, policy: RawJsonPathPolicy = {}): void {
  scanRawJson(text, policy);
}

function scanRawJson(text: string, policy: RawJsonPathPolicy): RawJsonScanner {
  if (policy.maxDocumentBytes !== undefined && new TextEncoder().encode(text).length > policy.maxDocumentBytes) {
    throw new TypeError("Raw JSON validation failed at @peasant-labs/schema scanRawJsonText during pre-decode scanning: the document exceeds the configured byte limit; parsing it would cross the caller's safety boundary; reduce the document before retrying.");
  }
  const scanner = new RawJsonScanner(text, policy);
  scanner.scan();
  return scanner;
}

export function parseSessionDetailPayloadValue(value: unknown): import("./internal/generated/contract/zod.gen.js").SessionDetailPayload {
  return parseSessionDetailPayloadForMode(value, "local");
}

function parsePublishedSessionDetailPayloadValue(value: unknown): import("./internal/generated/contract/zod.gen.js").SessionDetailPayload {
  return parseSessionDetailPayloadForMode(value, "published");
}

function parseSessionDetailPayloadForMode(value: unknown, mode: "local" | "published"): import("./internal/generated/contract/zod.gen.js").SessionDetailPayload {
  rejectWireAliases(value, "SessionDetailPayload");
  rejectExplicitNullEvidence(value);
  validateRawGraphValue(value);
  const normalized = structuredClone(value);
  normalizeEmptyOptionalPublicRefs(normalized);
  const payload = zSessionDetailPayload.parse(normalized);
  validateSessionDetail(payload, mode);
  return payload;
}

function normalizeEmptyOptionalPublicRefs(value: unknown): void {
  if (!isRecord(value)) return;
  if (value.parentSessionId === null) delete value.parentSessionId;
  for (const relation of Array.isArray(value.relationships) ? value.relationships : []) {
    if (isRecord(relation) && isRecord(relation.anchor)) {
      if (relation.anchor.sourceEntryRef === "") delete relation.anchor.sourceEntryRef;
      if (relation.anchor.sourceRevisionRef === "") delete relation.anchor.sourceRevisionRef;
    }
  }
  const visitTurns = (turns: unknown): void => {
    if (!Array.isArray(turns)) return;
    for (const turn of turns) if (isRecord(turn)) {
      if (turn.sourceEntryRef === "") delete turn.sourceEntryRef;
      for (const tool of Array.isArray(turn.toolCalls) ? turn.toolCalls : []) if (isRecord(tool)) {
        if (tool.callEntryRef === "") delete tool.callEntryRef;
        if (tool.resultEntryRef === "") delete tool.resultEntryRef;
      }
      for (const provenance of [turn.provenance, ...(Array.isArray(turn.toolCalls) ? turn.toolCalls.flatMap(tool => isRecord(tool) ? [tool.callProvenance, tool.resultProvenance] : []) : [])]) {
        if (isRecord(provenance) && provenance.submissionRef === "") delete provenance.submissionRef;
      }
    }
  };
  visitTurns(value.turns);
  for (const section of Array.isArray(value.earlierHistory) ? value.earlierHistory : []) if (isRecord(section)) visitTurns(section.turns);
}

export function parseSessionDetailPayloadText(text: string): import("./internal/generated/contract/zod.gen.js").SessionDetailPayload {
  return parseSessionDetailPayloadTextWithPolicy(text, TranscriptSourceDetailReadPolicy);
}

export function parseSessionDetailPayloadTextWithPolicy(text: string, policy: TranscriptContentReadPolicy): import("./internal/generated/contract/zod.gen.js").SessionDetailPayload {
  scanRawJsonText(text, policy);
  return parseSessionDetailPayloadValue(JSON.parse(text));
}

export function parseSchemaVersionAdvertisement(text: string): string[] {
  scanRawJsonText(text, {maxDocumentBytes: 1 << 20, maxDocumentDepth: 16});
  const value: unknown = JSON.parse(text);
  if (!isRecord(value)) throw new TypeError("Schema capability validation failed at @peasant-labs/schema parseSchemaVersionAdvertisement during discovery decoding: response is not an object; callers cannot negotiate preservation support; send a JSON object and retry.");
  if (value.contentCapabilities === null) throw new TypeError("Schema capability validation failed at @peasant-labs/schema parseSchemaVersionAdvertisement during discovery decoding: contentCapabilities is null; callers cannot distinguish omission from malformed support; omit it or send an array of strings.");
  if (value.contentCapabilities === undefined) return [];
  if (!Array.isArray(value.contentCapabilities) || value.contentCapabilities.some((token) => typeof token !== "string")) throw new TypeError("Schema capability validation failed at @peasant-labs/schema parseSchemaVersionAdvertisement during discovery decoding: contentCapabilities is not an array of strings; callers cannot negotiate support; send opaque string tokens and retry.");
  return [...value.contentCapabilities];
}

/** The host's served window, with both members treated as opaque exact tokens. */
export interface SegmentedReadVersionWindow {
  readonly current: string;
  readonly min: string;
}

/**
 * Parse the segmented read window independently of content capabilities.
 * Both members absent or empty mean an older, 0.1.0-only host. An incomplete
 * or malformed pair is refused rather than authorizing a newer generation.
 */
export function parseSegmentedReadVersionAdvertisement(text: string): SegmentedReadVersionWindow | null {
  scanRawJsonText(text, {maxDocumentBytes: 1 << 20, maxDocumentDepth: 16});
  const value: unknown = JSON.parse(text);
  const where = "Segmented read version validation failed at @peasant-labs/schema parseSegmentedReadVersionAdvertisement during discovery decoding: ";
  if (!isRecord(value)) throw new TypeError(where + "the response is not an object; the served window cannot be established and the reader cannot choose a generation safely; stay on 0.1.0 and ask the host to emit an object.");
  const current = value.segmentedReadVersion;
  const min = value.minSegmentedReadVersion;
  if (current !== undefined && typeof current !== "string") throw new TypeError(where + "segmentedReadVersion is not a string; both members must be emitted together and the served window cannot be established; the reader cannot choose a generation safely, so stay on 0.1.0 and ask the host to emit both strings.");
  if (min !== undefined && typeof min !== "string") throw new TypeError(where + "minSegmentedReadVersion is not a string; both members must be emitted together and the served window cannot be established; the reader cannot choose a generation safely, so stay on 0.1.0 and ask the host to emit both strings.");
  const hasCurrent = current !== undefined && current !== "";
  const hasMin = min !== undefined && min !== "";
  if (!hasCurrent && !hasMin) return null;
  if (!hasCurrent || !hasMin) {
    const missing = hasCurrent ? "minSegmentedReadVersion" : "segmentedReadVersion";
    throw new TypeError(where + missing + " is absent; the pair must be emitted together and the served window cannot be established; the reader cannot choose a generation safely, so stay on 0.1.0 and ask the host to emit both members.");
  }
  return {current, min};
}

export function parseTranscriptContentText(text: string): import("./internal/generated/contract/zod.gen.js").TranscriptContent {
  return parseTranscriptContentTextWithPolicy(text, TranscriptSourceReadPolicy);
}

export function parseTranscriptContentTextWithPolicy(text: string, policy: TranscriptContentReadPolicy): import("./internal/generated/contract/zod.gen.js").TranscriptContent {
  scanRawJsonText(text, policy);
  return decodeTranscriptContentValue(text);
}

function decodeTranscriptContentValue(text: string): import("./internal/generated/contract/zod.gen.js").TranscriptContent {
  const raw: unknown = JSON.parse(text);
  if (!isRecord(raw)) return zTranscriptContent.parse(raw);
  rejectWireAliases(raw, "TranscriptContent");
  // TranscriptContent is publication-only: peasant builds it for push, while a
  // standalone local export is a bare SessionDetailPayload. Decode its detail
  // with the published image shape so a local ref or size cannot leak through.
  const normalizedEnvelope = {...raw, sessionDetail: parsePublishedSessionDetailPayloadValue(raw.sessionDetail)};
  const content = zTranscriptContent.parse(normalizedEnvelope);
  if (content.sessionDetail === undefined || content.sessionDetail === null) failSemantic("sessionDetail is required");
  parsePublishedSessionDetailPayloadValue(content.sessionDetail);
  return content;
}

export interface TranscriptDownloadRead {
  readonly kind: "strict" | "legacy" | "records";
  readonly detail?: unknown;
  readonly records?: readonly unknown[];
}

export type TranscriptDownloadTextFailure =
  | "syntax" | "depth" | "duplicate-key" | "unicode" | "retained-unknown"
  | "semantic-limit" | "shape" | "outer-size" | "embedded-public-root";

/** The in-band strict core of the served content boundary. */
export function transcriptContentIsStrict(detail: unknown): boolean {
  if (!isRecord(detail)) return false;
  if ([detail.harness, detail.provider, detail.modelHarness].includes("pi")) return true;
  if (zHarness.safeParse(detail.harness).success) return true;
  const fold = (key: string): string => key.replaceAll("ſ", "s").toLowerCase();
  const isThinking = (key: string): boolean =>
    ["thinkinglevel", "thinkinglevelraw", "thinkinglevelhistory"].includes(fold(key));
  if (Object.keys(detail).some((key) =>
    ["retainedunknown", "diagnostics", "nativemetadata"].includes(fold(key)) || isThinking(key))) return true;
  if (!Array.isArray(detail.turns)) return false;
  for (const turn of detail.turns) {
    if (!isRecord(turn)) continue;
    if (Object.keys(turn).some(isThinking) || Object.hasOwn(turn, "usage") || Object.hasOwn(turn, "sourceEntryRef")) return true;
    if (!Array.isArray(turn.toolCalls)) continue;
    for (const tool of turn.toolCalls) {
      if (isRecord(tool) && ["usage", "callEntryRef", "resultEntryRef", "namespace"].some((key) => Object.hasOwn(tool, key))) return true;
    }
  }
  return false;
}

function downloadFailure(kind: TranscriptDownloadTextFailure, message: string, cause?: unknown): never {
  throw new TypeError(`${kind}: transcript download failed at @peasant-labs/schema parseTranscriptDownloadText: ${message}; no export was produced; repair the served content and retry.`, {cause});
}

function scanDownloadText(text: string): void {
  try {
    scanRawJsonText(text, TranscriptDownloadPolicy);
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    const kind: TranscriptDownloadTextFailure = message.includes("duplicate object key") ? "duplicate-key"
      : message.toLowerCase().includes("depth") ? "depth"
      : /unicode|surrogate/i.test(message) ? "unicode"
      : "syntax";
    downloadFailure(kind, "raw content validation failed", error);
  }
}

/** Parse one authorized body for export, preserving the served detail value. */
export function parseTranscriptDownloadText(text: string): TranscriptDownloadRead {
  let value: unknown;
  try {
    scanDownloadText(text);
  } catch (scanError) {
    // Only multiple JSON documents can select JSONL; a syntactically valid
    // single document never falls back after a scanner rejection.
    try {
      JSON.parse(text);
    } catch {
      const lines = text.split("\n").filter((line) => line.trim() !== "");
      if (lines.length === 0) throw scanError;
      const records = lines.map((line) => {
        scanDownloadText(line);
        const record: unknown = JSON.parse(line);
        if (downloadEmbeddedPublicRoot(record, false)) downloadFailure("embedded-public-root", "a JSONL record embeds a public transcript root");
        return record;
      });
      return {kind: "records", records};
    }
    throw scanError;
  }
  value = JSON.parse(text);
  const envelope = isRecord(value) && (Object.hasOwn(value, "sessionDetail") || Object.hasOwn(value, "contractVersion"));
  const detail = envelope && isRecord(value) ? value.sessionDetail : value;
  if (envelope && !isRecord(detail)) downloadFailure("shape", "the envelope has no object sessionDetail");
  if (transcriptContentIsStrict(detail)) {
    if (isRecord(detail) && [detail.harness, detail.provider, detail.modelHarness].includes("pi") && detail.harness !== "pi") {
      downloadFailure("shape", "Pi identity conflicts with the session harness");
    }
    try {
      if (envelope) parseTranscriptContentTextWithPolicy(text, TranscriptDownloadPolicy);
      else parseSessionDetailPayloadTextWithPolicy(text, TranscriptDownloadPolicy);
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      const kind: TranscriptDownloadTextFailure = message.includes("retainedUnknown") ? "retained-unknown"
        : message.startsWith("Session detail validation failed") ? "semantic-limit" : "shape";
      downloadFailure(kind, "the typed content gate refused the body", error);
    }
    return {kind: "strict", detail};
  }
  if (downloadEmbeddedPublicRoot(value, isRecord(value))) downloadFailure("embedded-public-root", "the legacy body embeds a public transcript root");
  if (envelope && isRecord(value) && value.kind !== "session_detail") downloadFailure("shape", "the legacy envelope has an unsupported kind");
  if (isRecord(detail) && Array.isArray(detail.turns)) {
    for (const turn of detail.turns) {
      if (isRecord(turn) && Object.hasOwn(turn, "observedModel")
        && turn.observedModel !== null && turn.observedModel !== ""
        && !zObservedModelID.safeParse(turn.observedModel).success) {
        downloadFailure("shape", "a legacy observedModel is not a valid model identifier");
      }
    }
  }
  return {kind: "legacy", detail};
}

function downloadEmbeddedPublicRoot(value: unknown, allowRoot: boolean): boolean {
  if (isRecord(value)) {
    if (!allowRoot && downloadPublicRootShape(value)) return true;
    return Object.entries(value).some(([key, child]) =>
      !downloadOpaqueProviderChild(value, key, child) &&
      downloadEmbeddedPublicRoot(child, allowRoot && key === "sessionDetail"));
  }
  return Array.isArray(value) && value.some((child) => downloadEmbeddedPublicRoot(child, false));
}

function downloadPublicRootShape(node: Record<string, unknown>): boolean {
  const fold = (key: string): string => key.replaceAll("ſ", "s").toLowerCase();
  for (const [key, value] of Object.entries(node)) {
    if (["retainedunknown", "diagnostics"].includes(fold(key))) return true;
    if (fold(key) === "sessiondetail") {
      if (key !== "sessionDetail") return true;
      if (isRecord(value) && downloadPublicRootShape(value)) return true;
    }
    if (fold(key) === "kind" && value === "session_detail") return true;
  }
  if (Object.hasOwn(node, "turns") && (node.turns === null || Array.isArray(node.turns))) return true;
  if (node.harness === "pi" || node.kind === "session_detail") return true;
  if (isRecord(node.sessionDetail)) {
    return typeof node.contractVersion === "string" || Object.hasOwn(node.sessionDetail, "nativeMetadata") || downloadPublicRootShape(node.sessionDetail);
  }
  return false;
}

function downloadOpaqueProviderChild(node: Record<string, unknown>, key: string, child: unknown): boolean {
  const legacyMessage = (v: Record<string, unknown>): boolean =>
    typeof v.role === "string" && (Object.hasOwn(v, "content") || Object.hasOwn(v, "parts"));
  if (legacyMessage(node) && ["content", "parts", "toolCalls", "tool_calls"].includes(key)) return true;
  if (key === "message" && isRecord(child) && legacyMessage(child)) return true;
  return typeof node.type === "string" &&
    ["tool_use", "tool_result", "toolCall", "function_call", "function_call_output"].includes(node.type) &&
    ["input", "arguments", "result", "output", "content"].includes(key);
}

export function parseServerMessageRaw(text: string): import("./internal/generated/contract/zod.gen.js").ServerMessage {
  // Dispatch from the syntax scan, not a lossy full-document JSON.parse. The
  // type member may follow data, so a second selected scan precedes decoding.
  const dispatch = scanRawJson(text, {maxDocumentBytes: 8 << 20, maxDocumentDepth: 64});
  if (dispatch.rootMessageType === "session_detail") {
    scanRawJsonText(text, { maxDocumentBytes: 8 << 20, maxDocumentDepth: 64, opaqueMetadataPointers: ["/data/nativeMetadata/*/data"] });
  }
  const value: unknown = JSON.parse(text);
  const normalized = isRecord(value) && value.type === "session_detail"
    ? {...value, data: parseSessionDetailReadPayloadValue(value.data)}
    : value;
  return zServerMessage.parse(normalized);
}

class RawJsonScanner {
  private position = 0;
  private metadataBytes = 0;
  rootMessageType: string | undefined;
  constructor(private readonly text: string, private readonly policy: RawJsonPathPolicy) {}
  scan(): void { this.space(); this.value("", 1, 0); this.space(); if (this.position !== this.text.length) this.fail("trailing content"); }
  private value(path: string, depth: number, metadataDepth: number): void {
    if (metadataDepth === 0 && (this.policy.opaqueMetadataPointers ?? []).some(pattern => pointerMatches(pattern, path))) metadataDepth = 1;
    if (this.policy.maxDocumentDepth !== undefined && depth > this.policy.maxDocumentDepth) this.fail("document depth exceeds configured limit");
    if (metadataDepth > 32) this.fail("metadata depth exceeds 32");
    this.space();
    const start = this.position;
    this.valueBody(path, depth, metadataDepth);
    if (metadataDepth === 1) {
      const bytes = new TextEncoder().encode(this.text.slice(start, this.position)).length;
      this.metadataBytes += bytes;
      if (bytes > 65536 || this.metadataBytes > 1048576) this.fail("metadata data exceeds its byte budget (64 KiB per value, 1 MiB aggregate)");
    }
  }
  private valueBody(path: string, depth: number, metadataDepth: number): void {
    const opaque = metadataDepth > 0;
    this.space(); const c = this.text[this.position];
    if (c === "{") return this.object(path, depth, metadataDepth);
    if (c === "[") return this.array(path, depth, metadataDepth);
    if (c === '"') { const value = this.string(); if (path === "/type") this.rootMessageType = value; if (opaque && new TextEncoder().encode(value).length > maxNativeMetadataStringBytes) this.fail(`metadata string exceeds ${maxNativeMetadataStringBytes} UTF-8 bytes`); return; }
    if (c === "t") return this.literal("true"); if (c === "f") return this.literal("false"); if (c === "n") return this.literal("null");
    const match = this.text.slice(this.position).match(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?/); if (match === null) this.fail("invalid value"); this.position += match![0].length;
    if (opaque) { const n = Number(match![0]); if (n === 0 && !/^-?0(?:\.0*)?(?:[eE][+-]?\d+)?$/.test(match![0])) this.fail("metadata number underflows to zero"); if (!Number.isFinite(n) || (Number.isInteger(n) && !Number.isSafeInteger(n))) this.fail("metadata number is outside the finite JS-safe domain"); }
  }
  private object(path: string, depth: number, metadataDepth: number): void {
    this.position++; this.space(); const keys = new Set<string>();
    while (this.text[this.position] !== "}") {
      const key = this.string();
      if (metadataDepth > 0 && new TextEncoder().encode(key).length > 512) this.fail("metadata key exceeds 512 bytes");
      if (keys.has(key)) this.fail(`duplicate object key ${JSON.stringify(key)}`);
      keys.add(key);
      if (metadataDepth > 0 && keys.size > 256) this.fail("metadata object exceeds 256 members");
      this.space(); this.expect(":");
      const child = `${path}/${key.replaceAll("~", "~0").replaceAll("/", "~1")}`;
      this.value(child, depth + 1, metadataDepth > 0 ? metadataDepth + 1 : 0);
      this.space(); if (this.text[this.position] !== ",") break;
      this.position++; this.space(); if (this.text[this.position] === "}") this.fail("trailing comma");
    }
    this.expect("}");
  }
  private array(path: string, depth: number, metadataDepth: number): void {
    this.position++; this.space(); let count = 0;
    while (this.text[this.position] !== "]") {
      if (metadataDepth > 0 && count >= 4096) this.fail("metadata array exceeds 4096 elements");
      this.value(`${path}/${count++}`, depth + 1, metadataDepth > 0 ? metadataDepth + 1 : 0);
      this.space(); if (this.text[this.position] !== ",") break;
      this.position++; this.space(); if (this.text[this.position] === "]") this.fail("trailing comma");
    }
    this.expect("]");
  }
  private string(): string { const start = this.position; this.expect('"'); for (;;) { const c = this.text[this.position++]; if (c === undefined || c === "\n" || c === "\r") this.fail("unterminated string"); if (c === '"') break; if (c === "\\") { const escaped = this.text[this.position++]; if (escaped === "u") { const hex = this.text.slice(this.position, this.position + 4); if (!/^[0-9a-fA-F]{4}$/.test(hex)) this.fail("invalid Unicode escape"); const unit = Number.parseInt(hex, 16); this.position += 4; if (unit >= 0xd800 && unit <= 0xdbff) { if (this.text.slice(this.position, this.position + 2) !== "\\u") this.fail("unpaired Unicode surrogate"); const lowHex = this.text.slice(this.position + 2, this.position + 6); if (!/^[0-9a-fA-F]{4}$/.test(lowHex) || Number.parseInt(lowHex, 16) < 0xdc00 || Number.parseInt(lowHex, 16) > 0xdfff) this.fail("invalid Unicode surrogate pair"); this.position += 6; } else if (unit >= 0xdc00 && unit <= 0xdfff) this.fail("unpaired Unicode surrogate"); } else if (!'"\\/bfnrt'.includes(escaped ?? "")) this.fail("invalid escape"); } else { const unit = c.charCodeAt(0); if (unit < 0x20) this.fail("unescaped control character"); if (unit >= 0xd800 && unit <= 0xdbff) { const low = this.text.charCodeAt(this.position); if (low < 0xdc00 || low > 0xdfff) this.fail("unpaired Unicode surrogate"); this.position++; } else if (unit >= 0xdc00 && unit <= 0xdfff) this.fail("unpaired Unicode surrogate"); } } return JSON.parse(this.text.slice(start, this.position)) as string; }
  private literal(value: string): void { if (!this.text.startsWith(value, this.position)) this.fail("invalid literal"); this.position += value.length; }
  private expect(value: string): void { if (this.text[this.position] !== value) this.fail(`expected ${value}`); this.position++; }
  private space(): void { while (this.text[this.position] === " " || this.text[this.position] === "\t" || this.text[this.position] === "\n" || this.text[this.position] === "\r") this.position++; }
  private fail(reason: string): never { throw new TypeError(`Raw JSON validation failed at @peasant-labs/schema scanRawJsonText during pre-decode scanning near character ${this.position}: ${reason}; JSON.parse would otherwise lose or misinterpret evidence; correct the raw JSON and retry.`); }
}

function pointerMatches(pattern: string, path: string): boolean { const expected = pattern.split("/"); const actual = path.split("/"); return expected.length === actual.length && expected.every((part, index) => part === "*" || part === actual[index]); }

type Detail = import("./internal/generated/contract/zod.gen.js").SessionDetailPayload;
function validateSessionDetail(payload: Detail, mode: "local" | "published"): void {
  validateRetainedUnknown(payload);
  validateRelationships(payload);
  validateContentParts(payload.turns ?? [], mode);
  const state = newDetailState(payload);
  const turns = validateTurnEvidence(payload.turns ?? [], state);
  validateMetadataRecords(payload.nativeMetadata ?? [], turns, state);
  for (const section of payload.earlierHistory ?? []) {
    validateContentParts(section.turns ?? [], mode);
    const earlierTurns = validateTurnEvidence(section.turns ?? [], state);
    validateMetadataRecords(section.nativeMetadata ?? [], earlierTurns, state);
  }
  validateNativeMetadataHarness(payload);
}

function validateNativeMetadataHarness(payload: Detail): void {
  const check = (records: NonNullable<Detail["nativeMetadata"]>, partition: string): void => {
    for (const metadata of records) {
      const expected = NativeMetadataKindHarness[metadata.kind];
      if (expected !== undefined && String(payload.harness) !== expected) {
        failSemantic(`native metadata kind ${JSON.stringify(metadata.kind)} in ${partition} belongs to harness ${JSON.stringify(expected)} and cannot be attached to harness ${JSON.stringify(payload.harness)}`);
      }
    }
  };
  check(payload.nativeMetadata ?? [], "nativeMetadata");
  for (const [index, section] of (payload.earlierHistory ?? []).entries()) {
    check(section.nativeMetadata ?? [], `earlierHistory[${index}].nativeMetadata`);
  }
}

function validateContentParts(turns: NonNullable<Detail["turns"]>, mode: "local" | "published"): void {
  for (const turn of turns) for (const part of turn.contentParts ?? []) {
    if (part.type === "text") {
      if (part.text !== undefined && !validUnicode(part.text)) failSemantic("content part text is not valid Unicode");
      continue;
    }
    if (part.image === undefined) continue; // the part-level schema already refuses this
    const reason = part.image.omittedReason;
    if (mode === "local" && reason === "not_published") failSemantic("durable local detail must not carry the not_published image reason");
    const { ref, mediaType, byteSize = 0, width = 0, height = 0, data = "" } = part.image;
    if (mode === "local") {
      if (data !== "") failSemantic("durable local detail must not carry image data");
    } else if (reason !== undefined) {
      if (reason !== OmittedReason.NotPublished) failSemantic("a published detail must carry the not_published reason on every image it leaves out");
      if (ref !== undefined || mediaType !== undefined || byteSize !== 0 || width !== 0 || height !== 0 || data !== "") failSemantic("a not_published image must carry nothing but its reason");
    } else {
      if (ref === undefined || mediaType === undefined || byteSize < 1 || byteSize > maxPublishedImageBytes) failSemantic("a published image must carry its ref, media type and size");
      if (data.length !== 4 * Math.ceil(byteSize / 3)) failSemantic("published image data must be the whole file of the stated size");
    }
  }
}

function validateRetainedUnknown(payload: Detail): void {
  if ((payload.retainedUnknown?.length ?? 0) > 0 && payload.diagnostics?.partial !== true) failSemantic("retainedUnknown requires diagnostics.partial=true");
  const sources = new Map<string, { position: number; record: number; pointers: RetainedPointerNode }>();
  for (const [index, record] of (payload.retainedUnknown ?? []).entries()) {
    if (!Number.isSafeInteger(record.recordIndex) || !Number.isSafeInteger(record.position) || record.recordIndex < 0 || record.position < record.recordIndex) failSemantic("retainedUnknown has invalid recordIndex or position");
    // Scan strings as JSON as well: typed JS values can contain unpaired surrogates.
    scanRawJsonText(JSON.stringify([record.sourceRef, record.namespace, record.kind, record.pointer]));
    const previous = sources.get(record.sourceRef);
    if (previous !== undefined && (record.position <= previous.position || record.recordIndex < previous.record)) failSemantic("retainedUnknown repeats or reverses a source position");
    const pointers = previous?.record === record.recordIndex ? previous.pointers : new RetainedPointerNode();
    if (!pointers.insert(record.pointer)) failSemantic("retainedUnknown duplicates or overlaps a source pointer");
    try {
      scanRawJsonText(record.payload, { maxDocumentBytes: 8 << 20, maxDocumentDepth: 64 });
    } catch {
      // Native keys/paths are untrusted even when a producer claims redaction.
      // Do not expose the scanner exception, its message, or a cause chain.
      failSemantic(`retainedUnknown[${index}].payload failed JSON syntax or safety validation; provide one complete JSON value with valid Unicode, unique object keys, and the published byte/depth bounds`);
    }
    sources.set(record.sourceRef, {position: record.position, record: record.recordIndex, pointers});
  }
}

class RetainedPointerNode {
  private terminal = false;
  private readonly children = new Map<string, RetainedPointerNode>();
  insert(pointer: string): boolean {
    let node: RetainedPointerNode = this;
    for (const component of pointer === "" ? [] : pointer.slice(1).split("/")) {
      if (node.terminal) return false;
      let child = node.children.get(component);
      if (child === undefined) { child = new RetainedPointerNode(); node.children.set(component, child); }
      node = child;
    }
    if (node.terminal || node.children.size > 0) return false;
    node.terminal = true;
    return true;
  }
}

type WireAliasShape = { fields?: Record<string, WireAliasShape | string>; items?: WireAliasShape | string };
function rejectWireAliases(value: unknown, descriptor: WireAliasShape | string): void {
  const shape: WireAliasShape | undefined = typeof descriptor === "string" ? (wireAliasShapes as Record<string, WireAliasShape>)[descriptor] : descriptor;
  if (shape === undefined) return;
  if (shape.items !== undefined && Array.isArray(value)) { for (const item of value) rejectWireAliases(item, shape.items); }
  if (shape.fields === undefined || !isRecord(value)) return;
  const fields = shape.fields;
  // All canonical contract keys are ASCII. Go's Unicode simple-fold aliases
  // additionally include long s and Kelvin sign; lowercasing handles the latter.
  const fold = (key: string) => key.replaceAll("ſ", "s").toLowerCase();
  const canonical = new Map(Object.keys(fields).map(key => [fold(key), key]));
  for (const key of Object.keys(value)) {
    const name = canonical.get(fold(key));
    if (name !== undefined && key !== name) failSemantic(`key ${key} aliases canonical field ${name}; use only exact published field names`);
    const child = fields[key];
    if (child !== undefined) rejectWireAliases(value[key], child);
  }
}

const SESSION_DETAIL_READ_ADDITIONS = [
  "adapterVersion",
  "medians",
  "owner",
  "relationshipNavigation",
  "revision",
  "teammate",
  "title",
] as const;

function parseSessionDetailReadPayloadValue(value: unknown): import("./internal/generated/contract/zod.gen.js").SessionDetailReadPayload {
  rejectExplicitNullEvidence(value);
  if (!isRecord(value)) failSemantic("session detail read payload is not an object");
  // Local read additions ride beside the durable detail. Strip them before the
  // durable parser, which refuses unknown members, then restore each one the
  // incoming value carries as an OWN property: absence stays absent and an own
  // null stays null, so a fixture cannot be satisfied by truthiness alone.
  const durable: Record<string, unknown> = {...value};
  for (const key of SESSION_DETAIL_READ_ADDITIONS) {
    delete durable[key];
  }
  const normalized = parseSessionDetailPayloadValue(durable);
  const restored: Record<string, unknown> = {...normalized};
  for (const key of SESSION_DETAIL_READ_ADDITIONS) {
    if (Object.hasOwn(value, key)) {
      restored[key] = value[key];
    }
  }
  return zSessionDetailReadPayload.parse(restored);
}

function validateRelationships(payload: Detail): void {
  const seen = new Set<string>(); let startedBy: string | undefined;
  for (const relationship of payload.relationships ?? []) {
    if (seen.has(relationship.kind)) failSemantic("relationship kind occurs more than once"); seen.add(relationship.kind);
    const known = relationship.targetState === "target_known" || relationship.targetState === "target_known_retained";
    if (known !== (relationship.targetLocalId != null)) failSemantic("relationship target state and targetLocalId presence disagree");
    if (relationship.targetLocalId != null && !validSessionId(relationship.targetLocalId)) failSemantic("relationship targetLocalId is malformed");
    if (relationship.anchor != null) {
      if (relationship.kind !== "context_from" || !known) failSemantic("anchor is allowed only on a known context_from relationship");
      const exact = relationship.anchor.kind !== "general_source_session";
      const hasEntry = relationship.anchor.sourceEntryRef !== undefined, hasRevision = relationship.anchor.sourceRevisionRef !== undefined;
      if ((!exact && (hasEntry || hasRevision)) || (exact && (!hasEntry || !hasRevision))) failSemantic("anchor references disagree with anchor kind");
      if (exact && (!validRef(relationship.anchor.sourceEntryRef) || !validRef(relationship.anchor.sourceRevisionRef))) failSemantic("anchor reference is invalid");
    }
    if (relationship.kind === "started_by" && known) startedBy = relationship.targetLocalId ?? undefined;
  }
  if ((payload.relationships?.length ?? 0) > 0 && payload.parentSessionId != null && payload.parentSessionId !== startedBy) failSemantic("parentSessionId disagrees with durable started_by relationship");
}

function validSessionId(value: string): boolean { return !value.includes("/") && !value.includes("\\") && !value.includes("..") && /^(?:[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}|agent-[a-f0-9]+|ses_[a-zA-Z0-9]+|sess_[a-zA-Z0-9]+|msg_[a-zA-Z0-9]+|[A-Z2-7]{26}|[0-9]{8}T[0-9]{6}\.[0-9]{9}Z-[A-Z2-7]{26})$/.test(value); }

type DetailState = { strictBlockIdentity: boolean; blockRefs: Set<string>; owners: Set<string>; sources: Set<string>; toolIds: Set<string>; nativeIds: Set<string>; nativeSources: Set<string>; nativeCount: number; nativeBytes: number };
function newDetailState(payload: Detail): DetailState { return {strictBlockIdentity: requiredContentCapabilities(payload).includes(KnownContentCapability.SessionGraphProvenanceV1), blockRefs:new Set(), owners:new Set(), sources:new Set(), toolIds:new Set(), nativeIds:new Set(), nativeSources:new Set(), nativeCount:0, nativeBytes:0}; }

// Producers can validate metadata before attaching it to a harness envelope.
// The full detail parsers reuse this same record and target validation.
export function parseNativeMetadataRecordsValue(value: unknown, targets: unknown = []): NonNullable<Detail["nativeMetadata"]> {
  rejectExplicitNullEvidence({nativeMetadata: value, turns: targets});
  const turns = zTurnDetail.array().parse(targets);
  const records = zNativeMetadataRecord.array().parse(value);
  const state = newDetailState({turns} as Detail);
  validateMetadataRecords(records, validateTurnEvidence(turns, state), state);
  return records;
}

export function parseNativeMetadataRecordsText(text: string, targets: unknown = []): NonNullable<Detail["nativeMetadata"]> {
  scanRawJsonText(text, {maxDocumentBytes: 8 << 20, maxDocumentDepth: 64, opaqueMetadataPointers: ["/*/data"]});
  return parseNativeMetadataRecordsValue(JSON.parse(text), targets);
}

function validateTurnEvidence(targets: NonNullable<Detail["turns"]>, state = newDetailState({turns: targets} as Detail)): Map<number, NonNullable<Detail["turns"]>[number]> {
  const blockRefs = state.blockRefs, owners = state.owners, sources = state.sources, toolIds = state.toolIds;
  const turnIndexes = new Set<number>(); const turns = new Map<number, NonNullable<Detail["turns"]>[number]>();
  for (const turn of targets) {
    if (turn.observedModel !== undefined && (turn.role !== "assistant" || !validUnicode(turn.observedModel))) failSemantic("observedModel requires valid Unicode and an assistant role");
    if (turnIndexes.has(turn.index)) failSemantic("duplicate turn index makes metadata attachment ambiguous"); turnIndexes.add(turn.index); turns.set(turn.index, turn);
    if (turn.sourceEntryRef !== undefined && (!validOptionalRef(turn.sourceEntryRef) || (state.strictBlockIdentity && blockRefs.has(turn.sourceEntryRef)))) failSemantic("turn source reference is invalid, duplicated, or exceeds 96 bytes");
    if (turn.sourceEntryRef !== undefined) blockRefs.add(turn.sourceEntryRef);
    if (turn.provenance != null) validateProvenance(turn.provenance);
    const projected = turn.sourceEntryRef !== undefined || turn.provenance !== undefined || (turn.toolCalls ?? []).some((tool) => tool.callEntryRef !== undefined || tool.resultEntryRef !== undefined || tool.callProvenance !== undefined || tool.resultProvenance !== undefined);
    if (projected && (((turn.depth ?? 0) === 0) !== (turn.parentIndex == null))) failSemantic("turn depth and parentIndex disagree");
    if (turn.usage != null) {
      if (!((turn.role === "assistant" && turn.usage.scope === "assistant") || (turn.role === "system" && turn.usage.scope === "summary"))) failSemantic("turn role and usage scope disagree");
      if (!turn.sourceEntryRef || turn.usage.sourceEntryRef !== turn.sourceEntryRef) failSemantic("turn usage source reference disagrees");
      validateUsage(turn.usage, owners, sources);
    }
    for (const tool of turn.toolCalls ?? []) {
      if (tool.namespace !== undefined && !validUnicode(tool.namespace)) failSemantic("tool namespace contains invalid Unicode; provide a valid string or omit unrecorded namespace");
      if (tool.callProvenance != null) validateProvenance(tool.callProvenance);
      if (tool.resultProvenance != null) validateProvenance(tool.resultProvenance);
      if (!validOptionalRef(tool.id)) failSemantic("tool id reference is invalid or exceeds 96 bytes");
      if (tool.id && toolIds.has(tool.id)) failSemantic("duplicate tool call id makes metadata attachment ambiguous");
      if (tool.id) toolIds.add(tool.id);
      for (const ref of [tool.callEntryRef, tool.resultEntryRef]) {
        if (ref !== undefined && (!validOptionalRef(ref) || (state.strictBlockIdentity && blockRefs.has(ref)))) failSemantic("tool reference is invalid, duplicated, or exceeds 96 bytes");
        if (ref !== undefined) blockRefs.add(ref);
      }
      if (tool.usage != null) {
        if (tool.usage.scope !== "tool" || !tool.resultEntryRef || tool.usage.sourceEntryRef !== tool.resultEntryRef) failSemantic("tool usage attribution disagrees");
        validateUsage(tool.usage, owners, sources);
      }
    }
  }
  for (const turn of targets) if (turn.parentIndex != null && !turns.has(turn.parentIndex)) failSemantic("parentIndex does not target a turn in the same partition");
  return turns;
}

function validateMetadataRecords(records: NonNullable<Detail["nativeMetadata"]>, turns: Map<number, NonNullable<Detail["turns"]>[number]>, state: DetailState): void {
  const blockRefs = state.blockRefs;
  if (state.nativeCount + records.length > 256) failSemantic("native metadata record count exceeds 256"); state.nativeCount += records.length;
  for (const metadata of records) {
    if (!validRef(metadata.id) || !validRef(metadata.source.entryRef) || state.nativeIds.has(metadata.id) || state.nativeSources.has(metadata.source.entryRef) || (state.strictBlockIdentity && metadata.attachment === undefined && blockRefs.has(metadata.source.entryRef))) failSemantic("metadata reference is invalid or duplicated"); state.nativeIds.add(metadata.id); state.nativeSources.add(metadata.source.entryRef); if (metadata.attachment === undefined) blockRefs.add(metadata.source.entryRef);
    if (metadata.customType !== undefined && (!validUnicode(metadata.customType) || new TextEncoder().encode(metadata.customType).length > 128)) failSemantic("customType is invalid Unicode or exceeds 128 bytes");
    validateMetadataValue(metadata.data, 1);
    const encoded = new TextEncoder().encode(JSON.stringify(metadata.data)).length; state.nativeBytes += encoded; if (encoded > 65536 || state.nativeBytes > 1048576) failSemantic("metadata data exceeds its byte budget");
    const attachment = metadata.attachment; const target = attachment?.turnIndex == null ? undefined : turns.get(attachment.turnIndex);
    if (attachment?.toolCallId !== undefined && !validRef(attachment.toolCallId)) failSemantic("attachment tool reference is invalid or exceeds 96 bytes");
    switch (metadata.kind) {
      case "pi.custom.data": if (metadata.source.sourceType !== "pi.custom" || metadata.source.messageRole !== undefined || attachment !== undefined || !metadata.customType) failSemantic("custom data metadata matrix disagrees"); break;
      case "pi.custommessage.details": if (metadata.source.sourceType !== "pi.custom_message" || metadata.source.messageRole !== undefined || attachment?.turnIndex === undefined || attachment.toolCallId !== undefined || !metadata.customType || target?.role !== "system" || target.sourceEntryRef !== metadata.source.entryRef) failSemantic("custom message metadata matrix disagrees"); break;
      case "pi.toolresult.details": { const tools = target?.toolCalls?.filter(tool => tool.id === attachment?.toolCallId) ?? []; const tool = tools[0]; if (metadata.source.sourceType !== "pi.message" || metadata.source.messageRole !== "toolResult" || attachment?.turnIndex === undefined || !attachment.toolCallId || metadata.customType !== undefined || tools.length !== 1 || tool?.resultEntryRef !== metadata.source.entryRef || (tool.usage != null && tool.usage.sourceEntryRef !== metadata.source.entryRef)) failSemantic("tool result metadata matrix disagrees"); break; }
      case "pi.compaction.details": case "pi.branchsummary.details": { const source = metadata.kind === "pi.compaction.details" ? "pi.compaction" : "pi.branch_summary"; if (metadata.source.sourceType !== source || metadata.source.messageRole !== undefined || attachment?.turnIndex === undefined || attachment.toolCallId !== undefined || metadata.customType !== undefined || target?.role !== "system" || target.sourceEntryRef !== metadata.source.entryRef || target.usage?.scope !== "summary" || target.usage.sourceEntryRef !== metadata.source.entryRef) failSemantic("summary metadata matrix disagrees"); break; }
      case "claude-code.compaction.details": { if (metadata.customType !== undefined) failSemantic("customType is forbidden for claude-code.compaction.details"); if (metadata.source.sourceType !== "claude-code.compaction" || metadata.source.messageRole !== undefined || attachment?.turnIndex === undefined || attachment.toolCallId !== undefined || target?.role !== "system" || target.sourceEntryRef !== metadata.source.entryRef) failSemantic("claude-code compaction metadata matrix disagrees"); validateClaudeCodeCompactionDetails(metadata.data); break; }
      default: failSemantic("metadata kind is outside its closed set");
    }
  }
}
function validateClaudeCodeCompactionDetails(data: unknown): void {
  if (!isRecord(data)) failSemantic("claude-code compaction details must be an object");
  if (!isClaudeCodeCompactionTrigger(data.trigger)) failSemantic("claude-code compaction trigger is outside its closed set");
  for (const key of ["preTokens", "postTokens", "durationMs"] as const) {
    const value = data[key];
    if (value != null && (typeof value !== "number" || !Number.isSafeInteger(value) || value < 0)) failSemantic("claude-code compaction details numeric field is outside JS-safe nonnegative integers");
  }
}
function validateProvenance(value: NonNullable<NonNullable<Detail["turns"]>[number]["provenance"]>): void {
  const sets = [[value.origin,["submitted_input","harness_context","agent_output","agent_communication","tool_activity","system_control","generated_summary","unknown"]],[value.actor,["operator","agent_delegate","harness","unknown"]],[value.delivery,["session_admission","guardian_review","subagent_delivery","inherited_context","tool_delivery","system_lifecycle","unknown"]],[value.ownership,["local","inherited","uncertain"]],[value.evidence,["native_typed","lifecycle_typed","existing_adapter","retained_last_good","unknown","conflict"]],[value.inputModality,["none","text","media","user_action","mixed","unknown"]]] as const;
  if (sets.some(([v, allowed]) => !(allowed as readonly string[]).includes(v))) failSemantic("provenance dimension is missing or outside its closed set");
  if (value.submissionRef !== undefined && value.submissionRef !== "" && !validRef(value.submissionRef)) failSemantic("submissionRef is invalid");
}
function validateUsage(usage: NonNullable<NonNullable<Detail["turns"]>[number]["usage"]>, owners: Set<string>, sources: Set<string>): void {
  if (!validRef(usage.ownerId) || !validRef(usage.sourceEntryRef) || owners.has(usage.ownerId) || sources.has(usage.sourceEntryRef)) failSemantic("usage owner/source reference is invalid or duplicated");
  owners.add(usage.ownerId); sources.add(usage.sourceEntryRef);
  const tokens = usage.tokens; const base = tokens == null ? [] : [tokens.input, tokens.output, tokens.cacheRead, tokens.cacheWrite, tokens.totalTokens]; const present = base.filter(v => v !== undefined && v !== null).length;
  for (const value of tokens == null ? [] : [...base, tokens.reasoning, tokens.cacheWrite1h]) if (value != null && (!Number.isSafeInteger(value) || value < 0)) failSemantic("token is outside JS-safe nonnegative integers");
  const expected = present === 5 ? "complete" : present === 0 ? "unknown" : "partial"; if (usage.completeness !== expected) failSemantic("usage completeness disagrees with token presence");
  if (tokens?.reasoning != null && tokens.output != null && tokens.reasoning > tokens.output) failSemantic("reasoning exceeds output"); if (tokens?.cacheWrite1h != null && tokens.cacheWrite != null && tokens.cacheWrite1h > tokens.cacheWrite) failSemantic("cacheWrite1h exceeds cacheWrite");
  if (present === 5 && tokens && tokens.input! + tokens.output! + tokens.cacheRead! + tokens.cacheWrite! !== tokens.totalTokens) failSemantic("totalTokens disagrees with base sum");
  if (usage.cost != null) { if (usage.cost.source !== "recorded_harness_estimate") failSemantic("recorded cost source is invalid"); for (const value of [usage.cost.input, usage.cost.output, usage.cost.cacheRead, usage.cost.cacheWrite, usage.cost.total]) if (value != null && (!/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(value) || !Number.isFinite(Number(value)) || Number(value) < 0)) failSemantic("recorded cost is not a finite nonnegative JSON number"); }
}
function validRef(value: string | undefined): value is string { return value !== undefined && value.length > 0 && validOptionalRef(value); }
function validOptionalRef(value: string): boolean { return validUnicode(value) && new TextEncoder().encode(value).length <= 96; }
function validUnicode(value: string): boolean {
  for (let i = 0; i < value.length; i++) {
    const unit = value.charCodeAt(i);
    if (unit >= 0xd800 && unit <= 0xdbff) {
      const low = value.charCodeAt(++i);
      if (!(low >= 0xdc00 && low <= 0xdfff)) return false;
    } else if (unit >= 0xdc00 && unit <= 0xdfff) return false;
  }
  return true;
}
function validateMetadataValue(value: unknown, depth: number): void {
  if (depth > 32) failSemantic("metadata data exceeds depth 32");
  if (typeof value === "string" && (!validUnicode(value) || new TextEncoder().encode(value).length > maxNativeMetadataStringBytes)) failSemantic(`metadata string is invalid Unicode or exceeds ${maxNativeMetadataStringBytes} UTF-8 bytes`);
  if (typeof value === "number" && (!Number.isFinite(value) || (Number.isInteger(value) && !Number.isSafeInteger(value)))) failSemantic("metadata number is outside the finite JS-safe domain");
  if (value !== null && !["string", "number", "boolean", "object"].includes(typeof value)) failSemantic("metadata data is not a JSON value");
  if (Array.isArray(value)) {
    if (value.length > 4096) failSemantic("metadata array exceeds 4096 elements");
    for (const item of value) validateMetadataValue(item, depth + 1);
  } else if (isRecord(value)) {
    if (Object.getPrototypeOf(value) !== Object.prototype && Object.getPrototypeOf(value) !== null) failSemantic("metadata data must use plain JSON objects");
    const entries = Object.entries(value);
    if (entries.length > 256) failSemantic("metadata object exceeds 256 members");
    for (const [key, item] of entries) {
      if (!validUnicode(key) || new TextEncoder().encode(key).length > 512) failSemantic("metadata key is invalid Unicode or exceeds 512 bytes");
      validateMetadataValue(item, depth + 1);
    }
  }
}
function isRecord(value: unknown): value is Record<string, unknown> { return typeof value === "object" && value !== null && !Array.isArray(value); }
/** Optional session counts: absent means unmeasured, so null and unsafe values are refused. */
const optionalCountFields = ["inputSubmissionCount", "conversationTurnCount"] as const;
function rejectExplicitNullEvidence(value: unknown): void {
  if (!isRecord(value)) return;
  for (const field of optionalCountFields) {
    const count = value[field];
    if (count === null) failSemantic(`${field} is explicitly null`);
    if (count !== undefined && (typeof count !== "number" || !Number.isSafeInteger(count) || count < 0)) failSemantic(`${field} is outside 0..9007199254740991`);
  }
  for (const turn of Array.isArray(value.turns) ? value.turns : []) {
    if (!isRecord(turn)) continue;
    if (turn.provenance === null) failSemantic("turn provenance is explicitly null");
    const tools = Array.isArray(turn.toolCalls) ? turn.toolCalls : [];
    for (const tool of tools) if (isRecord(tool) && (tool.callProvenance === null || tool.resultProvenance === null)) failSemantic("folded provenance is explicitly null");
    for (const usage of [turn.usage, ...tools.map(tool => isRecord(tool) ? tool.usage : undefined)]) {
      if (!isRecord(usage) || !isRecord(usage.tokens)) continue;
      for (const [name, token] of Object.entries(usage.tokens)) if (token === null) failSemantic(`token ${name} is explicitly null`);
    }
  }
  for (const section of Array.isArray(value.earlierHistory) ? value.earlierHistory : []) if (isRecord(section)) rejectExplicitNullEvidence({turns: section.turns, nativeMetadata: section.nativeMetadata});
  for (const record of Array.isArray(value.nativeMetadata) ? value.nativeMetadata : []) {
    if (!isRecord(record)) continue;
    for (const name of ["id", "kind", "source", "data"]) if (!(name in record) || record[name] === null) failSemantic(`metadata required field ${name} is missing or null`);
    if (record.attachment === null) failSemantic("metadata attachment is explicitly null");
    if (isRecord(record.attachment)) {
      if (record.attachment.turnIndex === null) failSemantic("metadata attachment.turnIndex is explicitly null");
      if ("toolCallId" in record.attachment && record.kind !== "pi.toolresult.details") failSemantic("metadata attachment.toolCallId is forbidden for this kind");
    }
    if (isRecord(record.source) && "messageRole" in record.source && record.kind !== "pi.toolresult.details") failSemantic("metadata source.messageRole is forbidden for this kind");
  }
}

const rootForbiddenGraphFields = new Set(["relationshipNavigation", "label", "explanation", "cooked", "collapsed", "url", "resolved", "detail"]);
const forbiddenGraphFields = new Set(["relationshipNavigation", "status", "transcriptId", "label", "explanation", "cooked", "collapsed", "url", "resolved", "detail"]);
function validateRawGraphValue(value: unknown): void {
  if (!isRecord(value)) return;
  for (const key of Object.keys(value)) if (rootForbiddenGraphFields.has(key)) failSemantic(`durable payload contains forbidden read-only or cooked field ${key}`);
  for (const relationship of Array.isArray(value.relationships) ? value.relationships : []) if (isRecord(relationship)) {
    for (const key of Object.keys(relationship)) if (!["kind", "targetState", "targetLocalId", "evidence", "anchor"].includes(key)) failSemantic(`relationship contains forbidden field ${key}`);
    if (isRecord(relationship.anchor)) for (const key of Object.keys(relationship.anchor)) if (!["kind", "sourceEntryRef", "sourceRevisionRef"].includes(key)) failSemantic(`anchor contains forbidden field ${key}`);
  }
  const visitTurns = (turns: unknown): void => {
    if (!Array.isArray(turns)) return;
    for (const turn of turns) {
      if (!isRecord(turn)) continue;
      for (const key of Object.keys(turn)) if (forbiddenGraphFields.has(key)) failSemantic(`turn contains forbidden read-only or cooked field ${key}`);
      for (const tool of Array.isArray(turn.toolCalls) ? turn.toolCalls : []) if (isRecord(tool)) for (const key of Object.keys(tool)) if (forbiddenGraphFields.has(key)) failSemantic(`tool contains forbidden read-only or cooked field ${key}`);
      for (const provenance of [turn.provenance, ...(Array.isArray(turn.toolCalls) ? turn.toolCalls.flatMap((tool) => isRecord(tool) ? [tool.callProvenance, tool.resultProvenance] : []) : [])]) if (isRecord(provenance)) for (const key of Object.keys(provenance)) if (!["origin", "actor", "delivery", "ownership", "evidence", "inputModality", "submissionRef"].includes(key)) failSemantic(`provenance contains forbidden field ${key}`);
    }
  };
  visitTurns(value.turns);
  for (const section of Array.isArray(value.earlierHistory) ? value.earlierHistory : []) if (isRecord(section)) {
    for (const key of Object.keys(section)) if (!["state", "turns", "nativeMetadata"].includes(key)) failSemantic(`earlier history contains forbidden field ${key}`);
    visitTurns(section.turns);
  }
}
function failSemantic(reason: string): never { throw new TypeError(`Session detail validation failed at @peasant-labs/schema public parser during semantic validation: ${reason}; consumers cannot safely attribute transcript evidence; correct the payload and retry.`); }

function previewFailure(): never {
  throw new TypeError("Preview validation failed at @peasant-labs/schema during stream validation: the frame or request is inconsistent; the capture cannot be rendered safely; open the preview again.");
}

/** Parse the typed-line HTTP preview for project and branch rows. */
export function parseLocalKickstartPreviewValue(value: unknown): LocalKickstartPreview {
  const result = zLocalKickstartPreview.safeParse(value);
  if (!result.success) return previewFailure();
  return result.data;
}

/** Parse the bounded request before putting it on the WebSocket. */
export function parseLocalKickstartPreviewRequest(value: unknown): LocalKickstartPreviewRequest {
  const result = zLocalKickstartPreviewRequest.strict().safeParse(value);
  if (!result.success) return previewFailure();
  const request = result.data;
  if ((request.after ?? 0) > 0xffffffff) return previewFailure();
  if (request.op === LocalKickstartPreviewOp.Open) {
    if (!request.nodeId || new TextEncoder().encode(request.nodeId).length > MaxLocalKickstartPreviewNodeIDBytes || request.captureId !== undefined || (request.after ?? 0) !== 0) return previewFailure();
  } else if (request.nodeId !== undefined || request.captureId?.length !== 22 || (request.op === LocalKickstartPreviewOp.Close && (request.after ?? 0) !== 0)) {
    return previewFailure();
  }
  if (new TextEncoder().encode(JSON.stringify({ type: MessageType.KickstartPreview, preview: request })).length > 4096) return previewFailure();
  return request;
}

/** Parse and validate an individual event, without exposing source data in errors. */
export function parseLocalKickstartPreviewEvent(value: unknown): LocalKickstartPreviewEvent {
  const parsed = zLocalKickstartPreviewEvent.strict().safeParse(value);
  if (!parsed.success) return previewFailure();
  const frame = parsed.data;
  if (!frame.sessionId || frame.seq > 0xffffffff) return previewFailure();
  if (frame.kind === LocalKickstartPreviewEventKind.Closed) {
    if (!frame.reason || frame.header != null || frame.directory != null || frame.segment != null || frame.continuation !== undefined || frame.cutReason !== undefined) return previewFailure();
    return frame;
  }
  if (!frame.header || !frame.directory || !frame.captureId || !/^[A-Za-z0-9_-]{21}[AQgw]$/.test(frame.captureId) || !frame.continuation || frame.reason !== undefined || frame.code !== undefined || frame.message !== undefined) return previewFailure();
  if (frame.kind === LocalKickstartPreviewEventKind.Opened && (frame.seq !== 0 || !frame.requestId || !/^[A-Za-z0-9_-]{1,32}$/.test(frame.requestId) || frame.segment != null || frame.continuation !== LocalKickstartPreviewContinuation.More)) return previewFailure();
  if (frame.kind === LocalKickstartPreviewEventKind.Segment && (frame.requestId !== undefined || (frame.segment == null && frame.continuation === LocalKickstartPreviewContinuation.More))) return previewFailure();
  if ((frame.continuation === LocalKickstartPreviewContinuation.Cut) !== (frame.cutReason !== undefined)) return previewFailure();
  return frame;
}

export interface LocalKickstartPreviewState {
  readonly sessionId: string;
  readonly captureId: string;
  readonly seq: number;
  readonly header: import("./internal/generated/contract/zod.gen.js").SessionDetailPayload;
  readonly directory: LocalKickstartPreviewDirectory;
  readonly segments: readonly LocalKickstartPreviewSegment[];
  readonly continuation: import("./internal/generated/contract/zod.gen.js").LocalKickstartPreviewContinuation;
  readonly closed?: LocalKickstartPreviewEvent;
}

/**
 * Apply one immutable frame in sequence. Declared turn lengths and their sum
 * are checked, but bytes are not recomputed: the Go producer owns the
 * TranscriptTurnByteLength measure. Errors never copy source data.
 */
export function mergeLocalKickstartPreview(held: LocalKickstartPreviewState | undefined, input: unknown): LocalKickstartPreviewState {
  const frame = parseLocalKickstartPreviewEvent(input);
  if (held?.closed) return previewFailure();
  if (frame.kind === LocalKickstartPreviewEventKind.Closed) {
    if (!held || frame.seq !== held.seq + 1 || frame.sessionId !== held.sessionId || frame.captureId !== held.captureId) return previewFailure();
    return { ...held, seq: frame.seq, closed: frame };
  }
  const d = frame.directory;
  const header = frame.header;
  if (!d || !header || !frame.captureId || !frame.continuation || !d.segments || (header.turns?.length ?? 0) !== 0 || (header.retainedUnknown?.length ?? 0) !== 0) return previewFailure();
  if (d.sessionId !== header.id || !/^[0-9]+$/.test(d.revision) || d.loadedSegments !== d.segments.length || d.loadedSegments > MaxTranscriptDirectoryRefs || !Number.isSafeInteger(d.loadedTurns) || d.loadedTurns < 0) return previewFailure();
  if ((d.sourceBytesLoaded === undefined) !== (d.sourceBytesTotal === undefined)) return previewFailure();
  if (d.sourceBytesLoaded !== undefined && d.sourceBytesTotal !== undefined) {
    if (!Number.isSafeInteger(d.sourceBytesLoaded) || !Number.isSafeInteger(d.sourceBytesTotal) || d.sourceBytesLoaded < 0 || d.sourceBytesTotal < 0 || d.sourceBytesLoaded > d.sourceBytesTotal) return previewFailure();
  }
  if (d.complete !== (frame.continuation !== LocalKickstartPreviewContinuation.More)) return previewFailure();
  if (d.complete) {
    if (d.totalSegments !== d.loadedSegments || d.totalTurns !== d.loadedTurns || (d.totalConversationTurns ?? undefined) !== (d.loadedConversationTurns ?? undefined)) return previewFailure();
  } else if (d.totalSegments != null || d.totalTurns != null || d.totalConversationTurns != null) return previewFailure();
  let conversations = 0;
  for (let i = 0; i < d.segments.length; i++) {
    const ref = d.segments[i]!;
    if (ref.index !== i || ref.lastTurn < ref.firstTurn || (i > 0 && ref.firstTurn <= d.segments[i - 1]!.lastTurn) || (ref.conversationTurns == null) !== (d.loadedConversationTurns == null)) return previewFailure();
    if (ref.conversationTurns) {
      if (ref.conversationTurns.before !== conversations || ref.conversationTurns.count < 0) return previewFailure();
      conversations += ref.conversationTurns.count;
    }
  }
  if (d.loadedConversationTurns != null && d.loadedConversationTurns !== conversations) return previewFailure();
  if (!held) {
    if (frame.kind !== LocalKickstartPreviewEventKind.Opened || d.segments.length !== 0 || d.complete) return previewFailure();
  } else {
    if (frame.kind !== LocalKickstartPreviewEventKind.Segment || held.directory.complete || frame.seq !== held.seq + 1 || frame.sessionId !== held.sessionId || frame.captureId !== held.captureId || d.revision !== held.directory.revision || d.sessionId !== held.directory.sessionId || header.id !== held.header.id) return previewFailure();
    if ((d.sourceBytesTotal !== undefined) !== (held.directory.sourceBytesTotal !== undefined)) return previewFailure();
    if (d.sourceBytesTotal !== undefined && held.directory.sourceBytesTotal !== undefined) {
      if (d.sourceBytesTotal !== held.directory.sourceBytesTotal || d.sourceBytesLoaded! < held.directory.sourceBytesLoaded!) return previewFailure();
    }
    const oldRefs = held.directory.segments;
    if (!oldRefs || d.segments.length < oldRefs.length || d.segments.length > oldRefs.length + 1 || oldRefs.some((ref, i) => JSON.stringify(ref) !== JSON.stringify(d.segments![i]))) return previewFailure();
    if (held.header.diagnostics?.partial && !header.diagnostics?.partial) return previewFailure();
  }
  const segments = [...(held?.segments ?? [])];
  const segment = frame.segment;
  try {
    parseNativeMetadataRecordsValue(header.nativeMetadata ?? [], []);
  } catch {
    return previewFailure();
  }
  if (segment) {
    const ref = d.segments[segments.length];
    if (!ref || d.segments.length !== segments.length + 1 || segment.index !== segments.length || segment.revision !== d.revision || segment.hasOlder !== (segment.index > 0) || (!d.complete && !segment.hasNewer) || segment.turns.length === 0 || segment.firstTurn !== segment.turns[0]!.index || segment.lastTurn !== segment.turns.at(-1)!.index || ref.firstTurn !== segment.firstTurn || ref.lastTurn !== segment.lastTurn || ref.byteLength !== segment.byteLength) return previewFailure();
    let bytes = 0, previous = -1, numbered = 0;
    for (const turn of segment.turns) {
      if (turn.index <= previous || !Number.isSafeInteger(turn.byteLength)) return previewFailure();
      if (turn.displayNumber !== undefined) numbered++;
      previous = turn.index;
      bytes += turn.byteLength;
    }
    if (numbered > 0 && numbered !== segment.turns.length) return previewFailure();
    if (bytes !== segment.byteLength) return previewFailure();
    if (ref.conversationTurns && ref.conversationTurns.count !== segment.turns.filter(isConversationTurn).length) return previewFailure();
    try {
      parseNativeMetadataRecordsValue(segment.nativeMetadata ?? [], segment.turns);
    } catch {
      return previewFailure();
    }
    segments.push(segment);
  } else if (d.segments.length !== segments.length || (held && !d.complete)) return previewFailure();
  const turns = segments.flatMap((s) => s.turns);
  if (turns.length !== d.loadedTurns) return previewFailure();
  try {
    parseSessionDetailPayloadValue({
      ...header,
      turns,
      nativeMetadata: [...(header.nativeMetadata ?? []), ...segments.flatMap((s) => s.nativeMetadata ?? [])],
      retainedUnknown: segments.flatMap((s) => s.retainedUnknown ?? []),
    });
  } catch {
    return previewFailure();
  }
  return { sessionId: frame.sessionId, captureId: frame.captureId, seq: frame.seq, header, directory: d, segments, continuation: frame.continuation };
}
