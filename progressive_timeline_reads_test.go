package schema_test

import (
	"bytes"
	_ "embed"
	"encoding/json"
	"fmt"
	"testing"
	"time"

	schema "github.com/peasant-labs/schema"
	"github.com/peasant-labs/schema/openapi"
	"github.com/peasant-labs/schema/route"
	"github.com/peasant-labs/schema/testcase"
	caseassert "github.com/peasant-labs/schema/testcase/assert"
)

//go:embed testdata/progressive_timeline_reads.yaml
var progressiveTimelineReadsYAML []byte

//go:embed testdata/progressive_timeline_reads_manifest.yaml
var progressiveTimelineReadsManifestYAML []byte

type progressiveTimelineCaseInput struct {
	Kind string `yaml:"kind"`
	JSON string `yaml:"json"`
}

func TestProgressiveTimelineReadsContract(t *testing.T) {
	corpus := decodeStrictYAML[testcase.Corpus[progressiveTimelineCaseInput, bool]](t, progressiveTimelineReadsYAML, "progressive timeline reads")
	caseassert.RequireValid(t, corpus)
	names := make([]string, 0, len(corpus.Cases))
	for _, c := range corpus.Cases {
		names = append(names, c.Name)
	}
	caseassert.RequireManifestNames(t, "progressive timeline reads", progressiveTimelineReadsManifestYAML, names)

	for _, c := range corpus.Cases {
		t.Run(c.Name, func(t *testing.T) {
			var err error
			switch c.Input.Kind {
			case "segment_row":
				var row schema.TranscriptSegmentRow
				if uErr := json.Unmarshal([]byte(c.Input.JSON), &row); uErr != nil {
					t.Fatalf("unmarshal segment row: %v", uErr)
				}
				err = row.Validate()
				if err == nil && (row.ResumeBoundary != "" || len(row.SubagentStubs) > 0) {
					sid := schema.SessionID("99d59925-36bc-424c-a789-8be54d9702ba")
					seg := schema.PositionedSegment{
						Context: schema.TranscriptReadContext{
							ProtocolVersion: schema.SegmentedReadAPIVersion,
							Transport:       schema.TranscriptReadTransport{Kind: schema.TranscriptReadTransportLocalSession, SessionID: &sid},
							Revision:        "1",
							Representation:  "generation:g1",
							Validation:      schema.TranscriptReadServedLegacy,
							NativePresence:  schema.TranscriptNativeAbsent,
							TotalTurns:      1,
							TotalSegments:   1,
						},
						Partition:  schema.TranscriptSegmentPartition{Kind: schema.TranscriptPartitionMain},
						Index:      0,
						Rows:       []schema.TranscriptSegmentRow{row},
						ByteLength: 10,
					}
					encoded, mErr := schema.MarshalPositionedSegment(seg)
					if mErr != nil {
						t.Fatalf("marshal positioned segment: %v", mErr)
					}
					if row.ResumeBoundary != "" {
						wantMarker := fmt.Sprintf(`"resumeBoundary":%q`, row.ResumeBoundary)
						if !bytes.Contains(encoded, []byte(wantMarker)) {
							t.Fatalf("encoded segment missing %s: %s", wantMarker, string(encoded))
						}
					}
					if len(row.SubagentStubs) > 0 {
						if !bytes.Contains(encoded, []byte(`"subagentStubs":`)) {
							t.Fatalf("encoded segment missing subagentStubs: %s", string(encoded))
						}
						var decoded schema.PositionedSegment
						if uErr := json.Unmarshal(encoded, &decoded); uErr != nil {
							t.Fatalf("round-trip unmarshal positioned segment: %v", uErr)
						}
						if len(decoded.Rows) != 1 || len(decoded.Rows[0].SubagentStubs) != len(row.SubagentStubs) {
							t.Fatalf("round-trip subagentStubs = %#v, want %#v", decoded.Rows, row.SubagentStubs)
						}
						for i, stub := range row.SubagentStubs {
							if decoded.Rows[0].SubagentStubs[i] != stub {
								t.Fatalf("round-trip subagentStubs[%d] = %#v, want %#v", i, decoded.Rows[0].SubagentStubs[i], stub)
							}
						}
					} else if bytes.Contains(encoded, []byte(`"subagentStubs"`)) {
						t.Fatalf("encoded segment unexpectedly included empty subagentStubs: %s", string(encoded))
					}
				}
			case "outline":
				var outline schema.TranscriptPageOutline
				if uErr := json.Unmarshal([]byte(c.Input.JSON), &outline); uErr != nil {
					t.Fatalf("unmarshal outline: %v", uErr)
				}
				err = outline.Validate()
			case "outline_row":
				var row schema.TurnOutlineRow
				if uErr := json.Unmarshal([]byte(c.Input.JSON), &row); uErr != nil {
					t.Fatalf("unmarshal outline row: %v", uErr)
				}
				err = row.Validate()
			case "child_page":
				var page schema.ChildSessionPage
				if uErr := json.Unmarshal([]byte(c.Input.JSON), &page); uErr != nil {
					t.Fatalf("unmarshal child page: %v", uErr)
				}
				err = page.Validate()
			case "child_page_oversized":
				var page schema.ChildSessionPage
				if uErr := json.Unmarshal([]byte(c.Input.JSON), &page); uErr != nil {
					t.Fatalf("unmarshal oversized child page: %v", uErr)
				}
				now := time.Date(2026, 11, 29, 10, 0, 0, 0, time.UTC)
				page.Items = make([]schema.ChildSessionSummary, int(page.PerPage)+1)
				for i := range page.Items {
					page.Items[i] = schema.ChildSessionSummary{
						ID:        schema.SessionID(fmt.Sprintf("agent-%06x", i+1)),
						Harness:   schema.HarnessClaudeCode,
						StartTime: now,
						EndTime:   now.Add(time.Minute),
						TurnCount: 1,
					}
				}
				err = page.Validate()
			case "header":
				var header schema.SessionDetailHeaderPayload
				if uErr := json.Unmarshal([]byte(c.Input.JSON), &header); uErr != nil {
					t.Fatalf("unmarshal header: %v", uErr)
				}
				err = header.Validate()
			default:
				t.Fatalf("unknown case kind %q", c.Input.Kind)
			}
			if (err == nil) != c.Expected {
				t.Fatalf("validation err = %v, expected accepted=%t", err, c.Expected)
			}
		})
	}
}

