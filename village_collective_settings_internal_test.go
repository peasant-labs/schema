package schema

import (
	_ "embed"
	"fmt"
	"reflect"
	"strings"
	"testing"

	"gopkg.in/yaml.v3"
)

// TestCollectiveSettingDescriptionsHaveOneSource holds the description tag of
// acceptance_mode, join_policy and review_policy on every collective shape
// byte-equal to its one constant, so no copy can drift.
func TestCollectiveSettingDescriptionsHaveOneSource(t *testing.T) {
	records := []any{
		VillageCollective{}, VillageCollectiveDetailRecord{}, VillagePublicCollective{},
		VillageUserCollective{}, VillageVisibleCollective{}, VillageEnrichedTranscriptShare{},
		VillageInvitedCollective{},
	}
	requests := []any{VillageCreateCollectiveRequest{}, VillageUpdateCollectiveRequest{}}
	check := func(value any, join, review string) {
		t.Helper()
		typ := reflect.TypeOf(value)
		for field, want := range map[string]string{
			"AcceptanceMode": villageCollectiveAcceptanceModeDescription,
			"JoinPolicy":     join,
			"ReviewPolicy":   review,
		} {
			f, ok := typ.FieldByName(field)
			if !ok {
				t.Errorf("%s has no %s field; every collective shape carries the three settings fields", typ.Name(), field)
				continue
			}
			if got := f.Tag.Get("description"); got != want {
				t.Errorf("%s.%s description = %q, want the shared constant %q; edit the constant and copy it to every tag", typ.Name(), field, got, want)
			}
		}
	}
	for _, record := range records {
		check(record, villageCollectiveJoinPolicyRecordDescription, villageCollectiveReviewPolicyRecordDescription)
	}
	for _, request := range requests {
		check(request, villageCollectiveJoinPolicyRequestDescription, villageCollectiveReviewPolicyRequestDescription)
	}
}

//go:embed testdata/village_collective_settings.yaml
var collectiveSettingsInternalFixtureYAML []byte

// TestCollectiveAcceptanceModeDescriptionAgreesWithTheTable checks that the
// deprecation text names each legacy pair of the fixture and the fallback.
func TestCollectiveAcceptanceModeDescriptionAgreesWithTheTable(t *testing.T) {
	var f struct {
		LegacyRows []struct {
			AcceptanceMode string `yaml:"acceptance_mode"`
			JoinPolicy     string `yaml:"join_policy"`
			ReviewPolicy   string `yaml:"review_policy"`
		} `yaml:"legacy_rows"`
	}
	if err := yaml.Unmarshal(collectiveSettingsInternalFixtureYAML, &f); err != nil {
		t.Fatalf("decode the embedded collective settings fixture: %v", err)
	}
	if len(f.LegacyRows) == 0 {
		t.Fatal("the collective settings fixture has no legacy rows")
	}
	for _, row := range f.LegacyRows {
		phrase := fmt.Sprintf("%s is join_policy %s with review_policy %s", row.AcceptanceMode, row.JoinPolicy, row.ReviewPolicy)
		if !strings.Contains(villageCollectiveAcceptanceModeDescription, phrase) {
			t.Errorf("acceptance_mode description does not say %q; keep the text and the mapping table equal", phrase)
		}
	}
	fallback := fmt.Sprintf("Any other pair of join_policy and review_policy reads as %s.", villageCollectiveFallbackAcceptanceMode)
	if !strings.Contains(villageCollectiveAcceptanceModeDescription, fallback) {
		t.Errorf("acceptance_mode description does not say %q", fallback)
	}
}
