package schema

import (
	"bytes"
	"encoding/json"
	"fmt"
	"regexp"
	"strings"

	jsonschema "github.com/swaggest/jsonschema-go"
)

// PublishRequest is the frozen rc11/Village 0.10.0 metadata shape retained for
// compatibility. Village 0.12.0 publishing uses AuthoritativePublishRequest.
//
// Uses nested composites for logical grouping. The JSON tags on each composite
// struct preserve CLI wire compatibility — the top-level keys are identity, model,
// timestamp, source, git, project, stats, quality, subagents, and diagnostics.
//
// MIGRATION NOTE: The CLI's current flat UnifiedMetadata will need a coordinated
// update to send this nested structure. This is NOT backward-compatible with the
// current village handler — both CLI and village must update together.
//
// The Village operation-specific publish component requires model, so a body
// without it is rejected; this changes generated validation requiredness, not
// the canonical Go wire shape.
type PublishRequest struct {
	Identity    SessionIdentity `json:"identity"`
	Model       ModelInfo       `json:"model" required:"true"`
	Timestamp   TimestampInfo   `json:"timestamp"`
	Source      SourceInfo      `json:"source"`
	Git         GitContext      `json:"git"`
	Project     ProjectContext  `json:"project"`
	Stats       SessionStats    `json:"stats"`
	Quality     *QualityMetrics `json:"quality,omitempty"`
	Entries     []SessionEntry  `json:"entries,omitempty"`
	Subagents   []SubagentRef   `json:"subagents,omitempty"`
	Diagnostics DiagnosticsInfo `json:"diagnostics"`
	// License is the content license the contributor selected for this transcript
	// (CC0-1.0 / CC-BY-4.0 / CC-BY-SA-4.0). Optional — omitempty ⇒ a publish with no
	// license stores NULL (legacy/un-set). The village persists it to
	// transcripts.license_id; the vendored schema enum makes an invalid value a
	// documented schema-422. NOT `required` (keeps the Village publish body required set at [model]).
	License License `json:"license,omitempty"`
}

type AuthoritativePublishRequest struct {
	Identity         AuthoritativeSessionIdentity `json:"identity,omitempty"`
	Model            AuthoritativeModelInfo       `json:"model" required:"true"`
	Timestamp        AuthoritativeTimestampInfo   `json:"timestamp,omitempty"`
	Source           AuthoritativeSourceInfo      `json:"source,omitempty"`
	Git              AuthoritativeGitContext      `json:"git,omitempty"`
	Project          AuthoritativeProjectContext  `json:"project,omitempty"`
	Stats            AuthoritativeSessionStats    `json:"stats,omitempty"`
	Quality          *AuthoritativeQualityMetrics `json:"quality,omitempty"`
	Entries          []AuthoritativeSessionEntry  `json:"entries,omitempty"`
	Subagents        []AuthoritativeSubagentRef   `json:"subagents,omitempty"`
	Diagnostics      AuthoritativeDiagnosticsInfo `json:"diagnostics,omitempty"`
	License          License                      `json:"license,omitempty"`
	ContentHash      TranscriptContentHash        `json:"contentHash" required:"true"`
	VisibilityIntent VisibilityIntent             `json:"visibilityIntent,omitempty"`
	Client           *AuthoritativeClientInfo     `json:"client,omitempty"`
}

// authoritativeClientVersionPattern is SemVer 2.0 without a leading v. The
// struct tag below repeats it because tags cannot reference constants; a test
// keeps them equal. Validate uses the constant.
const authoritativeClientVersionPattern = `^(0|[1-9][0-9]*)\.(0|[1-9][0-9]*)\.(0|[1-9][0-9]*)(-((0|[1-9][0-9]*|[0-9]*[a-zA-Z-][0-9a-zA-Z-]*)(\.(0|[1-9][0-9]*|[0-9]*[a-zA-Z-][0-9a-zA-Z-]*))*))?(\+([0-9a-zA-Z-]+(\.[0-9a-zA-Z-]+)*))?$`

const authoritativeClientNamePattern = `^[a-z][a-z0-9-]{0,63}$`

var (
	authoritativeClientVersionRE = regexp.MustCompile(authoritativeClientVersionPattern)
	authoritativeClientNameRE    = regexp.MustCompile(authoritativeClientNamePattern)
)

