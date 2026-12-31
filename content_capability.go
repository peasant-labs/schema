package schema

import (
	"fmt"
	"slices"

	"github.com/swaggest/jsonschema-go"
)

// ContentCapability identifies an optional transcript-content behavior that a
// client must negotiate before emitting evidence that older servers may lose.
type ContentCapability string

const (
	// ContentCapabilityObservedModelV1 guarantees exact observedModel survival
	// through publish, typed migration, canonical rewrite, and re-emission. Its
	// meaning is immutable; an incompatible contract requires a new token.
	ContentCapabilityObservedModelV1  ContentCapability = "observed_model_v1"
	ContentCapabilityDetailedUsageV1  ContentCapability = "detailed_usage_v1"
	ContentCapabilityNativeMetadataV1 ContentCapability = "native_metadata_v1"
	// ContentCapabilitySessionGraphProvenanceV1 guarantees preservation of
	// durable session relationships, retained history, submission counts, and
	// per-block provenance.
	ContentCapabilitySessionGraphProvenanceV1 ContentCapability = "session_graph_provenance_v1"
	// ContentCapabilityToolNamespaceV1 guarantees exact separate namespace
	// presence and value survival, including an explicitly recorded empty string.
	ContentCapabilityToolNamespaceV1 ContentCapability = "tool_namespace_v1"
	// ContentCapabilityRetainedUnknownV1 guarantees complete redacted unknown
	// payload, source location, order, and partial-interpretation preservation.
	ContentCapabilityRetainedUnknownV1 ContentCapability = "retained_unknown_v1"
	// ContentCapabilityThinkingLevelV1 guarantees validated, byte-exact
	// preservation of thinkingLevel/thinkingLevelRaw (and their absence) on the
	// session detail and every turn.
	ContentCapabilityThinkingLevelV1 ContentCapability = "thinking_level_v1"
	// ContentCapabilityContentPartsV1 guarantees validated, ordered
	// preservation of TurnDetail.contentParts through storage, typed migration,
	// rewrite, serving, and publication, including the published
	// not_published image shape.
	ContentCapabilityContentPartsV1 ContentCapability = "content_parts_v1"
	// ContentCapabilityPublishedImagesV1 guarantees that the file of a published
	// image is checked before anything is stored, kept byte for byte, served only
	// to those who may read the transcript, and deleted with it.
	ContentCapabilityPublishedImagesV1 ContentCapability = "published_images_v1"
)

// AllContentCapabilities is the canonical closed capability inventory.
var AllContentCapabilities = []ContentCapability{ContentCapabilityContentPartsV1, ContentCapabilityDetailedUsageV1, ContentCapabilityNativeMetadataV1, ContentCapabilityObservedModelV1, ContentCapabilityPublishedImagesV1, ContentCapabilityRetainedUnknownV1, ContentCapabilitySessionGraphProvenanceV1, ContentCapabilityThinkingLevelV1, ContentCapabilityToolNamespaceV1}

// IsValid reports whether c belongs to the closed capability inventory.
func (c ContentCapability) IsValid() bool { return slices.Contains(AllContentCapabilities, c) }

// Validate rejects capability identifiers outside the canonical inventory.
func (c ContentCapability) Validate() error {
	if !c.IsValid() {
		return fmt.Errorf("content capability validation failed at schema.ContentCapability.Validate while negotiating enriched transcript content: capability %q is outside the closed contract set, so the caller cannot determine preservation semantics; use one of %v from AllContentCapabilities", c, AllContentCapabilities)
	}
	return nil
}

