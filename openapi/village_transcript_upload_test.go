package openapi

import (
	_ "embed"
	"encoding/json"
	"testing"

	schema "github.com/peasant-labs/schema"
	"github.com/peasant-labs/schema/testcase"
	"github.com/peasant-labs/schema/testcase/assert"
)

var (
	//go:embed testdata/village_transcript_upload_operations.yaml
	villageTranscriptUploadOperationsYAML []byte
	//go:embed testdata/village_transcript_upload_operations_manifest.yaml
	villageTranscriptUploadOperationsManifestYAML []byte
)

// TestVillageTranscriptUploadOperationsAreDeclared requires the four upload
// operations to be declared exactly as their fixture rows state.
func TestVillageTranscriptUploadOperationsAreDeclared(t *testing.T) {
	corpus, err := testcase.LoadCorpus[villageMountedOperationInput, villageOperationExpectation](villageTranscriptUploadOperationsYAML)
	if err != nil {
		t.Fatalf("load the transcript upload operation fixture: %v", err)
	}
	assert.RequireValid(t, corpus)
	names := make([]string, 0, len(corpus.Cases))
	for _, c := range corpus.Cases {
		names = append(names, c.Name)
	}
	assert.RequireManifestNames(t, "transcript upload operations", villageTranscriptUploadOperationsManifestYAML, names)

	spec, err := BuildVillageAPISpec()
	if err != nil {
		t.Fatalf("BuildVillageAPISpec: %v", err)
	}
	for _, c := range corpus.Cases {
		t.Run(c.Name, func(t *testing.T) {
			if c.Name != c.Expected.OperationID {
				t.Fatalf("case name %q differs from operation_id %q; name each row by its operation id", c.Name, c.Expected.OperationID)
			}
			for _, problem := range checkVillageOperationExpectation(spec, c.Input.Method, c.Input.Path, c.Expected) {
				t.Errorf("%s %s: %s", c.Input.Method, c.Input.Path, problem)
			}
		})
	}
}

// TestVillagePublishDocumentLimitMatchesTheDeclaredMaximum holds the exported
// Go limit equal to the maximum the document publishes for both sizes, because
// a struct tag cannot read the constant.
func TestVillagePublishDocumentLimitMatchesTheDeclaredMaximum(t *testing.T) {
	spec, err := BuildVillageAPISpec()
	if err != nil {
		t.Fatalf("BuildVillageAPISpec: %v", err)
	}
	raw, err := json.Marshal(spec.Components.Schemas["SchemaVillageTranscriptUploadRequest"])
	if err != nil {
		t.Fatal(err)
	}
	var component struct {
		Properties map[string]struct {
			Maximum int64 `json:"maximum"`
		} `json:"properties"`
	}
	if err := json.Unmarshal(raw, &component); err != nil {
		t.Fatal(err)
	}
	if len(component.Properties) == 0 {
		t.Fatal("the upload request component declares no properties")
	}
	for name, property := range component.Properties {
		if property.Maximum != schema.VillagePublishDocumentMaxBytes {
			t.Errorf("%s maximum = %d, want schema.VillagePublishDocumentMaxBytes = %d", name, property.Maximum, schema.VillagePublishDocumentMaxBytes)
		}
	}
}