// AuthoritativeClientInfo names the program that built the publish request.
// It is self-reported and unsigned: evidence for consistency checks, not proof.
// It is outside the publish fingerprint.
type AuthoritativeClientInfo struct {
	Name    string `json:"name" minLength:"1" maxLength:"64" pattern:"^[a-z][a-z0-9-]{0,63}$"`
	Version string `json:"version" minLength:"5" maxLength:"128" pattern:"^(0|[1-9][0-9]*)\\.(0|[1-9][0-9]*)\\.(0|[1-9][0-9]*)(-((0|[1-9][0-9]*|[0-9]*[a-zA-Z-][0-9a-zA-Z-]*)(\\.(0|[1-9][0-9]*|[0-9]*[a-zA-Z-][0-9a-zA-Z-]*))*))?(\\+([0-9a-zA-Z-]+(\\.[0-9a-zA-Z-]+)*))?$"`
}

// Validate checks the byte bounds and both patterns.
func (c AuthoritativeClientInfo) Validate() error {
	if len(c.Name) < 1 || len(c.Name) > 64 || !authoritativeClientNameRE.MatchString(c.Name) {
		return publicationError("authoritative publish request", "client.name is empty, longer than 64 bytes, or not lowercase letters, digits, and hyphens starting with a letter", "send a short lowercase program name such as peasant")
	}
	if len(c.Version) < 5 || len(c.Version) > 128 || !authoritativeClientVersionRE.MatchString(c.Version) {
		return publicationError("authoritative publish request", "client.version is not SemVer 2.0 without a leading v, or is longer than 128 bytes", "send a version such as 0.13.0 or 0.13.0-dev.1+abc1234, or omit client")
	}
	return nil
}

// PublishResponse is the released rc11 response retained for source and frozen
// artifact compatibility. Village API 0.12.0 uses AuthoritativePublishResponse.
type PublishResponse struct {
	TranscriptID  string `json:"transcriptId"`
	BlobKey       string `json:"blobKey"`
	BlobSizeBytes int64  `json:"blobSizeBytes"`
	PublishedAt   int64  `json:"publishedAt"`
	UpdatedAt     int64  `json:"updatedAt"`
	Created       bool   `json:"created"`
}

// AnnotationPushItem is the wire type for a single annotation in a push request.
// ContentHash is SHA3-256 of the canonical JSON representation of all other fields,
// computed by ComputeContentHash(). Used for server-side deduplication.
type AnnotationPushItem struct {
	ContentHash         string                 `json:"contentHash"`
	TargetKind          TargetKind             `json:"targetKind"`
	TargetAssociationID *AssociationID         `json:"targetAssociationId,omitempty"`
	SessionID           *string                `json:"sessionId,omitempty"`
	EntryTarget         *AnnotationEntryTarget `json:"entryTarget,omitempty"`
	AnnotationID        *string                `json:"annotationId,omitempty"`
	ProjectHash         *ProjectHash           `json:"projectHash,omitempty"`
	TypeID              string                 `json:"typeId"`
	Value               string                 `json:"value"`
	IsPrimary           bool                   `json:"isPrimary"`
	Confidence          *float64               `json:"confidence,omitempty"`
	Reason              *string                `json:"reason,omitempty"`
	AnnotatorName       string                 `json:"annotatorName,omitempty"`
	Provenance          *Provenance            `json:"provenance,omitempty"`
}

// AnnotationEntryTarget identifies an entry-level annotation target.
// EndIndex is a half-open range [EntryIndex, EndIndex).
type AnnotationEntryTarget struct {
	SessionID  string `json:"sessionId"`
	EntryIndex int    `json:"entryIndex"`
	EndIndex   int    `json:"endIndex"` // half-open [start, end)
}

// AnnotationPushRequest is the body sent to POST /api/v1/annotations.
//
// Retractions is an ADDITIVE, backwards-compatible field: a set
// of content-hashes the client wants the village to DROP (tombstone) for this
// owner. It carries propagated deletions/supersessions inline on the existing
// push request rather than via a separate DELETE endpoint (avoids a second
// auth/owner-scoping path and round-trip). The hashes are the SAME hex SHA3
// content-hashes used for dedup; only hashes the owner authored AND locally
// retired are sent, so a foreign machine's annotation can never be retracted.
// omitempty preserves the prior wire shape for clients that send no retractions.
type AnnotationPushRequest struct {
	Annotations []AnnotationPushItem `json:"annotations" required:"true" nullable:"false"`
	Retractions []string             `json:"retractions,omitempty"`
}

// AnnotationPushResponse is returned by the village after processing an annotation push.
type AnnotationPushResponse struct {
	Created int                    `json:"created"`
	Updated int                    `json:"updated"`
	Skipped int                    `json:"skipped"`
	Errors  int                    `json:"errors"`
	Results []AnnotationPushResult `json:"results,omitempty"`
}

