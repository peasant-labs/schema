package schema_test

import (
	"bytes"
	_ "embed"
	"strings"
	"testing"

	"github.com/peasant-labs/schema/openapi"
	"gopkg.in/yaml.v3"
)

//go:embed testdata/local-api/annotation_delete.yaml
var annotationDeleteYAML []byte

// The generated Local API document declares the delete with exactly the
// fixture's statuses and refusal bodies, and its description keeps the rules a
// caller acts on.
func TestDeleteAnnotationDeclaresItsAnswers(t *testing.T) {
	var fixture struct {
		Operation          boundaryOperation `yaml:"operation"`
		DescriptionAnchors []string          `yaml:"description_anchors"`
	}
	decoder := yaml.NewDecoder(bytes.NewReader(annotationDeleteYAML))
	decoder.KnownFields(true)
	if err := decoder.Decode(&fixture); err != nil {
		t.Fatalf("decode the annotation delete fixture: %v", err)
	}
	if len(fixture.DescriptionAnchors) == 0 {
		t.Fatal("the annotation delete fixture names no description anchor")
	}
	newBoundaryHarness(t).requireOperation(t, fixture.Operation)

	spec, err := openapi.BuildPeasantLocalAPISpec()
	if err != nil {
		t.Fatal(err)
	}
	operation := spec.Paths.MapOfPathItemValues[fixture.Operation.Path].Delete
	if operation == nil || operation.Description == nil {
		t.Fatalf("%s declares no described delete operation", fixture.Operation.Path)
	}
	for _, anchor := range fixture.DescriptionAnchors {
		if !strings.Contains(*operation.Description, anchor) {
			t.Errorf("the delete description no longer states %q", anchor)
		}
	}
}
