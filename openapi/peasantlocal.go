package openapi

import (
	"encoding/json"
	"fmt"
	"net/http"
	"reflect"
	"sort"
	"strings"

	schema "github.com/peasant-labs/schema"
	jsonschema "github.com/swaggest/jsonschema-go"
	openapicore "github.com/swaggest/openapi-go"
	"github.com/swaggest/openapi-go/openapi31"
)

const (
	localTranscriptSegmentsPath = "/api/v1/sessions/{id}/transcript/segments"
	localTranscriptSegmentPath  = "/api/v1/sessions/{id}/transcript/segments/{index}"
	localTranscriptWindowPath   = "/api/v1/sessions/{id}/transcript/window"
	localTranscriptOutlinePath  = "/api/v1/sessions/{id}/transcript/outline" // unstring-allow: go-endpoint-literal — OpenAPI route declaration source of truth
	localSessionChildrenPath    = "/api/v1/sessions/{id}/children"           // unstring-allow: go-endpoint-literal — OpenAPI route declaration source of truth
	localSyncSessionsPath       = "/api/v1/sync/sessions"                    // unstring-allow: go-endpoint-literal — OpenAPI route declaration source of truth
)

// groupedPageDescription states how the grouped sessions and search reads take
// the shared offset page query. The parameter schemas come from
// schema.OffsetPageQuery, the definition the grouped sync read also embeds.
const groupedPageDescription = "On view=grouped, the response is an offset page of top-level units, each an ordinary transcript with its helper groups or a context container. " +
	"page is one-based and omitted defaults to 1; perPage counts top-level units, 25, 50, or 100, and omitted defaults to 25. " +
	"A page below 1, a perPage outside that set, and an empty, malformed, or repeated page or perPage return 400, the same rules as the grouped sync read. " +
	"page and perPage apply only to view=grouped; the flat response is not paged."

