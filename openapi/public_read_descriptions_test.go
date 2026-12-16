package openapi_test

import (
	"bytes"
	_ "embed"
	"encoding/json"
	"strings"
	"testing"

	specpkg "github.com/peasant-labs/schema/openapi"
	"gopkg.in/yaml.v3"
)

//go:embed testdata/public_read_descriptions.yaml
var publicReadDescriptionFixture []byte

type publicReadDescriptionCase struct {
	Name        string   `yaml:"name"`
	Document    string   `yaml:"document"`
	Kind        string   `yaml:"kind"`
	Component   string   `yaml:"component"`
	Property    string   `yaml:"property"`
	OperationID string   `yaml:"operation_id"`
	Anchors     []string `yaml:"anchors"`
}

// publicReadDocument is the part of a built document these cases read.
type publicReadDocument struct {
	// Paths keep raw members: a path item also holds a parameters array.
	Paths      map[string]map[string]json.RawMessage `json:"paths"`
	Components struct {
		Schemas map[string]struct {
			Description string `json:"description"`
			Properties  map[string]struct {
				Description string `json:"description"`
			} `json:"properties"`
		} `json:"schemas"`
	} `json:"components"`
}

func TestPublicReadDescriptions(t *testing.T) {
	var fx struct {
		RequiredNames []string                    `yaml:"required_names"`
		Cases         []publicReadDescriptionCase `yaml:"cases"`
	}
	decoder := yaml.NewDecoder(bytes.NewReader(publicReadDescriptionFixture))
	decoder.KnownFields(true)
	if err := decoder.Decode(&fx); err != nil {
		t.Fatalf("decode the embedded public-read description fixture: %v", err)
	}
	names := make([]string, 0, len(fx.Cases))
	for _, c := range fx.Cases {
		names = append(names, c.Name)
	}
	assertSameStringSet(t, "public-read description case names", names, fx.RequiredNames)
	builders := map[string]func() (any, error){
		"local":   func() (any, error) { return specpkg.BuildPeasantLocalAPISpec() },
		"village": func() (any, error) { return specpkg.BuildVillageAPISpec() },
		"types":   func() (any, error) { return specpkg.BuildTypesSpec() },
	}
	documents := map[string]publicReadDocument{}
	for name, build := range builders {
		spec, err := build()
		if err != nil {
			t.Fatalf("build %s document: %v", name, err)
		}
		raw, err := json.Marshal(spec)
		if err != nil {
			t.Fatal(err)
		}
		var document publicReadDocument
		if err := json.Unmarshal(raw, &document); err != nil {
			t.Fatalf("decode %s document: %v", name, err)
		}
		documents[name] = document
	}
	for _, c := range fx.Cases {
		t.Run(c.Name, func(t *testing.T) {
			document, ok := documents[c.Document]
			if !ok {
				t.Fatalf("case names unknown document %q", c.Document)
			}
			var text string
			switch c.Kind {
			case "property":
				text = document.Components.Schemas[c.Component].Properties[c.Property].Description
			case "component":
				text = document.Components.Schemas[c.Component].Description
			case "operation":
				for _, item := range document.Paths {
					for _, raw := range item {
						var operation struct {
							OperationID string `json:"operationId"`
							Description string `json:"description"`
						}
						if json.Unmarshal(raw, &operation) != nil {
							continue
						}
						if operation.OperationID == c.OperationID {
							text = operation.Description
						}
					}
				}
			default:
				t.Fatalf("case names unknown kind %q", c.Kind)
			}
			if text == "" {
				t.Fatalf("%s document has no description for %s", c.Document, c.Name)
			}
			for _, anchor := range c.Anchors {
				if !strings.Contains(text, anchor) {
					t.Errorf("description %q is missing %q", text, anchor)
				}
			}
		})
	}
}
