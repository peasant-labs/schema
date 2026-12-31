package schema_test

import (
	"bytes"
	"encoding/json"
	"fmt"
	"io"
	"maps"
	"os"
	"reflect"
	"slices"
	"sort"
	"strings"
	"testing"

	schema "github.com/peasant-labs/schema"
	"github.com/peasant-labs/schema/openapi"
	"github.com/peasant-labs/schema/testcase"
	assertcase "github.com/peasant-labs/schema/testcase/assert"
	jsonschema "github.com/santhosh-tekuri/jsonschema/v5"
	"gopkg.in/yaml.v3"
)

// The publishing corpora share one boundary harness. Each case names a Types
// component and a JSON payload. The harness runs the payload through two
// independent layers: the published component schema (the shape every
// generated binding enforces) and the Go decoder plus Validate (the relational
// rules only Go states). A case says which layer rejects it, so a shape case
// cannot pass because Go happens to refuse it, and a semantic case cannot pass
// because the schema happens to refuse it. The TypeScript suite replays the
// same files against the generated Zod schemas and must agree with the shape
// layer.

// publishingCorpora is the one list of corpora both this harness and the
// TypeScript Zod parity suite read, so a new corpus cannot skip either.
const publishingCorpora = "testdata/publishing_corpora.yaml"

type boundaryFixture struct {
	RequiredNames []string `yaml:"required_names"`
	// PropertySets pins the exact property names of a component, as published
	// and as Go encodes it, so a derivable property cannot be added unseen.
	PropertySets map[string][]string                              `yaml:"property_sets,omitempty"`
	Operations   []boundaryOperation                              `yaml:"operations"`
	Cases        []testcase.Case[boundaryInput, boundaryExpected] `yaml:"cases"`
}

// boundaryOperation binds an operation to the Types components it carries.
type boundaryOperation struct {
	API      string `yaml:"api"`
	Method   string `yaml:"method"`
	Path     string `yaml:"path"`
	Request  string `yaml:"request,omitempty"`
	Response string `yaml:"response"`
	// Statuses is the exact status set, when this corpus owns it. An
	// operation whose statuses another manifest owns omits it.
	Statuses []string `yaml:"statuses,omitempty"`
	// ErrorResponses maps a declared refusal status to the component its body
	// uses.
	ErrorResponses map[string]string   `yaml:"error_responses,omitempty"`
	Parameters     []boundaryParameter `yaml:"parameters,omitempty"`
}

type boundaryParameter struct {
	Name     string   `yaml:"name"`
	In       string   `yaml:"in"`
	Required bool     `yaml:"required"`
	Enum     []string `yaml:"enum,omitempty"`
}

type boundaryInput struct {
	Schema  string `yaml:"schema"`
	Payload any    `yaml:"payload"`
}

type boundaryExpected struct {
	Valid bool `yaml:"valid"`
	// RejectedBy names the layer that refuses an invalid case: shape for the
	// published component schema, semantics for the Go validator.
	RejectedBy    string `yaml:"rejected_by,omitempty"`
	ErrorContains string `yaml:"error_contains,omitempty"`
	// GoRejects records, for a shape case, whether the Go decoder plus
	// Validate also refuses the payload. Producers gate their output with
	// Validate, so each shape rule states whether Go sees it too.
	GoRejects *bool `yaml:"go_rejects,omitempty"`
	// GoErrorContains pins which Go rule rejects a shape case, so a closed-set
	// guard cannot be masked by an unrelated relational rule.
	GoErrorContains string `yaml:"go_error_contains,omitempty"`
}