// BuildPeasantLocalAPISpec builds an OpenAPI 3.1 specification for the local web dashboard API v1.0.
// It includes REST routes (/health, /sessions, /config/mock, /shutdown),
// WebSocket channel message schemas (DashboardPayload, SessionsPayload,
// SessionDetailPayload, SessionDetailHeaderPayload, TrendsPayload,
// QualityPayload, LocalKickstartEvent), and the declared transcript-read payloads
// (TranscriptSegmentDirectory, TranscriptSegment, TranscriptWindow and their
// rows) as JSON Schema components.
func BuildPeasantLocalAPISpec() (*openapi31.Spec, error) {
	r := openapi31.NewReflector()
	registerHarnessSchema(r)
	registerSyncPageName(r)
	r.Spec.Info.
		WithTitle("Peasant Local Dashboard API").
		// Derived from PeasantLocalAPIVersion (single source — see package doc).
		WithVersion(PeasantLocalAPIVersion).
		WithDescription("Local web dashboard API for viewing AI agent session analytics. " +
			"Includes REST endpoints and WebSocket channel message schemas.")

	// --- REST routes ---

	// GET /api/v1/health
	if err := addRESTOp(r, http.MethodGet, "/api/v1/health",
		"getHealth", "Health check endpoint.", []string{"health"},
		nil, new(schema.HealthResponse)); err != nil {
		return nil, err
	}

	// GET /api/v1/sessions. The view parameter is opt-in; consumers that omit it
	// continue to receive SessionsPayload from existing servers. page and
	// perPage are the shared offset page query the grouped sync read takes.
	if err := addRESTOp(r, http.MethodGet, "/api/v1/sessions",
		"listSessions", "List session summaries. The saved ingestion selection never narrows this read: a stored session is not withheld because that selection would leave it out of a future ingest. Independent origin, index-readiness, and query rules still apply, so the list holds every eligible stored session. "+groupedPageDescription, []string{"sessions"},
		new(struct {
			View string `query:"view" description:"Set to grouped to return owner-nested helper groups" enum:"grouped"`
			schema.OffsetPageQuery
		}), new(schema.LocalSessionListPayload)); err != nil {
		return nil, err
	}

	// GET /api/v1/sessions/{id}
	// The reflector requires path parameters to be declared via a request struct
	// with `path:"name"` tags. Use an anonymous struct here so the "id" path
	// parameter is registered correctly.
	if err := addRESTOp(r, http.MethodGet, "/api/v1/sessions/{id}",
		"getSession", "Get session detail by ID. The saved ingestion selection never refuses a stored session here: a session this computer has stored is not refused because that selection would leave it out of a future ingest.", []string{"sessions"},
		new(struct {
			ID string `path:"id"`
		}),
		new(schema.SessionDetailReadPayload)); err != nil {
		return nil, err
	}
	// GET /api/v1/sessions/{id}/transcript is the mounted full-transcript read.
	if err := addRESTOp(r, http.MethodGet, "/api/v1/sessions/{id}/transcript",
		"getSessionTranscript", "Get the flat additive session transcript by ID. The saved ingestion selection never refuses a stored session here: a session this computer has stored is not refused because that selection would leave it out of a future ingest.", []string{"sessions"},
		new(struct {
			ID string `path:"id"`
		}), new(schema.SessionDetailReadPayload)); err != nil {
		return nil, err
	}
	// Positioned reads are an additive Local API change. The v1 response shapes
	// remain available when the selector is omitted or requests generation 1.
	// GET /api/v1/sessions/{id}/transcript/segments is the transcript's only
	// global index: one ref per segment, never a row per turn.
	if err := addLocalOperations(r, []localOperationSpec{{
		method: http.MethodGet, path: localTranscriptSegmentsPath,
		id: "getSessionTranscriptSegments", tag: "sessions",
		description: "Read the transcript segment directory by session ID: the " +
			"transcript's only global index, one ref per segment with the cut's " +
			"revision and scalars and no turn content. Each ref names its segment " +
			"ordinal and the closed range of sparse turn identities it covers; the " +
			"segment read serves those turns. A session of zero segments answers an " +
			"empty segments array with totalSegments 0. Above 10,000 segments the " +
			"read serves one page of 10,000 refs, keeps the true totalSegments, and " +
			"sets directoryPage and directoryPerPage; page is one-based, omitted " +
			"defaults to 1, and a request past the last page is served the last " +
			"page. The directory is cut under the store revision it reports; a " +
			"segment cut under another revision must not be placed beside it. " +
			"revision is optional and the current revision is served when it is " +
			"omitted. The saved ingestion selection never narrows this stored read. " +
			"With v=2 the positioned directory selects main or a history section using partition and section; " +
			"its response uses PositionedDirectory. Invalid selectors are 400, a missing partition or page is 404, " +
			"a stale revision or representation is 409, and temporary load refusal is 503 with Retry-After.",
		requests: []interface{}{new(struct {
			ID string `path:"id"`
			transcriptSegmentsParams
			positionedQuery
		})},
		response:           new(schema.TranscriptSegmentDirectory),
		positionedResponse: new(schema.PositionedDirectory),
		errorStatuses:      []int{http.StatusBadRequest, http.StatusNotFound, http.StatusConflict, http.StatusInternalServerError, http.StatusServiceUnavailable},
		errorResponse:      new(LocalErrorResponse),
	}}); err != nil {
		return nil, err
	}

	// GET /api/v1/sessions/{id}/transcript/segments/{index} reads one segment's
	// whole turns. The directory declares the range; this read returns exactly
	// that range or refuses, because a short segment moves every later boundary.
	if err := addLocalOperations(r, []localOperationSpec{{
		method: http.MethodGet, path: localTranscriptSegmentPath,
		id: "getSessionTranscriptSegment", tag: "sessions",
		description: "Read one transcript segment by its directory ordinal. The " +
			"segment is cut on complete entries and whole turns, so every turn it " +
			"serves is whole and its firstTurn and lastTurn are exactly the range " +
			"the directory declared. Each turn row embeds the shared turn detail " +
			"beside truncated, the pre-bound byteLength, and an optional displayNumber " +
			"computed by the producer with CookTranscriptRows over the whole stored " +
			"partition (never over one segment's turns); when any turn in a segment " +
			"carries displayNumber every turn in that segment carries one, and a " +
			"consumer shows it as given. hasOlder and hasNewer " +
			"say whether the transcript continues on that side. revision is " +
			"optional and the current revision is served when it is omitted. A " +
			"non-numeric or negative index is a 400, an index at or past " +
			"totalSegments is a 404 naming the directory's segment count, and a " +
			"stale revision is a 409 naming both revisions. When the store returns " +
			"fewer turns than the directory declared, the read answers 409 with the " +
			"declared and returned ranges and the re-index command rather than " +
			"serving a short segment. The saved ingestion selection never narrows " +
			"this stored read. With v=2 the positioned segment uses partition and section " +
			"and carries server-numbered rows. Invalid selectors are 400, a missing segment is 404, " +
			"a stale revision or representation is 409, and temporary load refusal is 503 with Retry-After.",
		requests: []interface{}{new(struct {
			ID string `path:"id"`
			transcriptSegmentParams
			positionedQuery
		})},
		response:           new(schema.TranscriptSegment),
		positionedResponse: new(schema.PositionedSegment),
		errorStatuses:      []int{http.StatusBadRequest, http.StatusNotFound, http.StatusConflict, http.StatusInternalServerError, http.StatusServiceUnavailable},
		errorResponse:      new(LocalErrorResponse),
	}}); err != nil {
		return nil, err
	}

	// GET /api/v1/sessions/{id}/transcript/window resolves an anchor turn to a
	// contiguous window and answers a descriptor only. Turn content stays in the
	// segment read, so a window response cannot grow with the transcript.
	if err := addLocalOperations(r, []localOperationSpec{{
		method: http.MethodGet, path: localTranscriptWindowPath,
		id: "getSessionTranscriptWindow", tag: "sessions",
		description: "Resolve a turn identity to a contiguous transcript window " +
			"and answer a descriptor that names where the window is, never what is " +
			"in it. anchor is a non-negative turn identity: when the turn there is " +
			"a user turn it is the anchor, otherwise the read snaps to the nearest " +
			"lower user turn, or the nearest higher one when none is lower, and " +
			"requestedAnchor and anchorTurn report both. span is the number of " +
			"assistant turns collected on each side, 1..10, and omitted defaults to " +
			"the design value 10; the parameter narrows a window and cannot widen " +
			"it. The window is the contiguous range from the first collected turn " +
			"to the last, so every interleaved user, system, and subagent turn is " +
			"included. segments is the ordered contiguous run of segment ordinals " +
			"that covers the range; the viewer loads exactly those through the " +
			"segment read. hasOlder and hasNewer are true only when the transcript " +
			"continues past that edge. revision is optional and the current " +
			"revision is served when it is omitted. A missing, non-numeric, or " +
			"negative anchor and a span outside 1..10 are 400; a session with no " +
			"user turn is a 404, because a window requires one; a stale revision is " +
			"a 409 naming both revisions. The saved ingestion selection never " +
			"narrows this stored read. With v=2 the positioned window uses partition and section " +
			"and accepts an omitted anchor for the default window. OpenAPI retains the required v1 anchor " +
			"because parameter requiredness cannot depend on v. Invalid selectors are 400, a missing window is 404, " +
			"a stale revision or representation is 409, and temporary load refusal is 503 with Retry-After.",
		requests: []interface{}{new(struct {
			ID string `path:"id"`
			transcriptWindowParams
			positionedQuery
		})},
		response:           new(schema.TranscriptWindow),
		positionedResponse: new(schema.PositionedWindow),
		errorStatuses:      []int{http.StatusBadRequest, http.StatusNotFound, http.StatusConflict, http.StatusInternalServerError, http.StatusServiceUnavailable},
		errorResponse:      new(LocalErrorResponse),
	}}); err != nil {
		return nil, err
	}

	// GET /api/v1/sessions/{id}/transcript/outline serves zero-blob page-1 turn
	// outlines for progressive first paint without hydrating immutable blobs.
	if err := addLocalOperations(r, []localOperationSpec{{
		method: http.MethodGet, path: localTranscriptOutlinePath,
		id: "getSessionTranscriptOutline", tag: "sessions",
		description: "Read bounded page-1 structural turn outlines for a stored session " +
			"without opening immutable content blobs. limit defaults to 50 and accepts 1..200. " +
			"representation optionally revalidates session-scoped coherence and returns 409 on mismatch. " +
			"The saved ingestion selection never narrows this stored read.",
		requests: []interface{}{new(struct {
			ID             string `path:"id"`
			Limit          int    `query:"limit" description:"Maximum number of outline rows to return (1..200, default 50)" default:"50" minimum:"1" maximum:"200"`
			Representation string `query:"representation" description:"Optional session-scoped representation to revalidate; a mismatch returns 409."`
		})},
		response:      new(schema.TranscriptPageOutline),
		errorStatuses: []int{http.StatusBadRequest, http.StatusNotFound, http.StatusConflict, http.StatusInternalServerError, http.StatusServiceUnavailable},
		errorResponse: new(LocalErrorResponse),
	}}); err != nil {
		return nil, err
	}

	// GET /api/v1/sessions/{id}/children pages child (subagent) session summaries
	// for progressive subagent card hydration.
	if err := addLocalOperations(r, []localOperationSpec{{
		method: http.MethodGet, path: localSessionChildrenPath,
		id: "listSessionChildren", tag: "sessions",
		description: "List one bounded page of child (subagent) session summaries for a " +
			"stored parent session. page and perPage are the shared offset page query, " +
			"and perPage counts children. The saved ingestion selection never narrows " +
			"this stored read.",
		requests: []interface{}{new(struct {
			ID string `path:"id"`
			schema.OffsetPageQuery
		})},
		response:      new(schema.ChildSessionPage),
		errorStatuses: []int{http.StatusBadRequest, http.StatusNotFound, http.StatusInternalServerError, http.StatusServiceUnavailable},
		errorResponse: new(LocalErrorResponse),
	}}); err != nil {
		return nil, err
	}

	// GET /api/v1/attachments/{ref} serves one content-addressed image. The
	// path parameter pattern is schema.AttachmentRefPattern; a test holds the
	// emitted pattern equal to that constant.
	if err := addLocalOperations(r, []localOperationSpec{{
		method: http.MethodGet, path: schema.AttachmentRoutePath,
		id: schema.AttachmentRouteOperationID, tag: "attachments",
		description: "Read one stored image by its content address. The path " +
			"parameter ref is a lowercase 64-hex sha256. A well-formed ref whose " +
			"row and file exist answers 200 with the stored bytes as image/png or " +
			"image/jpeg and Cache-Control: public, max-age=31536000, immutable, " +
			"because the URL is the digest and a successful response never changes. " +
			"A malformed ref is 400 with JSON error code attachment_ref_malformed; " +
			"the body does not repeat the rejected ref. A well-formed ref with no " +
			"row, or a row whose file is missing, is 404 with JSON error code " +
			"attachment_not_found. This is a local read of bytes already stored on " +
			"this computer. It is not a publication route.",
		requests: []interface{}{new(struct {
			Ref string `path:"ref" pattern:"^[0-9a-f]{64}$" minLength:"64" maxLength:"64" description:"Lowercase 64-hex sha256 content address of the stored image"`
		})},
		response:      new(struct{}),
		errorStatuses: []int{schema.AttachmentRouteStatusMalformed, schema.AttachmentRouteStatusNotFound},
		errorResponse: new(LocalErrorResponse),
	}}); err != nil {
		return nil, err
	}

	// GET /api/v1/sessions/{id}/commits is the session's recorded commit
	// binding, the same one the review surfaces read.
	if err := addRESTOp(r, http.MethodGet, "/api/v1/sessions/{id}/commits",
		"getSessionCommits",
		"Get the commits recorded for one stored session. "+
			"The rows are the session's recorded session-to-commit bindings, the same "+
			"binding the review surfaces read, rather than a replay of the repository's "+
			"git log. A stored session with no recorded commits answers an empty array, "+
			"and an identifier that names no stored session is a 404 rather than an "+
			"empty list.",
		[]string{"sessions"},
		new(struct {
			ID string `path:"id"`
		}), new(schema.SessionCommitsResponse)); err != nil {
		return nil, err
	}
	// GET /api/v1/sessions/{id}/pull-requests is display-only evidence detected
	// from the session's own gh pr create calls.
	if err := addRESTOp(r, http.MethodGet, "/api/v1/sessions/{id}/pull-requests",
		"getSessionPullRequests",
		"Get the pull requests detected in one stored session's own `gh pr create` "+
			"tool calls. A row exists only when one recorded call both invokes "+
			"`gh pr create` and returns a GitHub pull request URL, so the answer is "+
			"display-only evidence of what the session did: it is not an access "+
			"boundary, it never widens who may read the transcript, and nothing is "+
			"posted to GitHub. A session with no detected pull request answers an empty "+
			"array, and an identifier that names no stored session is a 404 rather than "+
			"an empty list.",
		[]string{"sessions"},
		new(struct {
			ID string `path:"id"`
		}), new(schema.SessionPullRequestsResponse)); err != nil {
		return nil, err
	}
	// Explicit views share the sync resource; the omitted view is Home.
	if err := addLocalOperations(r, []localOperationSpec{{
		method: http.MethodGet, path: localSyncSessionsPath, id: "listSyncSessionsGrouped", tag: "sync",
		description:   "Omitted view serves the same bounded offset Home page as view=home; view=grouped preserves helper groups and their membership scopes. view=grouped returns an offset page of top-level units, each an ordinary transcript with its helper groups or a context container. On view=grouped, perPage counts top-level units: 25, 50, or 100, omitted defaults to 25, and zero, any other value, and a malformed or repeated perPage return 400. The grouping is built over the whole eligible set before paging, so a helper group never splits across pages. view=home returns items/nextItems offset pages of stored authoritative roots or general immediate children of parentSessionId, ordered by start time descending then local ID ascending. The saved ingestion selection is not applied as a direct browsing eligibility predicate: it excludes no root, child, or project option that the view's own eligibility rules admit, and counts and empty states derive from the eligible browsing set the caller's explicit filters select. Independent origin, index-readiness, publication, project, parent, and account rules still apply before paging, and an explicit publication=auto filter may reflect legitimate hook eligibility, so that filtered view can change with the selection while no unfiltered stored row is added or removed. For Home (view=home or an omitted view) and view=grouped, page is one-based and omitted defaults to 1, a page below 1 or a malformed or repeated page returns 400, and only empty nextItems means done: short or empty items may continue. For Home, maxItems omitted or zero defaults to 25; only 25, 50, and 100 are accepted, and negative, non-member, malformed or repeated values return 400. pageToken is retired: an empty value is absent, and a nonempty value returns 400 with recovery guidance to drop the continuation and request a page. Offset paging is not snapshot-stable; a new session can shift rows. Root project/publication filters apply before paging; child calls reject them. Unknown parents return 404 without child IDs. Page hydration is limited to returned IDs and includes stored titles, bounded redaction-safe previews and canonical publication state without audience. Auto filtering may inspect scanned candidate repositories. maxItems, parentSessionId, projectHash, and publication require view=home or an omitted view and are rejected for grouped and project-options; perPage requires view=grouped and is rejected for Home; project-options also rejects page and perPage. view=project-options returns the complete metadata-only stored root project picker, sorted by name then hash, deduplicated by hash and independent of publication/current project filters; no counts, Git summaries or enrichment. Reauthorize every request. A hydrated row still needs the saved selection for its publication metadata: when that metadata cannot be determined the read returns 500 with an actionable cause instead of omitting the row or reporting a fabricated flag, while a selection that merely excludes a session neither fails the read nor omits the row. Store failures return 500 and unavailable readers 503, never empty success.",
		requests:      []interface{}{new(schema.LocalSyncSessionsQuery)},
		response:      new(schema.LocalSyncSessionPage),
		errorStatuses: []int{http.StatusBadRequest, http.StatusNotFound, http.StatusInternalServerError, http.StatusServiceUnavailable},
		errorResponse: new(LocalErrorResponse),
	}}); err != nil {
		return nil, err
	}
	// GET /api/v1/session-groups/{groupId}/members requires the opaque scope
	// returned by the originating grouped list and accepts no route filters.
	if err := addRESTOp(r, http.MethodGet, "/api/v1/session-groups/{groupId}/members",
		"listLocalHelperGroupMembers", "List authorized saved helper sessions within the originating grouped query scope. The scope names that query, not a selection revision: the saved ingestion selection is not part of it, so changing that selection neither revokes an issued scope nor changes which members the originating rule admits. The originating grouped route's own eligibility and query predicate rules are kept, together with parent and group-scope integrity; this read adds no further browsing bound. page and perPage are the shared offset page query, and perPage counts members.", []string{"sessions"},
		new(struct {
			GroupID string `path:"groupId"`
			Scope   string `query:"scope" required:"true" description:"Opaque member scope from the originating grouped response"`
			schema.OffsetPageQuery
		}), new(schema.LocalHelperMembersPayload)); err != nil {
		return nil, err
	}

	// GET /api/v1/session-summaries
	// A sibling RESOURCE rather than a path under /api/v1/sessions: getSession
	// already occupies /api/v1/sessions/{id}, so a by-id collection nested there
	// would be ambiguous against it. Annotation types sit beside annotations for
	// the same reason.
	if err := addRESTOp(r, http.MethodGet, "/api/v1/session-summaries",
		"getSessionSummariesByID",
		"Get session summaries for an explicit set of session identifiers. "+
			"This operation resolves links, so it applies NEITHER origin scope "+
			"NOR the saved ingestion selection: a stored session is returned here "+
			"when its identifier is named, even when its origin keeps it out of a "+
			"list, and the saved ingestion selection never narrows a stored read. "+
			"An identifier that names "+
			"no session on this machine is omitted from the response rather than "+
			"failing the batch, so a partially stale link still resolves the "+
			"sessions that do exist.",
		[]string{"sessions"},
		new(struct {
			IDs string `query:"ids" required:"true" description:"Comma-separated session IDs to resolve"`
		}),
		new(schema.SessionsPayload)); err != nil {
		return nil, err
	}

	// GET /api/v1/config/mock
	if err := addRESTOp(r, http.MethodGet, "/api/v1/config/mock",
		"getMockConfig", "Get mock data configuration.", []string{"config"},
		nil, new(schema.MockConfigResponse)); err != nil {
		return nil, err
	}

	// GET /api/v1/config/capabilities
	if err := addRESTOp(r, http.MethodGet, "/api/v1/config/capabilities",
		"getUICapabilities", "Discover optional UI behavior enabled for this server process.", []string{"config"},
		nil, new(schema.UICapabilitiesResponse)); err != nil {
		return nil, err
	}

	// POST /api/v1/shutdown
	if err := addLocalOperations(r, []localOperationSpec{{
		method: http.MethodPost, path: "/api/v1/shutdown", id: "postShutdown", tag: "lifecycle",
		description: "Gracefully shutdown the server (localhost only).",
		response:    new(schema.ShutdownResponse),
	}}); err != nil {
		return nil, err
	}

	// The publishing, sign-in, and settings surface of the local web.
	if err := addLocalPublishingOperations(r); err != nil {
		return nil, err
	}
	if err := addLocalPrivacyReviewOperations(r); err != nil {
		return nil, err
	}
	if err := addCollectiveObservationOperations(r); err != nil {
		return nil, err
	}

	// --- WebSocket channel and declared read payload schemas (components) ---
	// These are JSON Schema components describing payload shapes. The WS entries
	// are channel bodies; the transcript reads and the flat session page are
	// declared here so @peasant-labs/schema/local-api can type the payloads the
	// host serves, even before a route binds them in this document.
	payloads := []struct {
		name string
		val  interface{}
	}{
		{"DashboardPayload", new(schema.DashboardPayload)},
		{"SessionDetailPayload", new(schema.SessionDetailPayload)},
		{"SessionDetailReadPayload", new(schema.SessionDetailReadPayload)},
		{"SessionDetailHeaderPayload", new(schema.SessionDetailHeaderPayload)},
		{"TrendsPayload", new(schema.TrendsPayload)},
		{"QualityPayload", new(schema.QualityPayload)},
		{"ClientMessage", new(schema.ClientMessage)},
		{"LocalKickstartPreviewRequest", new(schema.LocalKickstartPreviewRequest)},
		{"LocalKickstartPreviewEvent", new(schema.LocalKickstartPreviewEvent)},
		{"LocalKickstartPreviewDirectory", new(schema.LocalKickstartPreviewDirectory)},
		{"LocalKickstartPreviewSegment", new(schema.LocalKickstartPreviewSegment)},
		{"ServerMessage", new(schema.ServerMessage)},
		{"LocalSessionPage", new(schema.LocalSessionPage)},
		{"TranscriptSegmentDirectory", new(schema.TranscriptSegmentDirectory)},
		{"TranscriptSegmentRef", new(schema.TranscriptSegmentRef)},
		{"TranscriptSegment", new(schema.TranscriptSegment)},
		{"TranscriptTurn", new(schema.TranscriptTurn)},
		{"TranscriptWindow", new(schema.TranscriptWindow)},
	}

	jsr := r.JSONSchemaReflector()
	for _, p := range payloads {
		s, err := jsr.Reflect(p.val, jsonschema.CollectDefinitions(
			func(name string, defSchema jsonschema.Schema) {
				sm, smErr := defSchema.ToSchemaOrBool().ToSimpleMap()
				if smErr != nil {
					return
				}
				r.SpecEns().ComponentsEns().WithSchemasItem(name, sm)
			},
		))
		if err != nil {
			return nil, fmt.Errorf("reflect WS schema %s: %w", p.name, err)
		}
		sm, err := s.ToSchemaOrBool().ToSimpleMap()
		if err != nil {
			return nil, fmt.Errorf("marshal WS schema %s: %w", p.name, err)
		}
		if p.name == "LocalKickstartPreviewSegment" {
			applyGoRequiredFields(sm, reflect.TypeOf(p.val), p.name)
		}
		r.SpecEns().ComponentsEns().WithSchemasItem(p.name, sm)
	}

	// Fix $ref values: JSON Schema Draft 4 CollectDefinitions uses "#/definitions/"
	// but OAS 3.1 components live under "#/components/schemas/". Walk all component
	// schemas and rewrite any "#/definitions/" prefix to "#/components/schemas/".
	if comps := r.SpecEns().Components; comps != nil {
		for _, schemaMap := range comps.Schemas {
			fixDefinitionRefs(schemaMap)
		}
	}

	AddPeasantLocalExamples(r.Spec)

	// --- Annotation REST endpoints ---

	// GET /api/v1/annotations?session_id={id}
	if err := addRESTOp(r, http.MethodGet, "/api/v1/annotations",
		"listAnnotations", "List annotations for a session, each with the optional local owner and author projections kept distinct from the shared annotation summary.", []string{"annotations"},
		new(struct {
			SessionID string `query:"session_id" required:"true" description:"Session ID to filter annotations"`
		}),
		new([]schema.LocalAnnotationRow)); err != nil {
		return nil, err
	}

	// POST /api/v1/annotations (201 Created)
	if err := addLocalOperations(r, []localOperationSpec{{
		method: http.MethodPost, path: "/api/v1/annotations", id: "createAnnotation", tag: "annotations",
		description:   "Create a new annotation.",
		requests:      []interface{}{new(schema.CreateAnnotationRequest)},
		response:      new(schema.CreateAnnotationResponse),
		successStatus: http.StatusCreated,
	}, {
		// unstring-allow: go-endpoint-literal — this declaration defines the route, and the route members are generated from it
		method: http.MethodDelete, path: "/api/v1/annotations/{id}", id: "deleteAnnotation", tag: "annotations",
		description: "Delete one of the user's own annotations from this computer, with the annotations that target it, directly or through another annotation. 404 when no annotation has this id. 409, and nothing is deleted, for an annotation whose type the user did not create: labels the server derives are not deleted here. There is no edit: to change a note, create the new one first, then delete the old one, so a failure in between never loses the text.",
		requests: []interface{}{new(struct {
			ID string `path:"id" minLength:"1" description:"Annotation identifier"`
		})},
		successStatus: http.StatusNoContent, successSummary: "The annotation is deleted.",
		errorStatuses: []int{http.StatusNotFound, http.StatusConflict},
		errorResponse: new(LocalErrorResponse),
	}}); err != nil {
		return nil, err
	}

	// GET /api/v1/annotation-types
	if err := addRESTOp(r, http.MethodGet, "/api/v1/annotation-types",
		"listAnnotationTypes", "List all registered annotation types.", []string{"annotations"},
		new(struct {
			Status string `query:"status" description:"Filter by lifecycle status (active, deprecated, etc.)"`
			Origin string `query:"origin" description:"Filter by origin (system, user, group)"`
		}),
		new([]schema.AnnotationTypeSummary)); err != nil {
		return nil, err
	}

	// --- Map / Review REST endpoints (impl contract §3) ---

	// GET /api/v1/map/{projectHash}?commit=<sha>
	if err := addRESTOp(r, http.MethodGet, "/api/v1/map/{projectHash}",
		"getMapGraph", "Get the full map graph for a project (optionally at a commit).", []string{"map"},
		new(struct {
			ProjectHash schema.ProjectHash `path:"projectHash" description:"Opaque project hash"`
			Commit      string             `query:"commit" description:"Optional commit SHA to build the graph at (default HEAD)"`
		}),
		new(schema.MapGraphPayload)); err != nil {
		return nil, err
	}

	// GET /api/v1/map/{projectHash}/node?path=<id>
	if err := addRESTOp(r, http.MethodGet, "/api/v1/map/{projectHash}/node",
		"getMapNodeDetail", "Get the rail panel detail for one map node.", []string{"map"},
		new(struct {
			ProjectHash schema.ProjectHash `path:"projectHash" description:"Opaque project hash"`
			Path        string             `query:"path" required:"true" description:"Repo-relative node ID"`
		}),
		new(schema.MapNodeDetailPayload)); err != nil {
		return nil, err
	}

	// GET /api/v1/map/{projectHash}/tasks?file=<path>
	if err := addRESTOp(r, http.MethodGet, "/api/v1/map/{projectHash}/tasks",
		"listProjectTasks", "List a project's tasks (reverse-chronological, cap 500).", []string{"map"},
		new(struct {
			ProjectHash schema.ProjectHash `path:"projectHash" description:"Opaque project hash"`
			File        string             `query:"file" description:"Optional file or directory filter"`
		}),
		new(schema.ProjectTasksPayload)); err != nil {
		return nil, err
	}

	// GET /api/v1/projects/summary
	if err := addRESTOp(r, http.MethodGet, "/api/v1/projects/summary",
		"listProjectSummaries", "List per-project summary rows for the home picker (sessions, recorded coverage, last work, open changes). The sessions count covers every session recorded for a project: the saved ingestion selection never narrows it, and no origin, index-readiness, or account bound applies to it. recordedFiles, totalFiles, openChanges, and lastWorkMs keep their own file-coverage and Git meanings.", []string{"map"},
		nil,
		new(schema.ProjectSummariesPayload)); err != nil {
		return nil, err
	}

	// GET /api/v1/projects/resolve?name=<display-identity>
	if err := addRESTOp(r, http.MethodGet, "/api/v1/projects/resolve",
		"resolveProject", "Resolve one explicit project display identity without enumerating sibling projects.", []string{"map"},
		new(struct {
			Name string `query:"name" required:"true" description:"Exact project display identity from a saved route"`
		}),
		new(schema.ProjectResolutionPayload)); err != nil {
		return nil, err
	}

	// GET /api/v1/review/{projectHash}
	if err := addRESTOp(r, http.MethodGet, "/api/v1/review/{projectHash}",
		"listReviewChanges", "List a project's changes (open branches, then merged).", []string{"review"},
		new(struct {
			ProjectHash schema.ProjectHash `path:"projectHash" description:"Opaque project hash"`
		}),
		new(schema.ReviewListPayload)); err != nil {
		return nil, err
	}

	// GET /api/v1/review/{projectHash}/change?branch=<name>
	if err := addRESTOp(r, http.MethodGet, "/api/v1/review/{projectHash}/change",
		"getChangeDetail", "Get the Review detail payload for one branch.", []string{"review"},
		new(struct {
			ProjectHash schema.ProjectHash `path:"projectHash" description:"Opaque project hash"`
			Branch      string             `query:"branch" required:"true" description:"Branch name (may contain slashes)"`
		}),
		new(schema.ChangeDetailPayload)); err != nil {
		return nil, err
	}

	// GET /api/v1/review/{projectHash}/diff?branch=<name>&file=<path>
	if err := addRESTOp(r, http.MethodGet, "/api/v1/review/{projectHash}/diff",
		"getChangeDiff", "Get the rendered per-file unified diff for one changed file of a branch.", []string{"review"},
		new(struct {
			ProjectHash schema.ProjectHash `path:"projectHash" description:"Opaque project hash"`
			Branch      string             `query:"branch" required:"true" description:"Branch name (may contain slashes)"`
			File        string             `query:"file" required:"true" description:"Repo-relative file path"`
		}),
		new(schema.ChangeDiffPayload)); err != nil {
		return nil, err
	}

	// GET /api/v1/search?q=<query>&limit=<n>
	if err := addRESTOp(r, http.MethodGet, "/api/v1/search",
		"searchMessages", "Full-text search across recorded (redacted) message entries; matches the first ~2000 chars of each turn plus truncated tool input/output. The saved ingestion selection never excludes an indexed entry that matches the query. The search index and the query bounds above still apply. "+groupedPageDescription+" On view=grouped, only the limit highest-ranked matches (default 20) are grouped, so total and every page count only the units those matches form; raise limit to reach units beyond them.", []string{"search"},
		new(struct {
			Q     string `query:"q" required:"true" description:"Search query (min 2 chars; whitespace tokens ANDed)"`
			Limit int    `query:"limit" description:"Max results (default 20, capped at 500)"`
			View  string `query:"view" description:"Set to grouped to return owner-nested helper groups" enum:"grouped"`
			schema.OffsetPageQuery
		}),
		new(schema.LocalSessionListPayload)); err != nil {
		return nil, err
	}

	// GET /api/v1/quality
	// One bounded page of stored quality rows beside the library-wide analytics
	// summary at the page revision, so no surface subscribes to the full library.
	if err := addLocalOperations(r, []localOperationSpec{{
		method: http.MethodGet, path: "/api/v1/quality", id: "getQualityPage", tag: "quality",
		description: "Read one bounded page of stored session quality rows beside the " +
			"library-wide analytics summary at the page revision. The summary is computed " +
			"over the whole library and the rows are the requested page, so no client " +
			"receives every stored row. page is one-based and omitted defaults to 1; a " +
			"request past the last page is served the last page. maxItems is omitted or 0 " +
			"for the default of 25; only 25, 50, and 100 are accepted, and a negative, " +
			"non-member, or malformed value returns 400. 500 when the page or its summary " +
			"cannot be read, and 503 when the configured provider cannot serve the " +
			"paginated quality read.",
		requests: []interface{}{new(struct {
			Page     int `query:"page" description:"One-based page number; omitted defaults to 1" minimum:"1"`
			MaxItems int `query:"maxItems" default:"25" description:"Rows per page: omitted or 0 uses 25; only 25, 50, and 100 are accepted" minimum:"0"`
		})},
		response:      new(schema.QualityPage),
		errorStatuses: []int{http.StatusBadRequest, http.StatusInternalServerError, http.StatusServiceUnavailable},
		errorResponse: new(LocalErrorResponse),
	}}); err != nil {
		return nil, err
	}

	// Local owner read and claim controls: local-only state, no Village call.
	if err := addLocalOwnerOperations(r); err != nil {
		return nil, err
	}

	// Kickstart setup: eight routes, each unsafe method declaring the shared
	// cross-origin refusal, plus the live-topic payload.
	if err := addKickstartOperations(r); err != nil {
		return nil, err
	}

	// --- Annotation WebSocket channel payload schema ---
	// Register AnnotationsPayload as a component so the spec documents
	// the shape of annotations WebSocket channel messages.
	if err := addComponentSchema(r, "AnnotationsPayload", new(schema.AnnotationsPayload)); err != nil {
		return nil, err
	}
	if err := addComponentSchema(r, "SearchPayload", new(schema.SearchPayload)); err != nil {
		return nil, err
	}
	if err := addComponentSchema(r, "LocalSyncSessionPage", new(schema.LocalSyncSessionPage)); err != nil {
		return nil, err
	}
	if err := addComponentSchema(r, "LocalSyncProjectOptions", new(schema.LocalSyncProjectOptions)); err != nil {
		return nil, err
	}
	if err := addComponentSchema(r, "LocalSyncProjectOption", new(schema.LocalSyncProjectOption)); err != nil {
		return nil, err
	}
	if err := addComponentSchema(r, "LocalKickstartEvent", new(schema.LocalKickstartEvent)); err != nil {
		return nil, err
	}
	// The event's closed sets are not operation roots, so the reflector does
	// not emit them. Register them so the topic payload's refs resolve.
	if err := addComponentSchema(r, "LocalKickstartEventKind", new(schema.LocalKickstartEventKind)); err != nil {
		return nil, err
	}
	if err := addComponentSchema(r, "LocalKickstartCloseReason", new(schema.LocalKickstartCloseReason)); err != nil {
		return nil, err
	}

	// Fix annotation component $ref values (same rewrite as above).
	if comps := r.SpecEns().Components; comps != nil {
		for _, schemaMap := range comps.Schemas {
			fixDefinitionRefs(schemaMap)
		}
	}
	if err := harmonizeSharedTypeComponents(r.Spec); err != nil {
		return nil, fmt.Errorf("harmonize Peasant Local API shared components: %w", err)
	}
	for _, variant := range []struct{ path, legacy, positioned string }{
		{localTranscriptSegmentsPath, "SchemaTranscriptSegmentDirectory", "SchemaPositionedDirectory"},
		{localTranscriptSegmentPath, "SchemaTranscriptSegment", "SchemaPositionedSegment"},
		{localTranscriptWindowPath, "SchemaTranscriptWindow", "SchemaPositionedWindow"},
	} {
		// unstring-allow: go-json-body-map — OpenAPI schema references are dynamic
		if err := setVillageAlternativeResponse(r.Spec, variant.path, map[string]interface{}{"$ref": "#/components/schemas/" + variant.legacy}, variant.positioned); err != nil {
			return nil, err
		}
		if err := setSegmentedReadGeneration(r.Spec, variant.path); err != nil {
			return nil, err
		}
		response := r.Spec.Paths.MapOfPathItemValues[variant.path].Get.Responses.MapOfResponseOrReferenceValues["503"].Response
		description := "When to retry a temporary load or admission refusal."
		// unstring-allow: go-json-body-map — OpenAPI header schema is dynamic
		response.Headers = map[string]openapi31.HeaderOrReference{"Retry-After": {Header: &openapi31.Header{Description: &description, Schema: map[string]interface{}{"type": "string"}}}}
	}
	// The list and search routes retain their established flat response when
	// view is omitted and return the grouped response only for view=grouped.
	// Express that wire-compatible conditional as a response union. The sync
	// route answers its three views: grouped, Home (also the omitted view),
	// and project-options; no request selects the retired flat sync list.
	setResponseOneOf(r.Spec, "/api/v1/sessions", "get", "#/components/schemas/SchemaSessionsPayload", "#/components/schemas/SchemaLocalSessionListPayload")
	setResponseOneOf(r.Spec, "/api/v1/search", "get", "#/components/schemas/SearchPayload", "#/components/schemas/SchemaLocalSessionListPayload")
	// The grouped and Home pages share every offset page field and neither
	// component is closed, so an empty grouped page also satisfies a bare Home
	// arm and a strict oneOf validator refuses a page the server sends. The
	// Home arm refuses the totals every grouped page carries and no Home page
	// does, so each served body matches exactly one arm; the payloads do not
	// change.
	syncHomeArm, err := oneOfArmExcluding(r.Spec, "#/components/schemas/LocalSyncSessionPage", "#/components/schemas/SchemaLocalSessionListPayload")
	if err != nil {
		return nil, fmt.Errorf("narrow the %s 200 response: %w", localSyncSessionsPath, err)
	}
	// unstring-allow: go-json-body-map — OpenAPI schema references are dynamic
	setResponseOneOfArms(r.Spec, localSyncSessionsPath, map[string]any{"$ref": "#/components/schemas/SchemaLocalSessionListPayload"}, syncHomeArm, map[string]any{"$ref": "#/components/schemas/LocalSyncProjectOptions"})
	if err := declareAttachmentImageResponse(r.Spec); err != nil {
		return nil, err
	}
	// Keep the public response component name identical across the Local API and
	// Types catalogs instead of exposing the reflector's package-prefixed alias.
	components := r.SpecEns().ComponentsEns().Schemas
	if reflected, ok := components["SchemaUICapabilitiesResponse"]; ok {
		components["UICapabilitiesResponse"] = reflected
		delete(components, "SchemaUICapabilitiesResponse")
		if path := r.Spec.Paths.MapOfPathItemValues["/api/v1/config/capabilities"]; path.Get != nil {
			response := path.Get.Responses.MapOfResponseOrReferenceValues["200"]
			media := response.Response.Content["application/json"]
			media.Schema["$ref"] = "#/components/schemas/UICapabilitiesResponse"
			response.Response.Content["application/json"] = media
			path.Get.Responses.MapOfResponseOrReferenceValues["200"] = response
			r.Spec.Paths.MapOfPathItemValues["/api/v1/config/capabilities"] = path
		}
	}

	return r.Spec, nil
}