func TestProgressiveTimelineLocalAPIOperationsContract(t *testing.T) {
	if schema.TranscriptOutlineLimitDefault < schema.TranscriptOutlineLimitMinimum ||
		schema.TranscriptOutlineLimitDefault > schema.TranscriptOutlineLimitMaximum {
		t.Fatalf("default outline limit %d lies outside %d..%d",
			schema.TranscriptOutlineLimitDefault,
			schema.TranscriptOutlineLimitMinimum,
			schema.TranscriptOutlineLimitMaximum)
	}

	spec, err := openapi.BuildPeasantLocalAPISpec()
	if err != nil {
		t.Fatalf("build local API spec: %v", err)
	}
	raw, err := json.Marshal(spec)
	if err != nil {
		t.Fatalf("marshal local API spec: %v", err)
	}
	type parameterDoc struct {
		Name   string         `json:"name"`
		In     string         `json:"in"`
		Schema map[string]any `json:"schema"`
	}
	type operationDoc struct {
		OperationID string                     `json:"operationId"`
		Parameters  []parameterDoc             `json:"parameters"`
		Responses   map[string]json.RawMessage `json:"responses"`
	}
	var document struct {
		Paths map[string]struct {
			Get *operationDoc `json:"get"`
		} `json:"paths"`
	}
	if err := json.Unmarshal(raw, &document); err != nil {
		t.Fatalf("decode local API spec: %v", err)
	}

	paramByName := func(t *testing.T, op *operationDoc, name, in string) parameterDoc {
		t.Helper()
		for _, p := range op.Parameters {
			if p.Name == name && p.In == in {
				return p
			}
		}
		t.Fatalf("operation %s missing %s parameter %q", op.OperationID, in, name)
		return parameterDoc{}
	}
	requireStatuses := func(t *testing.T, op *operationDoc, statuses ...string) {
		t.Helper()
		for _, code := range statuses {
			if _, ok := op.Responses[code]; !ok {
				t.Fatalf("operation %s missing HTTP status %s response", op.OperationID, code)
			}
		}
	}

	outlinePath := route.LocalGetSessionTranscriptOutline.Pattern()
	outlineOp := document.Paths[outlinePath].Get
	if outlineOp == nil || outlineOp.OperationID != route.LocalGetSessionTranscriptOutline.OperationID() {
		t.Fatalf("missing operation %s at %s", route.LocalGetSessionTranscriptOutline.OperationID(), outlinePath)
	}
	limitParam := paramByName(t, outlineOp, "limit", "query")
	if got := limitParam.Schema["minimum"]; got != float64(schema.TranscriptOutlineLimitMinimum) {
		t.Fatalf("outline limit minimum = %v, want %d", got, schema.TranscriptOutlineLimitMinimum)
	}
	if got := limitParam.Schema["maximum"]; got != float64(schema.TranscriptOutlineLimitMaximum) {
		t.Fatalf("outline limit maximum = %v, want %d", got, schema.TranscriptOutlineLimitMaximum)
	}
	if got := limitParam.Schema["default"]; got != float64(schema.TranscriptOutlineLimitDefault) {
		t.Fatalf("outline limit default = %v, want %d", got, schema.TranscriptOutlineLimitDefault)
	}
	_ = paramByName(t, outlineOp, "representation", "query")
	requireStatuses(t, outlineOp, "200", "400", "404", "409", "500", "503")

	childrenPath := route.LocalListSessionChildren.Pattern()
	childrenOp := document.Paths[childrenPath].Get
	if childrenOp == nil || childrenOp.OperationID != route.LocalListSessionChildren.OperationID() {
		t.Fatalf("missing operation %s at %s", route.LocalListSessionChildren.OperationID(), childrenPath)
	}
	pageParam := paramByName(t, childrenOp, "page", "query")
	if got := pageParam.Schema["minimum"]; got != float64(1) {
		t.Fatalf("children page minimum = %v, want 1", got)
	}
	_ = paramByName(t, childrenOp, "perPage", "query")
	requireStatuses(t, childrenOp, "200", "400", "404", "500", "503")
}
