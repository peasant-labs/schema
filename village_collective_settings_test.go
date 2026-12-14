package schema_test

import (
	"bytes"
	_ "embed"
	"encoding/json"
	"fmt"
	"os"
	"reflect"
	"regexp"
	"strings"
	"testing"

	schema "github.com/peasant-labs/schema"
	specpkg "github.com/peasant-labs/schema/openapi"
	"gopkg.in/yaml.v3"
)

//go:embed testdata/village_collective_settings.yaml
var collectiveSettingsFixtureYAML []byte

type collectiveSettingsFixture struct {
	RequiredNames struct {
		OrderedSets      []string `yaml:"ordered_sets"`
		UnchangedSets    []string `yaml:"unchanged_sets"`
		LegacyRows       []string `yaml:"legacy_rows"`
		PairTable        []string `yaml:"pair_table"`
		MappingRefusals  []string `yaml:"mapping_refusals"`
		ConstructorCases []string `yaml:"constructor_cases"`
	} `yaml:"required_names"`
	LegacyRows              []collectiveSettingsRow     `yaml:"legacy_rows"`
	PairTable               []collectiveSettingsRow     `yaml:"pair_table"`
	MappingRefusals         []collectiveSettingsRefusal `yaml:"mapping_refusals"`
	OrderedSets             []collectiveSettingsSet     `yaml:"ordered_sets"`
	UnchangedSets           []collectiveSettingsSet     `yaml:"unchanged_sets"`
	ConstructorCases        []collectiveSettingsCase    `yaml:"constructor_cases"`
	ObservationRecordFields []string                    `yaml:"observation_record_fields"`
}

type collectiveSettingsSet struct {
	Name    string   `yaml:"name"`
	AllName string   `yaml:"all_name"`
	Values  []string `yaml:"values"`
}

// collectiveSettingsRow is one row of the legacy mapping tables. Its JSON
// tags are the keys of the generated TypeScript table.
type collectiveSettingsRow struct {
	Name           string `yaml:"name" json:"-"`
	AcceptanceMode string `yaml:"acceptance_mode" json:"acceptance_mode"`
	JoinPolicy     string `yaml:"join_policy" json:"join_policy"`
	ReviewPolicy   string `yaml:"review_policy" json:"review_policy"`
}

type collectiveSettingsRefusal struct {
	Name           string  `yaml:"name"`
	AcceptanceMode *string `yaml:"acceptance_mode"`
	JoinPolicy     string  `yaml:"join_policy"`
	ReviewPolicy   string  `yaml:"review_policy"`
	ErrorContains  string  `yaml:"error_contains"`
}

type collectiveSettingsCase struct {
	Name  string `yaml:"name"`
	Set   string `yaml:"set"`
	Raw   string `yaml:"raw"`
	Valid bool   `yaml:"valid"`
}

func loadCollectiveSettingsFixture(t *testing.T) collectiveSettingsFixture {
	t.Helper()
	var f collectiveSettingsFixture
	decoder := yaml.NewDecoder(bytes.NewReader(collectiveSettingsFixtureYAML))
	decoder.KnownFields(true)
	if err := decoder.Decode(&f); err != nil {
		t.Fatalf("decode the embedded collective settings fixture: %v", err)
	}
	names := func(rows []collectiveSettingsSet) map[string]bool {
		out := map[string]bool{}
		for _, row := range rows {
			out[row.Name] = true
		}
		return out
	}
	requireNames(t, "ordered collective setting sets", f.RequiredNames.OrderedSets, names(f.OrderedSets))
	requireNames(t, "unchanged collective sets", f.RequiredNames.UnchangedSets, names(f.UnchangedSets))
	cases := map[string]bool{}
	for _, c := range f.ConstructorCases {
		cases[c.Name] = true
	}
	requireNames(t, "collective setting constructor cases", f.RequiredNames.ConstructorCases, cases)
	legacy, pairs, refusals := map[string]bool{}, map[string]bool{}, map[string]bool{}
	for _, row := range f.LegacyRows {
		legacy[row.AcceptanceMode] = true
	}
	for _, row := range f.PairTable {
		if row.Name != row.JoinPolicy+"/"+row.ReviewPolicy {
			t.Fatalf("pair table row %q holds (%s, %s); name each row join_policy/review_policy", row.Name, row.JoinPolicy, row.ReviewPolicy)
		}
		pairs[row.Name] = true
	}
	for _, refusal := range f.MappingRefusals {
		refusals[refusal.Name] = true
	}
	requireNames(t, "legacy acceptance mode rows", f.RequiredNames.LegacyRows, legacy)
	requireNames(t, "join and review pair table", f.RequiredNames.PairTable, pairs)
	requireNames(t, "collective settings mapping refusals", f.RequiredNames.MappingRefusals, refusals)
	return f
}