// JSONSchema deliberately leaves discovery tokens forward-open. Go producers
// still use Validate and AllContentCapabilities as their closed inventory.
func (ContentCapability) JSONSchema() (jsonschema.Schema, error) {
	var s jsonschema.Schema
	s.AddType(jsonschema.String)
	s.WithTitle("Content Capability")
	s.WithDescription("Opaque, forward-open revision token in the deployment-specific content-capability set. Clients use exact set membership, never parse _v1 as Semantic Versioning or infer ranges, ignore unknown tokens, and tolerate duplicate or unordered input. Servers emit only their pinned known inventory, reject duplicates, and serialize lexicographically; token meanings are immutable. observed_model_v1 is required iff any root or nested assistant turn has observedModel, not for session model alone, and guarantees assistant-only value validation before persistence with no invalid DB/blob side effects plus byte-exact accepted observedModel strings through storage, typed migration, rewrite, serving, and pull; JSON whitespace and key order are excluded. thinking_level_v1 is required iff the session detail carries thinkingLevel, thinkingLevelRaw, or a non-empty thinkingLevelHistory, or any main or earlier-history turn carries thinkingLevel or thinkingLevelRaw, and guarantees canonical, raw-bound, and assistant-only validation before persistence with no invalid side effects plus byte-exact preservation of the values, their history order, and their absence through storage, typed migration, rewrite, serving, and pull. content_parts_v1 is required iff any main or earlier-history turn carries a non-empty contentParts list, text-only or image-bearing, and guarantees ordered preservation of every part through storage, typed migration, rewrite, serving, and publication, including the published not_published image shape. published_images_v1 is required iff any main or earlier-history turn carries an image part with data, and guarantees that the file is checked against its ref, media type and size and refused when it still holds descriptive data, before persistence with no invalid side effects, that it is kept byte for byte in storage and pull, that reads carry its ref without data and getTranscriptImage serves it to those who may read the transcript and to nobody else, and that it is deleted with the transcript.")
	return s, nil
}

// KnownContentCapabilities filters unknown discovery tokens, removes duplicates,
// and returns known tokens in canonical lexicographic order.
func KnownContentCapabilities(advertised []ContentCapability) []ContentCapability {
	known := make(map[ContentCapability]struct{}, len(advertised))
	for _, capability := range advertised {
		if capability.IsValid() {
			known[capability] = struct{}{}
		}
	}
	result := make([]ContentCapability, 0, len(known))
	for capability := range known {
		result = append(result, capability)
	}
	slices.Sort(result)
	return result
}

// ValidateContentCapabilityAdvertisements validates a server-produced list.
// Discovery readers stay forward-open, but producers must emit only known,
// unique tokens in canonical lexicographic order.
func ValidateContentCapabilityAdvertisements(advertised []ContentCapability) error {
	for i, capability := range advertised {
		if err := capability.Validate(); err != nil {
			return fmt.Errorf("content capability advertisement validation failed at schema.ValidateContentCapabilityAdvertisements while validating item %d: the server emitted an unknown token and clients cannot rely on its semantics; update the schema inventory before advertising it: %w", i, err)
		}
		if i > 0 && advertised[i-1] >= capability {
			return fmt.Errorf("content capability advertisement validation failed at schema.ValidateContentCapabilityAdvertisements while checking item %d: advertisements are duplicated or not in canonical lexicographic order, so server output is nondeterministic; deduplicate and sort with KnownContentCapabilities", i)
		}
	}
	return nil
}

// MissingContentCapabilities returns required tokens absent from discovery.
// Unknown discovery tokens are ignored and omitted and empty lists are equal.
func MissingContentCapabilities(advertised, required []ContentCapability) []ContentCapability {
	available := KnownContentCapabilities(advertised)
	missing := make([]ContentCapability, 0, len(required))
	for _, capability := range KnownContentCapabilities(required) {
		if !slices.Contains(available, capability) {
			missing = append(missing, capability)
		}
	}
	return missing
}

