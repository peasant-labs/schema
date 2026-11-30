package schema

import (
	"fmt"
	"time"
)

// ChildSessionSummary is one bounded child (subagent) session entry returned by
// the paged child-sessions read for progressive subagent card hydration.
type ChildSessionSummary struct {
	ID        SessionID `json:"id"`
	Title     string    `json:"title,omitempty"`
	Harness   Harness   `json:"harness"`
	Model     string    `json:"model,omitempty"`
	Status    string    `json:"status,omitempty"`
	StartTime time.Time `json:"startTime"`
	EndTime   time.Time `json:"endTime"`
	TurnCount int       `json:"turnCount" minimum:"0" maximum:"9007199254740991"`
	Project   string    `json:"project,omitempty"`
}

// Validate checks that the child summary has a valid session ID, known harness,
// and nonnegative safe-integer turn count.
func (c ChildSessionSummary) Validate() error {
	const where = "child session summary validation failed at schema.ChildSessionSummary.Validate: "
	if _, err := NewSessionID(string(c.ID)); err != nil {
		return fmt.Errorf("%sid is invalid; the subagent card cannot link to its child session; emit a canonical session identifier: %w", where, err)
	}
	if !inSet(c.Harness, Harnesses()) {
		return fmt.Errorf("%sharness %q is outside the known harness set; the subagent card cannot display its harness; emit a value from schema.Harnesses()", where, c.Harness)
	}
	if c.TurnCount < 0 || int64(c.TurnCount) > maxSafeJSONInteger {
		return fmt.Errorf("%sturnCount %d is outside the safe nonnegative range; a session cannot have a negative or unsafe turn count; emit a count in 0..%d", where, c.TurnCount, maxSafeJSONInteger)
	}
	return nil
}

// ChildSessionPage is one bounded page of child (subagent) session summaries
// for a stored parent session.
type ChildSessionPage struct {
	ParentSessionID SessionID             `json:"parentSessionId"`
	Items           []ChildSessionSummary `json:"items" nullable:"false"`
	Total           int                   `json:"total" minimum:"0" maximum:"9007199254740991"`
	Page            int                   `json:"page" minimum:"1" maximum:"9007199254740991"`
	PerPage         PageSize              `json:"perPage"`
	HasMore         bool                  `json:"hasMore"`
}

// Validate checks page bounds, closed per-page size, and each child summary.
func (p ChildSessionPage) Validate() error {
	const where = "child session page validation failed at schema.ChildSessionPage.Validate: "
	if _, err := NewSessionID(string(p.ParentSessionID)); err != nil {
		return fmt.Errorf("%sparentSessionId is invalid; the page cannot be bound to a parent session; emit a canonical session identifier: %w", where, err)
	}
	if p.Items == nil {
		return fmt.Errorf("%sitems is null; a page must carry a non-null array; emit an empty slice when no children match", where)
	}
	if p.Total < 0 || int64(p.Total) > maxSafeJSONInteger {
		return fmt.Errorf("%stotal %d is outside the safe nonnegative range; emit a child count in 0..%d", where, p.Total, maxSafeJSONInteger)
	}
	if p.Page < 1 || int64(p.Page) > maxSafeJSONInteger {
		return fmt.Errorf("%spage %d is outside the safe positive range; page numbers are one-based; emit a page in 1..%d", where, p.Page, maxSafeJSONInteger)
	}
	if !p.PerPage.IsValid() {
		return fmt.Errorf("%sperPage %d is outside the closed page-size set (25, 50, 100); emit a supported page size", where, p.PerPage)
	}
	if len(p.Items) > int(p.PerPage) {
		return fmt.Errorf("%sitems has %d entries, exceeding perPage %d; bound the page to perPage", where, len(p.Items), p.PerPage)
	}
	for i, item := range p.Items {
		if err := item.Validate(); err != nil {
			return fmt.Errorf("%sitems[%d]: %w", where, i, err)
		}
	}
	return nil
}