func declareAttachmentImageResponse(spec *openapi31.Spec) error {
	item, ok := spec.Paths.MapOfPathItemValues[schema.AttachmentRoutePath]
	if !ok || item.Get == nil {
		return fmt.Errorf("local API attachment route missing at openapi.declareAttachmentImageResponse: GET %s was not added, so the image read is not in the document; add the operation before shaping its 200 response", schema.AttachmentRoutePath)
	}
	success := item.Get.Responses.MapOfResponseOrReferenceValues[statusText(schema.AttachmentRouteStatusOK)]
	if success.Response == nil {
		return fmt.Errorf("local API attachment route missing at openapi.declareAttachmentImageResponse: GET %s has no 200 response, so the image bytes are not declared; add the success response before replacing its content", schema.AttachmentRoutePath)
	}
	success.Response.Description = "The stored image bytes, image/png or image/jpeg, with an immutable Cache-Control header."
	success.Response.Content = map[string]openapi31.MediaType{}
	for _, media := range schema.AllImageMediaTypes {
		success.Response.WithContentItem(string(media), openapi31.MediaType{Schema: attachmentBinarySchema(string(media))})
	}
	required := true
	cacheDescription := "A content-addressed image never changes, so a successful response is immutable."
	success.Response.Headers = map[string]openapi31.HeaderOrReference{
		"Cache-Control": {Header: &openapi31.Header{
			Description: &cacheDescription,
			Required:    &required,
			Schema: map[string]interface{}{
				"type":  "string",
				"const": schema.AttachmentCacheControl,
			},
		}},
	}
	item.Get.Responses.MapOfResponseOrReferenceValues[statusText(schema.AttachmentRouteStatusOK)] = success
	if err := setAttachmentRefusal(item.Get, schema.AttachmentRouteStatusMalformed, "The ref is not a lowercase 64-hex sha256. The JSON error code is "+schema.AttachmentRouteCodeMalformed+" and the body does not repeat the rejected ref."); err != nil {
		return err
	}
	if err := setAttachmentRefusal(item.Get, schema.AttachmentRouteStatusNotFound, "No stored row matches the ref, or the row exists and its file is missing. The JSON error code is "+schema.AttachmentRouteCodeNotFound+"."); err != nil {
		return err
	}
	spec.Paths.MapOfPathItemValues[schema.AttachmentRoutePath] = item
	return nil
}