// boundaryDecoders is the exact set of components the publishing corpora may
// name. Each decodes the payload into its Go type and applies its validator.
var boundaryDecoders = map[string]func([]byte) (any, error){
	"LocalSyncSessionRow":                      decodeValidated[schema.LocalSyncSessionRow],
	"LocalSyncSessionPage":                     decodeValidated[schema.LocalSyncSessionPage],
	"LocalSyncSessionTotals":                   decodeValidated[schema.LocalSyncSessionTotals],
	"LocalSyncPublicationFilter":               decodeOnly[schema.LocalSyncPublicationFilter],
	"LocalSyncProjectOptions":                  decodeValidated[schema.LocalSyncProjectOptions],
	"LocalSyncSessionsPayload":                 decodeValidated[schema.LocalSyncSessionsPayload],
	"LocalSessionRow":                          decodeValidated[schema.LocalSessionRow],
	"LocalPublicationsResponse":                decodeValidated[schema.LocalPublicationsResponse],
	"SyncPushRequest":                          decodeValidated[schema.SyncPushRequest],
	"SyncPushResponse":                         decodeValidated[schema.SyncPushResponse],
	"SyncJobsResponse":                         decodeValidated[schema.SyncJobsResponse],
	"SyncJob":                                  decodeValidated[schema.SyncJob],
	"SyncJobBytes":                             decodeValidated[schema.SyncJobBytes],
	"PrivacyReview":                            decodeValidated[schema.PrivacyReview],
	"PrivacyReviewChoicesRequest":              decodeValidated[schema.PrivacyReviewChoicesRequest],
	"PrivacyReviewAgentRequest":                decodeValidated[schema.PrivacyReviewAgentRequest],
	"PrivacyReviewSession":                     decodeOnly[schema.PrivacyReviewSession],
	"PrivacyReviewLoadedFiles":                 decodeOnly[schema.PrivacyReviewLoadedFiles],
	"PrivacyReviewFile":                        decodeOnly[schema.PrivacyReviewFile],
	"PrivacyReviewFiles":                       decodeValidated[schema.PrivacyReviewFiles],
	"PrivacyReviewItem":                        decodeOnly[schema.PrivacyReviewItem],
	"PrivacyReviewPlace":                       decodeOnly[schema.PrivacyReviewPlace],
	"PrivacyReviewImage":                       decodeOnly[schema.PrivacyReviewImage],
	"PrivacyReviewAnswer":                      decodeOnly[schema.PrivacyReviewAnswer],
	"PrivacyReviewResult":                      decodeOnly[schema.PrivacyReviewResult],
	"SyncPushReview":                           decodeOnly[schema.SyncPushReview],
	"AutoPublishedSession":                     decodeOnly[schema.AutoPublishedSession],
	"AutoPublishedCheck":                       decodeOnly[schema.AutoPublishedCheck],
	"AutoPublishedSessionsResponse":            decodeValidated[schema.AutoPublishedSessionsResponse],
	"LocalVillageCollectivesResponse":          decodeValidated[schema.LocalVillageCollectivesResponse],
	"LocalPublication":                         decodeValidated[schema.LocalPublication],
	"SyncAuthResponse":                         decodeValidated[schema.SyncAuthResponse],
	"SyncLoginResponse":                        decodeValidated[schema.SyncLoginResponse],
	"SyncLogoutResponse":                       decodeValidated[schema.SyncLogoutResponse],
	"SyncRedactionsResponse":                   decodeValidated[schema.SyncRedactionsResponse],
	"LocalSettingsResponse":                    decodeValidated[schema.LocalSettingsResponse],
	"LocalSetting":                             decodeValidated[schema.LocalSetting],
	"LocalSettingUpdateRequest":                decodeValidated[schema.LocalSettingUpdateRequest],
	"AutoPublishRuleRequest":                   decodeValidated[schema.AutoPublishRuleRequest],
	"AutoPublishRule":                          decodeValidated[schema.AutoPublishRule],
	"AutoPublishInstallRequest":                decodeValidated[schema.AutoPublishInstallRequest],
	"AutoPublishRepository":                    decodeValidated[schema.AutoPublishRepository],
	"LocalSettingRefusal":                      decodeValidated[schema.LocalSettingRefusal],
	"VillageSessionRow":                        decodeValidated[schema.VillageSessionRow],
	"VillageTranscriptListResponse":            decodeValidated[schema.VillageTranscriptListResponse],
	"AutoPublishRemovalResponse":               decodeValidated[schema.AutoPublishRemovalResponse],
	"VillageUserSettings":                      decodeValidated[schema.VillageUserSettings],
	"VillageUpdateUserSettingsRequest":         decodeOnly[schema.VillageUpdateUserSettingsRequest],
	"VillageTranscriptPullRequestsResponse":    decodeValidated[schema.VillageTranscriptPullRequestsResponse],
	"VillagePullRequestsSummary":               decodeValidated[schema.VillagePullRequestsSummary],
	"VillageUserStats":                         decodeValidated[schema.VillageUserStats],
	"VillageCollectiveTranscriptStats":         decodeValidated[schema.VillageCollectiveTranscriptStats],
	"VillageCollectiveWeek":                    decodeValidated[schema.VillageCollectiveWeek],
	"VillageCollectiveTranscript":              decodeValidated[schema.VillageCollectiveTranscript],
	"VillageAvailableRepositoriesResponse":     decodeOnly[schema.VillageAvailableRepositoriesResponse],
	"VillageCollectiveInvitationsSentResponse": decodeValidated[schema.VillageCollectiveInvitationsSentResponse],
	"VillageTranscriptUploadRequest":           decodeValidated[schema.VillageTranscriptUploadRequest],
	"VillageTranscriptUpload":                  decodeValidated[schema.VillageTranscriptUpload],
	"VillageMyInvitationsResponse":             decodeValidated[schema.VillageMyInvitationsResponse],
	"VillageSetNotificationEmailRequest":       decodeValidated[schema.VillageSetNotificationEmailRequest],
	"ScryCheckRequest":                         decodeValidated[schema.ScryCheckRequest],
	"ScryCheckResponse":                        decodeScryCheckResponseUnbounded,
	"ScryHealthResponse":                       decodeValidated[schema.ScryHealthResponse],
	"VillageTranscriptMetadataResponse":        decodeValidated[schema.VillageTranscriptMetadataResponse],
	"ChannelTopic":                             decodeChannelTopic,
	"LocalKickstartStatus":                     decodeValidated[schema.LocalKickstartStatus],
	"LocalKickstartOpenRequest":                decodeValidated[schema.LocalKickstartOpenRequest],
	"LocalKickstartSession":                    decodeValidated[schema.LocalKickstartSession],
	"LocalKickstartPatchResult":                decodeValidated[schema.LocalKickstartPatchResult],
	"LocalKickstartTree":                       decodeValidated[schema.LocalKickstartTree],
	"LocalKickstartPreview":                    decodeValidated[schema.LocalKickstartPreview],
	"LocalKickstartScan":                       decodeValidated[schema.LocalKickstartScan],
	"LocalKickstartCommitted":                  decodeValidated[schema.LocalKickstartCommitted],
	"LocalKickstartCommitRefusal":              decodeValidated[schema.LocalKickstartCommitRefusal],
	"LocalKickstartEvent":                      decodeValidated[schema.LocalKickstartEvent],
	"LocalKickstartStop":                       decodeValidated[schema.LocalKickstartStop],
	"LocalKickstartField":                      decodeValidated[schema.LocalKickstartField],
	"LocalKickstartNode":                       decodeValidated[schema.LocalKickstartNode],
	"LocalKickstartIngest":                     decodeValidated[schema.LocalKickstartIngest],
	"LocalKickstartAnswers":                    decodeValidated[schema.LocalKickstartAnswers],
	"LocalKickstartDiffLine":                   decodeValidated[schema.LocalKickstartDiffLine],
	"LocalKickstartErrorResponse":              decodeValidated[schema.LocalKickstartErrorResponse],
	"LocalKickstartErrorCode":                  decodeKickstartErrorCode,
}

