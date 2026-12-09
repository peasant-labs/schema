package schema_test

import (
	_ "embed"
	"encoding/json"
	"strings"
	"testing"

	schema "github.com/peasant-labs/schema"
	"github.com/peasant-labs/schema/testcase"
	assertcase "github.com/peasant-labs/schema/testcase/assert"
	"gopkg.in/yaml.v3"
)

//go:embed testdata/pull/annotation_identity_revision.yaml
var annotationIdentityRevisionFixtureYAML []byte

type annotationIdentityRevisionInput struct {
	Revision *int64 `yaml:"revision"`
}

type annotationIdentityRevisionExpected struct {
	Valid   bool   `yaml:"valid"`
	Present bool   `yaml:"present"`
	Value   *int64 `yaml:"value"`
}

type annotationIdentityRevisionFixtures struct {
	ExactFields map[string]struct {
		Required []string `yaml:"required"`
		Optional []string `yaml:"optional"`
	} `yaml:"exact_fields"`
	Revisions     testcase.Corpus[annotationIdentityRevisionInput, annotationIdentityRevisionExpected] `yaml:"revisions"`
	RequiredNames struct {
		Revisions []string `yaml:"revisions"`
	} `yaml:"required_names"`
}

func loadAnnotationIdentityRevisionFixtures(t *testing.T) annotationIdentityRevisionFixtures {
	t.Helper()
	var f annotationIdentityRevisionFixtures
	if err := yaml.Unmarshal(annotationIdentityRevisionFixtureYAML, &f); err != nil {
		t.Fatalf("load annotation identity revision fixtures: %v", err)
	}
	assertcase.RequireMin(t, f.Revisions, 4)
	assertcase.RequireValid(t, f.Revisions)
	assertSameStrings(t, "annotation identity revision case names", f.RequiredNames.Revisions, mapKeys(namesOf(f.Revisions)))
	if _, ok := f.ExactFields["PullTranscriptInfo"]; !ok {
		t.Fatal("the fixture pins no exact fields for PullTranscriptInfo")
	}
	return f
}

func TestPullTranscriptInfoAnnotationIdentityRevision(t *testing.T) {
	f := loadAnnotationIdentityRevisionFixtures(t)
	for _, c := range f.Revisions.Cases {
		t.Run(c.Name, func(t *testing.T) {
			if (c.Classification == testcase.MustPass) != c.Expected.Valid {
				t.Fatalf("classification %q disagrees with valid=%v", c.Classification, c.Expected.Valid)
			}
			info := schema.PullTranscriptInfo{
				TranscriptID:               schema.TranscriptID(testValidTranscriptUUID),
				Owner:                      schema.AnonymousVillageOwner(),
				Visibility:                 schema.VisibilityGroup,
				AnnotationIdentityRevision: c.Input.Revision,
			}
			err := info.Validate()
			if listErr := (schema.PullListResponse{Transcripts: []schema.PullTranscriptInfo{info}}).Validate(); (listErr == nil) != (err == nil) {
				t.Fatalf("list validation %v disagrees with row validation %v", listErr, err)
			}
			if (err == nil) != c.Expected.Valid {
				t.Fatalf("valid=%v error=%v", err == nil, err)
			}
			if err != nil && !strings.Contains(err.Error(), "annotationIdentityRevision") {
				t.Fatalf("error does not name annotationIdentityRevision: %v", err)
			}
			data, marshalErr := json.Marshal(info)
			if marshalErr != nil {
				t.Fatalf("marshal: %v", marshalErr)
			}
			var object map[string]any
			if err := json.Unmarshal(data, &object); err != nil {
				t.Fatalf("decode marshaled row: %v", err)
			}
			_, present := object["annotationIdentityRevision"]
			if present != c.Expected.Present {
				t.Fatalf("present=%v, want %v, in %s", present, c.Expected.Present, data)
			}
			var decoded schema.PullTranscriptInfo
			if err := json.Unmarshal(data, &decoded); err != nil {
				t.Fatalf("unmarshal: %v", err)
			}
			if !c.Expected.Present {
				if decoded.AnnotationIdentityRevision != nil {
					t.Fatalf("an absent revision decoded to %d, want nil", *decoded.AnnotationIdentityRevision)
				}
				return
			}
			if decoded.AnnotationIdentityRevision == nil || *decoded.AnnotationIdentityRevision != *c.Expected.Value {
				t.Fatalf("decoded revision %v, want %d", decoded.AnnotationIdentityRevision, *c.Expected.Value)
			}
		})
	}
}

