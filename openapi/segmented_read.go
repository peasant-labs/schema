package openapi

import (
	"fmt"
	"maps"
	"strings"

	schema "github.com/peasant-labs/schema"
	"github.com/peasant-labs/schema/route"
	"github.com/swaggest/openapi-go/openapi31"
)

// BuildSegmentedReadSpec builds one declared protocol's component catalog and
// stamps it with the independently versioned document. The host owns routes.
func BuildSegmentedReadSpec(protocolVersion, documentVersion string) (*openapi31.Spec, error) {
	var roots []string
	var description string
	switch protocolVersion {
	case schema.SegmentedReadMinVersion:
		roots = []string{"TranscriptSegmentDirectory", "TranscriptSegment", "TranscriptWindow"}
		description = historicalSegmentedReadGenerationDescription
	case schema.SegmentedReadAPIVersion:
		roots = []string{"PositionedDirectory", "PositionedSegment", "PositionedWindow"}
		description = segmentedReadGenerationDescription()
	default:
		return nil, fmt.Errorf("segmented read spec generation failed at openapi.BuildSegmentedReadSpec: protocol version %q is not declared; no protocol document can be generated; use %q or %q from versions.go", protocolVersion, schema.SegmentedReadMinVersion, schema.SegmentedReadAPIVersion)
	}

	spec, err := BuildTypesSpec()
	if err != nil {
		return nil, fmt.Errorf("build segmented read component source: %w", err)
	}
	all := spec.Components.Schemas
	selected := make(map[string]map[string]interface{})
	var add func(string) error
	var visit func(interface{}) error
	add = func(name string) error {
		if _, ok := selected[name]; ok {
			return nil
		}
		component, ok := all[name]
		if !ok {
			return fmt.Errorf("segmented read spec generation failed at component %q: a referenced type is absent from the canonical catalog; the document cannot describe its wire shape; restore the catalog declaration", name)
		}
		selected[name] = component
		return visit(component)
	}
	visit = func(value interface{}) error {
		switch node := value.(type) {
		case map[string]interface{}:
			for key, child := range node {
				if key == "$ref" {
					ref, ok := child.(string)
					if !ok || !strings.HasPrefix(ref, "#/components/schemas/") {
						return fmt.Errorf("segmented read spec generation failed at $ref %v: reference is not a local component; the catalog cannot close its dependency graph; restore a canonical component reference", child)
					}
					if err := add(strings.TrimPrefix(ref, "#/components/schemas/")); err != nil {
						return err
					}
				} else if err := visit(child); err != nil {
					return err
				}
			}
		case []interface{}:
			for _, child := range node {
				if err := visit(child); err != nil {
					return err
				}
			}
		}
		return nil
	}
	for _, name := range roots {
		if err := add(name); err != nil {
			return nil, err
		}
	}
	if protocolVersion == schema.SegmentedReadMinVersion {
		// Preserve the already-frozen 0.1.0 protocol document when later
		// additive fields land on TranscriptTurn for the live segment reads.
		if turnSchema, ok := selected["TranscriptTurn"]; ok {
			selected["TranscriptTurn"] = omitSchemaProperty(turnSchema, "displayNumber")
		}
		if imageSchema, ok := selected["ImagePart"]; ok {
			selected["ImagePart"] = historicalImagePart(imageSchema)
		}
	}
	spec.Components.Schemas = selected
	spec.Info.WithTitle("Peasant Segmented Read Protocol v" + documentVersion).
		WithVersion(documentVersion).
		WithDescription(segmentedReadDescription(description))
	return spec, nil
}

func omitSchemaProperty(schemaMap map[string]interface{}, property string) map[string]interface{} {
	props, ok := schemaMap["properties"].(map[string]interface{}) // unstring-allow: go-json-key-assert — this edits a generic OpenAPI schema node, not a contract payload
	if !ok {
		return schemaMap
	}
	if _, exists := props[property]; !exists {
		return schemaMap
	}
	clonedProps := make(map[string]interface{}, len(props))
	for k, v := range props {
		if k != property {
			clonedProps[k] = v
		}
	}
	clonedSchema := make(map[string]interface{}, len(schemaMap))
	for k, v := range schemaMap {
		clonedSchema[k] = v
	}
	clonedSchema["properties"] = clonedProps
	return clonedSchema
}

// historicalImagePart returns the image part as the 0.1.0 document describes it,
// from before an image could be published.
func historicalImagePart(imageSchema map[string]interface{}) map[string]interface{} {
	historical := omitSchemaProperty(imageSchema, "data")
	properties, ok := historical["properties"].(map[string]interface{}) // unstring-allow: go-json-key-assert — this edits a generic OpenAPI schema node, not a contract payload
	if !ok {
		return historical
	}
	for name, description := range map[string]string{
		"ref":           "Lowercase 64-hex content address of the stored image. Absent when the bytes are omitted or the transcript is published.",
		"mediaType":     "Recorded image/png or image/jpeg media type. Absent for an unsupported source type or a published transcript.",
		"byteSize":      "Exact stored byte size. Zero means unset or no bytes, and an explicit zero is accepted as unset; a published transcript never carries a nonzero size.",
		"width":         "Optional recorded pixel width; zero means unset or unknown, and an explicit zero is accepted as unset. A published transcript never carries a nonzero width.",
		"height":        "Optional recorded pixel height; zero means unset or unknown, and an explicit zero is accepted as unset. A published transcript never carries a nonzero height.",
		"omittedReason": "Why the bytes are absent: unsupported (wins for a non-recorded media type), too_large, missing, or not_published. Omit when local bytes are present.",
	} {
		property, ok := properties[name].(map[string]interface{})
		if !ok {
			continue
		}
		property = maps.Clone(property)
		property["description"] = description
		properties[name] = property
	}
	return historical
}

// The minimum document is an already-shipped artifact; later selector changes
// must not rewrite its historical description.
const historicalSegmentedReadGenerationDescription = "Protocol generation selectors (omission is v=0):\n- v=0 -> 0.1.0\n- v=1 -> 0.1.0\n- v=2 -> 0.2.0"

func segmentedReadDescription(generationDescription string) string {
	var description strings.Builder
	description.WriteString("This document owns segmented read shapes; the host API document owns the routes. Routes:")
	for _, member := range []route.Route{route.VillageGetTranscriptSegments, route.VillageGetTranscriptSegment, route.VillageGetTranscriptWindow} {
		fmt.Fprintf(&description, "\n- %s %s (%s)", member.Method(), member.Pattern(), member.OperationID())
	}
	description.WriteString("\n")
	description.WriteString(generationDescription)
	return description.String()
}

func segmentedReadGenerationDescription() string {
	var description strings.Builder
	description.WriteString("Protocol generation selectors (omission is v=0):")
	for _, generation := range schema.SegmentedReadGenerations() {
		version, ok := schema.SegmentedReadProtocolVersion(generation)
		if !ok {
			panic("segmented read generation table returned an unsupported selector")
		}
		fmt.Fprintf(&description, "\n- v=%d -> %s", generation, version)
	}
	return description.String()
}