// AnnotationPushStatus is the per-item outcome status from the village.
type AnnotationPushStatus string

const (
	PushStatusCreated AnnotationPushStatus = "created"
	PushStatusUpdated AnnotationPushStatus = "updated"
	PushStatusSkipped AnnotationPushStatus = "skipped"
	PushStatusError   AnnotationPushStatus = "error"
)

// AllAnnotationPushStatuses is the canonical list of annotation push outcomes.
var AllAnnotationPushStatuses = []AnnotationPushStatus{
	PushStatusCreated,
	PushStatusUpdated,
	PushStatusSkipped,
	PushStatusError,
}

// IsValid reports whether s is a defined annotation push outcome.
func (s AnnotationPushStatus) IsValid() bool {
	switch s {
	case PushStatusCreated, PushStatusUpdated, PushStatusSkipped, PushStatusError:
		return true
	}
	return false
}

// String returns the string representation of the push status.
func (s AnnotationPushStatus) String() string { return string(s) }

// JSONSchema implements jsonschema.Exposer.
func (AnnotationPushStatus) JSONSchema() (jsonschema.Schema, error) {
	return closedStringEnumSchema(
		"Annotation Push Status",
		"Per-item annotation push outcome",
		AllAnnotationPushStatuses,
	), nil
}

// AnnotationPushResult is the per-item result within an AnnotationPushResponse.
type AnnotationPushResult struct {
	ContentHash string               `json:"contentHash,omitempty"`
	Status      AnnotationPushStatus `json:"status"`
	Error       string               `json:"error,omitempty"`
}

// SchemaVersionResponse is returned by GET /api/v1/schema/version.
// It communicates which annotation schema AND which push CONTENT contract the
// village currently supports, so the CLI can preflight and version-negotiate.
//
// PushContractVersion / MinPushContractVersion advertise the village's accept
// WINDOW [Min, Current] for the TranscriptContent push wire:
//   - PushContractVersion is the CURRENT contract the village emits/prefers.
//   - MinPushContractVersion is the PUSH-ACCEPTANCE FLOOR: the oldest contract
//     the village will still accept on the publish path. A CLI ahead of Current
//     downgrade-emits toward this window (never "upgrade the village").
//
// TWO DISTINCT FLOORS: MinPushContractVersion is the push-acceptance
// floor (gates INCOMING uploads). It is deliberately SEPARATE from the village's
// display MIGRATE-ON-READ floor (how far back stored blobs can be normalized for
// rendering), which may reach FURTHER back than MinPushContractVersion — the
// village can still render a legacy stored blob it would no longer ACCEPT as a
// fresh push. The migrate-on-read floor lives village-side and is not
// advertised here; only the push-acceptance window is negotiated over the wire.
//
// PullContractVersion / MinPullContractVersion advertise the village's PULL
// envelope WINDOW [Min, Current] (PullTranscriptInfo/PullListResponse/
// PullAnnotation shapes, the /api/v1/pull/* endpoint semantics, ETag behaviour).
// This window is DISTINCT from the push window: it does NOT version the blob
// (the stored blob carries its own publish-time push contract version). Both
// fields are `omitempty` so an OLDER village that predates the pull surface
// emits the prior wire shape; the CLI treats an ABSENT advertisement as
// "village too old for pull" (actionable error), not as compatible.
//
// Since the pull envelope became requestable (PullContractHeader), the three
// pull fields mean:
//   - PullContractVersion is the DEFAULT envelope Village serves to a request
//     without the header. Released CLIs read it as "the envelope I will get"
//     and refuse a window that excludes their own version, so it must stay at
//     the version header-less clients read (LegacyPullContractVersion).
//   - MinPullContractVersion is unchanged: the oldest envelope Village serves.
//   - MaxPullContractVersion (pullContractMaxVersion) is the newest envelope
//     Village can serve when a client asks for it. It is omitted by a Village
//     that cannot serve anything newer than its default.
type SchemaVersionResponse struct {
	AnnotationSchemaVersion string              `json:"annotationSchemaVersion"`
	SupportedTargetKinds    []string            `json:"supportedTargetKinds"`
	SupportedTypeIDs        []string            `json:"supportedTypeIds"`
	PushContractVersion     PushContractVersion `json:"pushContractVersion"`
	MinPushContractVersion  PushContractVersion `json:"minPushContractVersion"`
	PullContractVersion     PushContractVersion `json:"pullContractVersion,omitempty"`
	MinPullContractVersion  PushContractVersion `json:"minPullContractVersion,omitempty"`
	MaxPullContractVersion  PushContractVersion `json:"pullContractMaxVersion,omitempty"`
	// SegmentedReadVersion and MinSegmentedReadVersion state the newest and
	// oldest segmented read protocol the host serves. Emit both or neither.
	// An absent pair means 0.1.0 only; a lone member is unusable and a reader
	// must fail closed rather than select the newer generation. The values are
	// opaque exact tokens, not a request to infer semantic-version ordering.
	SegmentedReadVersion    string `json:"segmentedReadVersion,omitempty"`
	MinSegmentedReadVersion string `json:"minSegmentedReadVersion,omitempty"`
	// ContentCapabilities advertises optional enriched-content contracts proven
	// safe through the server's publish, storage, migration, and serving paths.
	// Omitted and empty mean no capability; JSON null is outside the contract.
	// Readers use exact token membership, ignore unknown tokens, and never infer
	// SemVer ordering. Advertisements are deployment-specific: clients preflight
	// the destination immediately before remote upload and refuse locally when a
	// payload requirement is missing, without stripping evidence. A dry run may
	// perform only this local negotiation and must not upload remotely. Duplicate
	// server output is invalid, clients tolerate and deduplicate it, order has no
	// meaning, and canonical server serialization is lexicographically sorted.
	// The list also carries server behaviour tokens of ServerBehaviourCapability:
	// readers take them with KnownServerBehaviourCapabilities, content readers
	// drop them, and a server builds the whole list with CapabilityAdvertisement.
	ContentCapabilities []ContentCapability `json:"contentCapabilities,omitempty"`
}

