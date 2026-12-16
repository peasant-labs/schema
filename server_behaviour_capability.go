package schema

import (
	"fmt"
	"slices"

	"github.com/swaggest/jsonschema-go"
)

// ServerBehaviourCapability is the closed set of server behaviours that a
// server may advertise in the contentCapabilities list of GET
// /api/v1/schema/version, beside the content capabilities. Membership says
// only that the server has the behaviour; it says nothing about transcript
// content, and no payload requires a behaviour token. The two sets share no
// token. The meaning of a token never changes; a new behaviour gets a new
// token.
type ServerBehaviourCapability string

const (
	// ServerBehaviourCapabilityPublicReadConfirmedV1 guarantees three things:
	// the server accepts the public-read consent statement on the three share
	// operations; it records consent only when a request states it for that
	// collective and the collective is public when the submission arrives; and
	// it reports the record to the transcript's owner in public_read_recorded.
	ServerBehaviourCapabilityPublicReadConfirmedV1 ServerBehaviourCapability = "public_read_confirmed_v1"
)

// AllServerBehaviourCapabilities is the closed behaviour inventory, in
// lexicographic order.
var AllServerBehaviourCapabilities = []ServerBehaviourCapability{
	ServerBehaviourCapabilityPublicReadConfirmedV1,
}

// IsValid reports whether c is a member of AllServerBehaviourCapabilities.
func (c ServerBehaviourCapability) IsValid() bool {
	return slices.Contains(AllServerBehaviourCapabilities, c)
}

// String returns the wire token.
func (c ServerBehaviourCapability) String() string { return string(c) }

// NewServerBehaviourCapability parses one token and refuses a value outside
// the closed behaviour set, including a content capability token.
func NewServerBehaviourCapability(raw string) (ServerBehaviourCapability, error) {
	c := ServerBehaviourCapability(raw)
	if !c.IsValid() {
		return "", fmt.Errorf("server behaviour capability validation failed at schema.NewServerBehaviourCapability while parsing a discovery token: %q is outside the closed set; the caller cannot rely on a behaviour it does not know; use one of %v from AllServerBehaviourCapabilities", raw, AllServerBehaviourCapabilities)
	}
	return c, nil
}

func (ServerBehaviourCapability) JSONSchema() (jsonschema.Schema, error) {
	return closedStringEnumSchema("Server Behaviour Capability", "A server behaviour that a server may advertise in contentCapabilities. It says only that the server has the behaviour, never anything about transcript content", AllServerBehaviourCapabilities), nil
}

// KnownServerBehaviourCapabilities is what a reader takes from the served
// contentCapabilities list: the members of the behaviour set, unique and in
// lexicographic order. It drops content tokens, unknown tokens, and padded or
// wrong-case tokens.
func KnownServerBehaviourCapabilities(advertised []ContentCapability) []ServerBehaviourCapability {
	known := make([]ServerBehaviourCapability, 0, len(advertised))
	for _, token := range advertised {
		behaviour := ServerBehaviourCapability(token)
		if behaviour.IsValid() && !slices.Contains(known, behaviour) {
			known = append(known, behaviour)
		}
	}
	slices.Sort(known)
	return known
}

// CapabilityAdvertisement builds the one contentCapabilities list a server
// sends: the tokens of both sets, sorted lexicographically, with duplicates
// collapsed. It returns []ContentCapability because that is the type of
// SchemaVersionResponse.ContentCapabilities, which carries tokens of both
// sets. It refuses a content token outside AllContentCapabilities and a
// behaviour token outside AllServerBehaviourCapabilities.
//
// A server must not pass the merged list to
// ValidateContentCapabilityAdvertisements, which refuses every token outside
// the content set; it checks the list it serves with
// ValidateCapabilityAdvertisements instead.
func CapabilityAdvertisement(content []ContentCapability, behaviour []ServerBehaviourCapability) ([]ContentCapability, error) {
	list := make([]ContentCapability, 0, len(content)+len(behaviour))
	for i, token := range content {
		if !token.IsValid() {
			return nil, fmt.Errorf("capability advertisement failed at schema.CapabilityAdvertisement while reading content token %d: %q is outside AllContentCapabilities; clients cannot rely on its semantics; advertise only tokens of the content set here", i, token)
		}
		list = append(list, token)
	}
	for i, token := range behaviour {
		if !token.IsValid() {
			return nil, fmt.Errorf("capability advertisement failed at schema.CapabilityAdvertisement while reading behaviour token %d: %q is outside AllServerBehaviourCapabilities; clients cannot rely on its semantics; advertise only tokens of the behaviour set here", i, token)
		}
		list = append(list, ContentCapability(token))
	}
	slices.Sort(list)
	return slices.Compact(list), nil
}

// ValidateCapabilityAdvertisements validates the contentCapabilities list a
// server serves when the list may carry tokens of both sets. Each token must
// be a member of AllContentCapabilities or AllServerBehaviourCapabilities,
// and the list must be strictly ascending, so unique and sorted. An empty
// list is valid. CapabilityAdvertisement builds a list that passes.
func ValidateCapabilityAdvertisements(advertised []ContentCapability) error {
	for i, token := range advertised {
		if !token.IsValid() && !ServerBehaviourCapability(token).IsValid() {
			return fmt.Errorf("capability advertisement validation failed at schema.ValidateCapabilityAdvertisements while checking item %d: %q is in neither AllContentCapabilities %v nor AllServerBehaviourCapabilities %v; clients cannot rely on its semantics; remove it or add it to one set before advertising it", i, token, AllContentCapabilities, AllServerBehaviourCapabilities)
		}
		if i > 0 && advertised[i-1] >= token {
			return fmt.Errorf("capability advertisement validation failed at schema.ValidateCapabilityAdvertisements while checking item %d: %q follows %q, so the list is duplicated or not in lexicographic order and server output is nondeterministic; build the list with CapabilityAdvertisement", i, token, advertised[i-1])
		}
	}
	return nil
}
