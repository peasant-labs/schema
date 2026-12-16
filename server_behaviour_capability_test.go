package schema_test

import (
	"bytes"
	_ "embed"
	"reflect"
	"slices"
	"strings"
	"testing"

	schema "github.com/peasant-labs/schema"
	"gopkg.in/yaml.v3"
)

//go:embed testdata/contract/server_behaviour_capabilities.yaml
var serverBehaviourFixtureYAML []byte

type serverBehaviourFixture struct {
	RequiredNames []string              `yaml:"required_names"`
	Cases         []serverBehaviourCase `yaml:"cases"`
}

type serverBehaviourCase struct {
	Name  string `yaml:"name"`
	Op    string `yaml:"op"`
	Input struct {
		Raw        string   `yaml:"raw"`
		Advertised []string `yaml:"advertised"`
		Content    []string `yaml:"content"`
		Behaviour  []string `yaml:"behaviour"`
	} `yaml:"input"`
	Expected struct {
		Valid         bool     `yaml:"valid"`
		Tokens        []string `yaml:"tokens"`
		ErrorContains string   `yaml:"error_contains"`
	} `yaml:"expected"`
}

func contentTokens(raw []string) []schema.ContentCapability {
	out := make([]schema.ContentCapability, 0, len(raw))
	for _, token := range raw {
		out = append(out, schema.ContentCapability(token))
	}
	return out
}

func tokenStrings[T ~string](values []T) []string {
	out := make([]string, 0, len(values))
	for _, value := range values {
		out = append(out, string(value))
	}
	return out
}

func TestServerBehaviourCapabilities(t *testing.T) {
	var f serverBehaviourFixture
	decoder := yaml.NewDecoder(bytes.NewReader(serverBehaviourFixtureYAML))
	decoder.KnownFields(true)
	if err := decoder.Decode(&f); err != nil {
		t.Fatalf("decode the embedded server behaviour fixture: %v", err)
	}
	names := make([]string, 0, len(f.Cases))
	for _, c := range f.Cases {
		names = append(names, c.Name)
	}
	// requireExactNames also refuses a case name that repeats.
	requireExactNames(t, f.RequiredNames, names)
	for _, c := range f.Cases {
		t.Run(c.Name, func(t *testing.T) {
			var got []string
			var err error
			switch c.Op {
			case "inventory":
				got = tokenStrings(schema.AllServerBehaviourCapabilities)
			case "disjoint":
				for _, token := range schema.AllServerBehaviourCapabilities {
					if slices.Contains(schema.AllContentCapabilities, schema.ContentCapability(token)) {
						t.Fatalf("token %s is in both sets; a behaviour token never enters the content inventory", token)
					}
				}
				return
			case "construct":
				var token schema.ServerBehaviourCapability
				token, err = schema.NewServerBehaviourCapability(c.Input.Raw)
				if err == nil {
					got = []string{token.String()}
				}
			case "behaviour_reader":
				got = tokenStrings(schema.KnownServerBehaviourCapabilities(contentTokens(c.Input.Advertised)))
			case "content_reader":
				got = tokenStrings(schema.KnownContentCapabilities(contentTokens(c.Input.Advertised)))
			case "advertise":
				behaviour := make([]schema.ServerBehaviourCapability, 0, len(c.Input.Behaviour))
				for _, token := range c.Input.Behaviour {
					behaviour = append(behaviour, schema.ServerBehaviourCapability(token))
				}
				var list []schema.ContentCapability
				list, err = schema.CapabilityAdvertisement(contentTokens(c.Input.Content), behaviour)
				got = tokenStrings(list)
				if err == nil {
					if verr := schema.ValidateCapabilityAdvertisements(list); verr != nil {
						t.Fatalf("a built list fails ValidateCapabilityAdvertisements: %v", verr)
					}
				}
			case "validate":
				err = schema.ValidateCapabilityAdvertisements(contentTokens(c.Input.Advertised))
			case "content_validate":
				err = schema.ValidateContentCapabilityAdvertisements(contentTokens(c.Input.Advertised))
			default:
				t.Fatalf("case names unknown op %q", c.Op)
			}
			if (err == nil) != c.Expected.Valid {
				t.Fatalf("error = %v, want valid=%v", err, c.Expected.Valid)
			}
			if err != nil {
				if !strings.Contains(err.Error(), c.Expected.ErrorContains) {
					t.Fatalf("error %q does not mention %q", err, c.Expected.ErrorContains)
				}
				return
			}
			if !reflect.DeepEqual(got, c.Expected.Tokens) && !(len(got) == 0 && len(c.Expected.Tokens) == 0) {
				t.Fatalf("got %v, want %v", got, c.Expected.Tokens)
			}
		})
	}
}
