package schema_test

import (
	"bytes"
	_ "embed"
	"encoding/json"
	"io"
	"reflect"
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
	decoder := yaml.NewDecoder(bytes.NewReader(annotationIdentityRevisionFixtureYAML))
	decoder.KnownFields(true)
	if err := decoder.Decode(&f); err != nil {
		t.Fatalf("load annotation identity revision fixtures: %v", err)
	}
	var trailing any
	if err := decoder.Decode(&trailing); err != io.EOF {
		if err != nil {
			t.Fatalf("load annotation identity revision fixtures: %v", err)
		}
		t.Fatal("load annotation identity revision fixtures: multiple YAML documents are not allowed")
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
			if err != nil && (!strings.Contains(err.Error(), "annotationIdentityRevision") || !strings.Contains(err.Error(), "negative")) {
				t.Fatalf("error does not name annotationIdentityRevision as negative: %v", err)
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
			if c.Expected.Value == nil {
				t.Fatal("fixture case pairs present true with a null value; give the case the served number")
			}
			if decoded.AnnotationIdentityRevision == nil {
				t.Fatalf("decoded revision nil, want %d", *c.Expected.Value)
			}
			if *decoded.AnnotationIdentityRevision != *c.Expected.Value {
				t.Fatalf("decoded revision %d, want %d", *decoded.AnnotationIdentityRevision, *c.Expected.Value)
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

	// Reflect over the struct so a future field cannot slip past the pin:
	// every json field name must be classified by the fixture, required
	// exactly when its tag carries no omitempty, optional exactly when it does.
	typ := reflect.TypeOf(schema.PullTranscriptInfo{})
	var structRequired, structOptional []string
	for i := 0; i < typ.NumField(); i++ {
		field := typ.Field(i)
		tag := field.Tag.Get("json")
		if tag == "" || tag == "-" {
			t.Fatalf("PullTranscriptInfo field %s carries no json name to pin", field.Name)
		}
		parts := strings.Split(tag, ",")
		name := parts[0]
		if name == "" {
			name = field.Name
		}
		omitempty := false
		for _, opt := range parts[1:] {
			if opt == "omitempty" {
				omitempty = true
			}
		}
		if omitempty {
			structOptional = append(structOptional, name)
		} else {
			structRequired = append(structRequired, name)
		}
	}
	assertSameStrings(t, "PullTranscriptInfo struct json fields without omitempty", fields.Required, structRequired)
	assertSameStrings(t, "PullTranscriptInfo struct json fields with omitempty", fields.Optional, structOptional)
	assertSameStrings(t, "PullTranscriptInfo struct json fields, every field classified", append(append([]string{}, fields.Required...), fields.Optional...), append(append([]string{}, structRequired...), structOptional...))
}

// TestPullTranscriptInfoExplicitNullRevisionDecodesToNil pins the Go-side
// read of an explicit JSON null: encoding/json decodes it to a nil pointer,
// indistinguishable from an omitted field, and Validate accepts it. The
// generated schema no longer permits null on the wire (nullable false);
// this pins only the Go decode behavior for bytes already in hand.
func TestPullTranscriptInfoExplicitNullRevisionDecodesToNil(t *testing.T) {
	raw := []byte(`{"transcriptId":"99d59925-36bc-424c-a789-8be54d9702ba","owner":{"kind":"anonymous"},"visibility":"group","publishedAt":1,"updatedAt":1,"annotationCount":0,"annotationIdentityRevision":null}`)
	var info schema.PullTranscriptInfo
	if err := json.Unmarshal(raw, &info); err != nil {
		t.Fatalf("unmarshal explicit-null revision: %v", err)
	}
	if info.AnnotationIdentityRevision != nil {
		t.Fatalf("an explicit null decoded to %d, want nil", *info.AnnotationIdentityRevision)
	}
	if err := info.Validate(); err != nil {
		t.Fatalf("an explicit-null revision is refused Go-side: %v", err)
	}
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
