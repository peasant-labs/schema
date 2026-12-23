package schema

import (
	"fmt"
	"strings"

	jsonschema "github.com/swaggest/jsonschema-go"
)

// --- Running jobs ---

// SyncJobStep is the step one running publish or privacy check is on. The set
// names running work only: a finished or failed publish is read from
// GET /api/v1/publications.
type SyncJobStep string

const (
	// SyncJobStepChecking: the privacy check a page asked for with
	// GET /api/v1/sync/redactions is scanning the session. It ends when that
	// page goes.
	SyncJobStepChecking SyncJobStep = "checking"
	// SyncJobStepWaiting: a push named the session, and other sessions of the
	// same push run first.
	SyncJobStepWaiting SyncJobStep = "waiting"
	// SyncJobStepPreparing: the server reads, redacts and builds the
	// transcript. No byte has left this computer.
	SyncJobStepPreparing SyncJobStep = "preparing"
	// SyncJobStepUploading: bytes are leaving this computer.
	SyncJobStepUploading SyncJobStep = "uploading"
	// SyncJobStepConfirming: every byte was sent, and Village has not answered
	// yet.
	SyncJobStepConfirming SyncJobStep = "confirming"
	// SyncJobStepSharing: Village holds the transcript, and the collective
	// changes are running.
	SyncJobStepSharing SyncJobStep = "sharing"
)

// AllSyncJobSteps is the canonical running step menu, in the order a job can
// take them.
var AllSyncJobSteps = []SyncJobStep{SyncJobStepChecking, SyncJobStepWaiting, SyncJobStepPreparing, SyncJobStepUploading, SyncJobStepConfirming, SyncJobStepSharing}

func (s SyncJobStep) IsValid() bool  { return inSet(s, AllSyncJobSteps) }
func (s SyncJobStep) String() string { return string(s) }

// JSONSchema implements jsonschema.Exposer.
func (SyncJobStep) JSONSchema() (jsonschema.Schema, error) {
	return closedStringEnumSchema("Sync Job Step", "Step of one running publish or privacy check", AllSyncJobSteps), nil
}

// countsBytes reports whether the step moves through bytes a reader can follow.
func (s SyncJobStep) countsBytes() bool {
	return s == SyncJobStepChecking || s == SyncJobStepUploading
}

// SyncJobBytes says how far one checking or uploading job is. A percent is
// done / total. For a publish sent in parts, the number of parts is
// total / part rounded up, and the part being sent is done / part rounded down,
// plus 1, until done equals total. None of them is on the wire.
type SyncJobBytes struct {
	// Done is how many bytes the step has covered: for an upload, the bytes
	// sent; for a check, the bytes its finished passes covered.
	Done int64 `json:"done" minimum:"0"`
	// Total is how many bytes the step covers in all.
	Total int64 `json:"total" minimum:"1"`
	// Part is the size of one part, which Village chose. It is present only
	// when the publish is sent in parts, and the last part can be shorter.
	Part int64 `json:"part,omitempty" minimum:"1"`
}

// Validate checks the count bounds and that done never passes total.
func (b SyncJobBytes) Validate() error {
	const where = "sync job bytes validation failed at schema.SyncJobBytes.Validate"
	if b.Done < 0 {
		return fmt.Errorf("%s: done is %d; a reader cannot show negative progress; emit 0 or more", where, b.Done)
	}
	if b.Total < 1 {
		return fmt.Errorf("%s: total is %d; a reader divides by it; omit bytes until the total is known", where, b.Total)
	}
	if b.Part < 0 {
		return fmt.Errorf("%s: part is %d; a reader divides by it; emit the part size, or omit it when the publish is one request", where, b.Part)
	}
	if b.Done > b.Total {
		return fmt.Errorf("%s: done %d is more than total %d; a reader would show more than 100 percent; emit a total that covers every byte", where, b.Done, b.Total)
	}
	return nil
}

// SyncJob is one session's running publish or privacy check. The session's
// title and the names of the collectives are read by ID from the routes that
// own them.
type SyncJob struct {
	SessionID string      `json:"sessionId"`
	Step      SyncJobStep `json:"step"`
	// Bytes is present only on a checking or uploading job, and only once the
	// server knows the total.
	Bytes *SyncJobBytes `json:"bytes,omitempty" nullable:"false"`
	// Collectives is the audience change the push asked for, so a page that did
	// not send the push can say who the transcript goes to. It is absent when
	// the push named none, and always on a check, which publishes nothing.
	Collectives *SyncPushCollectives `json:"collectives,omitempty" nullable:"false"`
}

// Validate checks the step and that the job carries only what its step has.
func (j SyncJob) Validate() error {
	if strings.TrimSpace(j.SessionID) == "" {
		return fmt.Errorf("sync job validation failed at schema.SyncJob.Validate: sessionId is empty; a reader cannot match the job to a session or stop it; emit the local session ID")
	}
	where := fmt.Sprintf("sync job validation failed for %q at schema.SyncJob.Validate", j.SessionID)
	if !j.Step.IsValid() {
		return fmt.Errorf("%s: step %q is outside the closed set; emit a member of schema.AllSyncJobSteps, and drop a finished job from the list", where, j.Step)
	}
	if j.Bytes != nil {
		if !j.Step.countsBytes() {
			return fmt.Errorf("%s: step %q carries bytes; only a checking or uploading job counts them; omit bytes", where, j.Step)
		}
		if err := j.Bytes.Validate(); err != nil {
			return err
		}
	}
	if j.Step == SyncJobStepChecking {
		if j.Collectives != nil {
			return fmt.Errorf("%s: a checking job carries collectives; a check publishes nothing, so it has no audience; omit collectives", where)
		}
		if j.Bytes != nil && j.Bytes.Part != 0 {
			return fmt.Errorf("%s: a checking job carries part; a check sends no parts; omit part", where)
		}
	}
	return validateSyncPushCollectives(j.Collectives, where)
}

// SyncJobsResponse is the response of GET /api/v1/sync/jobs: every publish and
// privacy check that runs now, oldest first, one row per session. It holds
// running work only, so it is never paged, and it is [] when nothing runs.
type SyncJobsResponse struct {
	Jobs []SyncJob `json:"jobs" nullable:"false"`
}

// Validate checks every row and that each session is listed once.
func (r SyncJobsResponse) Validate() error {
	const where = "sync jobs validation failed at schema.SyncJobsResponse.Validate"
	if r.Jobs == nil {
		return fmt.Errorf("%s: jobs is null; a reader cannot tell idle from a failure; emit []", where)
	}
	seen := make(map[string]struct{}, len(r.Jobs))
	for _, job := range r.Jobs {
		if err := job.Validate(); err != nil {
			return err
		}
		if _, duplicate := seen[job.SessionID]; duplicate {
			return fmt.Errorf("%s: session %q is listed twice; a reader could not tell which row a stop ends; emit one row per session", where, job.SessionID)
		}
		seen[job.SessionID] = struct{}{}
	}
	return nil
}
