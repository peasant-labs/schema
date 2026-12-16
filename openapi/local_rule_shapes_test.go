package openapi_test

import (
	_ "embed"
	"encoding/json"
	"testing"

	specpkg "github.com/peasant-labs/schema/openapi"
	"gopkg.in/yaml.v3"
)

//go:embed testdata/local_rule_shapes.yaml
var localRuleShapeFixture []byte

// TestLocalRuleShapesCarryNoConsentMember holds the exact members of the two
// automatic-publish rule shapes, so no consent member can be added to a rule.
func TestLocalRuleShapesCarryNoConsentMember(t *testing.T) {
	var fx struct {
		RequiredNames      []string           `yaml:"required_names"`
		RequiredComponents []string           `yaml:"required_components"`
		Cases              []villageShapeCase `yaml:"cases"`
	}
	if err := yaml.Unmarshal(localRuleShapeFixture, &fx); err != nil {
		t.Fatalf("decode the embedded rule shape fixture: %v", err)
	}
	names := make([]string, 0, len(fx.Cases))
	for _, c := range fx.Cases {
		names = append(names, c.Name)
	}
	// The fixture's required_names is the one source of the case names; a
	// missing, extra or repeated case fails here.
	assertSameStringSet(t, "rule shape fixture names", names, fx.RequiredNames)
	components := make([]string, 0, len(fx.Cases))
	for _, c := range fx.Cases {
		components = append(components, c.Component)
	}
	// Both rule shapes must be held, so neither can be dropped with its case.
	assertSameStringSet(t, "rule shape components", components, fx.RequiredComponents)
	spec, err := specpkg.BuildTypesSpec()
	if err != nil {
		t.Fatal(err)
	}
	for _, c := range fx.Cases {
		t.Run(c.Name, func(t *testing.T) {
			got, ok := spec.Components.Schemas[c.Component]
			if !ok {
				t.Fatalf("the Types document has no component %s", c.Component)
			}
			raw, err := json.Marshal(got)
			if err != nil {
				t.Fatal(err)
			}
			var component villageComponentShape
			if err := json.Unmarshal(raw, &component); err != nil {
				t.Fatal(err)
			}
			if !villageShapeMatches(t, component, c) {
				t.Fatalf("component %s members differ from the fixture: %s; a rule shape never carries a consent member", c.Component, raw)
			}
		})
	}
}