// MarshalJSON prevents a producer from emitting an incomplete read window.
func (r SchemaVersionResponse) MarshalJSON() ([]byte, error) {
	if err := validateSegmentedReadVersionPair(r.SegmentedReadVersion, r.MinSegmentedReadVersion, "encoding", "MarshalJSON"); err != nil {
		return nil, err
	}
	type plain SchemaVersionResponse
	return json.Marshal(plain(r))
}

func validateSegmentedReadVersionPair(current, minimum, operation, method string) error {
	if (current == "") == (minimum == "") {
		return nil
	}
	missing := "segmentedReadVersion"
	if current != "" {
		missing = "minSegmentedReadVersion"
	}
	return fmt.Errorf("schema version response %s failed at schema.SchemaVersionResponse.%s during segmented read discovery: %s is absent; segmentedReadVersion and minSegmentedReadVersion must be emitted together; the served window is unusable and readers must stay on 0.1.0; provide both strings or omit both", operation, method, missing)
}

func (r *SchemaVersionResponse) UnmarshalJSON(data []byte) error {
	type plain SchemaVersionResponse
	var fields map[string]json.RawMessage
	if err := json.Unmarshal(data, &fields); err != nil {
		return err
	}
	if raw, present := fields["contentCapabilities"]; present && bytes.Equal(bytes.TrimSpace(raw), []byte("null")) {
		return fmt.Errorf("schema version response decoding failed at schema.SchemaVersionResponse.UnmarshalJSON during capability discovery: contentCapabilities is null, but only omission or an array has defined support semantics; the caller cannot make a safe upload decision; emit [] for no support or a string-token array")
	}
	// encoding/json matches struct field names case-insensitively. Apply the
	// same boundary to every matching key, including null which otherwise
	// silently decodes into the zero value of a string.
	for name, raw := range fields {
		var canonical string
		switch {
		case strings.EqualFold(name, "segmentedReadVersion"):
			canonical = "segmentedReadVersion"
		case strings.EqualFold(name, "minSegmentedReadVersion"):
			canonical = "minSegmentedReadVersion"
		default:
			continue
		}
		var value string
		if bytes.Equal(bytes.TrimSpace(raw), []byte("null")) || json.Unmarshal(raw, &value) != nil {
			return fmt.Errorf("schema version response decoding failed at schema.SchemaVersionResponse.UnmarshalJSON during segmented read discovery: %s is not a string; the served window cannot be established and readers must stay on 0.1.0; provide both version strings or omit both", canonical)
		}
	}
	var decoded plain
	if err := json.Unmarshal(data, &decoded); err != nil {
		return err
	}
	if err := validateSegmentedReadVersionPair(decoded.SegmentedReadVersion, decoded.MinSegmentedReadVersion, "decoding", "UnmarshalJSON"); err != nil {
		return err
	}
	*r = SchemaVersionResponse(decoded)
	return nil
}
