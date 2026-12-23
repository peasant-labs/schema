package schema_test

import (
	"reflect"
	"strings"
	"testing"

	schema "github.com/peasant-labs/schema"
)

// TestSessionDetailHeaderMirrorsDurableMetadata keeps the metadata-only header
// a projection of the durable payload: every durable field that is not content
// must exist on the header, and every header field must exist on the durable
// payload. A new durable metadata field therefore cannot be added without
// deciding whether the header carries it.
func TestSessionDetailHeaderMirrorsDurableMetadata(t *testing.T) {
	durable := jsonFieldNames(t, reflect.TypeOf(schema.SessionDetailPayload{}))
	header := jsonFieldNames(t, reflect.TypeOf(schema.SessionDetailHeader{}))
	payload := jsonFieldNames(t, reflect.TypeOf(schema.SessionDetailHeaderPayload{}))

	// Content that cannot live on a metadata-only projection: the turn list and
	// the per-turn native metadata that is validated against those turns. The
	// earlier-history key survives as section state only.
	contentOnly := map[string]bool{"turns": true, "nativeMetadata": true}
	for name := range durable {
		if contentOnly[name] {
			continue
		}
		if !header[name] {
			t.Errorf("SessionDetailHeader is missing durable metadata field %q; add it to the header or record why it is content-only", name)
		}
	}
	for name := range header {
		if !durable[name] {
			t.Errorf("SessionDetailHeader carries %q, which the durable SessionDetailPayload does not; a header field needs a durable source", name)
		}
	}
	for name := range header {
		if !payload[name] {
			t.Errorf("SessionDetailHeaderPayload is missing promoted header field %q", name)
		}
	}
	for _, name := range []string{"turns", "nativeMetadata"} {
		if header[name] {
			t.Errorf("SessionDetailHeader carries %q; the metadata-only frame must not ship turn content or turn-coupled native metadata", name)
		}
	}
	localFrame := []string{"relationshipNavigation", "teammate", "owner", "adapterVersion"}
	for _, name := range localFrame {
		if !payload[name] {
			t.Errorf("SessionDetailHeaderPayload lacks local frame field %q", name)
		}
		if header[name] || durable[name] {
			t.Errorf("local frame field %q leaked onto the durable header or payload; local evidence must stay on the frame", name)
		}
	}
}

// TestSessionDetailHeaderPayloadMirrorsReadLocalEvidence keeps the local
// evidence the session_detail opening frame carries identical to the local
// detail read projection. The positioned reader takes its detail from the frame
// rather than the REST read, so a local-evidence field added, retagged, or
// retyped on one projection must change the other or fail here.
func TestSessionDetailHeaderPayloadMirrorsReadLocalEvidence(t *testing.T) {
	read := jsonFieldShapes(t, reflect.TypeOf(schema.SessionDetailReadPayload{}))
	payload := jsonFieldShapes(t, reflect.TypeOf(schema.SessionDetailHeaderPayload{}))
	for _, name := range []string{"title", "medians", "revision", "relationshipNavigation", "teammate", "owner", "adapterVersion"} {
		readField, ok := read[name]
		if !ok {
			t.Fatalf("SessionDetailReadPayload lacks local evidence field %q", name)
		}
		payloadField, ok := payload[name]
		if !ok {
			t.Fatalf("SessionDetailHeaderPayload lacks local evidence field %q", name)
		}
		if readField.Type != payloadField.Type {
			t.Errorf("local evidence field %q has type %s on SessionDetailReadPayload and %s on SessionDetailHeaderPayload", name, readField.Type, payloadField.Type)
		}
		if readField.Tag != payloadField.Tag {
			t.Errorf("local evidence field %q has struct tag %q on SessionDetailReadPayload and %q on SessionDetailHeaderPayload", name, readField.Tag, payloadField.Tag)
		}
	}
}

// jsonFieldShapes returns the promoted JSON-named struct fields of a type keyed
// by property name so two payload projections can be compared field by field.
func jsonFieldShapes(t *testing.T, typ reflect.Type) map[string]reflect.StructField {
	t.Helper()
	fields := map[string]reflect.StructField{}
	var walk func(reflect.Type)
	walk = func(current reflect.Type) {
		for current.Kind() == reflect.Pointer {
			current = current.Elem()
		}
		if current.Kind() != reflect.Struct {
			return
		}
		for i := 0; i < current.NumField(); i++ {
			field := current.Field(i)
			if field.Anonymous {
				walk(field.Type)
				continue
			}
			name := strings.Split(field.Tag.Get("json"), ",")[0]
			if name == "-" || name == "" {
				continue
			}
			fields[name] = field
		}
	}
	walk(typ)
	return fields
}

// jsonFieldNames returns the JSON property names a struct exposes, following
// anonymous embeddings because they promote their fields onto the wire.
func jsonFieldNames(t *testing.T, typ reflect.Type) map[string]bool {
	t.Helper()
	names := map[string]bool{}
	var walk func(reflect.Type)
	walk = func(current reflect.Type) {
		for current.Kind() == reflect.Pointer {
			current = current.Elem()
		}
		if current.Kind() != reflect.Struct {
			return
		}
		for i := 0; i < current.NumField(); i++ {
			field := current.Field(i)
			if field.Anonymous {
				walk(field.Type)
				continue
			}
			name := strings.Split(field.Tag.Get("json"), ",")[0]
			if name == "-" || name == "" {
				continue
			}
			names[name] = true
		}
	}
	walk(typ)
	return names
}
