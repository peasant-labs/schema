package openapi_test

import (
	"embed"
	"encoding/json"
	"strings"
	"testing"

	specpkg "github.com/peasant-labs/schema/openapi"
	"gopkg.in/yaml.v3"
)

//go:embed testdata/village_collectives_operations.yaml
var villageCollectivesFixtures embed.FS

type villageCollectivesOperationFixtures struct {
	Operations        []villageCollectivesOperationFixture `yaml:"operations"`
	ComponentEnums    []villageComponentEnumFixture        `yaml:"component_enums"`
	ComponentRequired []villageComponentRequiredFixture    `yaml:"component_required"`
	ComponentProps    []villageComponentPropertyFixture    `yaml:"component_properties"`
	RemovedOperations []villageRemovedOperationFixture     `yaml:"removed_operations"`
	RequestBodyNames  []string                             `yaml:"request_body_names"`
	RequestBodies     []villageRequestBodyFixture          `yaml:"request_bodies"`

	RetiredNames           []villageRetiredNameFixture `yaml:"retired_names"`
	ResponseArmSampleNames []string                    `yaml:"response_arm_sample_names"`
	ResponseArmSamples     []villageResponseArmFixture `yaml:"response_arm_samples"`
}

// villageRetiredNameFixture is a name the contract declared during
// development and no longer declares, as a parameter, a property or an enum
// value anywhere in the Village spec.
type villageRetiredNameFixture struct {
	Name   string `yaml:"name"`
	Kind   string `yaml:"kind"`
	Reason string `yaml:"reason"`
}

// villageResponseArmFixture is one operation whose success response is a
// oneOf, with one sample body per arm.
type villageResponseArmFixture struct {
	Path    string                     `yaml:"path"`
	Method  string                     `yaml:"method"`
	Status  string                     `yaml:"status"`
	Arms    []string                   `yaml:"arms"`
	Samples []villageResponseArmSample `yaml:"samples"`
}

type villageResponseArmSample struct {
	Name string         `yaml:"name"`
	Arm  string         `yaml:"arm"`
	Body map[string]any `yaml:"body"`
}

// villageRequestBodyFixture is one request body sent to an operation. Village
// enforces request bodies against the served document, so the operation's
// declared body schema decides whether the body is accepted.
type villageRequestBodyFixture struct {
	Name   string         `yaml:"name"`
	Path   string         `yaml:"path"`
	Method string         `yaml:"method"`
	Body   map[string]any `yaml:"body"`
	// Fill sets each named body property to an array of distinct transcript
	// ids, so a case at an array bound does not spell out every id.
	Fill  []villageBodyFill `yaml:"fill"`
	Valid bool              `yaml:"valid"`
}

// villageBodyFill is one body property filled with Count distinct ids.
type villageBodyFill struct {
	Property string `yaml:"property"`
	Count    int    `yaml:"count"`
}

// villageRemovedOperationFixture is an operation the contract no longer
// declares, with the reason it was removed.
type villageRemovedOperationFixture struct {
	Path   string `yaml:"path"`
	Method string `yaml:"method"`
	Reason string `yaml:"reason"`
}

type villageCollectivesOperationFixture struct {
	Path               string   `yaml:"path"`
	Method             string   `yaml:"method"`
	OperationID        string   `yaml:"operation_id"`
	RequestComponents  []string `yaml:"request_components"`
	ResponseComponents []string `yaml:"response_components"`
	Statuses           []string `yaml:"statuses"`
	DescriptionAnchors []string `yaml:"description_anchors"`
}

type villageComponentEnumFixture struct {
	Component string   `yaml:"component"`
	Values    []string `yaml:"values"`
	// Ordered marks a set whose order is part of the contract. The served
	// enum must list exactly Values in this order.
	Ordered bool `yaml:"ordered"`
}

type villageComponentRequiredFixture struct {
	Component string   `yaml:"component"`
	Contains  []string `yaml:"contains"`
	Excludes  []string `yaml:"excludes"`
}

type villageComponentPropertyFixture struct {
	Component string `yaml:"component"`
	Property  string `yaml:"property"`
	Required  *bool  `yaml:"required"`
	Nullable  *bool  `yaml:"nullable"`
	ItemsRef  string `yaml:"items_ref"`
	ItemsType string `yaml:"items_type"`
	Minimum   *int64 `yaml:"minimum"`
	Maximum   *int64 `yaml:"maximum"`
	MinItems  *int64 `yaml:"min_items"`
	MaxItems  *int64 `yaml:"max_items"`
	// Ref is the component the property must reference.
	Ref string `yaml:"ref"`
	// DescriptionAnchors are phrases the property description must contain.
	DescriptionAnchors []string `yaml:"description_anchors"`
}