// goCollectiveSet returns the Go inventory of one collective set in its
// declared order.
func goCollectiveSet(t *testing.T, name string) []string {
	t.Helper()
	var values []string
	switch name {
	case "VillageCollectiveJoinPolicy":
		for _, v := range schema.AllVillageCollectiveJoinPolicies {
			values = append(values, string(v))
		}
	case "VillageCollectiveReviewPolicy":
		for _, v := range schema.AllVillageCollectiveReviewPolicies {
			values = append(values, string(v))
		}
	case "VillageCollectiveAcceptanceMode":
		for _, v := range schema.AllVillageCollectiveAcceptanceModes {
			values = append(values, string(v))
		}
	case "VillageCollectiveDataAccess":
		for _, v := range schema.AllVillageCollectiveDataAccessPolicies {
			values = append(values, string(v))
		}
	case "VillageCollectiveRole":
		for _, v := range schema.AllVillageCollectiveRoles {
			values = append(values, string(v))
		}
	default:
		t.Fatalf("fixture names unknown collective set %q; add it to goCollectiveSet", name)
	}
	return values
}

func typesSpecEnum(t *testing.T, name string) []string {
	t.Helper()
	spec, err := specpkg.BuildTypesSpec()
	if err != nil {
		t.Fatalf("build Types spec: %v", err)
	}
	data, err := json.Marshal(spec.Components.Schemas[name]["enum"])
	if err != nil {
		t.Fatal(err)
	}
	var values []string
	if err := json.Unmarshal(data, &values); err != nil {
		t.Fatalf("Types component %s enum does not decode as strings: %v", name, err)
	}
	return values
}

// generatedTypeScriptArray reads the All… array of one enum from the
// generated TypeScript output and resolves each member to its wire value.
func generatedTypeScriptArray(t *testing.T, enumName, allName string) []string {
	t.Helper()
	source, err := os.ReadFile("typescript/src/internal/generated/enums.gen.ts")
	if err != nil {
		t.Fatalf("read generated TypeScript enums: %v; run make schema", err)
	}
	text := string(source)
	objectPattern := regexp.MustCompile(`(?s)export const ` + enumName + ` = /\*#__PURE__\*/ Object\.freeze\(\{(.*?)\} as const\);`)
	object := objectPattern.FindStringSubmatch(text)
	if object == nil {
		t.Fatalf("generated TypeScript declares no %s object; run make schema", enumName)
	}
	members := map[string]string{}
	for _, m := range regexp.MustCompile(`(\w+): "([^"]*)"`).FindAllStringSubmatch(object[1], -1) {
		members[m[1]] = m[2]
	}
	arrayPattern := regexp.MustCompile(`export const ` + allName + ` = /\*#__PURE__\*/ Object\.freeze\(\[(.*?)\]\)`)
	array := arrayPattern.FindStringSubmatch(text)
	if array == nil {
		t.Fatalf("generated TypeScript declares no %s array; run make schema", allName)
	}
	var values []string
	for _, ref := range strings.Split(array[1], ",") {
		member := strings.TrimPrefix(strings.TrimSpace(ref), enumName+".")
		value, ok := members[member]
		if !ok {
			t.Fatalf("generated TypeScript %s names unknown member %q", allName, ref)
		}
		values = append(values, value)
	}
	return values
}

func TestCollectiveSettingSetsKeepTheirOrderInEveryLanguage(t *testing.T) {
	f := loadCollectiveSettingsFixture(t)
	for _, set := range f.OrderedSets {
		t.Run(set.Name, func(t *testing.T) {
			for label, got := range map[string][]string{
				"Go " + set.AllName:         goCollectiveSet(t, set.Name),
				"Types OpenAPI enum":        typesSpecEnum(t, set.Name),
				"TypeScript " + set.AllName: generatedTypeScriptArray(t, set.Name, set.AllName),
			} {
				if !reflect.DeepEqual(got, set.Values) {
					t.Errorf("%s = %v, want %v in this order; the order is part of the contract", label, got, set.Values)
				}
			}
		})
	}
}

