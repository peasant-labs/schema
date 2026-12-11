package openapi_test

import (
	"bytes"
	"encoding/json"
	"os"
	"reflect"
	"slices"
	"strconv"
	"strings"
	"testing"

	schema "github.com/peasant-labs/schema"
	specpkg "github.com/peasant-labs/schema/openapi"
	"github.com/peasant-labs/schema/testcase"
	testassert "github.com/peasant-labs/schema/testcase/assert"
	jsonschema "github.com/santhosh-tekuri/jsonschema/v5"
	"github.com/swaggest/openapi-go/openapi3"
	"github.com/swaggest/openapi-go/openapi31"
	"gopkg.in/yaml.v3"
)

type localRouteInput struct {
	Path        string `yaml:"path"`
	OperationID string `yaml:"operationId"`
}
type localRouteParam struct {
	Name, In, Type string
	Required       bool
	Enum           []any
	Minimum        *int
}

type localRouteExpected struct {
	Parameters    []localRouteParam `yaml:"parameters"`
	Positioned    bool              `yaml:"positioned"`
	ResponseRefs  []string          `yaml:"responseRefs"`
	PrimaryRef    string            `yaml:"primaryRef"`
	GroupedBody   string            `yaml:"groupedBody"`
	RequiredRoot  []string          `yaml:"requiredRoot"`
	ForbiddenRoot []string          `yaml:"forbiddenRoot"`
	NonnullArrays []string          `yaml:"nonnullArrays"`
}

type positionedSingleDefInput struct {
	PositionedParameterNames []string `yaml:"positionedParameterNames"`
	PositionedRouteNames     []string `yaml:"positionedRouteNames"`
}

type positionedSingleDefExpected struct {
	PositionedResponseRefs []string `yaml:"positionedResponseRefs"`
}

// offsetPageSingleDefInput names the shared page parameters.
type offsetPageSingleDefInput struct {
	ParameterNames []string `yaml:"parameterNames"`
}

// offsetPageSingleDefExpected names the routes that must declare those
// parameters identically, as schema.OffsetPageQuery defines them.
type offsetPageSingleDefExpected struct {
	SharedBy []string `yaml:"sharedBy"`
}

// responseArmInput is one body a route serves, as JSON.
type responseArmInput struct {
	Path string `yaml:"path"`
	Body string `yaml:"body"`
}

// responseArmExpected names the one oneOf arm the body matches; empty means
// no arm matches.
type responseArmExpected struct {
	Arm string `yaml:"arm"`
}

type localRouteFixtures struct {
	RequiredNames              []string                                                               `yaml:"required_names"`
	ResponseArmRequiredNames   []string                                                               `yaml:"response_arm_required_names"`
	PositionedParameters       []localRouteParam                                                      `yaml:"positioned_parameters"`
	PositionedSingleDefinition testcase.Corpus[positionedSingleDefInput, positionedSingleDefExpected] `yaml:"positioned_single_definition"`
	OffsetPageSingleDefinition testcase.Corpus[offsetPageSingleDefInput, offsetPageSingleDefExpected] `yaml:"offset_page_single_definition"`
	Routes                     testcase.Corpus[localRouteInput, localRouteExpected]                   `yaml:"routes"`
	ResponseArms               testcase.Corpus[responseArmInput, responseArmExpected]                 `yaml:"response_arms"`
}

func loadLocalRouteFixtures(t *testing.T) localRouteFixtures {
	t.Helper()
	data, err := os.ReadFile("testdata/local_grouped_routes.yaml")
	if err != nil {
		t.Fatal(err)
	}
	var fixtures localRouteFixtures
	decoder := yaml.NewDecoder(bytes.NewReader(data))
	decoder.KnownFields(true)
	if err := decoder.Decode(&fixtures); err != nil {
		t.Fatal(err)
	}
	return fixtures
}

