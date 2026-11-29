package schema_test

import (
	"fmt"
	"os"
	"path/filepath"
	"regexp"
	"strings"
	"testing"
)

// localReplacePattern matches a go.mod `replace` directive whose target is a
// LOCAL filesystem path (starts with ./ or ../). These are the only replaces
// that fold first-party source into the module graph.
var localReplacePattern = regexp.MustCompile(`=>\s*\.\.?/`)

// TestVendorHashStableOnFirstPartyEdit guards one of the two ways a
// first-party edit can drift the Nix buildGoModule vendorHash: a local-path
// `replace` in go.mod (`=> ./...` or `=> ../...`) folds first-party source into
// the vendored module graph, so every edit to it re-hashes the vendor. Peasant
// hit exactly this (#119). This leaf module has no such replace; the test fails
// if go.mod ever grows one. TestFlakeVendorsTheWholeModuleGraph guards the
// other way. Hermetic: no Nix needed.
func TestVendorHashStableOnFirstPartyEdit(t *testing.T) {
	root := moduleRoot(t)
	data, err := os.ReadFile(filepath.Join(root, "go.mod"))
	if err != nil {
		t.Fatalf("read go.mod: %v", err)
	}

	for i, line := range strings.Split(string(data), "\n") {
		// Ignore comments.
		code := line
		if idx := strings.Index(code, "//"); idx >= 0 {
			code = code[:idx]
		}
		if !strings.Contains(code, "replace") && !strings.Contains(code, "=>") {
			continue
		}
		if localReplacePattern.MatchString(code) {
			t.Errorf(
				"go.mod:%d has a LOCAL-path replace directive: %q\n"+
					"  what: a `replace => ./...`/`../...` folds first-party source into the Nix vendor graph.\n"+
					"  why:  that is the #119 pathology — every first-party edit would then drift the flake vendorHash.\n"+
					"  fix:  remove the local replace; this leaf module must depend on published versions only.",
				i+1, strings.TrimSpace(line))
		}
	}
}

// TestFlakeVendorsTheWholeModuleGraph guards the other way a first-party edit
// can drift the vendorHash. Without proxyVendor, buildGoModule runs
// `go mod vendor`, which copies only the packages first-party code imports, so
// a new import of a package from an already-required module changes the hash
// with no go.mod or go.sum change. proxyVendor vendors the whole go.mod/go.sum
// graph instead. The check reads the package derivation (the one built from
// this repository's source), with Nix comments removed, so a setting on another
// derivation or inside a comment does not satisfy it.
func TestFlakeVendorsTheWholeModuleGraph(t *testing.T) {
	data, err := os.ReadFile(filepath.Join(moduleRoot(t), "flake.nix"))
	if err != nil {
		t.Fatalf("read flake.nix: %v", err)
	}
	block, err := nixAttrSetBody(stripNixComments(string(data)), "package = pkgs.buildGoModule {")
	if err != nil {
		t.Fatalf("flake.nix: %v", err)
	}
	set := regexp.MustCompile(`(?m)^\s*proxyVendor\s*=\s*(true|false)\s*;`).FindAllStringSubmatch(block, -1)
	if len(set) != 1 || set[0][1] != "true" {
		t.Errorf("the flake's package derivation sets proxyVendor %v times, last %v; want exactly one proxyVendor = true;\n"+
			"  what: buildGoModule vendors with `go mod vendor`, which copies only imported packages.\n"+
			"  why:  a new first-party import then drifts vendorHash with no go.mod or go.sum change.\n"+
			"  fix:  set proxyVendor = true; on `package = pkgs.buildGoModule { ... }` and recompute vendorHash.", len(set), set)
	}
}

// stripNixComments removes `/* ... */` block comments and `#` line comments.
// The flake holds no string that contains either marker.
func stripNixComments(src string) string {
	src = regexp.MustCompile(`(?s)/\*.*?\*/`).ReplaceAllString(src, "")
	return regexp.MustCompile(`(?m)#.*$`).ReplaceAllString(src, "")
}

// nixAttrSetBody returns the text between the brace that ends opener and its
// matching closing brace.
func nixAttrSetBody(src, opener string) (string, error) {
	i := strings.Index(src, opener)
	if i < 0 {
		return "", fmt.Errorf("no %q", opener)
	}
	start := i + len(opener)
	depth := 1
	for j := start; j < len(src); j++ {
		switch src[j] {
		case '{':
			depth++
		case '}':
			depth--
			if depth == 0 {
				return src[start:j], nil
			}
		}
	}
	return "", fmt.Errorf("unbalanced braces after %q", opener)
}

// moduleRoot walks up from the test's working directory to the directory holding
// go.mod (the schema module root).
func moduleRoot(t *testing.T) string {
	t.Helper()
	dir, err := os.Getwd()
	if err != nil {
		t.Fatalf("getwd: %v", err)
	}
	for {
		if _, err := os.Stat(filepath.Join(dir, "go.mod")); err == nil {
			return dir
		}
		parent := filepath.Dir(dir)
		if parent == dir {
			t.Fatal("could not locate go.mod walking up from the test working directory")
		}
		dir = parent
	}
}
