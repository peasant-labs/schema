package schema_test

import (
	"bytes"
	"embed"
	"encoding/json"
	"io"
	"reflect"
	"slices"
	"strings"
	"testing"
	"time"

	schema "github.com/peasant-labs/schema"
	"gopkg.in/yaml.v3"
)

//go:embed testdata/contract/usage_metadata_raw.yaml
var usageMetadataFS embed.FS

type usageMetadataFixture struct {
	RequiredCaseNames []string `yaml:"requiredCaseNames"`
	Cases             []struct {
		Name           string `yaml:"name"`
		Operation      string `yaml:"operation"`
		Completeness   string `yaml:"completeness"`
		CostTotal      string `yaml:"costTotal"`
		ErrorContains  string `yaml:"errorContains"`
		Raw            string `yaml:"raw"`
		Accepted       bool   `yaml:"accepted"`
		DuplicateOwner bool   `yaml:"duplicateOwner"`
		WrongToolScope bool   `yaml:"wrongToolScope"`
		Tokens         struct {
			Input       *int64 `yaml:"input"`
			Output      *int64 `yaml:"output"`
			CacheRead   *int64 `yaml:"cacheRead"`
			CacheWrite  *int64 `yaml:"cacheWrite"`
			Reasoning   *int64 `yaml:"reasoning"`
			TotalTokens *int64 `yaml:"totalTokens"`
		} `yaml:"tokens"`
		Capabilities []schema.ContentCapability `yaml:"capabilities"`
	} `yaml:"cases"`
}

func TestUsageMetadataRawContract(t *testing.T) {
	raw, err := usageMetadataFS.ReadFile("testdata/contract/usage_metadata_raw.yaml")
	if err != nil {
		t.Fatal(err)
	}
	var f usageMetadataFixture
	var document yaml.Node
	if err := yaml.Unmarshal(raw, &document); err != nil {
		t.Fatal(err)
	}
	rejectDuplicateYAMLKeys(t, &document)
	decoder := yaml.NewDecoder(bytes.NewReader(raw))
	decoder.KnownFields(true)
	if err = decoder.Decode(&f); err != nil {
		t.Fatal(err)
	}
	var trailing any
	if err := decoder.Decode(&trailing); err != io.EOF {
		t.Fatalf("fixture must contain one YAML document: %v", err)
	}
	seen := map[string]bool{}
	for _, c := range f.Cases {
		c := c
		if c.Name == "" || seen[c.Name] {
			t.Fatalf("duplicate fixture case name %q", c.Name)
		}
		seen[c.Name] = true
		t.Run(c.Name, func(t *testing.T) {
			var got error
			switch c.Operation {
			case "usage":
				u := schema.UsageDetail{OwnerID: "owner", SourceEntryRef: "entry", Scope: schema.UsageScopeAssistant, Completeness: schema.UsageCompleteness(c.Completeness)}
				if c.Tokens.Input != nil || c.Tokens.Output != nil || c.Tokens.CacheRead != nil || c.Tokens.CacheWrite != nil || c.Tokens.Reasoning != nil || c.Tokens.TotalTokens != nil {
					u.Tokens = &schema.TokenUsageDetail{Input: c.Tokens.Input, Output: c.Tokens.Output, CacheRead: c.Tokens.CacheRead, CacheWrite: c.Tokens.CacheWrite, Reasoning: c.Tokens.Reasoning, TotalTokens: c.Tokens.TotalTokens}
				}
				if c.CostTotal != "" {
					v := schema.RecordedCostAmount(c.CostTotal)
					u.Cost = &schema.RecordedCostDetail{Total: &v, Source: schema.RecordedCostSourceHarnessEstimate}
				}
				got = schema.ValidateUsageDetail(u)
			case "raw":
				got = schema.ScanRawJSONDocument([]byte(c.Raw), schema.RawJSONPathPolicy{MaxDocumentBytes: 1024, MaxDocumentDepth: 8})
			case "metadataRaw":
				_, got = schema.DecodeNativeMetadataDataRaw([]byte(c.Raw))
			case "payload":
				u := schema.UsageDetail{OwnerID: "owner", SourceEntryRef: "entry", Scope: schema.UsageScopeAssistant, Completeness: schema.UsageUnknown}
				p := schema.SessionDetailPayload{Harness: schema.HarnessClaudeCode, Turns: []schema.TurnDetail{{Index: 1, Role: schema.RoleAssistant, SourceEntryRef: "entry", Usage: &u}}}
				if c.DuplicateOwner {
					p.Turns = append(p.Turns, schema.TurnDetail{Index: 2, Role: schema.RoleAssistant, SourceEntryRef: "entry", Usage: &u})
				}
				if c.WrongToolScope {
					p.Turns[0].Usage = nil
					p.Turns[0].ToolCalls = []schema.ToolCallDetail{{ID: "tool", Usage: &u}}
				}
				got = schema.ValidateSessionDetailPayload(p)
			case "metadataTarget":
				idx := 1
				records := []schema.NativeMetadataRecord{{ID: "metadata", Kind: schema.NativeMetadataPiToolResultDetails, Source: schema.NativeSourceRef{EntryRef: "result", SourceType: schema.NativeSourcePiMessage, MessageRole: schema.NativePiMessageRoleToolResult}, Attachment: &schema.NativeAttachmentRef{TurnIndex: &idx, ToolCallID: "missing"}, Data: json.RawMessage(`{}`)}}
				got = schema.ValidateNativeMetadataRecords(records, []schema.TurnDetail{{Index: 1, Role: schema.RoleAssistant, Timestamp: time.Unix(0, 0)}})
			case "capabilities":
				u := schema.UsageDetail{OwnerID: "owner", SourceEntryRef: "entry", Scope: schema.UsageScopeAssistant, Completeness: schema.UsageUnknown}
				p := schema.SessionDetailPayload{Turns: []schema.TurnDetail{{Index: 1, Role: schema.RoleAssistant, ObservedModel: "model", Usage: &u}}, NativeMetadata: []schema.NativeMetadataRecord{{ID: "metadata", Kind: schema.NativeMetadataPiCustomData, Source: schema.NativeSourceRef{EntryRef: "custom", SourceType: schema.NativeSourcePiCustom}, CustomType: "extension", Data: json.RawMessage(`{}`)}}}
				actual := schema.RequiredContentCapabilities(p)
				if strings.Join(stringSlice(actual), ",") != strings.Join(stringSlice(c.Capabilities), ",") {
					t.Fatalf("capabilities %v", actual)
				}
			default:
				t.Fatalf("unknown fixture operation %q", c.Operation)
			}
			if c.Accepted && (got != nil) {
				t.Fatalf("unexpected error: %v", got)
			}
			if !c.Accepted && (got == nil || !strings.Contains(got.Error(), c.ErrorContains)) {
				t.Fatalf("error %v, want %q", got, c.ErrorContains)
			}
		})
	}
	required := map[string]bool{}
	for _, name := range f.RequiredCaseNames {
		if name == "" || required[name] || !seen[name] {
			t.Fatalf("required case %q missing", name)
		}
		required[name] = true
	}
	if !reflect.DeepEqual(seen, required) {
		t.Fatal("required manifest must name every case exactly once")
	}
}
func stringSlice(v []schema.ContentCapability) []string {
	r := make([]string, len(v))
	for i := range v {
		r[i] = string(v[i])
	}
	return r
}