// decodeScryCheckResponseUnbounded checks every response rule except the
// turn-count bound, because the boundary corpus carries no turn count. The
// bound is owned by testdata/integrity/scry_turn_bounds.yaml.
func decodeScryCheckResponseUnbounded(raw []byte) (any, error) {
	var value schema.ScryCheckResponse
	if err := json.Unmarshal(raw, &value); err != nil {
		return nil, err
	}
	return value, value.Validate(int(9007199254740991))
}

func decodeValidated[T interface{ Validate() error }](raw []byte) (any, error) {
	var value T
	if err := json.Unmarshal(raw, &value); err != nil {
		return nil, err
	}
	return value, value.Validate()
}

func decodeChannelTopic(raw []byte) (any, error) {
	var value schema.ChannelTopic
	if err := json.Unmarshal(raw, &value); err != nil {
		return nil, err
	}
	if !value.IsValid() {
		return nil, fmt.Errorf("channel topic %q is outside schema.AllChannelTopics; use a published topic", value)
	}
	return value, nil
}

func decodeKickstartErrorCode(raw []byte) (any, error) {
	var value schema.LocalKickstartErrorCode
	if err := json.Unmarshal(raw, &value); err != nil {
		return nil, err
	}
	if !value.IsValid() {
		return nil, fmt.Errorf("kickstart error code %q is outside schema.AllLocalKickstartErrorCodes; use a published code", value)
	}
	return value, nil
}