func setAttachmentRefusal(operation *openapi31.Operation, status int, description string) error {
	key := statusText(status)
	response, ok := operation.Responses.MapOfResponseOrReferenceValues[key]
	if !ok || response.Response == nil {
		return fmt.Errorf("local API attachment route missing at openapi.setAttachmentRefusal: status %s is not declared, so a caller cannot tell a malformed ref from a missing file; declare the refusal before describing it", key)
	}
	response.Response.Description = description
	operation.Responses.MapOfResponseOrReferenceValues[key] = response
	return nil
}

func attachmentBinarySchema(media string) map[string]interface{} {
	return map[string]interface{}{
		"type":             "string",
		"format":           "binary",
		"contentMediaType": media,
		"contentEncoding":  "binary",
	}
}

func statusText(status int) string {
	return fmt.Sprintf("%d", status)
}

func setResponseOneOf(spec *openapi31.Spec, path, method string, refs ...string) {
	if method != "get" {
		return
	}
	arms := make([]map[string]any, 0, len(refs))
	for _, ref := range refs {
		arms = append(arms, map[string]any{"$ref": ref})
	}
	setResponseOneOfArms(spec, path, arms...)
}

// setResponseOneOfArms sets the 200 JSON schema of a GET operation to a oneOf
// over the given arms.
func setResponseOneOfArms(spec *openapi31.Spec, path string, arms ...map[string]any) {
	item := spec.Paths.MapOfPathItemValues[path]
	operation := item.Get
	if operation == nil {
		return
	}
	response := operation.Responses.MapOfResponseOrReferenceValues["200"]
	media := response.Response.Content["application/json"]
	oneOf := make([]any, 0, len(arms))
	for _, arm := range arms {
		oneOf = append(oneOf, arm)
	}
	media.Schema = map[string]any{"oneOf": oneOf}
	response.Response.Content["application/json"] = media
	operation.Responses.MapOfResponseOrReferenceValues["200"] = response
}

