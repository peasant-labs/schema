package schema_test

import (
	_ "embed"
	"net/url"
	"strings"
	"testing"

	schema "github.com/peasant-labs/schema"
	"github.com/peasant-labs/schema/testcase"
	assertcase "github.com/peasant-labs/schema/testcase/assert"
)

//go:embed testdata/offset_page_queries.yaml
var offsetPageQueriesYAML []byte

//go:embed testdata/offset_page_queries_manifest.yaml
var offsetPageQueriesManifestYAML []byte

// offsetPageQueryInput is a query string. PresentWithoutValue names
// parameters set to an empty value list after parsing, a shape only a
// hand-built url.Values can carry.
type offsetPageQueryInput struct {
	Query               string   `yaml:"query"`
	PresentWithoutValue []string `yaml:"present_without_value"`
}

type offsetPageQueryExpected struct {
	Valid         bool   `yaml:"valid"`
	ErrorContains string `yaml:"error_contains"`
	Page          int    `yaml:"page"`
	PerPage       int    `yaml:"per_page"`
}

func TestOffsetPageQueries(t *testing.T) {
	corpus, err := testcase.LoadCorpus[offsetPageQueryInput, offsetPageQueryExpected](offsetPageQueriesYAML)
	if err != nil {
		t.Fatal(err)
	}
	assertcase.RequireMin(t, corpus, 1)
	assertcase.RequireValid(t, corpus)
	names := make([]string, len(corpus.Cases))
	for i, c := range corpus.Cases {
		names[i] = c.Name
	}
	assertcase.RequireManifestNames(t, "offset page query", offsetPageQueriesManifestYAML, names)
	for _, c := range corpus.Cases {
		t.Run(c.Name, func(t *testing.T) {
			if (c.Classification == testcase.MustPass) != c.Expected.Valid {
				t.Fatalf("classification %s disagrees with valid=%v", c.Classification, c.Expected.Valid)
			}
			values, err := url.ParseQuery(c.Input.Query)
			if err != nil {
				t.Fatal(err)
			}
			for _, name := range c.Input.PresentWithoutValue {
				values[name] = []string{}
			}
			q, err := schema.ParseOffsetPageQuery(values)
			if (err == nil) != c.Expected.Valid {
				t.Fatalf("valid=%v, want %v: %v", err == nil, c.Expected.Valid, err)
			}
			if !c.Expected.Valid {
				if c.Expected.ErrorContains == "" || !strings.Contains(err.Error(), c.Expected.ErrorContains) {
					t.Fatalf("error %v does not mention %q", err, c.Expected.ErrorContains)
				}
				return
			}
			size, err := q.EffectivePageSize()
			if err != nil {
				t.Fatalf("effective perPage: %v", err)
			}
			if q.EffectivePage() != c.Expected.Page || int(size) != c.Expected.PerPage {
				t.Fatalf("page=%d perPage=%d, want page=%d perPage=%d", q.EffectivePage(), size, c.Expected.Page, c.Expected.PerPage)
			}
		})
	}
}