func decodeOnly[T any](raw []byte) (any, error) {
	var value T
	err := json.Unmarshal(raw, &value)
	return value, err
}

func TestPublishingContractBoundaries(t *testing.T) {
	harness := newBoundaryHarness(t)
	var manifest struct {
		Corpora []string `yaml:"corpora"`
	}
	raw, err := os.ReadFile(publishingCorpora)
	if err != nil {
		t.Fatal(err)
	}
	decoder := yaml.NewDecoder(bytes.NewReader(raw))
	decoder.KnownFields(true)
	if err := decoder.Decode(&manifest); err != nil {
		t.Fatalf("decode %s: %v", publishingCorpora, err)
	}
	if len(manifest.Corpora) == 0 {
		t.Fatalf("%s lists no corpus", publishingCorpora)
	}
	listed := map[string]bool{}
	for _, path := range manifest.Corpora {
		if listed[path] {
			t.Fatalf("%s lists %s twice", publishingCorpora, path)
		}
		listed[path] = true
		data, err := os.ReadFile(path)
		if err != nil {
			t.Fatal(err)
		}
		t.Run(path, func(t *testing.T) {
			fixture := loadBoundaryFixture(t, data)
			for component, properties := range fixture.PropertySets {
				harness.requirePropertySet(t, component, properties)
			}
			for _, operation := range fixture.Operations {
				harness.requireOperation(t, operation)
			}
			for _, c := range fixture.Cases {
				t.Run(c.Name, func(t *testing.T) { harness.run(t, c) })
			}
		})
	}
	requireEveryCorpusListed(t, listed)
}

func loadBoundaryFixture(t *testing.T, data []byte) boundaryFixture {
	t.Helper()
	var fixture boundaryFixture
	decoder := yaml.NewDecoder(bytes.NewReader(data))
	decoder.KnownFields(true)
	if err := decoder.Decode(&fixture); err != nil {
		t.Fatalf("decode boundary fixture: %v", err)
	}
	if err := decoder.Decode(new(any)); err != io.EOF {
		t.Fatalf("boundary fixture must hold one YAML document: %v", err)
	}
	corpus := testcase.Corpus[boundaryInput, boundaryExpected]{Cases: fixture.Cases}
	assertcase.RequireMin(t, corpus, 1)
	assertcase.RequireValid(t, corpus)
	names := make([]string, 0, len(fixture.Cases))
	for _, c := range fixture.Cases {
		names = append(names, c.Name)
		switch {
		case c.Expected.Valid && c.Expected.RejectedBy != "":
			t.Fatalf("case %s is valid but names a rejecting layer", c.Name)
		case !c.Expected.Valid && c.Expected.RejectedBy != "shape" && c.Expected.RejectedBy != "semantics":
			t.Fatalf("case %s is invalid and must name rejected_by shape or semantics, got %q", c.Name, c.Expected.RejectedBy)
		case (c.Expected.RejectedBy == "shape") != (c.Expected.GoRejects != nil):
			t.Fatalf("case %s must state go_rejects exactly when the shape layer rejects it", c.Name)
		case c.Expected.GoErrorContains != "" && (c.Expected.GoRejects == nil || !*c.Expected.GoRejects):
			t.Fatalf("case %s names a Go error but Go does not reject it", c.Name)
		case c.Expected.Valid != (c.Classification == testcase.MustPass):
			t.Fatalf("case %s classification %s disagrees with valid=%v", c.Name, c.Classification, c.Expected.Valid)
		}
		if _, ok := boundaryDecoders[c.Input.Schema]; !ok {
			t.Fatalf("case %s names component %q, which has no Go decoder in the boundary harness", c.Name, c.Input.Schema)
		}
	}
	requireExactNames(t, fixture.RequiredNames, names)
	return fixture
}

// requireExactNames is the required-name manifest check: every required case
// exists and no case exists outside the manifest.
func requireExactNames(t *testing.T, required, actual []string) {
	t.Helper()
	want := append([]string(nil), required...)
	got := append([]string(nil), actual...)
	sort.Strings(want)
	sort.Strings(got)
	if strings.Join(want, "\n") != strings.Join(got, "\n") {
		t.Fatalf("case names differ from required_names:\nrequired %v\nactual   %v", want, got)
	}
	for i := 1; i < len(got); i++ {
		if got[i] == got[i-1] {
			t.Fatalf("case name %q repeats", got[i])
		}
	}
}

