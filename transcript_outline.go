package schema

import "fmt"

const (
	// TranscriptOutlineLimitDefault is the default row count for page-1 turn outlines.
	TranscriptOutlineLimitDefault = 50
	// TranscriptOutlineLimitMinimum is the smallest allowed outline row count.
	TranscriptOutlineLimitMinimum = 1
	// TranscriptOutlineLimitMaximum is the largest allowed outline row count.
	TranscriptOutlineLimitMaximum = 200
)

// TurnOutlineSubagentStub links a spawning turn outline row to a child subagent
// session without hydrating child-session metadata at first paint.
type TurnOutlineSubagentStub struct {
	SubagentSessionID SessionID `json:"subagentSessionId"`
	ParentUUID        string    `json:"parentUuid,omitempty"`
}

// Validate checks that the subagent stub names a valid local session ID.
func (s TurnOutlineSubagentStub) Validate() error {
	if _, err := NewSessionID(string(s.SubagentSessionID)); err != nil {
		return fmt.Errorf("transcript outline validation failed at schema.TurnOutlineSubagentStub.Validate: subagentSessionId %q is invalid; the subagent card cannot link to its child session; emit a canonical session identifier: %w", s.SubagentSessionID, err)
	}
	return nil
}

// TurnOutlineRow is one structural, content-free page-1 turn shell built from
// indexed metadata without opening immutable content blobs.
type TurnOutlineRow struct {
	Position           int                          `json:"position" minimum:"0"`
	RecordedIndexState TranscriptRecordedIndexState `json:"recordedIndexState"`
	RecordedIndex      *int                         `json:"recordedIndex,omitempty" minimum:"0" maximum:"9007199254740991" nullable:"false"`
	DisplayNumber      string                       `json:"displayNumber,omitempty" minLength:"1" pattern:"^[1-9][0-9]*[a-z]*$"`
	Role               Role                         `json:"role"`
	EntryType          EntryType                    `json:"entryType"`
	Depth              int                          `json:"depth" minimum:"0"`
	ParentIndex        *int                         `json:"parentIndex,omitempty" minimum:"0" nullable:"false"`
	TimestampMs        int64                        `json:"timestampMs"`
	HasProse           bool                         `json:"hasProse"`
	HasToolUse         bool                         `json:"hasToolUse"`
	ToolKind           ToolCallKind                 `json:"toolKind,omitempty"`
	ToolNames          []string                     `json:"toolNames,omitempty" nullable:"false"`
	HasThinking        bool                         `json:"hasThinking"`
	IsError            bool                         `json:"isError"`
	Compaction         bool                         `json:"compaction"`
	ResumeBoundary     bool                         `json:"resumeBoundary"`
	SubagentStubs      []TurnOutlineSubagentStub    `json:"subagentStubs,omitempty" nullable:"false"`
}

// Validate checks coordinates, closed sets, display number, and subagent stubs.
func (r TurnOutlineRow) Validate() error {
	const where = "transcript outline row validation failed at schema.TurnOutlineRow.Validate: "
	if r.Position < 0 || !r.RecordedIndexState.IsValid() ||
		(r.RecordedIndex != nil) != (r.RecordedIndexState == TranscriptRecordedIndexPresent) {
		return fmt.Errorf("%sposition or recorded-index state/value is invalid; the outline row cannot be placed; emit a nonnegative position and pair a present state with its recorded index", where)
	}
	if r.RecordedIndex != nil && (*r.RecordedIndex < 0 || int64(*r.RecordedIndex) > maxSafeJSONInteger) {
		return fmt.Errorf("%srecordedIndex is outside the safe nonnegative range; the outline row cannot be addressed; emit a valid index or its invalid state", where)
	}
	if err := validateTranscriptDisplayNumber(where, r.DisplayNumber); err != nil {
		return err
	}
	if !r.Role.IsValid() {
		return fmt.Errorf("%srole %q is outside the closed role set; the outline row cannot be styled; emit a published role", where, r.Role)
	}
	if !r.EntryType.IsValid() {
		return fmt.Errorf("%sentryType %q is outside the closed entry-type set; the outline row cannot be styled; emit a published entry type", where, r.EntryType)
	}
	if r.Depth < 0 {
		return fmt.Errorf("%sdepth %d is negative; nesting cannot be negative; emit a nonnegative depth", where, r.Depth)
	}
	if r.ParentIndex != nil && *r.ParentIndex < 0 {
		return fmt.Errorf("%sparentIndex %d is negative; parent coordinates are nonnegative; omit parentIndex or emit a nonnegative index", where, *r.ParentIndex)
	}
	if r.ToolKind != "" && !r.ToolKind.IsValid() {
		return fmt.Errorf("%stoolKind %q is outside the closed tool-call-kind set; omit toolKind or emit a published value", where, r.ToolKind)
	}
	for i, stub := range r.SubagentStubs {
		if err := stub.Validate(); err != nil {
			return fmt.Errorf("%ssubagentStubs[%d]: %w", where, i, err)
		}
	}
	return nil
}

// TranscriptPageOutline is the zero-blob first-paint page-1 turn outline
// response for a stored local session.
type TranscriptPageOutline struct {
	SessionID      SessionID        `json:"sessionId"`
	Revision       string           `json:"revision" minLength:"1"`
	Representation string           `json:"representation" minLength:"1"`
	Rows           []TurnOutlineRow `json:"rows" nullable:"false"`
	HasMore        bool             `json:"hasMore"`
}

// Validate checks the outline's session identity, coherence tokens, and rows.
func (o TranscriptPageOutline) Validate() error {
	const where = "transcript outline validation failed at schema.TranscriptPageOutline.Validate: "
	if _, err := NewSessionID(string(o.SessionID)); err != nil {
		return fmt.Errorf("%ssessionId is invalid; the outline cannot be bound to a session; emit a canonical session identifier: %w", where, err)
	}
	if !isDecimalRevision(o.Revision) || o.Representation == "" {
		return fmt.Errorf("%srevision must be decimal and representation must be present; outline rows cannot be joined with segments otherwise; emit both identities", where)
	}
	if o.Rows == nil {
		return fmt.Errorf("%srows is null; the outline must carry a non-null array; emit an empty slice for an empty session", where)
	}
	for i, row := range o.Rows {
		if row.Position != i {
			return fmt.Errorf("%srow %d carries position %d rather than %d; outline rows must be contiguous from zero; emit consecutive positions", where, i, row.Position, i)
		}
		if err := row.Validate(); err != nil {
			return err
		}
	}
	return nil
}