func TestOlderCollectiveSetsAreUnchanged(t *testing.T) {
	f := loadCollectiveSettingsFixture(t)
	for _, set := range f.UnchangedSets {
		t.Run(set.Name, func(t *testing.T) {
			want := map[string]bool{}
			for _, v := range set.Values {
				want[v] = true
			}
			for label, got := range map[string][]string{
				"Go":                        goCollectiveSet(t, set.Name),
				"Types OpenAPI enum":        typesSpecEnum(t, set.Name),
				"TypeScript " + set.AllName: generatedTypeScriptArray(t, set.Name, set.AllName),
			} {
				have := map[string]bool{}
				for _, v := range got {
					have[v] = true
				}
				if !reflect.DeepEqual(have, want) || len(got) != len(set.Values) {
					t.Errorf("%s %s = %v, want exactly %v; an older collective set never gains or loses a value", label, set.Name, got, set.Values)
				}
			}
		})
	}
}

func TestCollectiveSettingConstructorsRefuseUnknownValues(t *testing.T) {
	f := loadCollectiveSettingsFixture(t)
	for _, c := range f.ConstructorCases {
		t.Run(c.Name, func(t *testing.T) {
			var got string
			var err error
			switch c.Set {
			case "VillageCollectiveJoinPolicy":
				var p schema.VillageCollectiveJoinPolicy
				p, err = schema.NewVillageCollectiveJoinPolicy(c.Raw)
				got = string(p)
				if err == nil && !p.IsValid() {
					t.Fatalf("constructor returned %q that IsValid refuses", p)
				}
			case "VillageCollectiveReviewPolicy":
				var p schema.VillageCollectiveReviewPolicy
				p, err = schema.NewVillageCollectiveReviewPolicy(c.Raw)
				got = string(p)
				if err == nil && !p.IsValid() {
					t.Fatalf("constructor returned %q that IsValid refuses", p)
				}
			default:
				t.Fatalf("case names unknown set %q", c.Set)
			}
			if (err == nil) != c.Valid {
				t.Fatalf("New%s(%q) error = %v, want valid=%v", c.Set, c.Raw, err, c.Valid)
			}
			if c.Valid && got != c.Raw {
				t.Fatalf("New%s(%q) = %q", c.Set, c.Raw, got)
			}
			if !c.Valid {
				if got != "" {
					t.Fatalf("New%s(%q) returned %q with its error", c.Set, c.Raw, got)
				}
				if !strings.Contains(err.Error(), fmt.Sprintf("%q", c.Raw)) || !strings.Contains(err.Error(), "send one of") {
					t.Fatalf("New%s(%q) error is not actionable: %v", c.Set, c.Raw, err)
				}
			}
		})
	}
}

func TestCollectiveObservationRecordDoesNotCarryTheNewSettings(t *testing.T) {
	f := loadCollectiveSettingsFixture(t)
	var got []string
	typ := reflect.TypeOf(schema.CollectiveObservation{})
	for i := 0; i < typ.NumField(); i++ {
		got = append(got, strings.Split(typ.Field(i).Tag.Get("json"), ",")[0])
	}
	if !reflect.DeepEqual(got, f.ObservationRecordFields) {
		t.Fatalf("CollectiveObservation fields = %v, want exactly %v; the observation record carries only the old acceptance value", got, f.ObservationRecordFields)
	}
}

func TestVillageCollectivePoliciesForAcceptanceModeMatchesTheLegacyTable(t *testing.T) {
	f := loadCollectiveSettingsFixture(t)
	if len(f.LegacyRows) != len(schema.AllVillageCollectiveAcceptanceModes) {
		t.Fatalf("legacy table has %d rows for %d acceptance modes; the mapping must be total", len(f.LegacyRows), len(schema.AllVillageCollectiveAcceptanceModes))
	}
	for _, row := range f.LegacyRows {
		join, review, err := schema.VillageCollectivePoliciesForAcceptanceMode(schema.VillageCollectiveAcceptanceMode(row.AcceptanceMode))
		if err != nil {
			t.Fatalf("%s: %v", row.AcceptanceMode, err)
		}
		if string(join) != row.JoinPolicy || string(review) != row.ReviewPolicy {
			t.Errorf("%s maps to (%s, %s), want (%s, %s)", row.AcceptanceMode, join, review, row.JoinPolicy, row.ReviewPolicy)
		}
		back, err := schema.VillageCollectiveAcceptanceModeForPolicies(join, review)
		if err != nil || string(back) != row.AcceptanceMode {
			t.Errorf("round trip of %s gives %q (error %v); a legacy pair must map back exactly", row.AcceptanceMode, back, err)
		}
	}
}

