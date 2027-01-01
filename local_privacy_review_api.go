package schema

import (
	"fmt"
	"strings"
	"time"

	jsonschema "github.com/swaggest/jsonschema-go"
)

// RedactionMark is what readers see in place of something a person redacted.
// The redaction rules write other marks, such as <EMAIL>. A client may draw a
// mark, for example as an empty box where an image was, and it must not take a
// mark for something the author wrote.
type RedactionMark string

const (
	// RedactionMarkText stands for a text or a whole message.
	RedactionMarkText RedactionMark = "[redacted]"
	// RedactionMarkImage stands for the data of an image. In the result of a tool
	// it is where the encoded data was.
	RedactionMarkImage RedactionMark = "[image redacted]"
)

// AllRedactionMarks is the canonical closed list.
var AllRedactionMarks = []RedactionMark{RedactionMarkText, RedactionMarkImage}

func (m RedactionMark) IsValid() bool { return inSet(m, AllRedactionMarks) }

// JSONSchema implements jsonschema.Exposer.
func (RedactionMark) JSONSchema() (jsonschema.Schema, error) {
	return closedStringEnumSchema("Redaction Mark", "What readers see in place of something a person redacted", AllRedactionMarks), nil
}

// PrivacyReviewGroup says what an item of a review is, and so which step it
// belongs to.
type PrivacyReviewGroup string

const (
	// PrivacyReviewGroupImages: an image that a tool returned or that is in a text.
	PrivacyReviewGroupImages PrivacyReviewGroup = "images"
	// PrivacyReviewGroupOwnImages: an image the person attached. It stays out
	// unless they include it, and an undecided one is not published.
	PrivacyReviewGroupOwnImages PrivacyReviewGroup = "own_images"
	// PrivacyReviewGroupPossiblePasswords: a possible password or key, or the
	// content of a file that holds them. It is the only group whose undecided
	// items stop a publish by hand.
	PrivacyReviewGroupPossiblePasswords PrivacyReviewGroup = "possible_passwords"
	PrivacyReviewGroupEmails            PrivacyReviewGroup = "emails"
	// PrivacyReviewGroupLinks: a link that anyone who has it can open.
	PrivacyReviewGroupLinks           PrivacyReviewGroup = "links"
	PrivacyReviewGroupPersonalDetails PrivacyReviewGroup = "personal_details"
	PrivacyReviewGroupOther           PrivacyReviewGroup = "other"
	// PrivacyReviewGroupInstructions: the instruction files an agent loaded by
	// itself, such as CLAUDE.md and AGENTS.md. They are one choice for a session
	// and no items: PrivacyReviewSession.Instructions holds them.
	PrivacyReviewGroupInstructions PrivacyReviewGroup = "instructions"
	// PrivacyReviewGroupMemory: the memory files an agent loaded by itself, in
	// PrivacyReviewSession.Memory.
	PrivacyReviewGroupMemory PrivacyReviewGroup = "memory"
	// PrivacyReviewGroupSuggestions: what the person's agent proposes to redact.
	PrivacyReviewGroupSuggestions PrivacyReviewGroup = "suggestions"
	// PrivacyReviewGroupRedacted: what the redaction rules take out. It stays out
	// unless the person leaves it in.
	PrivacyReviewGroupRedacted PrivacyReviewGroup = "redacted"
	// PrivacyReviewGroupAdded: a text or a message the person redacted without
	// being asked.
	PrivacyReviewGroupAdded PrivacyReviewGroup = "added"
)

// AllPrivacyReviewGroups is the canonical closed list, in the order of a review.
var AllPrivacyReviewGroups = []PrivacyReviewGroup{
	PrivacyReviewGroupImages, PrivacyReviewGroupOwnImages, PrivacyReviewGroupPossiblePasswords, PrivacyReviewGroupEmails, PrivacyReviewGroupLinks,
	PrivacyReviewGroupPersonalDetails, PrivacyReviewGroupOther, PrivacyReviewGroupInstructions, PrivacyReviewGroupMemory,
	PrivacyReviewGroupSuggestions, PrivacyReviewGroupRedacted, PrivacyReviewGroupAdded,
}

