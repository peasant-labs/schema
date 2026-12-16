package schema

import (
	"reflect"
	"testing"
)

// TestPublicReadConsentDescriptionsHaveOneSource holds each consent member's
// description tag byte-equal to its one constant.
func TestPublicReadConsentDescriptionsHaveOneSource(t *testing.T) {
	for _, c := range []struct {
		value any
		field string
		want  string
	}{
		{VillageBatchShareRequest{}, "PublicReadConfirmed", publicReadConfirmedDescription},
		{VillageBatchShareSelectionRequest{}, "PublicReadConfirmed", publicReadConfirmedDescription},
		{VillageShareTranscriptRequest{}, "PublicReadConfirmedGroupIDs", publicReadConfirmedGroupIDsDescription},
		{SyncPushCollectives{}, "PublicReadConfirmed", localPublicReadConfirmedDescription},
		{VillageTranscriptShare{}, "PublicReadRecorded", publicReadRecordedDescription},
	} {
		typ := reflect.TypeOf(c.value)
		field, ok := typ.FieldByName(c.field)
		if !ok {
			t.Errorf("%s has no %s field", typ.Name(), c.field)
			continue
		}
		if got := field.Tag.Get("description"); got != c.want {
			t.Errorf("%s.%s description = %q, want the shared constant %q; edit the constant and copy it to the tag", typ.Name(), c.field, got, c.want)
		}
	}
}
