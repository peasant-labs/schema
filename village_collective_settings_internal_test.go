package schema

import (
	_ "embed"
	"fmt"
	"go/ast"
	"go/parser"
	"go/token"
	"path/filepath"
	"reflect"
	"sort"
	"strings"
	"testing"

	"gopkg.in/yaml.v3"
)

// TestCollectiveSettingDescriptionsHaveOneSource holds the description tag of
// acceptance_mode, join_policy and review_policy on every collective shape
// byte-equal to its one constant, so no copy can drift.
func TestCollectiveSettingDescriptionsHaveOneSource(t *testing.T) {
	records := []any{
		VillageCollective{}, VillageCollectiveDetailRecord{}, VillagePublicCollective{},
		VillageUserCollective{}, VillageVisibleCollective{}, VillageEnrichedTranscriptShare{},
		VillageInvitedCollective{},
	}
	requests := []any{VillageCreateCollectiveRequest{}, VillageUpdateCollectiveRequest{}}
	var listed []string
	for _, value := range append(append([]any{}, records...), requests...) {
		listed = append(listed, reflect.TypeOf(value).Name())
	}
	sort.Strings(listed)
	if carriers := structsWithAcceptanceModeTag(t); strings.Join(carriers, ",") != strings.Join(listed, ",") {
		t.Fatalf("shapes with an acceptance_mode JSON tag = %v, checked shapes = %v; add the new shape to records or requests here and give it join_policy and review_policy", carriers, listed)
	}
	check := func(value any, join, review string) {
		t.Helper()
		typ := reflect.TypeOf(value)
		for field, want := range map[string]string{
			"AcceptanceMode": villageCollectiveAcceptanceModeDescription,
			"JoinPolicy":     join,
			"ReviewPolicy":   review,
		} {
			f, ok := typ.FieldByName(field)
			if !ok {
				t.Errorf("%s has no %s field; every collective shape carries the three settings fields", typ.Name(), field)
				continue
			}
			if got := f.Tag.Get("description"); got != want {
				t.Errorf("%s.%s description = %q, want the shared constant %q; edit the constant and copy it to every tag", typ.Name(), field, got, want)
			}
		}
	}
	for _, record := range records {
		check(record, villageCollectiveJoinPolicyRecordDescription, villageCollectiveReviewPolicyRecordDescription)
	}
	check(VillageCreateCollectiveRequest{}, villageCollectiveJoinPolicyRequestDescription, villageCollectiveReviewPolicyRequestDescription)
	check(VillageUpdateCollectiveRequest{}, villageCollectiveJoinPolicyUpdateDescription, villageCollectiveReviewPolicyUpdateDescription)
}

//go:embed testdata/village_collective_settings.yaml
var collectiveSettingsInternalFixtureYAML []byte

// TestCollectiveAcceptanceModeDescriptionAgreesWithTheTable checks that the
// deprecation text names each legacy pair of the fixture and the fallback.
func TestCollectiveAcceptanceModeDescriptionAgreesWithTheTable(t *testing.T) {
	var f struct {
		LegacyRows []struct {
			AcceptanceMode string `yaml:"acceptance_mode"`
			JoinPolicy     string `yaml:"join_policy"`
			ReviewPolicy   string `yaml:"review_policy"`
		} `yaml:"legacy_rows"`
	}
	if err := yaml.Unmarshal(collectiveSettingsInternalFixtureYAML, &f); err != nil {
		t.Fatalf("decode the embedded collective settings fixture: %v", err)
	}
	if len(f.LegacyRows) == 0 {
		t.Fatal("the collective settings fixture has no legacy rows")
	}
	for _, row := range f.LegacyRows {
		phrase := fmt.Sprintf("%s is join_policy %s with review_policy %s", row.AcceptanceMode, row.JoinPolicy, row.ReviewPolicy)
		if !strings.Contains(villageCollectiveAcceptanceModeDescription, phrase) {
			t.Errorf("acceptance_mode description does not say %q; keep the text and the mapping table equal", phrase)
		}
	}
	fallback := fmt.Sprintf("Any other pair of join_policy and review_policy reads as %s.", villageCollectiveFallbackAcceptanceMode)
	if !strings.Contains(villageCollectiveAcceptanceModeDescription, fallback) {
		t.Errorf("acceptance_mode description does not say %q", fallback)
	}
}

// structsWithAcceptanceModeTag lists every struct declared in this package's
// production files that has a field with the acceptance_mode JSON tag.
func structsWithAcceptanceModeTag(t *testing.T) []string {
	t.Helper()
	files, err := filepath.Glob("*.go")
	if err != nil {
		t.Fatal(err)
	}
	var names []string
	fset := token.NewFileSet()
	for _, file := range files {
		if strings.HasSuffix(file, "_test.go") {
			continue
		}
		parsed, err := parser.ParseFile(fset, file, nil, 0)
		if err != nil {
			t.Fatalf("parse %s: %v", file, err)
		}
		ast.Inspect(parsed, func(node ast.Node) bool {
			spec, ok := node.(*ast.TypeSpec)
			if !ok {
				return true
			}
			structType, ok := spec.Type.(*ast.StructType)
			if !ok {
				return true
			}
			for _, field := range structType.Fields.List {
				if field.Tag == nil {
					continue
				}
				tag := reflect.StructTag(strings.Trim(field.Tag.Value, "`"))
				if strings.Split(tag.Get("json"), ",")[0] == "acceptance_mode" {
					names = append(names, spec.Name.Name)
					break
				}
			}
			return true
		})
	}
	sort.Strings(names)
	return names
}
