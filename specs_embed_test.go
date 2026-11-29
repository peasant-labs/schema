package schema

import (
	"bytes"
	_ "embed"
	"fmt"
	"go/parser"
	"go/token"
	"io/fs"
	"os"
	"path"
	"path/filepath"
	"strconv"
	"strings"
	"testing"
	"unicode"

	"github.com/peasant-labs/schema/testcase"
	caseassert "github.com/peasant-labs/schema/testcase/assert"
)

//go:embed testdata/embed_guard.yaml
var embedGuardCases []byte

//go:embed testdata/embed_guard_manifest.yaml
var embedGuardManifest []byte

type embedGuardInput struct {
	Pattern      string `yaml:"pattern"`
	AllowPattern string `yaml:"allow_pattern,omitempty"`
}

type embedGuardExpected struct {
	Allowed bool `yaml:"allowed"`
}

func expectedServedSpecPaths() map[string]bool {
	return map[string]bool{
		"generated/village-api-" + VillageAPIVersion + ".json":                    true,
		"generated/publish-request-" + VillageAPIVersion + ".schema.json":         true,
		"generated/annotation-push-request-" + VillageAPIVersion + ".schema.json": true,
		"generated/segmented-read-" + SegmentedReadSpecVersion + ".json":          true,
		"generated/segmented-read-" + SegmentedReadMinVersion + ".json":           true,
	}
}

func TestServedSpecsSetMatchesVersionConstants(t *testing.T) {
	required := expectedServedSpecPaths()
	for name := range required {
		got, ok := servedSpecs[name]
		if !ok {
			t.Errorf("servedSpecs is missing required served file %q", name)
			continue
		}
		if len(got) == 0 {
			t.Errorf("servedSpecs[%q] is empty", name)
			continue
		}
		want, err := os.ReadFile(name)
		if err != nil {
			t.Errorf("read %q on disk: %v", name, err)
			continue
		}
		if !bytes.Equal(got, want) {
			t.Errorf("servedSpecs[%q] differs from %s on disk", name, name)
		}
	}
	for name := range servedSpecs {
		if !required[name] {
			t.Errorf("servedSpecs contains unexpected non-served file %q", name)
		}
	}
}

func validateGeneratedEmbedPattern(pattern string, allowed map[string]bool) error {
	trimmed := strings.TrimPrefix(pattern, "all:")
	cleaned := path.Clean(trimmed)
	if strings.ContainsAny(cleaned, "*?[") {
		if cleaned == "*" || strings.HasPrefix(cleaned, "generated") {
			return fmt.Errorf("glob embed %q touches generated/", pattern)
		}
		return nil
	}
	if cleaned == "generated" {
		return fmt.Errorf("directory embed %q of generated/ is forbidden", pattern)
	}
	if strings.HasPrefix(cleaned, "generated/") && !allowed[cleaned] {
		return fmt.Errorf("embed %q under generated/ is not in the served set", pattern)
	}
	return nil
}

func splitEmbedPatterns(directive string) ([]string, error) {
	rest := strings.TrimSpace(strings.TrimPrefix(directive, "//go:embed"))
	var patterns []string
	for len(rest) > 0 {
		if rest[0] == '"' || rest[0] == '`' {
			quote := rest[0]
			end := 1
			for end < len(rest) {
				if quote == '"' && rest[end] == '\\' {
					end += 2
					continue
				}
				if rest[end] == quote {
					end++
					break
				}
				end++
			}
			unquoted, err := strconv.Unquote(rest[:end])
			if err != nil {
				return nil, err
			}
			patterns = append(patterns, unquoted)
			rest = strings.TrimLeftFunc(rest[end:], unicode.IsSpace)
			continue
		}
		idx := strings.IndexFunc(rest, unicode.IsSpace)
		if idx < 0 {
			patterns = append(patterns, rest)
			break
		}
		patterns = append(patterns, rest[:idx])
		rest = strings.TrimLeftFunc(rest[idx:], unicode.IsSpace)
	}
	return patterns, nil
}

func TestEmbedGuardCorpus(t *testing.T) {
	corpus, err := testcase.LoadCorpus[embedGuardInput, embedGuardExpected](embedGuardCases)
	if err != nil {
		t.Fatal(err)
	}
	caseassert.RequireValid(t, corpus)
	names := make([]string, 0, len(corpus.Cases))
	for _, c := range corpus.Cases {
		names = append(names, c.Name)
	}
	caseassert.RequireManifestNames(t, "embed guard", embedGuardManifest, names)

	for _, c := range corpus.Cases {
		t.Run(c.Name, func(t *testing.T) {
			allowed := map[string]bool{}
			if c.Input.AllowPattern != "" {
				allowed[c.Input.AllowPattern] = true
			}
			err := validateGeneratedEmbedPattern(c.Input.Pattern, allowed)
			if got := (err == nil); got != c.Expected.Allowed {
				t.Fatalf("validateGeneratedEmbedPattern(%q) allowed=%v (err=%v), want %v", c.Input.Pattern, got, err, c.Expected.Allowed)
			}
		})
	}
}

var embedGuardSkipDirs = map[string]bool{
	".git":         true,
	"node_modules": true,
	"testdata":     true, // unstring-allow: go-data-path-literal — directory name skipped during AST embed scan
	"generated":    true,
	"docs":         true,
}

func TestNoDirectoryOrGlobEmbedOfGenerated(t *testing.T) {
	allowed := expectedServedSpecPaths()
	allowed["generated/"+legacyPublishRequestSchemaURL] = true

	fset := token.NewFileSet()
	err := filepath.WalkDir(".", func(filePath string, d fs.DirEntry, walkErr error) error {
		if walkErr != nil {
			return walkErr
		}
		if d.IsDir() {
			if embedGuardSkipDirs[d.Name()] {
				return filepath.SkipDir
			}
			return nil
		}
		if !strings.HasSuffix(filePath, ".go") || strings.HasSuffix(filePath, "_test.go") {
			return nil
		}
		file, err := parser.ParseFile(fset, filePath, nil, parser.ParseComments)
		if err != nil {
			return fmt.Errorf("parse %s: %w", filePath, err)
		}
		for _, group := range file.Comments {
			for _, comment := range group.List {
				if !strings.HasPrefix(comment.Text, "//go:embed") {
					continue
				}
				patterns, err := splitEmbedPatterns(comment.Text)
				if err != nil {
					t.Errorf("%s: parse %q: %v", filePath, comment.Text, err)
					continue
				}
				for _, pattern := range patterns {
					if err := validateGeneratedEmbedPattern(pattern, allowed); err != nil {
						t.Errorf("%s: %v", filePath, err)
					}
				}
			}
		}
		return nil
	})
	if err != nil {
		t.Fatal(err)
	}
}