func (g PrivacyReviewGroup) IsValid() bool { return inSet(g, AllPrivacyReviewGroups) }

// JSONSchema implements jsonschema.Exposer.
func (PrivacyReviewGroup) JSONSchema() (jsonschema.Schema, error) {
	return closedStringEnumSchema("Privacy Review Group", "What an item of a review is, in the order of the review", AllPrivacyReviewGroups), nil
}

// PrivacyReviewChoice is one of the two answers a person gives.
type PrivacyReviewChoice string

const (
	PrivacyReviewChoiceRedact  PrivacyReviewChoice = "redact"
	PrivacyReviewChoiceLeaveIn PrivacyReviewChoice = "leave-in"
)

// AllPrivacyReviewChoices is the canonical closed list.
var AllPrivacyReviewChoices = []PrivacyReviewChoice{PrivacyReviewChoiceRedact, PrivacyReviewChoiceLeaveIn}

func (c PrivacyReviewChoice) IsValid() bool { return inSet(c, AllPrivacyReviewChoices) }

// JSONSchema implements jsonschema.Exposer.
func (PrivacyReviewChoice) JSONSchema() (jsonschema.Schema, error) {
	return closedStringEnumSchema("Privacy Review Choice", "Whether an item is redacted or left in", AllPrivacyReviewChoices), nil
}

// PrivacyReviewAgentState says where the person's agent is in reading the
// session.
type PrivacyReviewAgentState string

const (
	PrivacyReviewAgentNotAsked PrivacyReviewAgentState = "not-asked"
	// PrivacyReviewAgentWaiting: the person asked, and no agent read the session yet.
	PrivacyReviewAgentWaiting PrivacyReviewAgentState = "waiting"
	PrivacyReviewAgentReading PrivacyReviewAgentState = "agent-reading"
	PrivacyReviewAgentDone    PrivacyReviewAgentState = "done"
	// PrivacyReviewAgentNotWaiting: the person does not wait any more. Suggestions
	// that still come are kept.
	PrivacyReviewAgentNotWaiting PrivacyReviewAgentState = "not-waiting"
)

// AllPrivacyReviewAgentStates is the canonical closed list.
var AllPrivacyReviewAgentStates = []PrivacyReviewAgentState{
	PrivacyReviewAgentNotAsked, PrivacyReviewAgentWaiting, PrivacyReviewAgentReading, PrivacyReviewAgentDone, PrivacyReviewAgentNotWaiting,
}

func (s PrivacyReviewAgentState) IsValid() bool { return inSet(s, AllPrivacyReviewAgentStates) }

// JSONSchema implements jsonschema.Exposer.
func (PrivacyReviewAgentState) JSONSchema() (jsonschema.Schema, error) {
	return closedStringEnumSchema("Privacy Review Agent State", "Where the person's agent is in reading the session", AllPrivacyReviewAgentStates), nil
}

// PrivacyReviewPlace is one place of an item in the transcript as it was
// recorded. A text that stands twice in a message has two of them.
type PrivacyReviewPlace struct {
	// ID is absent for an image and a whole message, which have no single places
	// to choose.
	ID         string `json:"id,omitempty" description:"Names the place in PrivacyReviewAnswer.leftIn. It stays the same when the session grows. Absent for an image and for a whole message, of which no single place can be left in"`
	TurnIndex  int    `json:"turnIndex" minimum:"0" description:"Zero-based position in the session's sessionDetail.turns"`
	ToolCallID string `json:"toolCallId,omitempty" description:"The tool call of the turn that holds the item"`
	Text       string `json:"text,omitempty" description:"What stands there, as recorded. Absent when it reads like the text of the item"`
	Before     string `json:"before,omitempty" description:"The words before it in the same text, cut to a short length"`
	After      string `json:"after,omitempty" description:"The words after it in the same text, cut to a short length"`
	// Likely is what a page ticks before the person chooses among the places.
	Likely   bool `json:"likely,omitempty" description:"It looks like a password, or like something else a rule or the check finds, at this place, for example because of the name before it. A page that lets the person choose single places starts with these ticked"`
	Redacted bool `json:"redacted,omitempty" description:"Readers do not see it there with the choices so far. A place that the person left in and that Peasant cannot find again with certainty is redacted"`
}