func TestClaudeCodeCompactionMetadataTypes(t *testing.T) {
	kind, err := schema.NewNativeMetadataKind("claude-code.compaction.details")
	if err != nil || kind != schema.NativeMetadataClaudeCodeCompactionDetails {
		t.Fatalf("NewNativeMetadataKind failed: kind=%q err=%v", kind, err)
	}
	sourceType, err := schema.NewNativeMetadataSourceType("claude-code.compaction")
	if err != nil || sourceType != schema.NativeSourceClaudeCodeCompaction {
		t.Fatalf("NewNativeMetadataSourceType failed: sourceType=%q err=%v", sourceType, err)
	}
	if len(schema.AllClaudeCodeCompactionTriggers) != 2 {
		t.Fatalf("AllClaudeCodeCompactionTriggers len = %d, want 2", len(schema.AllClaudeCodeCompactionTriggers))
	}
	for _, trigger := range schema.AllClaudeCodeCompactionTriggers {
		parsed, err := schema.NewClaudeCodeCompactionTrigger(trigger.String())
		if err != nil || parsed != trigger || !parsed.IsValid() {
			t.Fatalf("NewClaudeCodeCompactionTrigger(%q) = (%q, %v)", trigger, parsed, err)
		}
	}
	if _, err := schema.NewClaudeCodeCompactionTrigger("scheduled"); err == nil {
		t.Fatal("expected unknown trigger to be rejected")
	}
	if schema.ClaudeCodeCompactionTrigger("scheduled").IsValid() {
		t.Fatal("expected unknown trigger IsValid() = false")
	}
	if s, err := schema.ClaudeCodeCompactionTrigger("").JSONSchema(); err != nil || len(s.Enum) != 2 {
		t.Fatalf("JSONSchema() = (%v, %v)", s.Enum, err)
	}
	pre := int64(168104)
	post := int64(24000)
	dur := int64(4120)
	if err := schema.ValidateClaudeCodeCompactionDetails(schema.ClaudeCodeCompactionDetails{
		Trigger:    schema.ClaudeCodeCompactionTriggerAuto,
		PreTokens:  &pre,
		PostTokens: &post,
		DurationMs: &dur,
	}); err != nil {
		t.Fatalf("unexpected error for valid details: %v", err)
	}
	if err := schema.ValidateClaudeCodeCompactionDetails(schema.ClaudeCodeCompactionDetails{
		Trigger: schema.ClaudeCodeCompactionTrigger("scheduled"),
	}); err == nil {
		t.Fatal("expected invalid trigger in ValidateClaudeCodeCompactionDetails to fail")
	}
	neg := int64(-1)
	if err := schema.ValidateClaudeCodeCompactionDetails(schema.ClaudeCodeCompactionDetails{
		Trigger:   schema.ClaudeCodeCompactionTriggerManual,
		PreTokens: &neg,
	}); err == nil {
		t.Fatal("expected negative preTokens to fail")
	}
}

