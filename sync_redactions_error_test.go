package schema_test

import (
	"bytes"
	_ "embed"
	"strconv"
	"testing"

	schema "github.com/peasant-labs/schema"
	"gopkg.in/yaml.v3"
)

//go:embed testdata/local-api/sync_redactions_errors.yaml
var syncRedactionsErrorsYAML []byte

type syncRedactionsErrorsFixture struct {
	RequiredRoutes []string          `yaml:"required_routes"`
	Body           string            `yaml:"body"`
	Routes         []localErrorRoute `yaml:"routes"`
	CodeStatus     map[string]int    `yaml:"code_status"`
}

func loadSyncRedactionsErrors(t *testing.T) syncRedactionsErrorsFixture {
	t.Helper()
	var fixture syncRedactionsErrorsFixture
	decoder := yaml.NewDecoder(bytes.NewReader(syncRedactionsErrorsYAML))
	decoder.KnownFields(true)
	if err := decoder.Decode(&fixture); err != nil {
		t.Fatalf("decode redaction scan error fixture: %v", err)
	}
	if len(fixture.Routes) == 0 || len(fixture.CodeStatus) == 0 || fixture.Body == "" {
		t.Fatal("redaction scan error fixture names no route, no code status, or no body")
	}
	return fixture
}

// The closed code set, the status each code answers with, and the route are
// three views of one fact. The fixture states the pairs independently of the
// unexported table behind HTTPStatus, and the test holds the two equal in both
// directions.
func TestSyncRedactionsErrorCodeSetMatchesFixtureStatuses(t *testing.T) {
	fixture := loadSyncRedactionsErrors(t)
	set := make([]string, 0, len(schema.AllSyncRedactionsErrorCodes))
	for _, code := range schema.AllSyncRedactionsErrorCodes {
		set = append(set, code.String())
	}
	declared := make([]string, 0, len(fixture.CodeStatus))
	for code := range fixture.CodeStatus {
		declared = append(declared, code)
	}
	requireSameSet(t, "redaction scan error codes", declared, set)

	for _, code := range schema.AllSyncRedactionsErrorCodes {
		if got, want := code.HTTPStatus(), fixture.CodeStatus[code.String()]; got != want {
			t.Errorf("%s.HTTPStatus() = %d, fixture pins %d", code, got, want)
		}
	}
	if got := schema.SyncRedactionsErrorCode("scan_made_up").HTTPStatus(); got != 0 {
		t.Errorf("a code outside the closed set has HTTPStatus %d, want 0: it has no status to write", got)
	}
	if _, err := schema.NewSyncRedactionsErrorCode("scan_made_up"); err == nil {
		t.Error("NewSyncRedactionsErrorCode accepted a token outside the closed set")
	}

	used := map[string]bool{}
	for _, route := range fixture.Routes {
		for status, codes := range route.Errors {
			want, err := strconv.Atoi(status)
			if err != nil {
				t.Fatalf("%s names status %q, which is not a number", route.OperationID, status)
			}
			for _, code := range codes {
				parsed, err := schema.NewSyncRedactionsErrorCode(code)
				if err != nil {
					t.Errorf("%s status %s names code %q outside the closed set: %v", route.OperationID, status, code, err)
					continue
				}
				if got := parsed.HTTPStatus(); got != want {
					t.Errorf("%s answers %q with %d, but the code answers %d; one code answers one status", route.OperationID, code, want, got)
				}
				used[code] = true
			}
		}
	}
	for _, code := range set {
		if !used[code] {
			t.Errorf("code %q is in the closed set but the redaction scan route cannot answer it", code)
		}
	}
}

// The generated Local API document declares exactly the fixture's refusals on
// the redaction scan route, each with the shared local error body and its codes.
func TestSyncRedactionsDeclaresItsErrorStatusesAndCodes(t *testing.T) {
	fixture := loadSyncRedactionsErrors(t)
	document := buildLocalDocument(t)
	names := make([]string, 0, len(fixture.Routes))
	for _, route := range fixture.Routes {
		names = append(names, route.OperationID)
	}
	requireExactNames(t, fixture.RequiredRoutes, names)
	for _, route := range fixture.Routes {
		t.Run(route.OperationID, func(t *testing.T) {
			requireRouteDeclaresErrors(t, document, route, fixture.Body)
		})
	}
}