// PrivacyReviewImage describes the image an item is about. Its data is served by
// getPrivacyReviewImage.
type PrivacyReviewImage struct {
	ID        string `json:"id" pattern:"^[0-9a-f]{64}$" description:"Digest of the encoded image, the same wherever the image is"`
	MediaType string `json:"mediaType"`
	Bytes     int    `json:"bytes" minimum:"0"`
	Tool      string `json:"tool,omitempty" description:"Name of the tool that returned it"`
}

// PrivacyReviewItem is one thing the person can decide about. The same text or
// image in many places is one item.
type PrivacyReviewItem struct {
	ID string `json:"id" minLength:"1" description:"Names the item in setPrivacyReviewChoices. It is stable while the review stays"`
	// SessionID differs from the review's own when the item is in a subagent
	// session, which is published with the session.
	SessionID string             `json:"sessionId" minLength:"1"`
	Group     PrivacyReviewGroup `json:"group"`
	Kind      string             `json:"kind" description:"What was found, as an open token such as possible_credential, credential_file, keys or paths. missing says that something the person redacted is not where it was: such an item has no text and no places, and nothing of the session is published, automatic publishing included, until they looked at the session and answered. redact keeps the redaction. leave-in ends it, except where its text still stands: there it stays redacted, as an item with a text. forgotten says that a prune made Peasant forget which short texts the person redacted. It has no text and no places either, takes no choice, and holds the session until an answer with done"`
	// Text is the exact text as recorded, a possible password included. It is
	// served to this computer's own page only, and no other client may ask for it.
	Text        string               `json:"text,omitempty" description:"The exact text as recorded. Absent for an image, for a whole file and for the kinds missing and forgotten"`
	Replacement string               `json:"replacement,omitempty" description:"What readers see in its place when it is redacted"`
	Reason      string               `json:"reason,omitempty" description:"Why the agent suggests it"`
	Agent       string               `json:"agent,omitempty" description:"Harness name of the agent that suggested it"`
	Image       *PrivacyReviewImage  `json:"image,omitempty" nullable:"false"`
	Places      []PrivacyReviewPlace `json:"places" nullable:"false" description:"Where it is, in the order of the transcript. Empty when the transcript does not show it"`
	// Choice is absent while the person has not decided. An undecided item of the
	// groups redacted and own_images is not published. Any other undecided item
	// would be. With redact, single places can still be left in: Places says which.
	Choice *PrivacyReviewChoice `json:"choice,omitempty" nullable:"false"`
	Always bool                 `json:"always,omitempty" description:"The text is redacted in every transcript from now on"`
	// OtherSessions says that a text redacted here is redacted elsewhere too: a
	// session and its subagent sessions follow each other. leave-in ends the
	// redaction in all of them. What a rule redacts is left in for one session.
	OtherSessions int `json:"otherSessions,omitempty" minimum:"0" description:"How many other sessions of this review hold the text the person redacted here. It is redacted in them too, and leave-in here ends it in all of them. Absent when there is none"`
}

// PrivacyReviewSession is the part of a review that is about one session.
type PrivacyReviewSession struct {
	SessionID string `json:"sessionId" minLength:"1"`
	Title     string `json:"title,omitempty" description:"The title as the redaction rules leave it"`
	// AllImages is the answer that covers every image, one that comes later
	// included. An answer about one image stands beside it.
	AllImages *PrivacyReviewChoice `json:"allImages,omitempty" nullable:"false"`
	// OwnImages is the same for the images the person attached. Absent leaves them
	// out, apart from those they included one by one.
	OwnImages   *PrivacyReviewChoice `json:"ownImages,omitempty" nullable:"false"`
	NewMessages int                  `json:"newMessages" minimum:"0" description:"Messages recorded after the reviewed copy. They are not published with it"`
	// Instructions and Memory are the files the agent loaded by itself. Each is
	// absent when it loaded none.
	Instructions    *PrivacyReviewLoadedFiles `json:"instructions,omitempty" nullable:"false"`
	Memory          *PrivacyReviewLoadedFiles `json:"memory,omitempty" nullable:"false"`
	ImagesKeptLocal int                       `json:"imagesKeptLocal" minimum:"0" description:"Images the person attached that stay on this computer with the choices so far"`
}