type boundaryHarness struct {
	compiler  *jsonschema.Compiler
	documents map[string]map[string]any
	contracts map[string]*jsonschema.Schema
}

func newBoundaryHarness(t *testing.T) *boundaryHarness {
	t.Helper()
	harness := &boundaryHarness{compiler: schema.NewJSONSchemaCompiler(), documents: map[string]map[string]any{}, contracts: map[string]*jsonschema.Schema{}}
	builders := map[string]func() (any, error){
		"types":   func() (any, error) { return openapi.BuildTypesSpec() },
		"local":   func() (any, error) { return openapi.BuildPeasantLocalAPISpec() },
		"village": func() (any, error) { return openapi.BuildVillageAPISpec() },
	}
	for name, build := range builders {
		spec, err := build()
		if err != nil {
			t.Fatalf("build %s spec: %v", name, err)
		}
		raw, err := json.Marshal(spec)
		if err != nil {
			t.Fatal(err)
		}
		var document map[string]any
		if err := json.Unmarshal(raw, &document); err != nil {
			t.Fatal(err)
		}
		harness.documents[name] = document
		if err := harness.compiler.AddResource(name+".json", bytes.NewReader(raw)); err != nil {
			t.Fatal(err)
		}
	}
	return harness
}

// requirePropertySet requires the published component and the Go type to carry
// exactly the named properties.
func (h *boundaryHarness) requirePropertySet(t *testing.T, component string, want []string) {
	t.Helper()
	decode, ok := boundaryDecoders[component]
	if !ok {
		t.Fatalf("property_sets names component %q, which has no Go decoder in the boundary harness", component)
	}
	raw, err := json.Marshal(h.documents["types"])
	if err != nil {
		t.Fatal(err)
	}
	var document struct {
		Components struct {
			Schemas map[string]struct {
				Properties map[string]json.RawMessage `json:"properties"`
			} `json:"schemas"`
		} `json:"components"`
	}
	if err := json.Unmarshal(raw, &document); err != nil {
		t.Fatal(err)
	}
	requireSameSet(t, component+" published properties", want, slices.Collect(maps.Keys(document.Components.Schemas[component].Properties)))
	// The empty object fails most validators, but it always decodes, which is
	// all the Go type's name needs.
	value, _ := decode([]byte("{}"))
	requireSameSet(t, component+" Go properties", want, jsonNames(reflect.TypeOf(value)))
}

func (h *boundaryHarness) contract(t *testing.T, document, component string) *jsonschema.Schema {
	t.Helper()
	key := document + "#" + component
	if compiled, ok := h.contracts[key]; ok {
		return compiled
	}
	compiled, err := h.compiler.Compile(document + ".json#/components/schemas/" + component)
	if err != nil {
		t.Fatalf("compile %s: %v", key, err)
	}
	h.contracts[key] = compiled
	return compiled
}

func (h *boundaryHarness) run(t *testing.T, c testcase.Case[boundaryInput, boundaryExpected]) {
	raw, err := json.Marshal(c.Input.Payload)
	if err != nil {
		t.Fatal(err)
	}
	var instance any
	if err := json.Unmarshal(raw, &instance); err != nil {
		t.Fatal(err)
	}
	shapeErr := h.contract(t, "types", c.Input.Schema).Validate(instance)
	value, goErr := boundaryDecoders[c.Input.Schema](raw)
	switch {
	case c.Expected.Valid:
		if shapeErr != nil || goErr != nil {
			t.Fatalf("valid case rejected: shape=%v go=%v", shapeErr, goErr)
		}
		h.requireRoundTrip(t, c.Input.Schema, instance, value)
	case c.Expected.RejectedBy == "shape":
		if shapeErr == nil {
			t.Fatalf("the published component accepted a case the shape layer must refuse (go=%v)", goErr)
		}
		if (goErr != nil) != *c.Expected.GoRejects {
			t.Fatalf("Go rejects=%v, want %v: %v", goErr != nil, *c.Expected.GoRejects, goErr)
		}
		if c.Expected.GoErrorContains != "" {
			requireErrorContains(t, goErr, c.Expected.GoErrorContains)
		}
		requireErrorContains(t, shapeErr, c.Expected.ErrorContains)
	default:
		if shapeErr != nil {
			t.Fatalf("the published component refused a case only the Go validator may refuse: %v", shapeErr)
		}
		if goErr == nil {
			t.Fatal("the Go validator accepted a case it must refuse")
		}
		requireErrorContains(t, goErr, c.Expected.ErrorContains)
	}
}

