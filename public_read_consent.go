package schema

import "fmt"

// The public-read consent statement and its record.
//
// A client states that the contributor was shown a notice that anyone can
// read what is shared to a public collective, and accepted it. The statement
// is a boolean where the path names the collective and a set where the body
// names several. It is optional: absent, false and an empty set all mean no
// consent, and a client sends the member only to state consent. The server
// reports its record to the transcript's owner in public_read_recorded on
// VillageTranscriptShare.
//
// Struct tags cannot name a constant, so each tag repeats one of these texts
// and a test holds every tag byte-equal to its constant.
const (
	publicReadConfirmedDescription         = "The contributor was shown a notice (the client's text that says anyone can read what is shared to a public collective) and accepted it, for the collective in the path. Send true only to state that consent. Absent and false mean no consent; never null. Only a person's own submission states it; software that submits without showing the notice sends nothing. A server that advertises public_read_confirmed_v1 records consent only when the collective is public when the submission arrives (a submission is one request that offers a transcript to a collective). Send this member only to a server that advertises public_read_confirmed_v1: a server without it can refuse (400) a request that carries the member, also when the value is false."
	publicReadConfirmedGroupIDsDescription = "The collectives of group_ids for which the contributor was shown a notice (the client's text that says anyone can read what is shared to a public collective) and accepted it. A set: an id named twice counts once. Ids are canonical lowercase UUIDs, and each id must be one of this request's target collectives in group_ids; the server checks both rules, and the generated TypeScript validators do not check the second. Absent and an empty set mean no consent for any collective; never null. Only a person's own submission states it; software that submits without showing the notice sends nothing. A server that advertises public_read_confirmed_v1 records consent only for a collective that is public when the submission arrives (a submission is one request that offers a transcript to a collective). Send this member only to a server that advertises public_read_confirmed_v1: a server without it can refuse (400) a request that carries the member, also when it is an empty set."
	localPublicReadConfirmedDescription    = "The collectives of add for which the contributor was shown a notice (the client's text that says anyone can read what is shared to a public collective) and accepted it. The client states only that the notice was shown and accepted, for each named collective. The local server sends the statement to the Village server only when that server advertises public_read_confirmed_v1; the Local API does not show that list to the client. A set: an id named twice counts once. Ids are canonical lowercase UUIDs, and each id must be one of this request's target collectives in add; the server checks both rules, and the generated TypeScript validators do not check the second. Absent and an empty set mean no consent for any collective; never null. An automatic publish rule never carries this member. A local server older than this contract can refuse (400) a request that carries the member."
	autoPublishRuleConsentDescription      = "An automatic publish rule never states public-read consent: neither the rule request nor the rule record carries a consent member."
	publicReadRecordedDescription          = "The server's record for the latest attempt of this transcript in this collective. An attempt is one submission of the transcript to the collective, with its own status. True: consent to public read was recorded with the contributor's confirmation. False: no consent was recorded, because no statement arrived for this collective or the collective was not public when the submission arrived. Sent to the transcript's owner only. Absent means the server did not say: it is older than this member, or the viewer is not the owner. Absent is not false. It does not say that anyone can read the transcript now."
)

// validatePublicReadStatement refuses a statement id that is not a canonical
// lowercase UUID, then one that is not a target of the same request.
func validatePublicReadStatement(at, member, targets string, statement, targetIDs []VillageUUID) error {
	if len(statement) == 0 {
		return nil
	}
	isTarget := make(map[VillageUUID]struct{}, len(targetIDs))
	for _, id := range targetIDs {
		isTarget[id] = struct{}{}
	}
	for _, id := range statement {
		if !transcriptIDUUID.MatchString(string(id)) {
			return fmt.Errorf("public-read consent validation failed at %s: %s holds %q, which is not a canonical lowercase UUID; the server cannot match it to a collective; send the collective id in lowercase", at, member, id)
		}
	}
	for _, id := range statement {
		if _, ok := isTarget[id]; !ok {
			return fmt.Errorf("public-read consent validation failed at %s: %s holds %q, which is not in %s; consent can be stated only for a collective this request shares to; add the collective to %s or remove it from %s", at, member, id, targets, targets, member)
		}
	}
	return nil
}

// Validate refuses a statement for a collective that this request does not
// share to. A duplicate id is valid. The rule is Go only: the served
// document and the TypeScript validator accept such a body.
func (r VillageShareTranscriptRequest) Validate() error {
	return validatePublicReadStatement("schema.VillageShareTranscriptRequest.Validate", "public_read_confirmed_group_ids", "group_ids", r.PublicReadConfirmedGroupIDs, r.GroupIDs)
}
