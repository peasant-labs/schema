package schema_test

import (
	"bytes"
	_ "embed"
	"encoding/json"
	"testing"

	schema "github.com/peasant-labs/schema"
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
				if err == nil && row.ResumeBoundary != "" {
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
						t.Fatalf("marshal positioned segment with resumeBoundary: %v", mErr)
					}
					if !bytes.Contains(encoded, []byte(`"resumeBoundary":"uncertain_migrated"`)) {
						t.Fatalf("encoded segment missing resumeBoundary: %s", string(encoded))
					}
				}
			case "outline":
				var outline schema.TranscriptPageOutline
				if uErr := json.Unmarshal([]byte(c.Input.JSON), &outline); uErr != nil {
					t.Fatalf("unmarshal outline: %v", uErr)
				}
				err = outline.Validate()
			case "child_page":
				var page schema.ChildSessionPage
				if uErr := json.Unmarshal([]byte(c.Input.JSON), &page); uErr != nil {
					t.Fatalf("unmarshal child page: %v", uErr)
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
