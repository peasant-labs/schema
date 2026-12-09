package schema

import (
	jsonschema "github.com/swaggest/jsonschema-go"
)

// SyncRedactionsErrorCode is the machine-readable reason GET
// /api/v1/sync/redactions refused to scan a session. It travels in the code
// field of the shared LocalErrorResponse body, whose code stays an open string
// for every other local route.
//
// On this route the code of a refused scan is a closed set, not a free-form
// token. The publish popup chooses its line by the code, never by the message:
// that is how it tells a session too big to publish from one that needs a
// re-index. A new code is therefore a contract change that ships to both sides
// in one release. The body's code field stays a string, so a client parses it
// against AllSyncRedactionsErrorCodes and reads a code it does not know as a
// generic failure. Each code answers with exactly one HTTP status, and the
// Local API document derives the route's error statuses from HTTPStatus. A
// request refused before any scan (400) and a server with no store (503) carry
// no code from this set.
type SyncRedactionsErrorCode string

const (
	// 404: no stored session has the requested id.

	// SyncRedactionsErrorSessionNotFound: no stored session has this id.
	SyncRedactionsErrorSessionNotFound SyncRedactionsErrorCode = "session_not_found"

	// 422: the session exists, but its stored capture cannot be published as it is.

	// SyncRedactionsErrorTooLargeToPublish: the session's publication document
	// is over the redaction input cap. No re-index makes it smaller.
	SyncRedactionsErrorTooLargeToPublish SyncRedactionsErrorCode = "too_large_to_publish"
	// SyncRedactionsErrorNeedsReindex: the publication reader refuses the
	// stored index, and a re-index of this session can rewrite it.
	SyncRedactionsErrorNeedsReindex SyncRedactionsErrorCode = "session_needs_reindex"
	// SyncRedactionsErrorNoModelReply: the session has not reached a model yet.
	// It stays unpublishable until a model reply exists: a later turn in a live
	// session can add one, but re-indexing alone cannot.
	SyncRedactionsErrorNoModelReply SyncRedactionsErrorCode = "no_model_reply"

	// 500: the scan could not run.

	// SyncRedactionsErrorScanFailed: preparing or running the scan failed for
	// any other reason. The message names the cause.
	SyncRedactionsErrorScanFailed SyncRedactionsErrorCode = "scan_failed"
)

// AllSyncRedactionsErrorCodes is the canonical closed list, grouped by status.
var AllSyncRedactionsErrorCodes = []SyncRedactionsErrorCode{
	SyncRedactionsErrorSessionNotFound,
	SyncRedactionsErrorTooLargeToPublish,
	SyncRedactionsErrorNeedsReindex,
	SyncRedactionsErrorNoModelReply,
	SyncRedactionsErrorScanFailed,
}

// syncRedactionsErrorStatuses is the one table of the status each code answers
// with. HTTPStatus reads it and the Local API document derives the route's
// error statuses from it. testdata/local-api/sync_redactions_errors.yaml
// states the same pairs independently, and a test holds the two equal.
var syncRedactionsErrorStatuses = map[SyncRedactionsErrorCode]int{
	SyncRedactionsErrorSessionNotFound:   404,
	SyncRedactionsErrorTooLargeToPublish: 422,
	SyncRedactionsErrorNeedsReindex:      422,
	SyncRedactionsErrorNoModelReply:      422,
	SyncRedactionsErrorScanFailed:        500,
}

// NewSyncRedactionsErrorCode refuses a token outside the closed set.
func NewSyncRedactionsErrorCode(raw string) (SyncRedactionsErrorCode, error) {
	code := SyncRedactionsErrorCode(raw)
	if !code.IsValid() {
		return "", enumInputError("SyncRedactionsErrorCode", raw, stringValues(AllSyncRedactionsErrorCodes))
	}
	return code, nil
}

// HTTPStatus is the status the code answers with: 404, 422, or 500. A value
// outside the closed set returns 0, which is not a status to write, so a
// caller that builds a code from untrusted input parses it with
// NewSyncRedactionsErrorCode first.
func (c SyncRedactionsErrorCode) HTTPStatus() int { return syncRedactionsErrorStatuses[c] }

func (c SyncRedactionsErrorCode) IsValid() bool  { return inSet(c, AllSyncRedactionsErrorCodes) }
func (c SyncRedactionsErrorCode) String() string { return string(c) }
func (SyncRedactionsErrorCode) JSONSchema() (jsonschema.Schema, error) {
	return closedStringEnumSchema("Sync Redactions Error Code", "Machine-readable reason the local redaction scan refused a session. Each token answers with one HTTP status", AllSyncRedactionsErrorCodes), nil
}