func TestNativeMetadataKindHarnessAndValidateNativeMetadata(t *testing.T) {
	if len(schema.NativeMetadataKindHarness) != len(schema.AllNativeMetadataKinds) {
		t.Fatalf("NativeMetadataKindHarness len = %d, want %d", len(schema.NativeMetadataKindHarness), len(schema.AllNativeMetadataKinds))
	}
	for _, kind := range schema.AllNativeMetadataKinds {
		harness, ok := schema.NativeMetadataKindHarness[kind]
		if !ok || !slices.Contains(schema.Harnesses(), harness) {
			t.Fatalf("NativeMetadataKindHarness[%q] = (%q, %v), want valid Harness", kind, harness, ok)
		}
	}

	turnIdx := 0
	ccRecord := schema.NativeMetadataRecord{
		ID:         "m-cc",
		Kind:       schema.NativeMetadataClaudeCodeCompactionDetails,
		Source:     schema.NativeSourceRef{EntryRef: "compaction-entry", SourceType: schema.NativeSourceClaudeCodeCompaction},
		Attachment: &schema.NativeAttachmentRef{TurnIndex: &turnIdx},
		Data:       json.RawMessage(`{"trigger":"auto"}`),
	}
	ccTurn := schema.TurnDetail{Index: 0, Role: schema.RoleSystem, SourceEntryRef: "compaction-entry", Timestamp: time.Unix(0, 0)}
	piRecord := schema.NativeMetadataRecord{
		ID:         "m-pi",
		Kind:       schema.NativeMetadataPiCustomData,
		Source:     schema.NativeSourceRef{EntryRef: "custom-entry", SourceType: schema.NativeSourcePiCustom},
		CustomType: "extension",
		Data:       json.RawMessage(`{"ok":true}`),
	}

	if err := schema.ValidateNativeMetadata(schema.SessionDetailPayload{
		Harness:        schema.HarnessClaudeCode,
		Turns:          []schema.TurnDetail{ccTurn},
		NativeMetadata: []schema.NativeMetadataRecord{ccRecord},
	}); err != nil {
		t.Fatalf("ValidateNativeMetadata(claude-code + compaction) unexpected error: %v", err)
	}

	for _, tc := range []struct {
		name    string
		payload schema.SessionDetailPayload
		want    []string
	}{
		{
			name: "claude-code-refuses-pi-kind",
			payload: schema.SessionDetailPayload{
				Harness:        schema.HarnessClaudeCode,
				NativeMetadata: []schema.NativeMetadataRecord{piRecord},
			},
			want: []string{"pi.custom.data", "claude-code"},
		},
		{
			name: "pi-refuses-claude-code-kind",
			payload: schema.SessionDetailPayload{
				Harness:        schema.HarnessPi,
				Turns:          []schema.TurnDetail{ccTurn},
				NativeMetadata: []schema.NativeMetadataRecord{ccRecord},
			},
			want: []string{"claude-code.compaction.details", "pi"},
		},
		{
			name: "pi-earlier-history-refuses-claude-code-kind",
			payload: schema.SessionDetailPayload{
				Harness: schema.HarnessPi,
				EarlierHistory: []schema.EarlierHistorySection{{
					State:          schema.EarlierHistoryUncertainMigrated,
					Turns:          []schema.TurnDetail{ccTurn},
					NativeMetadata: []schema.NativeMetadataRecord{ccRecord},
				}},
			},
			want: []string{"claude-code.compaction.details", "pi"},
		},
	} {
		t.Run(tc.name, func(t *testing.T) {
			err := schema.ValidateNativeMetadata(tc.payload)
			if err == nil {
				t.Fatal("expected error, got nil")
			}
			for _, sub := range tc.want {
				if !strings.Contains(err.Error(), sub) {
					t.Fatalf("error %q missing %q", err.Error(), sub)
				}
			}
		})
	}
}