// TestPullTranscriptInfoExactFields pins the row's JSON property set: the
// required fields are always sent, and the optional fields only when set,
// annotationIdentityRevision among them.
func TestPullTranscriptInfoExactFields(t *testing.T) {
	f := loadAnnotationIdentityRevisionFixtures(t)
	fields := f.ExactFields["PullTranscriptInfo"]
	project := "project"
	revision := int64(0)
	full := schema.PullTranscriptInfo{
		TranscriptID:               schema.TranscriptID(testValidTranscriptUUID),
		LocalID:                    "ses_local123",
		Owner:                      schema.NewVillagePublicProfile(testOwnerID, testOwnerName, nil, nil),
		Title:                      "title",
		Harness:                    schema.HarnessClaudeCode,
		ProjectName:                &project,
		Visibility:                 schema.VisibilityGroup,
		License:                    schema.LicenseCC0,
		ContentHash:                "deadbeef",
		ContractVersion:            "0.1.0",
		PublishedAt:                1,
		UpdatedAt:                  1,
		AnnotationCount:            1,
		AnnotationIdentityRevision: &revision,
	}
	minimal := schema.PullTranscriptInfo{
		TranscriptID: schema.TranscriptID(testValidTranscriptUUID),
		Owner:        schema.AnonymousVillageOwner(),
		Visibility:   schema.VisibilityPrivate,
	}
	if err := full.Validate(); err != nil {
		t.Fatalf("the full row fails its own validation: %v", err)
	}
	if err := minimal.Validate(); err != nil {
		t.Fatalf("the minimal row fails its own validation: %v", err)
	}
	var fullKeys, minimalKeys map[string]any
	if err := json.Unmarshal(mustJSON(t, full), &fullKeys); err != nil {
		t.Fatal(err)
	}
	if err := json.Unmarshal(mustJSON(t, minimal), &minimalKeys); err != nil {
		t.Fatal(err)
	}
	assertSameStrings(t, "PullTranscriptInfo fields always sent", fields.Required, mapKeysAny(minimalKeys))
	assertSameStrings(t, "PullTranscriptInfo fields when set", append(append([]string{}, fields.Required...), fields.Optional...), mapKeysAny(fullKeys))
}

// TestLegacyPullDropsAnnotationIdentityRevision requires the frozen 0.2.0
// envelope to keep dropping the revision the current envelope serves.
func TestLegacyPullDropsAnnotationIdentityRevision(t *testing.T) {
	revision := int64(3)
	info := schema.PullTranscriptInfo{
		TranscriptID:               schema.TranscriptID(testValidTranscriptUUID),
		Owner:                      schema.AnonymousVillageOwner(),
		Visibility:                 schema.VisibilityGroup,
		AnnotationIdentityRevision: &revision,
	}
	legacy := schema.LegacyPullTranscriptInfoFrom(info)
	if err := legacy.Validate(); err != nil {
		t.Fatalf("the legacy row fails its own validation: %v", err)
	}
	data := mustJSON(t, legacy)
	var object map[string]any
	if err := json.Unmarshal(data, &object); err != nil {
		t.Fatal(err)
	}
	if _, present := object["annotationIdentityRevision"]; present {
		t.Fatalf("the legacy envelope carries annotationIdentityRevision: %s", data)
	}
}