// TestLocalResponseArmsAreExclusive validates each served body against every
// arm of its route's 200 oneOf, read from the built Local document, and
// requires exactly the named arm to match. Two matching arms make a strict
// oneOf validator refuse a body the server legitimately sends.
func TestLocalResponseArmsAreExclusive(t *testing.T) {
	fixtures := loadLocalRouteFixtures(t)
	corpus := fixtures.ResponseArms
	testassert.RequireMin(t, corpus, 1)
	testassert.RequireValid(t, corpus)
	present := map[string]bool{}
	for _, c := range corpus.Cases {
		present[c.Name] = true
	}
	for _, name := range fixtures.ResponseArmRequiredNames {
		if !present[name] {
			t.Fatalf("response arm case %q is required but missing", name)
		}
	}
	spec, err := specpkg.BuildPeasantLocalAPISpec()
	if err != nil {
		t.Fatal(err)
	}
	raw, err := json.Marshal(spec)
	if err != nil {
		t.Fatal(err)
	}
	var document struct {
		Paths map[string]map[string]json.RawMessage `json:"paths"`
	}
	if err := json.Unmarshal(raw, &document); err != nil {
		t.Fatal(err)
	}
	// responseArms reads the 200 oneOf arm refs of one GET operation.
	responseArms := func(t *testing.T, path string) []string {
		t.Helper()
		var operation struct {
			Responses map[string]struct {
				Content map[string]struct {
					Schema struct {
						OneOf []struct {
							Ref string `json:"$ref"`
						} `json:"oneOf"`
					} `json:"schema"`
				} `json:"content"`
			} `json:"responses"`
		}
		if err := json.Unmarshal(document.Paths[path]["get"], &operation); err != nil {
			t.Fatalf("decode GET %s: %v", path, err)
		}
		refs := []string{}
		for _, arm := range operation.Responses["200"].Content["application/json"].Schema.OneOf {
			refs = append(refs, arm.Ref)
		}
		return refs
	}
	compiler := schema.NewJSONSchemaCompiler()
	compiler.Draft = jsonschema.Draft2020
	if err := compiler.AddResource("local.json", bytes.NewReader(raw)); err != nil {
		t.Fatal(err)
	}
	covered := map[string]map[string]bool{}
	for _, c := range corpus.Cases {
		t.Run(c.Name, func(t *testing.T) {
			arms := responseArms(t, c.Input.Path)
			if len(arms) < 2 {
				t.Fatalf("%s answers %d oneOf arms; a response union needs at least two", c.Input.Path, len(arms))
			}
			pointer := "local.json#/paths/" + strings.ReplaceAll(strings.ReplaceAll(c.Input.Path, "~", "~0"), "/", "~1") + "/get/responses/200/content/application~1json/schema"
			var body any
			if err := json.Unmarshal([]byte(c.Input.Body), &body); err != nil {
				t.Fatal(err)
			}
			var matched []string
			for i, arm := range arms {
				compiled, err := compiler.Compile(pointer + "/oneOf/" + strconv.Itoa(i))
				if err != nil {
					t.Fatalf("compile arm %s: %v", arm, err)
				}
				if compiled.Validate(body) == nil {
					matched = append(matched, arm)
				}
			}
			union, err := compiler.Compile(pointer)
			if err != nil {
				t.Fatalf("compile the 200 schema: %v", err)
			}
			unionErr := union.Validate(body)
			switch c.Classification {
			case testcase.MustPass:
				if len(matched) != 1 || matched[0] != c.Expected.Arm {
					t.Fatalf("body matches arms %v, want exactly %s", matched, c.Expected.Arm)
				}
				if unionErr != nil {
					t.Fatalf("the oneOf refuses a served body: %v", unionErr)
				}
				if covered[c.Input.Path] == nil {
					covered[c.Input.Path] = map[string]bool{}
				}
				covered[c.Input.Path][c.Expected.Arm] = true
			case testcase.MustFail:
				if len(matched) != 0 || unionErr == nil {
					t.Fatalf("body matches arms %v, want none", matched)
				}
			}
		})
	}
	for path, armsSeen := range covered {
		for _, arm := range responseArms(t, path) {
			if !armsSeen[arm] {
				t.Errorf("%s arm %s is the expected arm of no must-pass case", path, arm)
			}
		}
	}
}