// PrivacyReviewLoadedFiles is one kind of file that an agent loaded by itself.
// Choice wins over Setting, and with neither the files are left out. leave-in
// includes them.
type PrivacyReviewLoadedFiles struct {
	Names   []string             `json:"names" nullable:"false" description:"File names without folders. A file whose name could say something private is only counted"`
	Count   int                  `json:"count" minimum:"1" description:"How many files there are, the named ones included"`
	Choice  *PrivacyReviewChoice `json:"choice,omitempty" nullable:"false" description:"What the person chose for this transcript. It wins over setting"`
	Setting *PrivacyReviewChoice `json:"setting,omitempty" nullable:"false" description:"What the settings always do with these files. Absent when they say to ask each time"`
}

// PrivacyReviewFile is one file that an agent loaded by itself, as the session
// recorded it.
type PrivacyReviewFile struct {
	Group PrivacyReviewGroup `json:"group" description:"instructions or memory"`
	Name  string             `json:"name,omitempty" description:"File name without folders. Absent when PrivacyReviewLoadedFiles.names leaves it out"`
	Text  string             `json:"text" description:"What the agent loaded, as recorded"`
	// TurnIndex is absent when no turn of the transcript shows where it was loaded.
	TurnIndex *int `json:"turnIndex,omitempty" nullable:"false" minimum:"0" description:"The turn in which the agent loaded it, as a zero-based position in the session's sessionDetail.turns. Absent when the transcript does not show where"`
}

// PrivacyReviewFiles is the answer of getPrivacyReviewFiles. Like the texts of a
// review it is for this computer's own page only.
type PrivacyReviewFiles struct {
	Files []PrivacyReviewFile `json:"files" nullable:"false"`
}