func TestVillageCollectiveAcceptanceModeForPoliciesMatchesThePairTable(t *testing.T) {
	f := loadCollectiveSettingsFixture(t)
	want := map[[2]string]string{}
	for _, row := range f.PairTable {
		want[[2]string{row.JoinPolicy, row.ReviewPolicy}] = row.AcceptanceMode
	}
	covered := 0
	for _, join := range schema.AllVillageCollectiveJoinPolicies {
		for _, review := range schema.AllVillageCollectiveReviewPolicies {
			expected, ok := want[[2]string{string(join), string(review)}]
			if !ok {
				t.Errorf("pair (%s, %s) is missing from the pair table; the table must cover every pair", join, review)
				continue
			}
			covered++
			got, err := schema.VillageCollectiveAcceptanceModeForPolicies(join, review)
			if err != nil || string(got) != expected {
				t.Errorf("(%s, %s) maps to %q (error %v), want %q", join, review, got, err, expected)
			}
		}
	}
	if covered != len(f.PairTable) {
		t.Errorf("pair table has %d rows, the closed sets make %d pairs; remove the extra rows", len(f.PairTable), covered)
	}
}

func TestVillageCollectiveSettingsMappingsRefuseUnknownInputs(t *testing.T) {
	f := loadCollectiveSettingsFixture(t)
	for _, refusal := range f.MappingRefusals {
		t.Run(refusal.Name, func(t *testing.T) {
			var err error
			if refusal.AcceptanceMode != nil {
				_, _, err = schema.VillageCollectivePoliciesForAcceptanceMode(schema.VillageCollectiveAcceptanceMode(*refusal.AcceptanceMode))
			} else {
				_, err = schema.VillageCollectiveAcceptanceModeForPolicies(schema.VillageCollectiveJoinPolicy(refusal.JoinPolicy), schema.VillageCollectiveReviewPolicy(refusal.ReviewPolicy))
			}
			if err == nil || !strings.Contains(err.Error(), refusal.ErrorContains) {
				t.Fatalf("error = %v, want one that contains %q", err, refusal.ErrorContains)
			}
		})
	}
}

// TestGeneratedTypeScriptCollectiveSettingsTableMatchesGo reads the table the
// TypeScript package ships and checks each row against the Go mapping.
func TestGeneratedTypeScriptCollectiveSettingsTableMatchesGo(t *testing.T) {
	source, err := os.ReadFile("typescript/src/internal/generated/collective-settings.gen.ts")
	if err != nil {
		t.Fatalf("read generated TypeScript collective settings: %v; run make schema", err)
	}
	match := regexp.MustCompile(`(?s)const VillageCollectivePolicyTable = /\*#__PURE__\*/ Object\.freeze\((\[\n.*?\n\])\.map`).FindSubmatch(source)
	if match == nil {
		t.Fatal("generated TypeScript declares no VillageCollectivePolicyTable; run make schema")
	}
	var rows []collectiveSettingsRow
	if err := json.Unmarshal(match[1], &rows); err != nil {
		t.Fatalf("VillageCollectivePolicyTable does not decode: %v", err)
	}
	if len(rows) != len(schema.AllVillageCollectiveJoinPolicies)*len(schema.AllVillageCollectiveReviewPolicies) {
		t.Fatalf("TypeScript table has %d rows, want one per pair", len(rows))
	}
	for _, row := range rows {
		got, err := schema.VillageCollectiveAcceptanceModeForPolicies(schema.VillageCollectiveJoinPolicy(row.JoinPolicy), schema.VillageCollectiveReviewPolicy(row.ReviewPolicy))
		if err != nil || string(got) != row.AcceptanceMode {
			t.Errorf("TypeScript row (%s, %s) -> %s, Go gives %q (error %v)", row.JoinPolicy, row.ReviewPolicy, row.AcceptanceMode, got, err)
		}
	}
}