func TestLocalGroupedRouteContract(t *testing.T) {
	fixtures := loadLocalRouteFixtures(t)
	corpus := fixtures.Routes
	testassert.RequireMin(t, corpus, 5)
	testassert.RequireValid(t, corpus)
	testassert.RequireMin(t, fixtures.PositionedSingleDefinition, 1)
	testassert.RequireValid(t, fixtures.PositionedSingleDefinition)
	testassert.RequireMin(t, fixtures.OffsetPageSingleDefinition, 1)
	testassert.RequireValid(t, fixtures.OffsetPageSingleDefinition)
	if len(fixtures.RequiredNames) != len(corpus.Cases) {
		t.Fatalf("route required-name manifest has %d names for %d cases", len(fixtures.RequiredNames), len(corpus.Cases))
	}
	for i, name := range fixtures.RequiredNames {
		if corpus.Cases[i].Name != name {
			t.Fatalf("route case[%d]=%q, want required name %q", i, corpus.Cases[i].Name, name)
		}
	}
	for _, singleDef := range fixtures.PositionedSingleDefinition.Cases {
		t.Run(singleDef.Name, func(t *testing.T) {
			paramNames := make([]string, len(fixtures.PositionedParameters))
			for i, p := range fixtures.PositionedParameters {
				paramNames[i] = p.Name
			}
			if !slices.Equal(paramNames, singleDef.Input.PositionedParameterNames) {
				t.Fatalf("positioned_parameters=%v, want %v", paramNames, singleDef.Input.PositionedParameterNames)
			}
			var positionedRoutes []string
			seenRefs := map[string]int{}
			for _, route := range corpus.Cases {
				for _, p := range route.Expected.Parameters {
					if slices.Contains(singleDef.Input.PositionedParameterNames, p.Name) {
						t.Fatalf("route %s duplicates positioned parameter %q inline; define it only in positioned_parameters", route.Name, p.Name)
					}
				}
				if route.Expected.Positioned {
					positionedRoutes = append(positionedRoutes, route.Name)
				}
				for _, ref := range route.Expected.ResponseRefs {
					if slices.Contains(singleDef.Expected.PositionedResponseRefs, ref) {
						seenRefs[ref]++
					}
				}
			}
			if !slices.Equal(positionedRoutes, singleDef.Input.PositionedRouteNames) {
				t.Fatalf("positioned routes=%v, want %v", positionedRoutes, singleDef.Input.PositionedRouteNames)
			}
			for _, ref := range singleDef.Expected.PositionedResponseRefs {
				if seenRefs[ref] != 1 {
					t.Fatalf("positioned responseRef %s appeared %d times across routes, want 1", ref, seenRefs[ref])
				}
			}
		})
	}
	spec, err := specpkg.BuildPeasantLocalAPISpec()
	if err != nil {
		t.Fatal(err)
	}
	raw, _ := json.Marshal(spec)
	var document map[string]any
	if err := json.Unmarshal(raw, &document); err != nil {
		t.Fatal(err)
	}
	paths := document["paths"].(map[string]any)
	components := document["components"].(map[string]any)["schemas"].(map[string]any)
	for _, c := range corpus.Cases {
		t.Run(c.Name, func(t *testing.T) {
			op := paths[c.Input.Path].(map[string]any)["get"].(map[string]any)
			if op["operationId"] != c.Input.OperationID {
				t.Fatalf("operationId=%v", op["operationId"])
			}
			params := op["parameters"].([]any)
			expectedParams := c.Expected.Parameters
			if c.Expected.Positioned {
				expectedParams = mergePositionedParameters(c.Expected.Parameters, fixtures.PositionedParameters)
			}
			if len(params) != len(expectedParams) {
				t.Fatalf("parameters=%d, want %d", len(params), len(expectedParams))
			}
			for index, expected := range expectedParams {
				p := params[index].(map[string]any)
				if p["name"] != expected.Name || p["in"] != expected.In {
					t.Fatalf("parameters[%d]=%v/%v, want %q/%q", index, p["name"], p["in"], expected.Name, expected.In)
				}
				if (p["required"] == true) != expected.Required {
					t.Fatalf("parameter %q required=%v", expected.Name, p["required"])
				}
				shape := p["schema"].(map[string]any)
				if ref, ok := shape["$ref"].(string); ok {
					shape = components[strings.TrimPrefix(ref, "#/components/schemas/")].(map[string]any)
				}
				if shape["type"] != expected.Type {
					t.Fatalf("parameter %q type=%v, want %q", expected.Name, shape["type"], expected.Type)
				}
				if expected.Minimum != nil && shape["minimum"] != float64(*expected.Minimum) {
					t.Fatalf("parameter %q minimum=%v", expected.Name, shape["minimum"])
				}
				if len(expected.Enum) != 0 {
					got := shape["enum"].([]any)
					if len(got) != len(expected.Enum) {
						t.Fatalf("parameter %q enum=%v, want %v", expected.Name, got, expected.Enum)
					}
					for i, want := range expected.Enum {
						if localRouteJSONValue(t, expected.Name, got[i]) != localRouteJSONValue(t, expected.Name, want) {
							t.Fatalf("parameter %q enum[%d]=%v (%s), want %v (%s); the wire type differs", expected.Name, i, got[i], localRouteJSONValue(t, expected.Name, got[i]), want, localRouteJSONValue(t, expected.Name, want))
						}
					}
				}
			}
			schemaValue := op["responses"].(map[string]any)["200"].(map[string]any)["content"].(map[string]any)["application/json"].(map[string]any)["schema"].(map[string]any)
			refs := []string{}
			if oneOf, ok := schemaValue["oneOf"].([]any); ok {
				for _, arm := range oneOf {
					refs = append(refs, arm.(map[string]any)["$ref"].(string))
				}
			} else {
				refs = append(refs, schemaValue["$ref"].(string))
			}
			if len(refs) != len(c.Expected.ResponseRefs) {
				t.Fatalf("response refs=%v", refs)
			}
			for i := range refs {
				if refs[i] != c.Expected.ResponseRefs[i] {
					t.Fatalf("response refs=%v, want %v", refs, c.Expected.ResponseRefs)
				}
			}
			for _, ref := range refs {
				if _, ok := components[strings.TrimPrefix(ref, "#/components/schemas/")]; !ok {
					t.Fatalf("response ref %q does not resolve", ref)
				}
			}
			primaryRef := refs[len(refs)-1]
			if c.Expected.PrimaryRef != "" {
				if !slices.Contains(refs, c.Expected.PrimaryRef) {
					t.Fatalf("primary response %s is not in %v", c.Expected.PrimaryRef, refs)
				}
				primaryRef = c.Expected.PrimaryRef
			}
			primary := components[strings.TrimPrefix(primaryRef, "#/components/schemas/")].(map[string]any)
			properties, _ := primary["properties"].(map[string]any)
			for _, name := range c.Expected.RequiredRoot {
				if _, ok := properties[name]; !ok {
					t.Fatalf("response component missing %q", name)
				}
			}
			for _, name := range c.Expected.ForbiddenRoot {
				if _, ok := properties[name]; ok {
					t.Fatalf("response component unexpectedly contains wrapper %q", name)
				}
			}
			for _, name := range c.Expected.NonnullArrays {
				if properties[name].(map[string]any)["type"] != "array" {
					t.Fatalf("%s is not a non-null array", name)
				}
			}
			if c.Expected.GroupedBody != "" {
				var grouped schema.LocalSessionListPayload
				if err := json.Unmarshal([]byte(c.Expected.GroupedBody), &grouped); err != nil {
					t.Fatal(err)
				}
				if err := grouped.Validate(); err != nil {
					t.Fatal(err)
				}
			}
		})
	}
	routePaths := map[string]string{}
	for _, c := range corpus.Cases {
		routePaths[c.Name] = c.Input.Path
	}
	for _, singleDef := range fixtures.OffsetPageSingleDefinition.Cases {
		t.Run(singleDef.Name, func(t *testing.T) {
			if len(singleDef.Expected.SharedBy) < 2 {
				t.Fatalf("a shared definition needs at least two routes, got %v", singleDef.Expected.SharedBy)
			}
			if tags := offsetPageQueryTags(); !slices.Equal(singleDef.Input.ParameterNames, tags) {
				t.Fatalf("parameterNames=%v, want the query tags of schema.OffsetPageQuery %v", singleDef.Input.ParameterNames, tags)
			}
			for _, name := range singleDef.Input.ParameterNames {
				var reference *openapi31.Parameter
				for _, route := range singleDef.Expected.SharedBy {
					path, ok := routePaths[route]
					if !ok {
						t.Fatalf("route %q is not a route case", route)
					}
					declared := localRouteParameter(spec, path, name)
					if declared == nil {
						t.Fatalf("route %s does not declare %q", route, name)
					}
					if reference == nil {
						// The defaults live in the description: an operation
						// that refuses the parameter on some views cannot
						// truthfully declare one (see schema.OffsetPageQuery).
						if _, declaresDefault := declared.Schema["default"]; declaresDefault {
							t.Fatalf("route %s declares an OpenAPI default for %q; state it in the description", route, name)
						}
						reference = declared
						continue
					}
					if !reflect.DeepEqual(declared, reference) {
						t.Fatalf("route %s declares %q as %v, want the shared definition %v", route, name, declared, reference)
					}
				}
			}
		})
	}
	ws := components["SessionDetailReadPayload"].(map[string]any)["properties"].(map[string]any)
	if _, ok := ws["id"]; !ok {
		t.Fatal("WS session_detail read component is not flat at id")
	}
	legacyWS := components["SchemaSessionsPayload"].(map[string]any)["properties"].(map[string]any)["sessions"].(map[string]any)
	if types, ok := legacyWS["type"].([]any); !ok || len(types) == 0 || types[0] != "array" {
		t.Fatal("legacy WS sessions no longer includes its existing array shape")
	}
}