// componentShape is the part of a component schema that tells two oneOf arms
// apart by property presence.
type componentShape struct {
	Properties map[string]json.RawMessage `json:"properties"`
	Required   []string                   `json:"required"`
}

// oneOfArmExcluding returns a oneOf arm for armRef that refuses a body
// carrying any property the otherRef component requires and the armRef
// component does not declare. The names are read from the two components, so a
// property added to either moves the exclusion with it.
func oneOfArmExcluding(spec *openapi31.Spec, armRef, otherRef string) (map[string]any, error) {
	shape := func(ref string) (componentShape, error) {
		var decoded componentShape
		found, ok := spec.ComponentsEns().Schemas[strings.TrimPrefix(ref, "#/components/schemas/")]
		if !ok {
			return decoded, fmt.Errorf("component %s is not in the document", ref)
		}
		raw, err := json.Marshal(found)
		if err != nil {
			return decoded, fmt.Errorf("encode component %s: %w", ref, err)
		}
		if err := json.Unmarshal(raw, &decoded); err != nil {
			return decoded, fmt.Errorf("decode component %s: %w", ref, err)
		}
		return decoded, nil
	}
	arm, err := shape(armRef)
	if err != nil {
		return nil, err
	}
	other, err := shape(otherRef)
	if err != nil {
		return nil, err
	}
	if len(arm.Properties) == 0 {
		return nil, fmt.Errorf("component %s declares no properties, so no exclusion can be read from it", armRef)
	}
	excluded := make([]any, 0, len(other.Required))
	for _, name := range other.Required {
		if _, declared := arm.Properties[name]; !declared {
			// unstring-allow: go-json-body-map — OpenAPI schema keywords are dynamic
			excluded = append(excluded, map[string]any{"required": []any{name}})
		}
	}
	if len(excluded) == 0 {
		return nil, fmt.Errorf("%s requires no property %s lacks, so the two arms cannot be told apart by presence", otherRef, armRef)
	}
	// unstring-allow: go-json-body-map — OpenAPI schema keywords are dynamic
	return map[string]any{"$ref": armRef, "not": map[string]any{"anyOf": excluded}}, nil
}