// Validate checks the group and the name of every file.
func (f PrivacyReviewFiles) Validate() error {
	const where = "privacy review files validation failed at schema.PrivacyReviewFiles.Validate: "
	if f.Files == nil {
		return fmt.Errorf(where + "files is null; emit [] when the agent loaded none")
	}
	for i, file := range f.Files {
		if file.Group != PrivacyReviewGroupInstructions && file.Group != PrivacyReviewGroupMemory {
			return fmt.Errorf(where+"file %d has the group %q; emit instructions or memory", i, file.Group)
		}
		if strings.ContainsAny(file.Name, `/\`) {
			return fmt.Errorf(where+"the name of file %d holds a folder; emit the last part of the path", i)
		}
		if file.TurnIndex != nil && *file.TurnIndex < 0 {
			return fmt.Errorf(where+"file %d has a negative turnIndex; emit a position in sessionDetail.turns, or omit it", i)
		}
	}
	return nil
}

func (f PrivacyReviewLoadedFiles) validate() error {
	if f.Names == nil || f.Count < 1 || f.Count < len(f.Names) {
		return fmt.Errorf("%d files with %d names; emit names, [] when none can be shown, and a count of every file, or omit the field", f.Count, len(f.Names))
	}
	for _, name := range f.Names {
		if name == "" || strings.ContainsAny(name, `/\`) {
			return fmt.Errorf("a file name is empty or holds a folder; emit the last part of the path")
		}
	}
	for _, choice := range []*PrivacyReviewChoice{f.Choice, f.Setting} {
		if choice != nil && !choice.IsValid() {
			return fmt.Errorf("%q is outside the closed set; emit a member of schema.AllPrivacyReviewChoices", *choice)
		}
	}
	return nil
}

// PrivacyReview is what a person looks at before publishing: one copy of a
// session and of its subagent sessions, what was found in it, and what they
// chose. Every item is here, the ones they decided included.
type PrivacyReview struct {
	SessionID string `json:"sessionId" minLength:"1"`
	// OutOfDate is true when the redaction rules or the reviewed messages are
	// other ones now. The person has to look again, with startPrivacyReview,
	// before anything is published. New messages alone do not set it.
	OutOfDate bool `json:"outOfDate"`
	// StartedAt tells one review of a session from the next. An agent that reads
	// a session starts a new review when the last one is out of date, so a client
	// that sees another time shows the session from the start again.
	StartedAt  time.Time               `json:"startedAt"`
	Sessions   []PrivacyReviewSession  `json:"sessions" nullable:"false" minItems:"1" description:"The session first, then its subagent sessions"`
	Items      []PrivacyReviewItem     `json:"items" nullable:"false" description:"In the order of the review"`
	AgentState PrivacyReviewAgentState `json:"agentState"`
	Agent      string                  `json:"agent,omitempty" description:"Harness name of the agent that reads or read the session"`
	// AgentPrompt is the text the person gives their agent.
	AgentPrompt string `json:"agentPrompt" minLength:"1" description:"What the person gives any agent so that it reads the session and hands in suggestions"`
}

// Validate checks the closed sets and that every item belongs to a session of
// the review.
func (r PrivacyReview) Validate() error {
	const where = "privacy review validation failed at schema.PrivacyReview.Validate: "
	if r.SessionID == "" || len(r.Sessions) == 0 || r.Sessions[0].SessionID != r.SessionID {
		return fmt.Errorf(where + "the first session is not the reviewed one; a client cannot tell what is published; emit the session, then its subagent sessions")
	}
	if r.Items == nil {
		return fmt.Errorf(where + "items is null; emit [] when nothing was found")
	}
	if r.StartedAt.IsZero() {
		return fmt.Errorf(where + "startedAt is the zero time; a client cannot tell this review from the last one; emit when it was started")
	}
	if !r.AgentState.IsValid() {
		return fmt.Errorf(where+"agentState %q is outside the closed set; emit a member of schema.AllPrivacyReviewAgentStates", r.AgentState)
	}
	if strings.TrimSpace(r.AgentPrompt) == "" {
		return fmt.Errorf(where + "agentPrompt is blank; the person has nothing to give their agent; emit the prompt")
	}
	known := make(map[string]struct{}, len(r.Sessions))
	for _, session := range r.Sessions {
		if _, twice := known[session.SessionID]; twice || session.SessionID == "" {
			return fmt.Errorf(where + "a session has no id or is listed twice; list each session once")
		}
		known[session.SessionID] = struct{}{}
		for name, choice := range map[string]*PrivacyReviewChoice{"allImages": session.AllImages, "ownImages": session.OwnImages} {
			if choice != nil && !choice.IsValid() {
				return fmt.Errorf(where+"%s %q is outside the closed set; emit a member of schema.AllPrivacyReviewChoices", name, *choice)
			}
		}
		for _, files := range []*PrivacyReviewLoadedFiles{session.Instructions, session.Memory} {
			if files == nil {
				continue
			}
			if err := files.validate(); err != nil {
				return fmt.Errorf(where+"the instruction or memory files of session %q: %w", session.SessionID, err)
			}
		}
	}
	items := make(map[string]struct{}, len(r.Items))
	for _, item := range r.Items {
		if _, twice := items[item.ID]; twice || item.ID == "" {
			return fmt.Errorf(where + "an item has no id or shares it with another; an answer could reach the wrong one; give each item its own id")
		}
		items[item.ID] = struct{}{}
		if _, ok := known[item.SessionID]; !ok {
			return fmt.Errorf(where+"item %q is in a session the review does not list; emit the session", item.ID)
		}
		if !item.Group.IsValid() {
			return fmt.Errorf(where+"item %q has group %q, which is outside the closed set; emit a member of schema.AllPrivacyReviewGroups", item.ID, item.Group)
		}
		if item.Group == PrivacyReviewGroupInstructions || item.Group == PrivacyReviewGroupMemory {
			return fmt.Errorf(where+"item %q is about files the agent loaded; emit them as %s of the session", item.ID, item.Group)
		}
		if item.Choice != nil && !item.Choice.IsValid() {
			return fmt.Errorf(where+"item %q has choice %q, which is outside the closed set; emit a member of schema.AllPrivacyReviewChoices", item.ID, *item.Choice)
		}
		if item.Places == nil {
			return fmt.Errorf(where+"item %q has null places; emit [] when the transcript does not show it", item.ID)
		}
		places := make(map[string]struct{}, len(item.Places))
		for _, place := range item.Places {
			if place.ID == "" {
				continue
			}
			if _, twice := places[place.ID]; twice {
				return fmt.Errorf(where+"two places of item %q share an id; an answer could reach the wrong one; give each place its own id", item.ID)
			}
			places[place.ID] = struct{}{}
		}
		if item.Image != nil && item.Text != "" {
			return fmt.Errorf(where+"item %q is both a text and an image; emit one of them", item.ID)
		}
	}
	return nil
}

// PrivacyReviewAnswer is one decision. It names exactly one thing: an item of
// the review, a text, a turn, or a whole group.
type PrivacyReviewAnswer struct {
	// SessionID is needed for a text, a turn or a group of a subagent session.
	SessionID string `json:"sessionId,omitempty" description:"The subagent session the answer is about; omit for the session itself"`
	ItemID    string `json:"itemId,omitempty" minLength:"1"`
	Text      string `json:"text,omitempty" minLength:"1" description:"A text the person marked, exactly as recorded. It is redacted wherever it is in the session and its subagent sessions"`
	TurnIndex *int   `json:"turnIndex,omitempty" nullable:"false" minimum:"0" description:"A turn to redact whole, with its tool calls"`
	// Group is images, own_images, instructions or memory. For images it covers
	// later ones too. For the files an agent loaded it wins over the setting, in this
	// transcript only.
	Group PrivacyReviewGroup `json:"group,omitempty" description:"images, own_images, instructions or memory: every item of the group"`
	// Choice is null to undo an earlier leave-in, for files too, so that it is
	// asked again.
	// A redaction has no such answer: only leave-in for that very text ends it,
	// also when the text is not in the session any more.
	Choice *PrivacyReviewChoice `json:"choice" nullable:"true" required:"true"`
	// LeftIn replaces the list of an earlier answer. Without it the text is
	// redacted wherever it is.
	LeftIn []string `json:"leftIn,omitempty" nullable:"false" description:"PrivacyReviewPlace.id of the places where the text stays although it is redacted everywhere else, also where it comes later. Only with itemId and choice redact, and not with always"`
	Always bool     `json:"always,omitempty" description:"Save the text in the settings, so it is redacted in every transcript from now on. Only with choice redact, and refused for a possible password, which is never saved in the settings"`
	Done   bool     `json:"done,omitempty" description:"Only with itemId of an item of the kind forgotten, and choice null: the person has gone through the review and redacted again what should stay redacted. Refused while messages came in since the review started, or another item still holds the session"`
}

// PrivacyReviewChoicesRequest is the body of setPrivacyReviewChoices.
type PrivacyReviewChoicesRequest struct {
	Answers []PrivacyReviewAnswer `json:"answers" nullable:"false" minItems:"1"`
}

// Validate checks that every answer names one thing.
func (r PrivacyReviewChoicesRequest) Validate() error {
	const where = "privacy review choices validation failed at schema.PrivacyReviewChoicesRequest.Validate: "
	if len(r.Answers) == 0 {
		return fmt.Errorf(where + "answers is empty; nothing would change; send at least one answer")
	}
	for i, answer := range r.Answers {
		named := 0
		for _, is := range []bool{answer.ItemID != "", answer.Text != "", answer.TurnIndex != nil, answer.Group != ""} {
			if is {
				named++
			}
		}
		if named != 1 {
			return fmt.Errorf(where+"answer %d names %d things; name exactly one of itemId, text, turnIndex and group", i, named)
		}
		if answer.TurnIndex != nil && *answer.TurnIndex < 0 {
			return fmt.Errorf(where+"answer %d has a negative turnIndex; send a position in sessionDetail.turns", i)
		}
		if answer.Group != "" && !inSet(answer.Group, []PrivacyReviewGroup{PrivacyReviewGroupImages, PrivacyReviewGroupOwnImages, PrivacyReviewGroupInstructions, PrivacyReviewGroupMemory}) {
			return fmt.Errorf(where+"answer %d is about the whole group %q; only images, own_images, instructions and memory have one answer for all", i, answer.Group)
		}
		if answer.Choice != nil && !answer.Choice.IsValid() {
			return fmt.Errorf(where+"answer %d has choice %q, which is outside the closed set; send a member of schema.AllPrivacyReviewChoices or null", i, *answer.Choice)
		}
		if answer.Always && (answer.Choice == nil || *answer.Choice != PrivacyReviewChoiceRedact || answer.Text == "" && answer.ItemID == "") {
			return fmt.Errorf(where+"answer %d is for every transcript and does not redact a text; send always only with a text or an item and choice redact", i)
		}
		if len(answer.LeftIn) > 0 && (answer.ItemID == "" || answer.Choice == nil || *answer.Choice != PrivacyReviewChoiceRedact || answer.Always) {
			return fmt.Errorf(where+"answer %d leaves single places in and does not redact an item in this session; send leftIn only with itemId and choice redact, without always", i)
		}
		if answer.Done && (answer.ItemID == "" || answer.Choice != nil) {
			return fmt.Errorf(where+"answer %d is done and names no item or has a choice; send done only with the itemId of a forgotten item and choice null", i)
		}
	}
	return nil
}

// PrivacyReviewResult is the answer of preparePrivacyReview.
type PrivacyReviewResult struct {
	// Approval stands for the copy, the rules, the choices and the text that
	// comes out of them. pushSyncSessions publishes exactly that or refuses.
	Approval string `json:"approval" pattern:"^[0-9a-f]{64}$"`
}

// PrivacyReviewAgentRequest is the body of setPrivacyReviewAgent.
type PrivacyReviewAgentRequest struct {
	State PrivacyReviewAgentState `json:"state" description:"waiting to wait for an agent's suggestions, or stopped to go on without them"`
}

// Validate refuses a state that only an agent can reach.
func (r PrivacyReviewAgentRequest) Validate() error {
	if r.State != PrivacyReviewAgentWaiting && r.State != PrivacyReviewAgentNotWaiting {
		return fmt.Errorf("privacy review agent validation failed at schema.PrivacyReviewAgentRequest.Validate: state %q cannot be set by the person; send waiting or stopped", r.State)
	}
	return nil
}

// SyncPushReview says that a person reviewed a session of a push.
type SyncPushReview struct {
	SessionID string `json:"sessionId" minLength:"1"`
	Approval  string `json:"approval" pattern:"^[0-9a-f]{64}$" description:"From preparePrivacyReview"`
}

// AutoPublishedSession is a session that automatic publishing sent. A client
// reads its title, who can read it now and whether it was unshared from the
// reads that own them.
type AutoPublishedSession struct {
	SessionID   string    `json:"sessionId" minLength:"1"`
	PublishedAt time.Time `json:"publishedAt"`
	Repository  string    `json:"repository" minLength:"1" description:"The repository of the commit or push that published it, such as acme/tools"`
	// Check is absent while the check that runs afterwards has not finished.
	Check *AutoPublishedCheck `json:"check,omitempty" nullable:"false"`
}

// AutoPublishedSessionsResponse is the response of GET
// /api/v1/publications/automatic.
type AutoPublishedSessionsResponse struct {
	Sessions []AutoPublishedSession `json:"sessions" nullable:"false" description:"Newest first"`
}

// Validate checks that each session appears once.
func (r AutoPublishedSessionsResponse) Validate() error {
	const where = "auto-published sessions validation failed at schema.AutoPublishedSessionsResponse.Validate: "
	if r.Sessions == nil {
		return fmt.Errorf(where + "sessions is null; emit [] when nothing was published automatically")
	}
	seen := make(map[string]struct{}, len(r.Sessions))
	for _, session := range r.Sessions {
		if _, twice := seen[session.SessionID]; twice || session.SessionID == "" {
			return fmt.Errorf(where + "a session has no id or is listed twice; list each session once, with its latest publish")
		}
		seen[session.SessionID] = struct{}{}
		if session.Repository == "" || session.PublishedAt.IsZero() {
			return fmt.Errorf(where+"session %q lacks its repository or the time it was published; the person cannot tell which push it came from; emit both", session.SessionID)
		}
	}
	return nil
}

// AutoPublishedCheck is what the check found in a session that was published
// automatically.
type AutoPublishedCheck struct {
	PossiblePasswords int `json:"possiblePasswords" minimum:"0"`
	Images            int `json:"images" minimum:"0"`
}

// PrivacyReviewErrorCode is the machine-readable reason a review route refused. A client parses it against
// AllPrivacyReviewErrorCodes and reads a code it does not know as a generic
// failure. Each code answers with exactly one HTTP status.
type PrivacyReviewErrorCode string

const (
	// PrivacyReviewErrorNotFound: no review of the session was started, or no
	// stored session has this id.
	PrivacyReviewErrorNotFound PrivacyReviewErrorCode = "review_not_found"
	// PrivacyReviewErrorLookAgain: the rules, the choices or the reviewed
	// messages changed since the person looked, or a missing item has no
	// answer. A push refuses with SyncJobErrorLookAgain, or with
	// SyncJobErrorUndecided for such an item.
	PrivacyReviewErrorLookAgain PrivacyReviewErrorCode = "review_look_again"
	// PrivacyReviewErrorItemGone: an answer names something the review does not
	// hold. Nothing was changed.
	PrivacyReviewErrorItemGone PrivacyReviewErrorCode = "review_item_gone"
	// PrivacyReviewErrorNotPublishable: the session cannot be published as it is
	// stored. getSyncRedactions says why with a code of its own.
	PrivacyReviewErrorNotPublishable PrivacyReviewErrorCode = "review_not_publishable"
	// PrivacyReviewErrorTooLarge: what would be published is over the size limit.
	// The person can still review it, for example to redact images.
	PrivacyReviewErrorTooLarge PrivacyReviewErrorCode = "review_too_large"
)

// AllPrivacyReviewErrorCodes is the canonical closed list.
var AllPrivacyReviewErrorCodes = []PrivacyReviewErrorCode{
	PrivacyReviewErrorNotFound, PrivacyReviewErrorLookAgain,
	PrivacyReviewErrorItemGone, PrivacyReviewErrorNotPublishable, PrivacyReviewErrorTooLarge,
}

var privacyReviewErrorStatuses = map[PrivacyReviewErrorCode]int{
	PrivacyReviewErrorNotFound:       404,
	PrivacyReviewErrorLookAgain:      409,
	PrivacyReviewErrorItemGone:       409,
	PrivacyReviewErrorNotPublishable: 422,
	PrivacyReviewErrorTooLarge:       422,
}

// NewPrivacyReviewErrorCode refuses a token outside the closed set.
func NewPrivacyReviewErrorCode(raw string) (PrivacyReviewErrorCode, error) {
	code := PrivacyReviewErrorCode(raw)
	if !code.IsValid() {
		return "", enumInputError("PrivacyReviewErrorCode", raw, stringValues(AllPrivacyReviewErrorCodes))
	}
	return code, nil
}

// HTTPStatus is the status the code answers with. A value outside the closed
// set returns 0, which is not a status to write.
func (c PrivacyReviewErrorCode) HTTPStatus() int { return privacyReviewErrorStatuses[c] }

func (c PrivacyReviewErrorCode) IsValid() bool  { return inSet(c, AllPrivacyReviewErrorCodes) }
func (c PrivacyReviewErrorCode) String() string { return string(c) }

// JSONSchema implements jsonschema.Exposer.
func (PrivacyReviewErrorCode) JSONSchema() (jsonschema.Schema, error) {
	return closedStringEnumSchema("Privacy Review Error Code", "Machine-readable reason a review route refused. Each token answers with one HTTP status", AllPrivacyReviewErrorCodes), nil
}
