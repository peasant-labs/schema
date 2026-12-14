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
		ConstructorCases []string `yaml:"constructor_cases"`
	} `yaml:"required_names"`
	OrderedSets             []collectiveSettingsSet  `yaml:"ordered_sets"`
	UnchangedSets           []collectiveSettingsSet  `yaml:"unchanged_sets"`
	ConstructorCases        []collectiveSettingsCase `yaml:"constructor_cases"`
	ObservationRecordFields []string                 `yaml:"observation_record_fields"`
}

type collectiveSettingsSet struct {
	Name    string   `yaml:"name"`
	AllName string   `yaml:"all_name"`
	Values  []string `yaml:"values"`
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
		t.Fatalf("decode testdata/village_collective_settings.yaml: %v", err)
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
			for label, got := range map[string][]string{"Go": goCollectiveSet(t, set.Name), "Types OpenAPI enum": typesSpecEnum(t, set.Name)} {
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