// LocalErrorResponse is the JSON error body the local server writes when it
// refuses a request. Code is a stable machine-readable reason when the server
// names one.
//
// It is operation-scoped rather than catalogued, for the same reason as
// TranscriptUpdateErrorResponse: a generic {error, code} envelope does not
// belong in the cross-language catalog as a side effect of declaring one
// status.
type LocalErrorResponse struct {
	Error string `json:"error" required:"true"`
	Code  string `json:"code,omitempty"`
}

// The refusals a local request can meet before any handler runs. Each has one
// JSON error code and one reason, and every description below builds from
// these four constants, so a token or a reason is spelled once.
const (
	localHostRefusalCode     = "request_host_not_local"
	localHostRefusalReason   = "the request's Host header does not name a loopback address"
	localOriginRefusalCode   = "request_origin_not_local"
	localOriginRefusalReason = "a browser sent it from another origin or from a page this server did not serve"
)

// localWriteRefusal states the refusal every declared local write route
// shares. The server refuses a state-changing request that did not come from
// its own pages before the handler runs, so nothing changes. Either reason
// refuses it, each with its own code.
const localWriteRefusal = "Returns 403 with a JSON error, and changes nothing, when the request did not come from this local server: " +
	localHostRefusalReason + " (code " + localHostRefusalCode + "), or " +
	localOriginRefusalReason + " (code " + localOriginRefusalCode + ")."