// RequiredContentCapabilities scans root and nested turns for optional evidence.
// The session-level Model seed is legacy metadata and does not require a
// capability. An observedModel on any assistant turn, including a nested
// subagent turn, requires observed_model_v1. A thinkingLevel, thinkingLevelRaw,
// or non-empty thinkingLevelHistory on the detail, or a thinkingLevel or
// thinkingLevelRaw on any main or earlier-history turn, requires
// thinking_level_v1. A non-empty ContentParts list on any main or
// earlier-history turn, text-only or image-bearing, requires content_parts_v1.
// An image part that carries its file requires published_images_v1 too.
func RequiredContentCapabilities(payload SessionDetailPayload) []ContentCapability {
	required := make([]ContentCapability, 0, len(AllContentCapabilities))
	if len(payload.RetainedUnknown) > 0 || payload.Diagnostics != nil {
		required = append(required, ContentCapabilityRetainedUnknownV1)
	}
	if payload.ThinkingLevel != "" || payload.ThinkingLevelRaw != "" || len(payload.ThinkingLevelHistory) > 0 {
		required = append(required, ContentCapabilityThinkingLevelV1)
	}
	graph := payload.InputSubmissionCount != nil || payload.RootSessionID != nil || payload.Purpose != "" || len(payload.Relationships) > 0 || len(payload.EarlierHistory) > 0
	scanTurns := func(turns []TurnDetail) {
		for _, turn := range turns {
			if turn.ObservedModel != "" {
				required = append(required, ContentCapabilityObservedModelV1)
			}
			if turn.ThinkingLevel != "" || turn.ThinkingLevelRaw != "" {
				required = append(required, ContentCapabilityThinkingLevelV1)
			}
			if len(turn.ContentParts) > 0 {
				required = append(required, ContentCapabilityContentPartsV1)
			}
			if slices.ContainsFunc(turn.ContentParts, func(part TurnContentPart) bool { return part.Image != nil && part.Image.Data != "" }) {
				required = append(required, ContentCapabilityPublishedImagesV1)
			}
			if turn.Usage != nil {
				required = append(required, ContentCapabilityDetailedUsageV1)
			}
			if turn.Provenance != nil {
				graph = true
			}
			for _, tool := range turn.ToolCalls {
				if tool.Namespace != nil {
					required = append(required, ContentCapabilityToolNamespaceV1)
				}
				if tool.Usage != nil {
					required = append(required, ContentCapabilityDetailedUsageV1)
				}
				if tool.CallProvenance != nil || tool.ResultProvenance != nil {
					graph = true
				}
			}
		}
	}
	scanTurns(payload.Turns)
	if len(payload.NativeMetadata) > 0 {
		required = append(required, ContentCapabilityNativeMetadataV1)
	}
	for _, section := range payload.EarlierHistory {
		scanTurns(section.Turns)
		if len(section.NativeMetadata) > 0 {
			required = append(required, ContentCapabilityNativeMetadataV1)
		}
	}
	if graph {
		required = append(required, ContentCapabilitySessionGraphProvenanceV1)
	}
	return KnownContentCapabilities(required)
}

// ValidateObservedModelEvidence enforces the enriched-publish attribution rule.
// Subagent output uses the assistant role at a nonzero depth, so RoleAssistant
// covers both root assistants and subagents. Omitted evidence is valid. Servers
// advertising observed_model_v1 guarantee this validation completes before any
// persistence or other side effect and that accepted observedModel value bytes
// survive publish, storage, migration, rewrite, and serving exactly. JSON
// whitespace, object-key ordering, and other formatting are not guaranteed.
func ValidateObservedModelEvidence(role Role, observed ObservedModelID) error {
	if observed == "" {
		return nil
	}
	if _, err := NewObservedModelID(observed.String()); err != nil {
		return fmt.Errorf("observed-model evidence validation failed at schema.ValidateObservedModelEvidence during enriched publish: the observedModel value is invalid, so the server must reject the publish rather than persist ambiguous evidence; fix or omit the source observation: %w", err)
	}
	if role != RoleAssistant {
		return fmt.Errorf("observed-model evidence validation failed at schema.ValidateObservedModelEvidence during enriched publish: role %q is not assistant, so observedModel cannot describe assistant or subagent output and the server must reject the publish; omit observedModel from user, system, and tool turns", role)
	}
	return nil
}
