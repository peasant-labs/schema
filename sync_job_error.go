package schema

import (
	jsonschema "github.com/swaggest/jsonschema-go"
)

// SyncJobErrorCode is the machine-readable reason a local route refused to act
// because of what is, or is not, running for a session, or because a session is
// not what the person reviewed. It travels in the code
// field of the shared LocalErrorResponse body, whose code stays an open string
// for every other local route.
//
// On POST /api/v1/sync/push and DELETE /api/v1/sync/jobs/{sessionId} the code
// is a closed set. A client parses it against AllSyncJobErrorCodes and reads a
// code it does not know as a generic failure. Each code answers with exactly
// one HTTP status, and the Local API document derives those routes' error
// statuses from HTTPStatus.
type SyncJobErrorCode string

const (
	// SyncJobErrorNotFound: nothing runs for the session, so there is nothing
	// to stop.
	SyncJobErrorNotFound SyncJobErrorCode = "sync_job_not_found"
	// SyncJobErrorPushRunning: a session the push names is already being
	// published. Nothing is sent for any session of the refused push.
	SyncJobErrorPushRunning SyncJobErrorCode = "sync_push_running"
	// SyncJobErrorLookAgain: a session the push names is not what the person
	// reviewed any more, because the redaction rules, the choices or the reviewed
	// messages changed. Nothing is sent for any session; the person has to look at
	// it again.
	SyncJobErrorLookAgain SyncJobErrorCode = "sync_push_look_again"
	// SyncJobErrorUndecided: a reviewed session holds a possible password with no
	// decision, or something the person redacted that has changed since. Nothing is
	// sent for any session.
	SyncJobErrorUndecided SyncJobErrorCode = "sync_push_undecided"
)

// AllSyncJobErrorCodes is the canonical closed list.
var AllSyncJobErrorCodes = []SyncJobErrorCode{SyncJobErrorNotFound, SyncJobErrorPushRunning, SyncJobErrorLookAgain, SyncJobErrorUndecided}

// syncJobErrorStatuses is the one table of the status each code answers with.
// HTTPStatus reads it and the Local API document derives the routes' error
// statuses from it. testdata/local-api/sync_job_errors.yaml states the same
// pairs independently, and a test holds the two equal.
var syncJobErrorStatuses = map[SyncJobErrorCode]int{
	SyncJobErrorNotFound:    404,
	SyncJobErrorPushRunning: 409,
	SyncJobErrorLookAgain:   409,
	SyncJobErrorUndecided:   409,
}

// NewSyncJobErrorCode refuses a token outside the closed set.
func NewSyncJobErrorCode(raw string) (SyncJobErrorCode, error) {
	code := SyncJobErrorCode(raw)
	if !code.IsValid() {
		return "", enumInputError("SyncJobErrorCode", raw, stringValues(AllSyncJobErrorCodes))
	}
	return code, nil
}

// HTTPStatus is the status the code answers with: 404 or 409. A value outside
// the closed set returns 0, which is not a status to write, so a caller that
// builds a code from untrusted input parses it with NewSyncJobErrorCode first.
func (c SyncJobErrorCode) HTTPStatus() int { return syncJobErrorStatuses[c] }

func (c SyncJobErrorCode) IsValid() bool  { return inSet(c, AllSyncJobErrorCodes) }
func (c SyncJobErrorCode) String() string { return string(c) }

// JSONSchema implements jsonschema.Exposer.
func (SyncJobErrorCode) JSONSchema() (jsonschema.Schema, error) {
	return closedStringEnumSchema("Sync Job Error Code", "Machine-readable reason a local route refused to act on a running job. Each token answers with one HTTP status", AllSyncJobErrorCodes), nil
}