// localWriteRefusalResponse is the description of that 403 response.
const localWriteRefusalResponse = "Refused, and nothing was changed, because the request did not come from this local server. The JSON error code is " +
	localHostRefusalCode + " when " + localHostRefusalReason + ", and " +
	localOriginRefusalCode + " when " + localOriginRefusalReason + "."

// localHostRefusal is the sentence a declared local read adds to its
// operation description. A read meets only the host refusal: it changes
// nothing, and a browser does not let a page from another origin read its
// response.
const localHostRefusal = "Returns 403 with a JSON error whose code is " + localHostRefusalCode + ", and serves nothing, when " + localHostRefusalReason + "."

// localHostRefusalResponse is the description of that 403 response.
const localHostRefusalResponse = "Refused, and nothing was served, because " + localHostRefusalReason + ". The JSON error code is " + localHostRefusalCode + "."

// localOperationSpec is one Local API operation. Every operation whose method
// changes state declares the shared 403 refusal. Other refusals are declared
// per operation with their own body.
type localOperationSpec struct {
	method             string
	path               string
	id                 string
	tag                string
	description        string
	requests           []interface{}
	response           interface{}
	positionedResponse interface{}
	successStatus      int
	// successSummary describes a success that has no body: response is nil and
	// successStatus names the status.
	successSummary     string
	requiredBody       bool
	errorStatuses      []int
	errorResponse      interface{}
	alternateResponses map[int]interface{}
	// errorCodes, when set, names the machine-readable codes each declared
	// error status can carry, as plain tokens. It must cover exactly the
	// statuses in errorStatuses. The document then states the codes in that
	// status's response description, after the sentence errorSummaries gives
	// for the status, so a status and its codes are declared in one place.
	errorCodes     map[int][]string
	errorSummaries map[int]string
	// hostRefusal, on a GET route, declares the 403 that every request meets
	// when its Host header does not name a loopback address. A route whose
	// method changes state declares the fuller cross-origin refusal already,
	// so setting this on one is a declaration error.
	hostRefusal bool
}

