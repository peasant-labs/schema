package schema_test

import (
	_ "embed"
	"encoding/json"
	"slices"
	"strings"
	"testing"

	"github.com/peasant-labs/schema"
	"gopkg.in/yaml.v3"
)

//go:embed testdata/published_images.yaml
var publishedImagesYAML []byte

// TestPublishedImages reads each published image as a receiver does, alone and
// inside a transcript.
func TestPublishedImages(t *testing.T) {
	var fixture struct {
		RequiredNames []string `yaml:"required_names"`
		Cases         []struct {
			Name          string `yaml:"name"`
			Image         string `yaml:"image"`
			ErrorContains string `yaml:"errorContains"`
		} `yaml:"cases"`
	}
	if err := yaml.Unmarshal(publishedImagesYAML, &fixture); err != nil {
		t.Fatal(err)
	}
	var names []string
	for _, c := range fixture.Cases {
		names = append(names, c.Name)
		t.Run(c.Name, func(t *testing.T) {
			var part schema.ImagePart
			if err := json.Unmarshal([]byte(c.Image), &part); err != nil {
				t.Fatal(err)
			}
			file, err := schema.PublishedImageFile(part)
			if c.ErrorContains != "" {
				if err == nil || !strings.Contains(err.Error(), c.ErrorContains) {
					t.Fatalf("PublishedImageFile error = %v, want one that contains %q", err, c.ErrorContains)
				}
			} else if err != nil {
				t.Fatal(err)
			}
			turns := []schema.TurnDetail{{ContentParts: []schema.TurnContentPart{{Type: schema.TurnPartTypeText, Text: "look"}, {Type: schema.TurnPartTypeImage, Image: &part}}}}
			for place, detail := range map[string]schema.SessionDetailPayload{
				"turns":          {Turns: turns},
				"earlierHistory": {EarlierHistory: []schema.EarlierHistorySection{{Turns: turns}}},
			} {
				// An image that was left out is no file to read, and no error.
				if got := schema.ValidatePublishedImages(detail); (got == nil) != (err == nil || part.OmittedReason != "") {
					t.Errorf("ValidatePublishedImages with the image in %s = %v, want the answer for the image alone, %v", place, got, err)
				}
			}
			if err != nil {
				return
			}
			built, err := schema.NewPublishedImagePart(file)
			if err != nil || built != part {
				t.Errorf("NewPublishedImagePart(the file) = %+v, %v; want the part itself", built, err)
			}
			served := schema.ServedImagePart(part)
			if err := schema.ValidateImagePart(schema.ImagePartModeLocal, served); err != nil || served.Data != "" {
				t.Errorf("a reader gets %+v, which it cannot draw as a local image: %v", served, err)
			}
		})
	}
	for _, required := range fixture.RequiredNames {
		if !slices.Contains(names, required) {
			t.Errorf("the fixture lost its case %q", required)
		}
	}
}