// localRouteJSONValue renders one parameter enum member through encoding/json so
// the comparison is type-exact: json.Marshal(25) is "25" while json.Marshal("25")
// is "\"25\"", and fmt.Sprint would render both as 25.
func localRouteJSONValue(t *testing.T, name string, value any) string {
	t.Helper()
	encoded, err := json.Marshal(value)
	if err != nil {
		t.Fatalf("parameter %q enum value %v cannot be encoded: %v", name, value, err)
	}
	return string(encoded)
}

// offsetPageQueryTags lists the query parameter names schema.OffsetPageQuery
// declares, in field order, so the fixture cannot name fewer parameters than
// the shared definition carries.
func offsetPageQueryTags() []string {
	typ := reflect.TypeFor[schema.OffsetPageQuery]()
	names := make([]string, 0, typ.NumField())
	for i := range typ.NumField() {
		names = append(names, typ.Field(i).Tag.Get("query"))
	}
	return names
}

// localRouteParameter returns the named query parameter of a GET route, read
// from the typed document, or nil.
func localRouteParameter(spec *openapi31.Spec, path, name string) *openapi31.Parameter {
	item, ok := spec.Paths.MapOfPathItemValues[path]
	if !ok || item.Get == nil {
		return nil
	}
	for _, declared := range item.Get.Parameters {
		if declared.Parameter != nil && declared.Parameter.Name == name && declared.Parameter.In == openapi31.ParameterInQuery {
			return declared.Parameter
		}
	}
	return nil
}

func mergePositionedParameters(routeParams, positioned []localRouteParam) []localRouteParam {
	insertAt := len(routeParams)
	for i, p := range routeParams {
		if p.In == string(openapi3.ParameterInPath) {
			insertAt = i
			break
		}
	}
	merged := make([]localRouteParam, 0, len(routeParams)+len(positioned))
	merged = append(merged, routeParams[:insertAt]...)
	merged = append(merged, positioned...)
	merged = append(merged, routeParams[insertAt:]...)
	return merged
}