func addLocalOperations(r *openapi31.Reflector, operations []localOperationSpec) error {
	for _, op := range operations {
		if err := checkErrorCodes(op); err != nil {
			return err
		}
		oc, err := r.NewOperationContext(op.method, op.path)
		if err != nil {
			return fmt.Errorf("new Local API operation %s %s: %w", op.method, op.path, err)
		}
		for _, request := range op.requests {
			oc.AddReqStructure(request)
		}
		if op.response != nil {
			if op.successStatus != 0 && op.successStatus != http.StatusOK {
				oc.AddRespStructure(op.response, openapicore.WithHTTPStatus(op.successStatus))
			} else {
				oc.AddRespStructure(op.response)
			}
		} else if op.successStatus != 0 {
			oc.AddRespStructure(nil, openapicore.WithHTTPStatus(op.successStatus), func(cu *openapicore.ContentUnit) {
				cu.Description = op.successSummary
			})
		}
		if op.positionedResponse != nil {
			oc.AddRespStructure(op.positionedResponse)
		}
		for _, status := range op.errorStatuses {
			oc.AddRespStructure(op.errorResponse, openapicore.WithHTTPStatus(status))
		}
		for status, body := range op.alternateResponses {
			oc.AddRespStructure(body, openapicore.WithHTTPStatus(status))
		}
		description := op.description
		switch {
		case op.method != http.MethodGet:
			if op.hostRefusal {
				return fmt.Errorf("local API operation %s %s at openapi.addLocalOperations: hostRefusal is set on a route that changes state, which already declares the cross-origin refusal; drop hostRefusal", op.method, op.path)
			}
			oc.AddRespStructure(new(LocalErrorResponse), openapicore.WithHTTPStatus(http.StatusForbidden))
			description += " " + localWriteRefusal
		case op.hostRefusal:
			oc.AddRespStructure(new(LocalErrorResponse), openapicore.WithHTTPStatus(http.StatusForbidden))
			description += " " + localHostRefusal
		}
		oc.SetDescription(description)
		oc.SetID(op.id)
		oc.SetTags(op.tag)
		if err := r.AddOperation(oc); err != nil {
			return fmt.Errorf("add Local API operation %s %s: %w", op.method, op.path, err)
		}
		if err := describeErrorCodes(r.Spec, op); err != nil {
			return err
		}
		if err := describeRefusal(r.Spec, op); err != nil {
			return err
		}
		if op.requiredBody {
			if err := requireRequestBody(r.Spec, op.method, op.path); err != nil {
				return err
			}
		}
	}
	return nil
}

// statusedErrorCode is a closed error-code set whose every member answers with
// one HTTP status.
type statusedErrorCode interface {
	~string
	HTTPStatus() int
}

// withErrorCodes declares a route's error statuses from the codes it can
// answer. Each code carries its own status through HTTPStatus, so a route
// cannot place a code under a status the code does not answer with. Every
// status answers with body. The codes of one status keep the order given.
func withErrorCodes[C statusedErrorCode](op localOperationSpec, body interface{}, summaries map[int]string, codes ...C) localOperationSpec {
	byStatus := map[int][]string{}
	for _, code := range codes {
		status := code.HTTPStatus()
		byStatus[status] = append(byStatus[status], string(code))
	}
	statuses := make([]int, 0, len(byStatus))
	for status := range byStatus {
		statuses = append(statuses, status)
	}
	sort.Ints(statuses)
	op.errorStatuses = statuses
	op.errorCodes = byStatus
	op.errorSummaries = summaries
	op.errorResponse = body
	return op
}

// checkErrorCodes fails when errorCodes and errorStatuses disagree, when a
// status is not an error status, or when a code repeats in a status, because a
// document that describes a different set than it declares would mislead the
// client that reads it. It runs before any response is added.
func checkErrorCodes(op localOperationSpec) error {
	if op.errorCodes == nil {
		return nil
	}
	where := fmt.Sprintf("local API operation %s %s at openapi.checkErrorCodes", op.method, op.path)
	declared := make(map[int]struct{}, len(op.errorStatuses))
	for _, status := range op.errorStatuses {
		declared[status] = struct{}{}
		if len(op.errorCodes[status]) == 0 {
			return fmt.Errorf("%s: error status %d has no codes, so a client could not tell which tokens it carries; list the codes for %d in errorCodes", where, status, status)
		}
	}
	for status, codes := range op.errorCodes {
		if _, ok := declared[status]; !ok {
			return fmt.Errorf("%s: errorCodes names status %d, which errorStatuses does not declare; declare the status or drop its codes %v", where, status, codes)
		}
		if status < 400 || status > 599 {
			return fmt.Errorf("%s: codes %v are under status %d, which is not an error status, so they have no HTTP status of their own; give each code a status between 400 and 599", where, codes, status)
		}
		seen := make(map[string]struct{}, len(codes))
		for _, code := range codes {
			if _, repeated := seen[code]; repeated {
				return fmt.Errorf("%s: code %q is listed twice for status %d; list each code once", where, code, status)
			}
			seen[code] = struct{}{}
		}
	}
	return nil
}

// describeErrorCodes states the codes of each declared error status in that
// status's response description.
func describeErrorCodes(spec *openapi31.Spec, op localOperationSpec) error {
	if op.errorCodes == nil {
		return nil
	}
	where := fmt.Sprintf("local API operation %s %s at openapi.describeErrorCodes", op.method, op.path)
	item, ok := declaredPathItem(spec, op.path)
	if !ok {
		return fmt.Errorf("%s: the path is not in the document, so its error statuses cannot be described; add the operation before describing it", where)
	}
	operation := pathOperation(item, op.method)
	if operation == nil {
		return fmt.Errorf("%s: the path has no %s operation, so its error statuses cannot be described", where, op.method)
	}
	for _, status := range op.errorStatuses {
		key := statusText(status)
		response, ok := operation.Responses.MapOfResponseOrReferenceValues[key]
		if !ok || response.Response == nil {
			return fmt.Errorf("%s: status %s is not declared, so its codes cannot be described; declare the status before listing its codes", where, key)
		}
		summary := op.errorSummaries[status]
		if summary == "" {
			summary = http.StatusText(status) + "."
		}
		response.Response.Description = summary + " The JSON error code is one of: " + strings.Join(op.errorCodes[status], ", ") + "."
		operation.Responses.MapOfResponseOrReferenceValues[key] = response
	}
	return nil
}

// describeRefusal states, on the 403 of a write route or of a read that
// declares the host refusal, the reason and the codes the server answers with.
func describeRefusal(spec *openapi31.Spec, op localOperationSpec) error {
	var description string
	switch {
	case op.method != http.MethodGet:
		description = localWriteRefusalResponse
	case op.hostRefusal:
		description = localHostRefusalResponse
	default:
		return nil
	}
	where := fmt.Sprintf("local API operation %s %s at openapi.describeRefusal", op.method, op.path)
	item, _ := declaredPathItem(spec, op.path)
	operation := pathOperation(item, op.method)
	if operation == nil {
		return fmt.Errorf("%s: the path has no %s operation, so its refusal cannot be described", where, op.method)
	}
	key := statusText(http.StatusForbidden)
	response, ok := operation.Responses.MapOfResponseOrReferenceValues[key]
	if !ok || response.Response == nil {
		return fmt.Errorf("%s: status %s is not declared, so the refusal cannot be described; declare the 403 first", where, key)
	}
	response.Response.Description = description
	operation.Responses.MapOfResponseOrReferenceValues[key] = response
	return nil
}

// declaredPathItem returns the path item the document declares for path, and
// whether it declares one. A document that has declared no path yet has none.
func declaredPathItem(spec *openapi31.Spec, path string) (openapi31.PathItem, bool) {
	if spec == nil || spec.Paths == nil {
		return openapi31.PathItem{}, false
	}
	item, ok := spec.Paths.MapOfPathItemValues[path]
	return item, ok
}

func pathOperation(item openapi31.PathItem, method string) *openapi31.Operation {
	switch method {
	case http.MethodGet:
		return item.Get
	case http.MethodPost:
		return item.Post
	case http.MethodPatch:
		return item.Patch
	case http.MethodPut:
		return item.Put
	case http.MethodDelete:
		return item.Delete
	default:
		return nil
	}
}