func TestBuildVillageAPISpec_CollectivesOperations(t *testing.T) {
	fixtures := loadVillageCollectivesFixtures(t)
	document := currentVillageSpecDocument(t)

	seen := map[string]struct{}{}
	for _, fixture := range fixtures.Operations {
		if fixture.Path == "" || fixture.Method == "" || fixture.OperationID == "" {
			t.Fatalf("operation fixture has a blank key field: %+v", fixture)
		}
		key := fixture.Method + " " + fixture.Path
		if _, duplicate := seen[key]; duplicate {
			t.Fatalf("operation fixture repeats %s", key)
		}
		seen[key] = struct{}{}

		operation := villageOperation(t, document, fixture.Path, fixture.Method)
		if got := operation["operationId"]; got != fixture.OperationID {
			t.Fatalf("%s operationId = %v, want %s", key, got, fixture.OperationID)
		}
		responses, ok := operation["responses"].(map[string]any)
		if !ok {
			t.Fatalf("%s declares no responses object", key)
		}
		assertSameStringSet(t, key+" response statuses", keys(responses), fixture.Statuses)

		operationJSON := mustJSON(t, operation)
		for _, component := range fixture.RequestComponents {
			if !strings.Contains(operationJSON, component) {
				t.Fatalf("%s request does not reference component %s: %s", key, component, operationJSON)
			}
		}
		for _, component := range fixture.ResponseComponents {
			if !strings.Contains(operationJSON, component) {
				t.Fatalf("%s response does not reference component %s: %s", key, component, operationJSON)
			}
		}
		description, ok := operation["description"].(string)
		if !ok || description == "" {
			t.Fatalf("%s declares no operation description", key)
		}
		for _, anchor := range fixture.DescriptionAnchors {
			if !strings.Contains(description, anchor) {
				t.Fatalf("%s description is missing anchor %q: %q", key, anchor, description)
			}
		}
	}
}

// TestBuildVillageAPISpec_RemovedOperationsStayRemoved fails if a removed
// operation returns under either the legacy or the canonical path.
func TestBuildVillageAPISpec_RemovedOperationsStayRemoved(t *testing.T) {
	fixtures := loadVillageCollectivesFixtures(t)
	document := currentVillageSpecDocument(t)
	if len(fixtures.RemovedOperations) == 0 {
		t.Fatal("removed_operations is empty; the absence check would be vacuous")
	}
	paths, ok := document["paths"].(map[string]any)
	if !ok {
		t.Fatal("Village API spec declares no paths")
	}
	for _, removed := range fixtures.RemovedOperations {
		if removed.Path == "" || removed.Method == "" || removed.Reason == "" {
			t.Fatalf("removed operation fixture has a blank field: %+v", removed)
		}
		item, ok := paths[removed.Path].(map[string]any)
		if !ok {
			continue
		}
		if _, declared := item[removed.Method]; declared {
			t.Errorf("%s %s was removed (%s) but the contract declares it again", strings.ToUpper(removed.Method), removed.Path, removed.Reason)
		}
	}
}

func TestBuildVillageAPISpec_CollectivesEnums(t *testing.T) {
	fixtures := loadVillageCollectivesFixtures(t)
	document := currentVillageSpecDocument(t)

	for _, fixture := range fixtures.ComponentEnums {
		if fixture.Component == "" {
			t.Fatalf("enum fixture has a blank component: %+v", fixture)
		}
		component := villageComponent(t, document, fixture.Component)
		raw, ok := component["enum"].([]any)
		if !ok {
			t.Fatalf("component %s declares no enum", fixture.Component)
		}
		values := make([]string, 0, len(raw))
		for _, value := range raw {
			asString, ok := value.(string)
			if !ok {
				t.Fatalf("component %s has non-string enum value %v", fixture.Component, value)
			}
			values = append(values, asString)
		}
		assertSameStringSet(t, fixture.Component+" enum values", values, fixture.Values)
		if fixture.Ordered && strings.Join(values, ",") != strings.Join(fixture.Values, ",") {
			t.Errorf("component %s enum order = %v, want %v; the order of this set is part of the contract", fixture.Component, values, fixture.Values)
		}
	}
}

