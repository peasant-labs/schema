package schema

import (
	"reflect"
	"testing"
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
