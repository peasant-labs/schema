package schema_test

import (
	"bytes"
	_ "embed"
	"strconv"
	"testing"

	schema "github.com/peasant-labs/schema"
	"gopkg.in/yaml.v3"
)

//go:embed testdata/local-api/privacy_review_errors.yaml
var privacyReviewErrorsYAML []byte

type privacyReviewErrorsFixture struct {
	RequiredRoutes []string          `yaml:"required_routes"`
	Body           string            `yaml:"body"`
	Routes         []localErrorRoute `yaml:"routes"`
	CodeStatus     map[string]int    `yaml:"code_status"`
}

func loadPrivacyReviewErrors(t *testing.T) privacyReviewErrorsFixture {
	t.Helper()
	var fixture privacyReviewErrorsFixture
	decoder := yaml.NewDecoder(bytes.NewReader(privacyReviewErrorsYAML))
	decoder.KnownFields(true)
	if err := decoder.Decode(&fixture); err != nil {
		t.Fatalf("decode review error fixture: %v", err)
	}
	if len(fixture.Routes) == 0 || len(fixture.CodeStatus) == 0 || fixture.Body == "" {
		t.Fatal("review error fixture names no route, no code status, or no body")
	}
	return fixture
}

// The closed code set, the status each code answers with, and the routes are
// three views of one fact. The fixture states the pairs independently of the
// unexported table behind HTTPStatus, and the test holds the two equal in both
// directions.
func TestPrivacyReviewErrorCodeSetMatchesFixtureStatuses(t *testing.T) {
	fixture := loadPrivacyReviewErrors(t)
	set := make([]string, 0, len(schema.AllPrivacyReviewErrorCodes))
	for _, code := range schema.AllPrivacyReviewErrorCodes {
		set = append(set, code.String())
	}
	declared := make([]string, 0, len(fixture.CodeStatus))
	for code := range fixture.CodeStatus {
		declared = append(declared, code)
	}
	requireSameSet(t, "review error codes", declared, set)

	for _, code := range schema.AllPrivacyReviewErrorCodes {
		if got, want := code.HTTPStatus(), fixture.CodeStatus[code.String()]; got != want {
			t.Errorf("%s.HTTPStatus() = %d, fixture pins %d", code, got, want)
		}
	}
	if got := schema.PrivacyReviewErrorCode("review_made_up").HTTPStatus(); got != 0 {
		t.Errorf("a code outside the closed set has HTTPStatus %d, want 0: it has no status to write", got)
	}
	if _, err := schema.NewPrivacyReviewErrorCode("review_made_up"); err == nil {
		t.Error("NewPrivacyReviewErrorCode accepted a token outside the closed set")
	}

	used := map[string]bool{}
	for _, route := range fixture.Routes {
		for status, codes := range route.Errors {
			want, err := strconv.Atoi(status)
			if err != nil {
				t.Fatalf("%s names status %q, which is not a number", route.OperationID, status)
			}
			for _, code := range codes {
				parsed, err := schema.NewPrivacyReviewErrorCode(code)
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
			t.Errorf("code %q is in the closed set but no review route answers it", code)
		}
	}
}

// The generated Local API document declares exactly the fixture's refusals on
// each route, with the shared local error body and its codes.
func TestPrivacyReviewRoutesDeclareTheirErrorStatusesAndCodes(t *testing.T) {
	fixture := loadPrivacyReviewErrors(t)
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