func TestBuildVillageAPISpec_CollectivesRequiredFields(t *testing.T) {
	fixtures := loadVillageCollectivesFixtures(t)
	document := currentVillageSpecDocument(t)

	for _, fixture := range fixtures.ComponentRequired {
		if fixture.Component == "" {
			t.Fatalf("required-field fixture has a blank component: %+v", fixture)
		}
		component := villageComponent(t, document, fixture.Component)
		required := villageRequiredSet(t, component, fixture.Component)
		for _, field := range fixture.Contains {
			if _, ok := required[field]; !ok {
				t.Errorf("component %s required set is missing %q", fixture.Component, field)
			}
		}
		for _, field := range fixture.Excludes {
			if _, ok := required[field]; ok {
				t.Errorf("component %s required set includes forbidden %q", fixture.Component, field)
			}
		}
	}
}

func TestBuildVillageAPISpec_CollectivesPropertyContracts(t *testing.T) {
	fixtures := loadVillageCollectivesFixtures(t)
	document := currentVillageSpecDocument(t)

	for _, fixture := range fixtures.ComponentProps {
		if fixture.Component == "" || fixture.Property == "" {
			t.Fatalf("property fixture has a blank key field: %+v", fixture)
		}
		component := villageComponent(t, document, fixture.Component)
		property := villageProperty(t, component, fixture.Component, fixture.Property)
		if fixture.Required != nil {
			// A component with no required list makes every property optional.
			required := map[string]struct{}{}
			if _, declared := component["required"]; declared {
				required = villageRequiredSet(t, component, fixture.Component)
			}
			_, got := required[fixture.Property]
			if got != *fixture.Required {
				t.Errorf("component %s property %s required = %v, want %v", fixture.Component, fixture.Property, got, *fixture.Required)
			}
		}
		if fixture.Nullable != nil {
			got := schemaAllowsNull(property)
			if got != *fixture.Nullable {
				t.Errorf("component %s property %s nullable = %v, want %v", fixture.Component, fixture.Property, got, *fixture.Nullable)
			}
		}
		var reference struct {
			Ref         string `json:"$ref"`
			Description string `json:"description"`
		}
		if err := json.Unmarshal(mustJSONBytes(t, property), &reference); err != nil {
			t.Fatalf("component %s property %s does not decode: %v", fixture.Component, fixture.Property, err)
		}
		if fixture.Ref != "" && reference.Ref != fixture.Ref {
			t.Errorf("component %s property %s $ref = %q, want %q", fixture.Component, fixture.Property, reference.Ref, fixture.Ref)
		}
		for _, anchor := range fixture.DescriptionAnchors {
			if !strings.Contains(reference.Description, anchor) {
				t.Errorf("component %s property %s description %q is missing %q", fixture.Component, fixture.Property, reference.Description, anchor)
			}
		}
		bounds := decodeVillagePropertyBounds(t, property, fixture.Component, fixture.Property)
		for _, bound := range []struct {
			name string
			got  *float64
			want *int64
		}{
			{"minimum", bounds.Minimum, fixture.Minimum},
			{"maximum", bounds.Maximum, fixture.Maximum},
			{"minItems", bounds.MinItems, fixture.MinItems},
			{"maxItems", bounds.MaxItems, fixture.MaxItems},
		} {
			if bound.want == nil {
				continue
			}
			if bound.got == nil || int64(*bound.got) != *bound.want {
				t.Errorf("component %s property %s %s = %v, want %d", fixture.Component, fixture.Property, bound.name, bound.got, *bound.want)
			}
		}
		if fixture.ItemsRef != "" {
			items, ok := property["items"].(map[string]any)
			if !ok {
				t.Fatalf("component %s property %s declares no array items schema: %s", fixture.Component, fixture.Property, mustJSON(t, property))
			}
			if got, ok := items["$ref"].(string); !ok || got != fixture.ItemsRef {
				t.Errorf("component %s property %s items $ref = %v, want %s", fixture.Component, fixture.Property, items["$ref"], fixture.ItemsRef)
			}
		}
		if fixture.ItemsType != "" {
			items, ok := property["items"].(map[string]any)
			if !ok {
				t.Fatalf("component %s property %s declares no array items schema: %s", fixture.Component, fixture.Property, mustJSON(t, property))
			}
			if got, ok := items["type"].(string); !ok || got != fixture.ItemsType {
				t.Errorf("component %s property %s items type = %v, want %s", fixture.Component, fixture.Property, items["type"], fixture.ItemsType)
			}
		}
	}
}