func requireErrorContains(t *testing.T, err error, needle string) {
	t.Helper()
	if needle != "" && !strings.Contains(fmt.Sprintf("%#v", err), needle) && !strings.Contains(err.Error(), needle) {
		t.Fatalf("error %q does not mention %q", err, needle)
	}
}

// requireRoundTrip proves the Go type loses no accepted field and emits JSON
// the published component accepts.
func (h *boundaryHarness) requireRoundTrip(t *testing.T, component string, instance, value any) {
	t.Helper()
	encoded, err := json.Marshal(value)
	if err != nil {
		t.Fatal(err)
	}
	var output any
	if err := json.Unmarshal(encoded, &output); err != nil {
		t.Fatal(err)
	}
	if err := requireJSONSubset(instance, output, "$"); err != nil {
		t.Fatalf("Go round trip changed the payload: %v; emitted %s", err, encoded)
	}
	if err := h.contract(t, "types", component).Validate(output); err != nil {
		t.Fatalf("Go emitted JSON the published component refuses: %v; emitted %s", err, encoded)
	}
}

// requireOperation checks that an operation exists with its exact statuses,
// binds the named components through the harmonized operation schemas, and
// declares its parameters.
func (h *boundaryHarness) requireOperation(t *testing.T, want boundaryOperation) {
	t.Helper()
	document, ok := h.documents[want.API]
	if !ok || want.API == "types" {
		t.Fatalf("operation %s %s names unknown api %q", want.Method, want.Path, want.API)
	}
	label := want.API + " " + strings.ToUpper(want.Method) + " " + want.Path
	paths, _ := document["paths"].(map[string]any)
	item, _ := paths[want.Path].(map[string]any)
	operation, ok := item[want.Method].(map[string]any)
	if !ok {
		t.Fatalf("%s is not declared", label)
	}
	responses, _ := operation["responses"].(map[string]any)
	statuses := make([]string, 0, len(responses))
	for status := range responses {
		statuses = append(statuses, status)
	}
	if want.Statuses != nil {
		requireSameSet(t, label+" statuses", want.Statuses, statuses)
	}
	if want.Statuses != nil {
		var refusals []string
		for _, status := range want.Statuses {
			if !strings.HasPrefix(status, "2") && status != "403" {
				refusals = append(refusals, status)
			}
		}
		var pinned []string
		for status := range want.ErrorResponses {
			if status != "403" {
				pinned = append(pinned, status)
			}
		}
		requireSameSet(t, label+" refusal bodies", refusals, pinned)
	}
	for status, component := range want.ErrorResponses {
		ref, _ := mediaSchema(t, label+" "+status, responses[status])["$ref"].(string)
		name := strings.TrimPrefix(ref, "#/components/schemas/")
		if name != component && name != "Schema"+component {
			t.Fatalf("%s status %s body references %q, want %s", label, status, ref, component)
		}
	}
	if want.Response != "" {
		requireBinding(t, h, label+" response", want.API, want.Response, mediaSchema(t, label, responses[successStatus(statuses)]))
	}
	if want.Request != "" {
		body, _ := operation["requestBody"].(map[string]any)
		if required, _ := body["required"].(bool); !required {
			t.Fatalf("%s request body is not required", label)
		}
		requireBinding(t, h, label+" request", want.API, want.Request, mediaSchema(t, label, body))
	}
	declared := map[string]map[string]any{}
	parameters, _ := operation["parameters"].([]any)
	for _, raw := range parameters {
		parameter := raw.(map[string]any)
		declared[parameter["in"].(string)+":"+parameter["name"].(string)] = parameter
	}
	for _, parameter := range want.Parameters {
		got, ok := declared[parameter.In+":"+parameter.Name]
		if !ok {
			t.Fatalf("%s does not declare %s parameter %s", label, parameter.In, parameter.Name)
		}
		if required, _ := got["required"].(bool); required != parameter.Required {
			t.Fatalf("%s parameter %s required=%v, want %v", label, parameter.Name, required, parameter.Required)
		}
		if len(parameter.Enum) > 0 {
			schemaMap, _ := got["schema"].(map[string]any)
			if ref, _ := schemaMap["$ref"].(string); strings.HasPrefix(ref, "#/components/schemas/") {
				components := h.documents[want.API]["components"].(map[string]any)["schemas"].(map[string]any)
				schemaMap, _ = components[strings.TrimPrefix(ref, "#/components/schemas/")].(map[string]any)
			}
			rawEnum, _ := schemaMap["enum"].([]any)
			values := make([]string, 0, len(rawEnum))
			for _, value := range rawEnum {
				values = append(values, fmt.Sprint(value))
			}
			requireSameSet(t, label+" parameter "+parameter.Name+" enum", parameter.Enum, values)
		}
	}
	if len(declared) != len(want.Parameters) {
		t.Fatalf("%s declares %d parameters, the fixture names %d", label, len(declared), len(want.Parameters))
	}
}