// villagePropertyBounds are the numeric bounds a component property may
// declare.
type villagePropertyBounds struct {
	Minimum  *float64 `json:"minimum"`
	Maximum  *float64 `json:"maximum"`
	MinItems *float64 `json:"minItems"`
	MaxItems *float64 `json:"maxItems"`
}

func decodeVillagePropertyBounds(t *testing.T, property map[string]any, component, name string) villagePropertyBounds {
	t.Helper()
	var bounds villagePropertyBounds
	if err := json.Unmarshal(mustJSONBytes(t, property), &bounds); err != nil {
		t.Fatalf("component %s property %s bounds do not decode: %v", component, name, err)
	}
	return bounds
}

func loadVillageCollectivesFixtures(t *testing.T) villageCollectivesOperationFixtures {
	t.Helper()
	data, err := villageCollectivesFixtures.ReadFile("testdata/village_collectives_operations.yaml")
	if err != nil {
		t.Fatalf("read Village collectives operation fixtures: %v", err)
	}
	var fixtures villageCollectivesOperationFixtures
	decoder := yaml.NewDecoder(strings.NewReader(string(data)))
	decoder.KnownFields(true)
	if err := decoder.Decode(&fixtures); err != nil {
		t.Fatalf("decode Village collectives operation fixtures: %v", err)
	}
	if len(fixtures.Operations) == 0 {
		t.Fatal("Village collectives operation fixtures must name at least one operation")
	}
	if len(fixtures.ComponentEnums) == 0 {
		t.Fatal("Village collectives operation fixtures must name at least one enum")
	}
	if len(fixtures.ComponentRequired) == 0 {
		t.Fatal("Village collectives operation fixtures must name at least one required-field component")
	}
	if len(fixtures.ComponentProps) == 0 {
		t.Fatal("Village collectives operation fixtures must name at least one property contract")
	}
	if len(fixtures.RequestBodies) == 0 {
		t.Fatal("Village collectives operation fixtures must name at least one request body")
	}
	return fixtures
}

func currentVillageSpecDocument(t *testing.T) map[string]any {
	t.Helper()
	spec, err := specpkg.BuildVillageAPISpec()
	if err != nil {
		t.Fatalf("BuildVillageAPISpec: %v", err)
	}
	raw, err := spec.MarshalJSON()
	if err != nil {
		t.Fatalf("marshal Village API spec: %v", err)
	}
	var document map[string]any
	if err := json.Unmarshal(raw, &document); err != nil {
		t.Fatalf("decode Village API spec: %v", err)
	}
	return document
}

func villageOperation(t *testing.T, document map[string]any, path, method string) map[string]any {
	t.Helper()
	paths, ok := document["paths"].(map[string]any)
	if !ok {
		t.Fatal("Village API spec has no paths")
	}
	pathItem, ok := paths[path].(map[string]any)
	if !ok {
		t.Fatalf("Village API spec is missing %s", path)
	}
	operation, ok := pathItem[method].(map[string]any)
	if !ok {
		t.Fatalf("Village API spec is missing %s %s", method, path)
	}
	return operation
}

func villageRequiredSet(t *testing.T, component map[string]any, componentName string) map[string]struct{} {
	t.Helper()
	raw, ok := component["required"].([]any)
	if !ok {
		t.Fatalf("component %s declares no required set", componentName)
	}
	required := map[string]struct{}{}
	for _, value := range raw {
		asString, ok := value.(string)
		if !ok {
			t.Fatalf("component %s has non-string required value %v", componentName, value)
		}
		required[asString] = struct{}{}
	}
	return required
}

func villageProperty(t *testing.T, component map[string]any, componentName, propertyName string) map[string]any {
	t.Helper()
	properties, ok := component["properties"].(map[string]any)
	if !ok {
		t.Fatalf("component %s declares no properties object", componentName)
	}
	property, ok := properties[propertyName].(map[string]any)
	if !ok {
		t.Fatalf("component %s declares no %s property", componentName, propertyName)
	}
	return property
}