func successStatus(statuses []string) string {
	for _, status := range statuses {
		if strings.HasPrefix(status, "2") {
			return status
		}
	}
	return "200"
}

func mediaSchema(t *testing.T, label string, container any) map[string]any {
	t.Helper()
	holder, _ := container.(map[string]any)
	content, _ := holder["content"].(map[string]any)
	media, _ := content["application/json"].(map[string]any)
	schemaMap, ok := media["schema"].(map[string]any)
	if !ok {
		t.Fatalf("%s declares no application/json schema", label)
	}
	return schemaMap
}

// requireBinding checks that an operation schema references the API
// document's copy of a Types component and that the copy is the Types schema
// itself, so a consumer reading the operation gets the catalogued shape.
func requireBinding(t *testing.T, h *boundaryHarness, label, api, component string, schemaMap map[string]any) {
	t.Helper()
	const prefix = "#/components/schemas/"
	refs := []any{schemaMap}
	if arms, ok := schemaMap["oneOf"].([]any); ok {
		refs = arms
	}
	name := ""
	for _, arm := range refs {
		ref, _ := arm.(map[string]any)["$ref"].(string)
		if candidate := strings.TrimPrefix(ref, prefix); candidate == "Schema"+component || candidate == component {
			name = candidate
		}
	}
	if name == "" {
		t.Fatalf("%s references %v, want the %s component", label, schemaMap, component)
	}
	components := h.documents[api]["components"].(map[string]any)["schemas"].(map[string]any)
	typesComponents := h.documents["types"]["components"].(map[string]any)["schemas"].(map[string]any)
	apiRequired := fmt.Sprint(components[name].(map[string]any)["required"])
	typesRequired := fmt.Sprint(typesComponents[component].(map[string]any)["required"])
	if apiRequired != typesRequired {
		t.Fatalf("%s binds %s whose required set %s differs from the Types component %s", label, name, apiRequired, typesRequired)
	}
}

func requireSameSet(t *testing.T, label string, want, got []string) {
	t.Helper()
	w := append([]string(nil), want...)
	g := append([]string(nil), got...)
	sort.Strings(w)
	sort.Strings(g)
	if strings.Join(w, ",") != strings.Join(g, ",") {
		t.Fatalf("%s = %v, want %v", label, g, w)
	}
}

// requireEveryCorpusListed fails when a boundary-shaped corpus in the
// publishing fixture directories is missing from the shared list, so removing
// a list entry cannot silently stop a corpus from running in both languages.
func requireEveryCorpusListed(t *testing.T, listed map[string]bool) {
	t.Helper()
	for _, dir := range []string{"testdata/local-api", "testdata/publish", "testdata/pulls", "testdata/invitations"} {
		entries, err := os.ReadDir(dir)
		if err != nil {
			t.Fatal(err)
		}
		for _, entry := range entries {
			path := dir + "/" + entry.Name()
			if entry.IsDir() || !strings.HasSuffix(path, ".yaml") {
				continue
			}
			raw, err := os.ReadFile(path)
			if err != nil {
				t.Fatal(err)
			}
			var keys map[string]any
			if err := yaml.Unmarshal(raw, &keys); err != nil {
				t.Errorf("%s does not parse as YAML: %v", path, err)
				continue
			}
			_, names := keys["required_names"]
			_, cases := keys["cases"]
			if names && cases && !listed[path] {
				t.Errorf("%s is a boundary corpus missing from %s", path, publishingCorpora)
			}
		}
	}
}
