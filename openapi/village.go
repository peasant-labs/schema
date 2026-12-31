package openapi

import (
	"fmt"
	"mime/multipart"
	"net/http"

	schema "github.com/peasant-labs/schema"
	jsonschema "github.com/swaggest/jsonschema-go"
	openapicore "github.com/swaggest/openapi-go"
	"github.com/swaggest/openapi-go/openapi31"
)

// AuthoritativeTranscriptPublishRequest is the Village 0.11 publish
// operation's HTTP body. Its distinct operation-only identity lets the
// successor OpenAPI contract be stricter than legacy shared metadata schemas.
type AuthoritativeTranscriptPublishRequest schema.AuthoritativePublishRequest

// TranscriptPublishRequest retains the previous operation-wrapper name while
// Go consumers migrate to AuthoritativeTranscriptPublishRequest.
// Deprecated: use AuthoritativeTranscriptPublishRequest. See schema issue #55.
type TranscriptPublishRequest = AuthoritativeTranscriptPublishRequest

type villageGroupedView string

func (villageGroupedView) JSONSchema() (jsonschema.Schema, error) {
	s := jsonschema.Schema{}
	s.AddType(jsonschema.String)
	s.WithEnum("grouped")
	return s, nil
}

type transcriptPublishMultipartRequest struct {
	Metadata       AuthoritativeTranscriptPublishRequest `formData:"metadata" required:"true" description:"PublishRequest JSON encoded with Content-Type application/json."`
	TranscriptFile *multipart.FileHeader                 `formData:"transcript_file" required:"true" description:"Exact transcript bytes whose SHA3-256 digest equals metadata.contentHash."`
}

// TranscriptUpdateErrorResponse is the body the owner update operation returns
// on every refusal. The village serves one uniform error envelope, so each
// declared non-success status carries this same shape and a client reads the
// reason from one field regardless of which refusal it hit.
//
// It lives here, operation-scoped, rather than in the shared type catalog. The
// shape is nothing but {error: string}, so promoting it to the canonical
// cross-language catalog would freeze a transcript-update-specific NAME onto a
// generic envelope at the next release tag, leaving whoever declares the second
// operation's refusals to reuse a misleading name, duplicate it, or take a
// breaking rename. Whether a shared envelope belongs in the catalog is a
// decision for the change that needs one, not a side effect of this one.
type TranscriptUpdateErrorResponse struct {
	// Error is the human-readable, actionable refusal reason. It is required
	// because the village emits it unconditionally: every declared refusal on
	// this operation, including the 401 raised by the authentication middleware
	// before the handler runs, is written by one helper that always sets this
	// field. Declaring it optional would understate what the server guarantees
	// and force a consumer to handle an absence that cannot occur.
	//
	// The tag is load-bearing rather than decorative. Go-tag requiredness is
	// applied to catalogued types by the Types generator; this type is
	// deliberately operation-scoped and outside that catalog, so the tag is the
	// only thing that emits the required array here.
	Error string `json:"error" required:"true"`
}

// pullTranscriptRequest is the request structure of the pull reads of one
// transcript: the transcript id and the optional pull contract header. Every
// such read reuses this one value so the header text exists once.
type pullTranscriptRequest struct {
	ID           string `path:"id"`
	PullContract string `header:"Peasant-Pull-Contract" description:"Optional. The newest pull contract this client reads, as MAJOR.MINOR.PATCH digits (for example 0.3.0). Village serves the highest version it supports that is no newer than this and no older than its minimum. Omitted or malformed (0.3, v0.3.0, any other text), it is treated as absent and Village serves its default (pullContractVersion), so a client with a buggy header still pulls. Below Village's minimum, the read is refused with 406 and a VillageErrorResponse."`
}

// BuildVillageAPISpec builds the current OpenAPI 3.1 specification for the
// Village API. It describes transcript publishing, CLI authentication,
// annotation registry and manifest synchronization, schema negotiation, group-
// scoped transcript discovery and pull operations, collectives, contributions,
// review actions, and linked repositories.
func BuildVillageAPISpec() (*openapi31.Spec, error) {
	r := openapi31.NewReflector()
	registerHarnessSchema(r)
	r.Spec.Info.
		WithTitle("Transcript Publish API").
		// info.version is derived from VillageAPIVersion (the single source of
		// truth) so a doc-surface semver bump is a one-line edit in artifacts.go,
		// never a literal retyped here. See the package doc for the policy.
		WithVersion(VillageAPIVersion).
		WithDescription("Village API for transcript publishing, CLI authentication, annotation registry " +
			"and manifest synchronization, schema negotiation, group-scoped transcript discovery, " +
			"content, annotations, currency checks, collectives, shares, contributions, review, and linked repositories.")

	// POST /api/v1/transcripts/publish — PublishRequest in, PublishResponse out.
	oc, err := r.NewOperationContext(http.MethodPost, "/api/v1/transcripts/publish")
	if err != nil {
		return nil, fmt.Errorf("new publish operation: %w", err)
	}
	oc.AddReqStructure(new(transcriptPublishMultipartRequest))
	oc.AddRespStructure(new(schema.AuthoritativePublishResponse), openapicore.WithHTTPStatus(http.StatusCreated))
	oc.AddRespStructure(new(schema.AuthoritativePublishResponse), openapicore.WithHTTPStatus(http.StatusOK))
	oc.SetDescription("Publish exact transcript bytes with typed JSON metadata. Capability negotiation is deployment-specific and uses exact string membership, never SemVer ordering. A client with required capabilities missing from the destination MUST refuse before remote upload and MUST NOT strip evidence; dry-run negotiation is local only. A server advertising observed_model_v1 MUST validate assistant-only attribution and observedModel values before persistence or any side effect, and MUST preserve accepted observedModel string bytes through storage, migration, rewrite, and serving; JSON formatting is excluded. Assistant includes nested subagent output represented by role assistant. Creation returns 201 and replacement returns 200; both carry the complete authoritative receipt.")
	oc.SetID("publishTranscript")
	oc.SetTags("transcripts")
	if err := r.AddOperation(oc); err != nil {
		return nil, fmt.Errorf("add publish operation: %w", err)
	}
	if err := registerPublishMetadataComponent(r); err != nil {
		return nil, err
	}
	if err := setMultipartMetadataEncoding(r.Spec, "/api/v1/transcripts/publish"); err != nil {
		return nil, err
	}

	// PATCH /api/v1/transcripts/{id} — owner-only partial metadata/governance
	// update of an already-published transcript. The village has served this
	// since the governance work landed; declaring it here closes the drift where
	// a handler enforced rules the published contract never stated.
	//
	// Every refusal is declared, not just the happy path, because two of them
	// are contract rules rather than transport accidents: the ownership boundary
	// (403, leaving state and the governance audit untouched) and the
	// irrevocability of a granted license (400). A client reading only a success
	// shape would not learn either.
	updateOC, err := r.NewOperationContext(http.MethodPatch, "/api/v1/transcripts/{id}")
	if err != nil {
		return nil, fmt.Errorf("new transcript update operation: %w", err)
	}
	// The path parameter is the canonical TranscriptID, not a bare string. The
	// village parses it with uuid.Parse and refuses anything else with a 400, so
	// declaring an unconstrained string described a request the server always
	// rejects. TranscriptID also carries the lowercase-hex form this module
	// already treats as canonical for transcript identifiers (see the pattern on
	// TranscriptID itself and the matching SessionID UUID branch), so this is the
	// module's existing position rather than a restriction invented here.
	//
	// This narrowing is deliberate and was ratified after measurement, so do not
	// widen it on the observation alone. uuid.Parse ACCEPTS four further
	// spellings the declared pattern rejects: uppercase hex, brace-wrapped,
	// urn:uuid-prefixed, and 32 raw hex digits with no dashes; village acts on
	// all of them. They stay undeclared because village emits identifiers via
	// uuid.UUID.String(), which is always canonical lowercase, so no client can
	// hold another form unless it manufactures one; because this module already
	// rejects the other forms at its own boundary in NewTranscriptID; and because
	// accepting five spellings for one identity is itself a defect surface.
	// Declaring one canonical form is better contract design, not merely
	// narrower.
	updateOC.AddReqStructure(new(struct {
		ID schema.TranscriptID `path:"id" description:"Transcript identifier"`
	}))
	updateOC.AddReqStructure(new(schema.OwnerTranscriptUpdateRequest))
	// The successor contract returns the complete authoritative editable state.
	// Village must implement this projection before re-pinning the schema module.
	updateOC.AddRespStructure(new(schema.OwnerTranscriptUpdateResponse), openapicore.WithHTTPStatus(http.StatusOK))
	for _, status := range []int{
		http.StatusBadRequest,
		http.StatusUnauthorized,
		http.StatusForbidden,
		http.StatusNotFound,
		http.StatusInternalServerError,
	} {
		updateOC.AddRespStructure(new(TranscriptUpdateErrorResponse), openapicore.WithHTTPStatus(status))
	}
	updateOC.SetDescription("Update an owned transcript's metadata and governance axes. Every field is optional: omission preserves stored state; empty title, description, or tags clear those fields; license null requests clear; and a canonical license replaces. Explicit null for title, description, tags, or visibility is rejected, as are unknown fields and invalid or duplicate tags. Clearing an already granted Creative Commons license remains subject to the server's irrevocability rule. Only the owner may call this operation. A successful update returns the complete typed authoritative editable state, including the canonical transcript URL and positive update timestamp. Visibility accepts private and public; organization-scoped visibility remains deferred.")
	updateOC.SetID("updateTranscript")
	updateOC.SetTags("transcripts")
	if err := r.AddOperation(updateOC); err != nil {
		return nil, fmt.Errorf("add transcript update operation: %w", err)
	}
	// Reflection marks a request body optional by default. Here that would be a
	// false statement: the handler decodes the body unconditionally, so omitting
	// it (or sending an empty one) is a guaranteed 400. An empty JSON object is
	// the correct way to send a no-op, and it is accepted. Mark the body required
	// so the contract describes a request that can actually succeed.
	if err := requirePatchRequestBody(r.Spec, "/api/v1/transcripts/{id}"); err != nil {
		return nil, err
	}

	// GET /api/v1/auth/cli/login — browser OAuth initiation.
	// The CLI opens this URL in the browser; the village handles the OAuth flow
	// and redirects back to the CLI's local callback server.
	loginOC, err := r.NewOperationContext(http.MethodGet, "/api/v1/auth/cli/login")
	if err != nil {
		return nil, fmt.Errorf("new login operation: %w", err)
	}
	loginOC.AddReqStructure(new(schema.CLILoginQuery))
	for _, status := range []int{http.StatusBadRequest, http.StatusInternalServerError} {
		loginOC.AddRespStructure(new(schema.VillageErrorResponse), openapicore.WithHTTPStatus(status))
	}
	loginOC.SetDescription("Initiate CLI login via browser OAuth flow. " +
		"The CLI opens this URL in the user's browser with a local callback port and CSRF state. " +
		"After authentication, the village redirects the browser to the CLI's local callback server.")
	loginOC.SetID("cliLogin")
	loginOC.SetTags("auth")
	if err := r.AddOperation(loginOC); err != nil {
		return nil, fmt.Errorf("add login operation: %w", err)
	}
	if err := declareVillageResponses(r.Spec, cliLoginResponses()); err != nil {
		return nil, err
	}

	// POST /api/v1/auth/cli/exchange: exchange OAuth code for credentials. It
	// sits behind the same per-client limiter as the sign-in entry points.
	if err := addVillageOperations(r, []villageOperationSpec{{
		method: http.MethodPost, path: "/api/v1/auth/cli/exchange", id: "cliExchangeCode", tag: "auth",
		description: "Exchange an OAuth authorization code and state for API credentials. " +
			"Called by the CLI's local callback server after receiving the browser redirect.",
		rateLimited:   true,
		requiredBody:  true,
		requests:      []interface{}{new(schema.ExchangeCodeRequest)},
		response:      new(schema.ExchangeCodeResponse),
		errorStatuses: []int{http.StatusBadRequest, http.StatusUnauthorized, http.StatusInternalServerError},
		errorSummaries: map[int]string{
			http.StatusBadRequest:          "Bad Request. The body is missing or does not decode as the request, or code or state is empty.",
			http.StatusUnauthorized:        "Unauthorized. No unexchanged code issued within the last five minutes matches this code and state.",
			http.StatusInternalServerError: "Internal Server Error. The API key could not be generated or stored.",
		},
	}}); err != nil {
		return nil, err
	}

	// POST /api/v1/annotations accepts owner-authenticated annotation pushes.
	// The handler validates the shared discriminated target contract before
	// persistence: targetKind association requires only targetAssociationId, and
	// every other target kind rejects that field. Association ownership is
	// resolved by the consumer with the authenticated owner plus the opaque ID.
	annotationPushOC, err := r.NewOperationContext(http.MethodPost, "/api/v1/annotations")
	if err != nil {
		return nil, fmt.Errorf("new annotation push operation: %w", err)
	}
	annotationPushOC.AddReqStructure(new(schema.AnnotationPushRequest))
	annotationPushOC.AddRespStructure(new(schema.AnnotationPushResponse), openapicore.WithHTTPStatus(http.StatusOK))
	annotationPushOC.SetDescription("Push annotations for the authenticated owner. Every item selects exactly one target arm: " +
		"targetKind association requires only targetAssociationId, while every other target kind rejects targetAssociationId. " +
		"Entry targets require a non-empty sessionId; endIndex must be greater than entryIndex and is enforced by the request validation boundary. " +
		"The server resolves association targets owner-scoped before writing the all-or-nothing batch.")
	annotationPushOC.SetID("pushAnnotations")
	annotationPushOC.SetTags("annotations")
	if err := r.AddOperation(annotationPushOC); err != nil {
		return nil, fmt.Errorf("add annotation push operation: %w", err)
	}

	// GET /api/v1/annotations/manifest — server-authoritative annotation skip-gate
	// (GH #69). Returns the set of annotation content-hashes the village holds
	// for the authenticated owner, plus a deterministic order-independent digest
	// for a no-op short-circuit. Emitted here so the vendored village-api spec
	// carries the route + AnnotationManifestResponse schema (a re-vendor must not
	// clobber it).
	manifestOC, err := r.NewOperationContext(http.MethodGet, "/api/v1/annotations/manifest")
	if err != nil {
		return nil, fmt.Errorf("new annotation manifest operation: %w", err)
	}
	manifestOC.AddRespStructure(new(schema.AnnotationManifestResponse))
	manifestOC.SetDescription("Return the set of annotation content-hashes the village holds for the " +
		"authenticated owner (the server-authoritative skip-gate manifest), plus a deterministic " +
		"digest over the sorted hash set for a no-op short-circuit.")
	manifestOC.SetID("getAnnotationManifest")
	manifestOC.SetTags("annotations")
	if err := r.AddOperation(manifestOC); err != nil {
		return nil, fmt.Errorf("add annotation manifest operation: %w", err)
	}

	// GET /api/v1/schema/version — version-negotiation handshake. Advertises the
	// annotation schema version, the supported target kinds/type IDs, AND BOTH the
	// push and pull contract WINDOWS ([Min, Current]). The CLI preflights this
	// before push and before pull; an ABSENT pull window (older village) is treated
	// as "village too old for pull" (actionable error), not as compatible.
	versionOC, err := r.NewOperationContext(http.MethodGet, "/api/v1/schema/version")
	if err != nil {
		return nil, fmt.Errorf("new schema version operation: %w", err)
	}
	versionOC.AddRespStructure(new(schema.SchemaVersionResponse))
	versionOC.SetDescription("Advertise the annotation schema version plus push and pull contract windows and the deployment-specific content-capability set. segmentedReadVersion and minSegmentedReadVersion are emitted together or omitted together; a lone member is invalid, and an absent or empty pair means 0.1.0 only. An empty string counts as absent; null and non-string members are invalid. Clients compare these opaque versions by exact token membership, never inferred ordering. contentCapabilities omitted or empty means none and null is invalid. Its items are opaque, forward-open revision strings: clients match exactly without SemVer or suffix parsing, ignore unknown tokens, and tolerate/deduplicate duplicates; server output contains only pinned known tokens, rejects duplicates, has no semantic order, and is serialized lexicographically. observed_model_v1 is required exactly when any root or nested assistant turn carries observedModel, not for session model alone. It guarantees assistant-only value validation before persistence with no invalid database or blob side effects and byte-exact accepted observedModel strings through storage, typed migration, rewrite, serving, and pull; JSON whitespace and key order are not guaranteed.")
	versionOC.SetID("getSchemaVersion")
	versionOC.SetTags("schema")
	if err := r.AddOperation(versionOC); err != nil {
		return nil, fmt.Errorf("add schema version operation: %w", err)
	}

	// --- Pull surface: AuthRequired; thin wrappers gated by
	// canPullTranscript (404-not-403). Registers the pull envelope wire types so
	// the village and the relocated client share one contract.

	// GET /api/v1/pull/transcripts — list pullable transcripts (own + group-shared;
	// public excluded). Offset pagination via page/limit query params, plus an
	// optional collectives filter that narrows the list to the approved shares of
	// the listed collectives the caller belongs to.
	pullListOC, err := r.NewOperationContext(http.MethodGet, "/api/v1/pull/transcripts")
	if err != nil {
		return nil, fmt.Errorf("new pull list operation: %w", err)
	}
	pullListOC.AddReqStructure(new(struct {
		PullContract string `header:"Peasant-Pull-Contract" description:"Optional. The newest pull contract this client reads, as MAJOR.MINOR.PATCH digits (for example 0.3.0). Village serves the highest version it supports that is no newer than this and no older than its minimum. Omitted or malformed (0.3, v0.3.0, any other text), it is treated as absent and Village serves its default (pullContractVersion), so a client with a buggy header still pulls. Below Village's minimum, the read is refused with 406 and a VillageErrorResponse."`
		Page         int    `query:"page"`
		Limit        int    `query:"limit"`
		Collectives  string `query:"collectives" description:"Optional comma-separated collective identifiers. Narrows the list to transcripts with an approved share into any listed collective the caller belongs to. Omission, or only empty elements, lists every pullable transcript."`
	}))
	pullListOC.AddRespStructure(new(schema.PullListResponse))
	pullListOC.AddRespStructure(new(schema.LegacyPullListResponse))
	pullListOC.SetDescription("List transcripts the authenticated user may pull (own + group-shared; " +
		"public excluded by the canPullTranscript policy). Offset pagination. The optional " +
		"collectives filter narrows the list to the approved shares of the listed collectives the " +
		"caller belongs to; a collective the caller is not in contributes nothing.")
	pullListOC.AddRespStructure(new(schema.VillageErrorResponse), openapicore.WithHTTPStatus(http.StatusNotAcceptable))
	pullListOC.SetID("listPullableTranscripts")
	pullListOC.SetTags("pull")
	if err := r.AddOperation(pullListOC); err != nil {
		return nil, fmt.Errorf("add pull list operation: %w", err)
	}

	// GET /api/v1/pull/transcripts/{id} — metadata + owner + visibility + content_hash.
	pullMetaOC, err := r.NewOperationContext(http.MethodGet, "/api/v1/pull/transcripts/{id}")
	if err != nil {
		return nil, fmt.Errorf("new pull metadata operation: %w", err)
	}
	pullMetaOC.AddReqStructure(new(struct {
		ID           string `path:"id"`
		PullContract string `header:"Peasant-Pull-Contract" description:"Optional. The newest pull contract this client reads, as MAJOR.MINOR.PATCH digits (for example 0.3.0). Village serves the highest version it supports that is no newer than this and no older than its minimum. Omitted or malformed (0.3, v0.3.0, any other text), it is treated as absent and Village serves its default (pullContractVersion), so a client with a buggy header still pulls. Below Village's minimum, the read is refused with 406 and a VillageErrorResponse."`
	}))
	pullMetaOC.AddRespStructure(new(schema.PullTranscriptInfo))
	pullMetaOC.AddRespStructure(new(schema.LegacyPullTranscriptInfo))
	pullMetaOC.SetDescription("Get a pullable transcript's metadata (the owner as the caller may see them, " +
		"visibility, server-computed content_hash, push contract version). The server resolves the owner per " +
		"viewer; a caller always sees its own profile on its own transcripts. 404 (not 403) when not pullable.")
	pullMetaOC.AddRespStructure(new(schema.VillageErrorResponse), openapicore.WithHTTPStatus(http.StatusNotAcceptable))
	pullMetaOC.SetID("getPullTranscript")
	pullMetaOC.SetTags("pull")
	if err := r.AddOperation(pullMetaOC); err != nil {
		return nil, fmt.Errorf("add pull metadata operation: %w", err)
	}

	// GET /api/v1/pull/transcripts/{id}/content — streams the blob; ETag is the
	// server-computed content_hash; If-None-Match ⇒ 304. (Binary stream body; not a
	// typed response struct.)
	pullContentOC, err := r.NewOperationContext(http.MethodGet, "/api/v1/pull/transcripts/{id}/content")
	if err != nil {
		return nil, fmt.Errorf("new pull content operation: %w", err)
	}
	pullContentOC.AddReqStructure(new(pullTranscriptRequest))
	pullContentOC.SetDescription("Stream the transcript blob as served. Sends ETag: \"<content_hash>\"; " +
		"a matching If-None-Match request yields 304 Not Modified.")
	pullContentOC.AddRespStructure(new(schema.VillageErrorResponse), openapicore.WithHTTPStatus(http.StatusNotAcceptable))
	pullContentOC.SetID("getPullTranscriptContent")
	pullContentOC.SetTags("pull")
	if err := r.AddOperation(pullContentOC); err != nil {
		return nil, fmt.Errorf("add pull content operation: %w", err)
	}

	// GET /api/v1/pull/transcripts/{id}/publish-metadata: the publish metadata
	// village stored for the transcript, for its owner and the owners of the
	// collectives it was submitted to.
	pullPublishMetadataOC, err := r.NewOperationContext(http.MethodGet, "/api/v1/pull/transcripts/{id}/publish-metadata")
	if err != nil {
		return nil, fmt.Errorf("new pull publish metadata operation: %w", err)
	}
	pullPublishMetadataOC.AddReqStructure(new(pullTranscriptRequest))
	pullPublishMetadataOC.AddRespStructure(new(schema.AuthoritativePublishRequest))
	pullPublishMetadataOC.SetDescription("Get the publish metadata village stored for the transcript: the validated publish request, re-encoded, not a reconstruction. " +
		"Only the transcript's owner, or an owner of a collective the transcript was submitted to (pending or approved), may read it. " +
		"Every other caller gets 404, including one who can read the transcript, so the route never reveals more than the transcript does. " +
		"It also answers 404 when the transcript's owner is anonymous to the caller (the public-owner rule decides), so it never exposes a hidden owner's repository, paths or commit authors. " +
		"404 also means village holds no stored metadata for the transcript (transcripts published before metadata was stored). " +
		"406 means the requested pull contract is below village's minimum.")
	for _, status := range []int{http.StatusUnauthorized, http.StatusNotFound, http.StatusNotAcceptable, http.StatusInternalServerError} {
		pullPublishMetadataOC.AddRespStructure(new(schema.VillageErrorResponse), openapicore.WithHTTPStatus(status))
	}
	pullPublishMetadataOC.SetID("getPullTranscriptPublishMetadata")
	pullPublishMetadataOC.SetTags("pull")
	if err := r.AddOperation(pullPublishMetadataOC); err != nil {
		return nil, fmt.Errorf("add pull publish metadata operation: %w", err)
	}

	// GET /api/v1/pull/transcripts/{id}/annotations — PullAnnotation rows with
	// the author as the caller may see them.
	pullAnnotOC, err := r.NewOperationContext(http.MethodGet, "/api/v1/pull/transcripts/{id}/annotations")
	if err != nil {
		return nil, fmt.Errorf("new pull annotations operation: %w", err)
	}
	pullAnnotOC.AddReqStructure(new(struct {
		ID           string `path:"id"`
		PullContract string `header:"Peasant-Pull-Contract" description:"Optional. The newest pull contract this client reads, as MAJOR.MINOR.PATCH digits (for example 0.3.0). Village serves the highest version it supports that is no newer than this and no older than its minimum. Omitted or malformed (0.3, v0.3.0, any other text), it is treated as absent and Village serves its default (pullContractVersion), so a client with a buggy header still pulls. Below Village's minimum, the read is refused with 406 and a VillageErrorResponse."`
	}))
	pullAnnotOC.AddRespStructure(new([]schema.PullAnnotation))
	pullAnnotOC.AddRespStructure(new([]schema.LegacyPullAnnotation))
	pullAnnotOC.SetDescription("List a transcript's annotations as PullAnnotation rows (AnnotationSummary " +
		"plus the author as the caller may see them, resolved by the server per viewer). The caller's own rows " +
		"carry the caller's profile, so own-authored rows are excluded by comparing the author's profile id " +
		"with the caller's account; an anonymous author is never the caller and is foreign-marked.")
	pullAnnotOC.AddRespStructure(new(schema.VillageErrorResponse), openapicore.WithHTTPStatus(http.StatusNotAcceptable))
	pullAnnotOC.SetID("getPullTranscriptAnnotations")
	pullAnnotOC.SetTags("pull")
	if err := r.AddOperation(pullAnnotOC); err != nil {
		return nil, fmt.Errorf("add pull annotations operation: %w", err)
	}

	if err := configurePullContractResponses(r.Spec); err != nil {
		return nil, err
	}

	// POST /api/v1/pull/transcripts/skip-gate. Batch currency check: the client
	// sends, per transcript it holds, the id + the content-hash it holds + its own
	// annotation-hash set, and receives per PULLABLE id {contentCurrent,
	// annotationsCurrent}, so it can skip re-pulling unchanged transcripts. A
	// non-pullable id is WITHHELD by omission from results (404-not-403 spirit) so
	// the batch cannot become a currency oracle over ids the caller cannot pull.
	skipGateOC, err := r.NewOperationContext(http.MethodPost, "/api/v1/pull/transcripts/skip-gate")
	if err != nil {
		return nil, fmt.Errorf("new pull skip-gate operation: %w", err)
	}
	skipGateOC.AddReqStructure(new(schema.PullSkipGateRequest))
	skipGateOC.AddRespStructure(new(schema.PullSkipGateResponse))
	skipGateOC.SetDescription("Batch currency check for a pulling client: per transcript it holds, send the " +
		"id, the content-hash it holds, and its own annotation-hash set; receive per pullable id " +
		"{contentCurrent, annotationsCurrent}. Non-pullable ids are withheld by omission from results.")
	skipGateOC.SetID("pullSkipGate")
	skipGateOC.SetTags("pull")
	if err := r.AddOperation(skipGateOC); err != nil {
		return nil, fmt.Errorf("add pull skip-gate operation: %w", err)
	}

	if err := addVillageCollectiveOperations(r); err != nil {
		return nil, err
	}
	if err := addVillageOperations(r, villageSignInOperations()); err != nil {
		return nil, err
	}
	if err := addVillagePullRequestOperations(r); err != nil {
		return nil, err
	}
	if err := addVillageAccountOperations(r); err != nil {
		return nil, err
	}
	if err := addVillageBrowseOperations(r); err != nil {
		return nil, err
	}
	if err := addVillageInvitationOperations(r); err != nil {
		return nil, err
	}
	if err := addVillageTranscriptAuxOperations(r); err != nil {
		return nil, err
	}
	if err := addVillageTranscriptUploadOperations(r); err != nil {
		return nil, err
	}

	// The reflector automatically registers component schemas for all types referenced
	// in PublishRequest, including SessionEntry, ToolCallKind, StopReason,
	// Provider, Role, EntryType, and all composite types.

	// Explicitly register content-layer types not referenced by PublishRequest but
	// part of the publish API domain. Visibility is no longer merely anticipated:
	// the owner update operation above declares a real visibility surface, using
	// its own narrowed menu rather than this general enum.
	if err := addComponentSchema(r, "Visibility", new(schema.Visibility)); err != nil {
		return nil, err
	}

	AddVillageExamples(r.Spec)
	if err := harmonizeSharedTypeComponents(r.Spec); err != nil {
		return nil, fmt.Errorf("harmonize Village API shared components: %w", err)
	}
	if err := addVillageCollectiveAliases(r.Spec); err != nil {
		return nil, err
	}
	if err := setTranscriptImageResponse(r.Spec); err != nil {
		return nil, err
	}
	if err := setTranscriptContentHashHeader(r.Spec); err != nil {
		return nil, err
	}
	nonNullTopLevelArrayResponses(r.Spec)

	return r.Spec, nil
}

type villageOperationSpec struct {
	method               string
	path                 string
	id                   string
	tag                  string
	description          string
	requests             []interface{}
	response             interface{}
	responseAlternatives []interface{}
	successStatus        int
	errorStatuses        []int
	// errorSummaries, when set, replaces the default description of the named
	// error statuses. Each key must be a status in errorStatuses or
	// browserErrorStatuses.
	errorSummaries map[int]string

	// The fields below describe what the reflector cannot express on its own.
	// Their zero values declare nothing, so an operation that leaves them unset
	// generates the same document it always did. checkVillageOperation refuses
	// contradictory combinations before anything is reflected.

	// session is the session middleware in front of the handler. Only
	// villageSessionRequired adds statuses: the middleware's 401 and 503.
	session villageSession
	// rateLimited declares the per-client limiter in front of the handler: the
	// limiter headers on every response, and a 429 text/plain refusal with
	// Retry-After. 429 is then never listed by hand.
	rateLimited bool
	// responses lists statuses the success and error fields cannot express: a
	// body-less redirect, a response with headers, or a text body. A JSON
	// success with headers (for example a Cache-Control or a Set-Cookie) is
	// declared here rather than through response.
	responses []villageResponse
	// browserErrorStatuses are refusals the server negotiates by Accept: an
	// HTML page when the first recognised media type is text/html or
	// application/xhtml+xml, a VillageErrorResponse otherwise. The status is the
	// same both ways.
	browserErrorStatuses []int
	// declaredStub marks a mounted route whose behaviour is not implemented
	// yet: it declares only its refusals, one of them 501, and no success.
	// Without it, an operation with no success response is refused as a
	// forgotten response.
	declaredStub bool
	// requiredBody marks the request body required: the handler decodes it
	// unconditionally and refuses a request without one.
	requiredBody bool
	// deprecated marks the operation deprecated in the OpenAPI document.
	deprecated bool
	// responseHeaders are attached to every response (success and error)
	// declared on this operation.
	responseHeaders []villageHeader
	// servers overrides the document's servers on this path item. It is
	// allowed only outside the API prefix, for a route the server mounts at
	// its root.
	servers []string
}

// villageSession is the session middleware an operation sits behind.
type villageSession int

const (
	// villageSessionNone means no session middleware. It is the zero value, so
	// an operation that predates this field and lists 401 by hand is
	// unaffected.
	villageSessionNone villageSession = iota
	// villageSessionOptional reads a session when one is present and never
	// refuses, so it declares nothing.
	villageSessionOptional
	// villageSessionRequired refuses a request without a valid session with
	// 401, and answers 503 with Retry-After when the account behind the
	// session cannot be read. Both are VillageErrorResponse JSON.
	villageSessionRequired
)

// villageHeader is one response header.
type villageHeader struct {
	name        string
	description string
	required    bool
	// valueType is the type of the header value; empty means a string.
	valueType jsonschema.SimpleType
}

// villageMedia is one media type of a response.
type villageMedia struct {
	// mediaType is application/json, text/html or text/plain.
	mediaType string
	// body is the Go value reflected for application/json, and nil for a text
	// medium, which is declared as a plain string.
	body interface{}
}

// villageResponse is one status the reflector cannot express on its own.
type villageResponse struct {
	status      int
	description string
	headers     []villageHeader
	// media empty means the response has no body, as a redirect does.
	media []villageMedia
}

// The two copies of the 410 a transcript read can answer. They name no
// transcript, person, date, owner, hash, key or path.
const (
	// transcriptRetractedGone is the metadata read's 410: the link's last
	// audience learns the transcript was retracted. Everyone else keeps the
	// non-disclosing 404, and the pull reads never answer 410.
	transcriptRetractedGone = "Gone. The transcript was retracted by its publisher; its content has been deleted and cannot be shown. Only the last audience of the transcript sees this answer; every other viewer receives the same 404 as an unknown id."
	// transcriptContentLostGone is the 410 of every content-bearing read of a
	// transcript whose stored content an operator recorded as lost. The locator
	// is one of them; it never answers the retracted 410, which is the metadata
	// read's audience rule.
	transcriptContentLostGone = "Gone. The transcript's stored content has been lost and cannot be loaded; an operator recorded the loss. Access is decided first, so a viewer who may not read the transcript receives 404."
	// transcriptContentLostNote is the sentence each content-bearing read adds to
	// its operation description to announce that 410. The retracted copy is kept
	// apart: the metadata read carries its own sentence and the two never mix.
	transcriptContentLostNote = "A transcript whose stored content an operator recorded as lost answers 410 after access is decided."
)

// describeVillageErrorSummaries replaces the default description of each
// status that names a summary. It fails closed when a summary names a status
// the operation does not declare, or when the response cannot be found, so a
// description can never be attached to a status the document does not carry.
func describeVillageErrorSummaries(spec *openapi31.Spec, op villageOperationSpec) error {
	if len(op.errorSummaries) == 0 {
		return nil
	}
	where := fmt.Sprintf("Village operation %s %s at openapi.describeVillageErrorSummaries", op.method, op.path)
	declared := make(map[int]struct{}, len(op.errorStatuses))
	for _, status := range op.errorStatuses {
		declared[status] = struct{}{}
	}
	// A browser refusal's summary is applied by declareVillageResponses,
	// which adds the Accept negotiation to it.
	browser := make(map[int]struct{}, len(op.browserErrorStatuses))
	for _, status := range op.browserErrorStatuses {
		browser[status] = struct{}{}
	}
	item, ok := declaredPathItem(spec, op.path)
	if !ok {
		return fmt.Errorf("%s: the path is not in the document, so its error statuses cannot be described; add the operation before describing it", where)
	}
	operation := pathOperation(item, op.method)
	if operation == nil {
		return fmt.Errorf("%s: the path has no %s operation, so its error statuses cannot be described", where, op.method)
	}
	for status, summary := range op.errorSummaries {
		if _, ok := browser[status]; ok {
			continue
		}
		if _, ok := declared[status]; !ok {
			return fmt.Errorf("%s: errorSummaries names status %d, which neither errorStatuses nor browserErrorStatuses declares; declare the status or drop its summary", where, status)
		}
		key := statusText(status)
		response, ok := operation.Responses.MapOfResponseOrReferenceValues[key]
		if !ok || response.Response == nil {
			return fmt.Errorf("%s: status %s is not in the document, so its summary cannot be attached; declare the status first", where, key)
		}
		response.Response.Description = summary
		operation.Responses.MapOfResponseOrReferenceValues[key] = response
	}
	return nil
}

func addVillageCollectiveOperations(r *openapi31.Reflector) error {
	groupPath := new(struct {
		ID schema.VillageUUID `path:"id" description:"Collective identifier"`
	})
	groupListQuery := new(struct {
		Limit  int `query:"limit"`
		Offset int `query:"offset"`
	})
	groupSearchQuery := new(struct {
		Q     string `query:"q"`
		Limit int    `query:"limit"`
	})
	memberPath := new(struct {
		ID     schema.VillageUUID `path:"id" description:"Collective identifier"`
		UserID schema.VillageUUID `path:"userID" description:"Member user identifier"`
	})
	removeMemberRequest := new(struct {
		ID      schema.VillageUUID `path:"id" description:"Collective identifier"`
		UserID  schema.VillageUUID `path:"userID" description:"Member user identifier"`
		Retract bool               `query:"retract"`
	})
	groupTranscriptPath := new(struct {
		ID           schema.VillageUUID  `path:"id" description:"Collective identifier"`
		TranscriptID schema.TranscriptID `path:"transcriptID" description:"Transcript identifier"`
	})
	transcriptPath := new(struct {
		ID schema.TranscriptID `path:"id" description:"Transcript identifier"`
	})
	transcriptContentQuery := new(struct {
		ID     schema.TranscriptID `path:"id" description:"Transcript identifier"`
		Images string              `query:"images" enum:"data" description:"Set to data to get the files of the published images too. Without it a published image reads not_published, so a reader that does not know published images still opens the transcript. The paged reads always name a published image by its ref, which getTranscriptImage serves."`
	})
	transcriptImageQuery := new(struct {
		ID          schema.TranscriptID `path:"id" description:"Transcript identifier"`
		Ref         string              `path:"ref" pattern:"^[0-9a-f]{64}$" minLength:"64" maxLength:"64" description:"Lowercase 64-hex sha256 of the image file, from an image part of the transcript"`
		IfNoneMatch string              `header:"If-None-Match" description:"Optional entity tag of the image as it was served before."`
	})
	transcriptHeaderQuery := new(struct {
		ID             schema.TranscriptID `path:"id" description:"Transcript identifier"`
		Revision       string              `query:"revision" description:"Optional revision to read; omission selects the current revision."`
		Representation string              `query:"representation" description:"Optional projection identity to revalidate; a mismatch requires reload."`
		IfNoneMatch    string              `header:"If-None-Match" description:"Optional entity tag of the previously authorized header."`
	})
	transcriptSegmentsQuery := new(struct {
		ID schema.TranscriptID `path:"id" description:"Transcript identifier"`
		transcriptSegmentsParams
		positionedQuery
	})
	transcriptSegmentQuery := new(struct {
		ID schema.TranscriptID `path:"id" description:"Transcript identifier"`
		transcriptSegmentParams
		positionedQuery
	})
	transcriptWindowQuery := new(struct {
		ID schema.TranscriptID `path:"id" description:"Transcript identifier"`
		transcriptWindowParams
		positionedQuery
	})
	transcriptListQuery := new(struct {
		View     villageGroupedView   `query:"view" description:"Set to grouped to request helper-group list items; omission preserves the flat response."`
		Page     int                  `query:"page"`
		Limit    int                  `query:"limit" description:"Grouped-view page size. The flat response is paged with per_page instead."`
		PerPage  schema.PageSize      `query:"per_page" description:"Flat-response page size: 25, 50, or 100. Omitted reads 25. The response echoes it as per_page and bounds next_items with it."`
		Query    string               `query:"q" description:"Search text. Matches repository identity only on rows whose repository this viewer may see; the withheld repository fields of an anonymous owner's transcript are never searched."`
		Provider string               `query:"provider"`
		Owner    string               `query:"owner" description:"Username filter. Matches only owners this viewer may see as a profile; an owner shown as anonymous never matches."`
		Project  string               `query:"project" description:"Project filter. Matches only rows whose repository this viewer may see; a transcript whose owner is anonymous to this viewer never matches."`
		Repo     string               `query:"repo" description:"Repository filter. Matches only rows whose repository this viewer may see; a transcript whose owner is anonymous to this viewer never matches."`
		Org      string               `query:"org" description:"Organization filter. Matches only owners this viewer may see as a profile; an owner shown as anonymous never matches."`
		Tags     string               `query:"tags"`
		Origin   schema.SessionOrigin `query:"origin"`
		Sort     string               `query:"sort"`
	})
	groupedViewQuery := new(struct {
		View villageGroupedView `query:"view" description:"Set to grouped to request helper-group list items; omission preserves the legacy response."`
	})
	contributableQuery := new(struct {
		View        schema.VillageContributableView `query:"view" description:"grouped selects the helper-group list, paged selects one page of root sessions each with its helper family, snapshot selects the compact records of one project. Omission preserves the flat response. Any other value is refused with 400 and the accepted values are named."`
		Query       string                          `query:"q" description:"Paged and snapshot views only; ignored without view and with view=grouped. One search text matched against project display names, root and helper titles, and exact transcript ids. A family is returned when its root or any helper matches, and each returned member carries matched. Matching is the server's rule."`
		ProjectHash schema.ProjectHash              `query:"project_hash" description:"Paged view: keep only the families whose root is in this project. Snapshot view: required, the project whose families are recorded; omitting it is a 400. Ignored without view and with view=grouped."`
		Provider    string                          `query:"provider" description:"Paged and snapshot views only; ignored without view and with view=grouped. Keep only the families that hold a session of this model provider."`
		Cursor      string                          `query:"cursor" description:"Paged view only; ignored without view and with view=grouped. The opaque next_cursor of the previous page; omitted reads the first page."`
		Limit       int                             `query:"limit" minimum:"1" maximum:"500" default:"500" description:"Paged view only; ignored without view and with view=grouped. Page size in ROOT sessions, 1 to 500, omitted reads 500. A root is a session with no parent_session_id, or whose parent is not among the owner's published transcripts. A session whose chain of parents loops back on itself (for example a session that names itself as its parent) is listed as a root with no helpers taken from the loop, so every session of the library is listed exactly once. Each item carries its root and its whole family of helpers, so a page can hold more transcripts than limit."`
	})
	contributionProjectsQuery := new(struct {
		Query    string `query:"q" description:"One search text matched against project display names, root and helper titles, and exact transcript ids. Counts cover the matching families."`
		Provider string `query:"provider" description:"Keep only the families that hold a session of this model provider."`
		Cursor   string `query:"cursor" description:"The opaque next_cursor of the previous page; omitted reads the first page."`
		Limit    int    `query:"limit" minimum:"1" maximum:"500" default:"500" description:"Page size in PROJECTS, 1 to 500, omitted reads 500."`
	})
	memberQuery := new(struct {
		GroupID string `path:"groupId" description:"Stable helper group identifier"`
		Scope   string `query:"scope" required:"true" description:"Opaque scope returned by the originating grouped list"`
		Page    int    `query:"page"`
		Limit   int    `query:"limit"`
	})
	transcriptGroupPath := new(struct {
		ID      schema.TranscriptID `path:"id" description:"Transcript identifier"`
		GroupID schema.VillageUUID  `path:"groupID" description:"Collective identifier"`
	})
	ownerCollectivePath := new(struct {
		GroupID schema.VillageUUID `path:"groupId" description:"Collective identifier"`
	})
	shareEventsPath := new(struct {
		GroupID      schema.VillageUUID  `path:"groupId" description:"Collective identifier"`
		TranscriptID schema.TranscriptID `path:"transcriptId" description:"Transcript identifier"`
	})
	repositoryPath := new(struct {
		ID    schema.VillageUUID `path:"id" description:"Collective identifier"`
		Owner string             `path:"owner" description:"Repository owner login"`
		Name  string             `path:"name" description:"Repository name"`
	})
	repositoryCommitsRequest := new(struct {
		ID      schema.VillageUUID `path:"id" description:"Collective identifier"`
		Owner   string             `path:"owner" description:"Repository owner login"`
		Name    string             `path:"name" description:"Repository name"`
		Refresh bool               `query:"refresh"`
	})

	operations := []villageOperationSpec{
		{method: http.MethodGet, path: "/api/v1/auth/me", id: "getAuthenticatedVillageUser", tag: "auth", description: "Read the stable authenticated user UUID before account-scoped metadata fetching. Usernames and credentials are not scope identity.", response: new(schema.VillageUser), errorStatuses: []int{401, 500}},
		{method: http.MethodGet, path: "/api/v1/auth/orgs", id: "listAuthenticatedVillageOrganizations", tag: "organizations", description: "Read the authenticated user organizations for scoped metadata discovery. Organization membership alone does not disclose linked collectives; use the viewer-authorized organization collective projection. Query failure is 500, never a successful empty set.", response: new([]schema.VillageMetadataUserOrganization), errorStatuses: []int{401, 500}},
		{method: http.MethodGet, path: "/api/v1/orgs/{login}", id: "getVillageOrganizationCollectives", tag: "organizations", description: "Read the existing organization response's viewer-permitted collectives projection. Additional organization statistics and members may be present but metadata consumers retain only the disclosed collective projection. Query errors, including linked-collective lookup failure, are 500 rather than fabricated empty success; unavailable organization is privacy-safe 404. Server disclosure remains authoritative.", requests: []interface{}{new(struct {
			Login string `path:"login" minLength:"1"`
		})}, response: new(schema.VillageOrganizationCollectivesResponse), errorStatuses: []int{400, 404, 500}},
		{
			method: http.MethodGet, path: "/api/v1/transcripts", id: "listTranscripts", tag: "transcripts",
			description: "List authorized transcripts using the existing global, recent, explore, profile, project, and search filters. view=grouped returns grouped list items; omitting view preserves the flat transcript array. The owner and org filters match only transcripts whose owner this viewer may see as a profile: a person shown to this viewer as anonymous never matches a username or an organization filter, so a filter cannot reveal who an anonymous owner is.",
			requests:    []interface{}{transcriptListQuery}, responseAlternatives: []interface{}{new(schema.VillageTranscriptListResponse), new(schema.VillageSessionListPayload)},
			errorStatuses: []int{http.StatusBadRequest, http.StatusInternalServerError},
		},
		{
			method: http.MethodGet, path: "/api/v1/transcripts/{id}", id: "getTranscriptMetadata", tag: "transcripts",
			description: "Get transcript metadata and viewer-authorized relationship navigation. Navigation is read-only and is never stored in transcript content. Nonowner collective associations use the same narrow viewer-visible/contributor-discoverable projection as the dedicated collective read; omitted associations do not disclose hidden existence. Query failures are 500, never successful empty arrays. integrity is present only when the transcript is flagged, for any reader allowed to read the transcript, whatever its visibility; its presence is the flag. Its flagged_turns are zero-based positions in the top-level sessionDetail.turns array (never TurnDetail.index values, never earlierHistory or child sessions) of the content whose bare hash is transcript.content_hash. The header read's flaggedTurns use served main-partition positions after filtering instead. A reader highlights turns only when the content read's Village-Content-Hash header equals transcript.content_hash. An empty list means the flag stands with no turn flagged in the current copy. A clean, pending or failed check adds nothing. A transcript its publisher retracted answers 410 to its last audience, and 404 to every other viewer and to a retracted private transcript; the pull reads answer 404 in every such case.",
			requests:    []interface{}{transcriptPath}, response: new(schema.VillageTranscriptMetadataResponse),
			errorStatuses:  []int{http.StatusBadRequest, http.StatusNotFound, http.StatusGone, http.StatusInternalServerError},
			errorSummaries: map[int]string{http.StatusGone: transcriptRetractedGone},
		},
		{
			method: http.MethodGet, path: "/api/v1/transcripts/{id}/content", id: "getTranscriptContent", tag: "transcripts",
			description: "Get the durable transcript content envelope. This response never includes authorized relationship navigation. When the transcript's owner is anonymous to this viewer, sessionDetail is served without its repository identity: project, workingDirectory, gitBranch, gitRemote and every childSessions[].project are absent. Text inside the conversation is content and is not covered. " + transcriptContentLostNote,
			requests:    []interface{}{transcriptContentQuery}, response: new(schema.TranscriptContent),
			errorStatuses:  []int{http.StatusBadRequest, http.StatusNotFound, http.StatusGone},
			errorSummaries: map[int]string{http.StatusGone: transcriptContentLostGone},
		},
		{
			// unstring-allow: go-endpoint-literal — this declares the route itself
			method: http.MethodGet, path: "/api/v1/transcripts/{id}/images/{ref}", id: "getTranscriptImage", tag: "transcripts",
			description: "Read the file of one published image of a transcript. Access is the transcript's own and is decided first, on every request: a viewer who may not read the transcript receives the same 404 as for an image it does not have. The media type is the one in the transcript, image/png or image/jpeg, and no other is ever served. The file holds no descriptive data such as a place, a camera or an author. It is gone when the transcript is deleted. A ref that is not a lowercase 64-hex sha256 is 400. A temporary load refusal is 503 with Retry-After. Refusals are no-store. " + transcriptContentLostNote,
			requests:    []interface{}{transcriptImageQuery}, response: new(struct{}),
			errorStatuses:  []int{http.StatusBadRequest, http.StatusNotFound, http.StatusGone, http.StatusInternalServerError, http.StatusServiceUnavailable},
			errorSummaries: map[int]string{http.StatusGone: transcriptContentLostGone},
		},
		{
			method: http.MethodGet, path: "/api/v1/transcripts/{id}/header", id: "getTranscriptHeader", tag: "transcripts",
			description: "Read bounded session metadata without turns or retained records. The header carries its revision and representation, optional stored-content hash, served-position integrity marks and retained-evidence availability. A mark's turn identity is omitted when the served row has no usable recorded index. The hash and marks are omitted for migrated or repository-withheld projections. Repository fields follow getTranscriptContent's withholding rule. Access, owner visibility and integrity are checked before conditional revalidation; denied viewers receive 404, stale revision or representation receives 409, and a temporary load refusal receives 503 with Retry-After. Successful headers require private revalidation with ETag; refusal responses are no-store. " + transcriptContentLostNote,
			requests:    []interface{}{transcriptHeaderQuery}, response: new(schema.TranscriptContentHeader),
			errorStatuses:  []int{http.StatusBadRequest, http.StatusNotFound, http.StatusConflict, http.StatusGone, http.StatusInternalServerError, http.StatusServiceUnavailable},
			errorSummaries: map[int]string{http.StatusGone: transcriptContentLostGone},
		},
		{
			method: http.MethodGet, path: "/api/v1/transcripts/{id}/segments", id: "getTranscriptSegments", tag: "transcripts",
			description: "Read a transcript's segment directory, without turn content, using the shared whole-turn cut. V1 is unchanged; v=2 opts into the additive positioned protocol. The positioned protocol serves every legacy shape /content serves, preserving route and content identities separately; rows are cooked before cutting and carry their producer-assigned display numbers. Select main or a history section with partition and section. A directory at or below 10000 refs is unpaged; above it each response holds one page of at most 10000 refs with the true total. page is one-based, defaults to 1, is rejected with 400 when invalid, and a page beyond the end is 404 after access is decided. Revision and representation are optional echoes; a mismatch is 409. Access follows getTranscriptContent; a denied viewer receives 404. A temporary load refusal is 503 with Retry-After. " + transcriptContentLostNote,
			requests:    []interface{}{transcriptSegmentsQuery}, responseAlternatives: []interface{}{new(schema.TranscriptSegmentDirectory), new(schema.PositionedDirectory)},
			errorStatuses:  []int{http.StatusBadRequest, http.StatusNotFound, http.StatusConflict, http.StatusGone, http.StatusInternalServerError, http.StatusServiceUnavailable},
			errorSummaries: map[int]string{http.StatusGone: transcriptContentLostGone},
		},
		{
			method: http.MethodPost, path: "/api/v1/transcripts/{id}/segments/locate", id: "locateTranscriptEntry", tag: "transcripts",
			description: "Locate a reference in the served main partition. The request carries the expected revision, representation and public content hash, but no location kind or partition selector. After access and hash verification, the first exact source, tool call or tool result member in served order wins. A denied viewer and a missing reference receive the same non-disclosing 404; the reference is never echoed. A stale revision or representation is 409, and a temporary load refusal is 503 with Retry-After. " + transcriptContentLostNote,
			requests:    []interface{}{transcriptPath, new(schema.TranscriptEntryLocateRequest)}, response: new(schema.TranscriptEntryMatch),
			errorStatuses:  []int{http.StatusBadRequest, http.StatusNotFound, http.StatusConflict, http.StatusGone, http.StatusInternalServerError, http.StatusServiceUnavailable},
			errorSummaries: map[int]string{http.StatusGone: transcriptContentLostGone},
		},
		{
			method: http.MethodGet, path: "/api/v1/transcripts/{id}/segments/{index}", id: "getTranscriptSegment", tag: "transcripts",
			description: "Read one whole-turn segment by directory ordinal. V1 is unchanged; its firstTurn and lastTurn match the directory and each turn carries its truncated flag, pre-bound byteLength, and optional displayNumber computed by the producer with CookTranscriptRows over the whole stored partition (never over one segment's turns); when any turn in a segment carries displayNumber every turn in that segment carries one, and a consumer shows it as given. A v1 segment that cannot be served whole is refused with 409, never served short. v=2 opts into the additive positioned protocol. The positioned protocol carries the served rows, including each producer-assigned display number, with native records attached to rows in this segment. Legacy turns retain their served shape. Select main or a history section with partition and section. A non-numeric or negative index is 400, an index beyond the directory is 404, and a stale revision or representation is 409. Access and repository withholding follow getTranscriptContent; a denied viewer receives 404. A temporary load refusal is 503 with Retry-After. " + transcriptContentLostNote,
			requests:    []interface{}{transcriptSegmentQuery}, responseAlternatives: []interface{}{new(schema.TranscriptSegment), new(schema.PositionedSegment)},
			errorStatuses:  []int{http.StatusBadRequest, http.StatusNotFound, http.StatusConflict, http.StatusGone, http.StatusInternalServerError, http.StatusServiceUnavailable},
			errorSummaries: map[int]string{http.StatusGone: transcriptContentLostGone},
		},
		{
			method: http.MethodGet, path: "/api/v1/transcripts/{id}/window", id: "getTranscriptWindow", tag: "transcripts",
			description: "Resolve a transcript window to a descriptor, never turn content. V1 requires an anchor and retains its existing shared resolver. The positioned protocol is opt-in with v=2, and omitting anchor selects the default window; otherwise the shared positioned resolver snaps the recorded identity to a user row. OpenAPI retains the shared required v1 anchor because one parameter cannot express version-conditional requiredness; the positioned route accepts omission. The contiguous segment run covers the window and the requested row when one exists. span is 1..10 assistant turns on each side, default 10. Select main or a history section with partition and section. Invalid anchor or span is 400; an unresolvable window is 404; a stale revision or representation is 409. Access follows getTranscriptContent; a denied viewer receives 404. A temporary load refusal is 503 with Retry-After. " + transcriptContentLostNote,
			requests:    []interface{}{transcriptWindowQuery}, responseAlternatives: []interface{}{new(schema.TranscriptWindow), new(schema.PositionedWindow)},
			errorStatuses:  []int{http.StatusBadRequest, http.StatusNotFound, http.StatusConflict, http.StatusGone, http.StatusInternalServerError, http.StatusServiceUnavailable},
			errorSummaries: map[int]string{http.StatusGone: transcriptContentLostGone},
		},
		{
			method: http.MethodGet, path: "/api/v1/transcript-groups/{groupId}/members", id: "listTranscriptGroupMembers", tag: "transcripts",
			description: "Page the authorized saved helper threads selected by an originating grouped list. The required opaque scope is replayed with current authorization and cannot widen the original route filters.",
			requests:    []interface{}{memberQuery}, response: new(schema.VillageHelperMembersPayload),
			errorStatuses: []int{http.StatusBadRequest, http.StatusForbidden, http.StatusConflict},
		},
		{
			method:      http.MethodGet,
			path:        "/api/v1/groups/public",
			id:          "listPublicGroups",
			tag:         "collectives",
			description: "List collectives for the public directory as compact rows with member and approved-transcript counts.",
			response:    new([]schema.VillagePublicGroup),
			errorStatuses: []int{
				http.StatusInternalServerError,
			},
		},
		{
			method:      http.MethodGet,
			path:        "/api/v1/groups/search",
			id:          "searchCollectives",
			tag:         "collectives",
			description: "Search visible collectives. An empty q returns an empty collectives array; limit defaults to 10 and is capped at 50.",
			requests:    []interface{}{groupSearchQuery},
			response:    new(schema.VillageCollectiveSearchResponse),
			errorStatuses: []int{
				http.StatusInternalServerError,
			},
		},
		{
			method:        http.MethodPost,
			path:          "/api/v1/groups",
			id:            "createGroup",
			tag:           "collectives",
			description:   "Create a collective. Name is required; acceptance_mode defaults to open and data_access defaults to members_only when omitted. linked_github_org may be omitted or null for no organization, as on update.",
			requests:      []interface{}{new(schema.VillageCreateGroupRequest)},
			response:      new(schema.VillageGroup),
			successStatus: http.StatusCreated,
			errorStatuses: []int{
				http.StatusBadRequest,
				http.StatusUnauthorized,
				http.StatusInternalServerError,
			},
		},
		{
			method:      http.MethodGet,
			path:        "/api/v1/groups",
			id:          "listGroups",
			tag:         "collectives",
			description: "List collectives the authenticated caller belongs to, with the caller's role and membership time.",
			response:    new([]schema.VillageUserGroup),
			errorStatuses: []int{
				http.StatusUnauthorized,
				http.StatusInternalServerError,
			},
		},
		{
			method:      http.MethodGet,
			path:        "/api/v1/groups/visible",
			id:          "listVisibleGroups",
			tag:         "collectives",
			description: "List collectives the authenticated caller may see. Role and member_since are null when the caller sees the collective through public or open visibility but is not a member.",
			response:    new([]schema.VillageVisibleGroup),
			errorStatuses: []int{
				http.StatusUnauthorized,
				http.StatusInternalServerError,
			},
		},
		{
			method:               http.MethodGet,
			path:                 "/api/v1/groups/{id}",
			id:                   "getGroup",
			tag:                  "collectives",
			description:          "Get a collective with roster, stats, model breakdown, contributors, the caller's role, and a transcript page. pending_members is present only for owners. transcripts is an empty array when the caller may see the collective but may not read its data. On the flat read, limit and offset count root transcripts (stats.total_root_transcripts) and transcripts holds each page root followed by its child sessions, so a family is never split across pages. A family has no size cap inside a page.",
			requests:             []interface{}{groupPath, groupListQuery, groupedViewQuery},
			response:             new(schema.VillageGroupDetailResponse),
			responseAlternatives: []interface{}{new(schema.VillageGroupDetailResponse), new(schema.VillageGroupedGroupDetailResponse)},
			errorStatuses: []int{
				http.StatusBadRequest,
				http.StatusNotFound,
			},
		},
		{
			method:      http.MethodPatch,
			path:        "/api/v1/groups/{id}",
			id:          "updateGroup",
			tag:         "collectives",
			description: "Update an owned collective. Name and description are written from the request body's string values, so a caller that wants to preserve them must send their current values. linked_github_org omitted means preserve, empty string clears, and non-empty sets after visible-org validation.",
			requests:    []interface{}{groupPath, new(schema.VillageUpdateGroupRequest)},
			response:    new(schema.VillageGroup),
			errorStatuses: []int{
				http.StatusBadRequest,
				http.StatusUnauthorized,
				http.StatusForbidden,
				http.StatusNotFound,
				http.StatusInternalServerError,
			},
		},
		{
			method:      http.MethodDelete,
			path:        "/api/v1/groups/{id}",
			id:          "deleteGroup",
			tag:         "collectives",
			description: "Delete an owned collective and return a status receipt.",
			requests:    []interface{}{groupPath},
			response:    new(schema.VillageStatusResponse),
			errorStatuses: []int{
				http.StatusBadRequest,
				http.StatusUnauthorized,
				http.StatusForbidden,
				http.StatusInternalServerError,
			},
		},
		{
			method:      http.MethodPost,
			path:        "/api/v1/groups/{id}/join",
			id:          "joinGroup",
			tag:         "collectives",
			description: "Join an open or verified collective as a contributor. Curated collectives require invitation and refuse this route.",
			requests:    []interface{}{groupPath},
			response:    new(schema.VillageGroupStatusRoleResponse),
			errorStatuses: []int{
				http.StatusBadRequest,
				http.StatusUnauthorized,
				http.StatusForbidden,
				http.StatusNotFound,
				http.StatusConflict,
				http.StatusInternalServerError,
			},
		},
		{
			method:      http.MethodPatch,
			path:        "/api/v1/groups/{id}/members/{userID}/role",
			id:          "updateGroupMemberRole",
			tag:         "collectives",
			description: "Change a collective member's role to contributor or member. Owner and pending are not accepted by this operation.",
			requests:    []interface{}{memberPath, new(schema.VillageGroupMemberRoleRequest)},
			response:    new(schema.VillageGroupStatusRoleResponse),
			errorStatuses: []int{
				http.StatusBadRequest,
				http.StatusUnauthorized,
				http.StatusForbidden,
				http.StatusNotFound,
				http.StatusInternalServerError,
			},
		},
		{
			method:      http.MethodDelete,
			path:        "/api/v1/groups/{id}/members/{userID}",
			id:          "removeGroupMember",
			tag:         "collectives",
			description: "Remove a member from a collective. The member may remove themselves; removing somebody else requires owner access. retract=true or a mandatory deletion policy retracts that member's live submissions.",
			requests:    []interface{}{removeMemberRequest},
			response:    new(schema.VillageRemoveGroupMemberResponse),
			errorStatuses: []int{
				http.StatusBadRequest,
				http.StatusUnauthorized,
				http.StatusForbidden,
				http.StatusInternalServerError,
			},
		},
		{
			method:               http.MethodGet,
			path:                 "/api/v1/groups/{id}/contributable",
			id:                   "listContributableTranscripts",
			tag:                  "contributions",
			description:          "List the transcripts the authenticated caller may offer to one collective, plus whether each transcript is already live in that collective. Without view the response is the flat whole-library list, which is unpaginated and bounded by the server row limit; a 413 without a code is that row-limit refusal. view=paged returns one page of root sessions, each with its family of helper sessions, ordered by the last activity of the root session, newest first, where last activity is the root's session_end, or its session_start when session_end is unknown, or its published_at when both are unknown; families with the same last activity are ordered by the root's transcript id ascending, and helpers do not affect the position of their family. A session whose chain of parents loops back on itself (for example a session that names itself as its parent) is listed as a root with no helpers taken from the loop, so every session of the library is listed exactly once. view=snapshot returns the compact record of every session in the matching families of one project, in one document, with no record-count cap. The snapshot document is limited to 8 MiB (8388608 bytes) of response body. A snapshot that would exceed the limit is refused whole with a 413 whose code is snapshot_too_large, and nothing partial is returned; the client narrows the search with the q or provider parameter and reads the snapshot again. The parameters q, project_hash, provider, cursor and limit apply only to view=paged and view=snapshot; they are ignored without view and with view=grouped, and those two responses stay unchanged. view=snapshot without project_hash is a 400. The snapshot also refuses with a 503 whose code is snapshot_timeout or snapshot_busy. The project picker is the count authority.",
			requests:             []interface{}{groupPath, contributableQuery},
			response:             new(schema.VillageContributableResponse),
			responseAlternatives: []interface{}{new(schema.VillageContributableResponse), new(schema.VillageGroupedContributableResponse), new(schema.VillageDeprecatedGroupedContributableResponse), new(schema.VillageContributionPageResponse), new(schema.VillageContributionSnapshotResponse)},
			errorStatuses: []int{
				http.StatusBadRequest,
				http.StatusUnauthorized,
				http.StatusForbidden,
				http.StatusRequestEntityTooLarge,
				http.StatusInternalServerError,
				http.StatusServiceUnavailable,
			},
		},
		{
			method: http.MethodGet,
			// unstring-allow: go-endpoint-literal — this declaration defines the route, and the route members are generated from it
			path:        "/api/v1/groups/{id}/contributable/projects",
			id:          "listContributionProjects",
			tag:         "contributions",
			description: "List the caller's projects for the contribution picker, with the counts that decide what a selection can hold. A family belongs to its root's project. Every count is in sessions, meaning every transcript in the matching families, while limit counts projects. The picker is the count authority for the paged view.",
			requests:    []interface{}{groupPath, contributionProjectsQuery},
			response:    new(schema.VillageContributionProjectPage),
			errorStatuses: []int{
				http.StatusBadRequest,
				http.StatusUnauthorized,
				http.StatusForbidden,
				http.StatusInternalServerError,
			},
		},
		{
			method:      http.MethodPost,
			path:        "/api/v1/groups/{id}/shares",
			id:          "batchShareProject",
			tag:         "contributions",
			description: "Offer selected transcripts from one owned project to one collective in one transaction. Omitted or empty transcript_ids means every owned transcript in the project. visibility_confirmed must be true when any selected private transcript would become visible to the collective.",
			requests:    []interface{}{groupPath, new(schema.VillageBatchShareRequest)},
			response:    new(schema.VillageBatchShareResponse),
			errorStatuses: []int{
				http.StatusBadRequest,
				http.StatusUnauthorized,
				http.StatusForbidden,
				http.StatusNotFound,
				http.StatusConflict,
				http.StatusUnprocessableEntity,
				http.StatusInternalServerError,
			},
		},
		{
			method: http.MethodPost,
			// unstring-allow: go-endpoint-literal — this declaration defines the route, and the route members are generated from it
			path:        "/api/v1/groups/{id}/shares/selection",
			id:          "batchShareSelection",
			tag:         "contributions",
			description: "Offer one exact selection of sessions from one project to one collective in one transaction. transcript_ids is required and non-empty, holds at most 1000 ids and lists roots and helpers alike; the server offers exactly the listed transcript_ids and never expands a root into its helpers. project_hash is the project of the selected roots; helpers may belong to other projects and are not checked against it. private_approvals lists the private transcripts among them whose visibility the owner approved and holds at most 1000 ids. One request offers at most 1000 sessions; a client with a larger selection sends it as several requests. A refusal with a closed reason is a VillageContributionErrorResponse: the common error text plus a code (VillageContributionErrorCode) and per-transcript details, and the status says which kind of refusal it is. 400: the request body violates the contract, including a transcript_ids or private_approvals list of more than 1000 ids; it carries no closed code, only the standard error. 403 with code membership: the caller may not contribute to the collective. 403 with code policy: the collective's policy refuses the request as a whole, and its detail has no transcript_id. 409 with code moved, missing, private_unapproved, conflict or stale_selection: a true refusal; the WHOLE request is refused and nothing is written, and details lists every offending transcript with its code. 413: the request body is larger than 1 MiB and nothing was written. A transcript that is already live in the collective, or becomes live before the write commits, is not a refusal: it is returned under already_shared in the 200 response and the rest are shared. The response separates shared from already_shared.",
			requests:    []interface{}{groupPath, new(schema.VillageBatchShareSelectionRequest)},
			response:    new(schema.VillageBatchShareResponse),
			errorStatuses: []int{
				http.StatusBadRequest,
				http.StatusUnauthorized,
				http.StatusNotFound,
				http.StatusRequestEntityTooLarge,
				http.StatusInternalServerError,
			},
			responses: []villageResponse{
				villageContributionRefusal(http.StatusForbidden, "The caller may not contribute to the collective (code membership), or the collective's policy refuses the request as a whole (code policy)."),
				villageContributionRefusal(http.StatusConflict, "The whole request is refused and nothing is written (code moved, missing, private_unapproved, conflict or stale_selection); details lists every offending transcript with its code."),
			},
		},
		{
			method:               http.MethodGet,
			path:                 "/api/v1/groups/{id}/pending",
			id:                   "listPendingShares",
			tag:                  "contributions",
			description:          "List pending transcript submissions for an owned collective, oldest first.",
			requests:             []interface{}{groupPath, groupedViewQuery},
			responseAlternatives: []interface{}{new([]schema.VillagePendingShare), new(schema.VillageSessionListPayload)},
			errorStatuses: []int{
				http.StatusBadRequest,
				http.StatusUnauthorized,
				http.StatusForbidden,
				http.StatusInternalServerError,
			},
		},
		{
			method:               http.MethodGet,
			path:                 "/api/v1/groups/{id}/my-shares",
			id:                   "listMyGroupShares",
			tag:                  "contributions",
			description:          "List the authenticated caller's own live submissions to one collective, including pending and approved rows.",
			requests:             []interface{}{groupPath, groupedViewQuery},
			responseAlternatives: []interface{}{new([]schema.VillageUserGroupShare), new(schema.VillageSessionListPayload)},
			errorStatuses: []int{
				http.StatusBadRequest,
				http.StatusUnauthorized,
				http.StatusInternalServerError,
			},
		},
		{
			method:      http.MethodPatch,
			path:        "/api/v1/groups/{id}/shares",
			id:          "batchReviewShares",
			tag:         "contributions",
			description: "Approve or reject many pending submissions in one owner-only action. The response separates ids that were decided by this action from ids that were already decided, never submitted to this collective, or stale.",
			requests:    []interface{}{groupPath, new(schema.VillageBatchReviewRequest)},
			response:    new(schema.VillageBatchReviewResponse),
			errorStatuses: []int{
				http.StatusBadRequest,
				http.StatusUnauthorized,
				http.StatusForbidden,
				http.StatusInternalServerError,
			},
		},
		{
			method:      http.MethodPatch,
			path:        "/api/v1/groups/{id}/shares/{transcriptID}",
			id:          "reviewShare",
			tag:         "contributions",
			description: "Approve or reject one pending submission to an owned collective. The decision changes the share-attempt status and does not mutate transcript visibility.",
			requests:    []interface{}{groupTranscriptPath, new(schema.VillageReviewShareRequest)},
			response:    new(schema.VillageReviewShareResponse),
			errorStatuses: []int{
				http.StatusBadRequest,
				http.StatusUnauthorized,
				http.StatusForbidden,
				http.StatusInternalServerError,
			},
		},
		{
			method:      http.MethodDelete,
			path:        "/api/v1/groups/{id}/transcripts/{transcriptID}",
			id:          "removeGroupTranscript",
			tag:         "contributions",
			description: "Remove or revoke a transcript contribution from an owned collective without deleting the transcript from its owner's library.",
			requests:    []interface{}{groupTranscriptPath},
			response:    new(schema.VillageStatusResponse),
			errorStatuses: []int{
				http.StatusBadRequest,
				http.StatusUnauthorized,
				http.StatusForbidden,
				http.StatusInternalServerError,
			},
		},
		{
			method:      http.MethodPost,
			path:        "/api/v1/transcripts/{id}/share",
			id:          "shareTranscriptWithGroups",
			tag:         "contributions",
			description: "Offer one owned transcript to one or more collectives. The response is the transcript's share list, while duplicate or refused collectives are skipped unless every requested collective is already live.",
			requests:    []interface{}{transcriptPath, new(schema.VillageShareTranscriptRequest)},
			response:    new([]schema.VillageTranscriptShare),
			errorStatuses: []int{
				http.StatusBadRequest,
				http.StatusUnauthorized,
				http.StatusForbidden,
				http.StatusNotFound,
				http.StatusConflict,
				http.StatusInternalServerError,
			},
		},
		{
			method:      http.MethodDelete,
			path:        "/api/v1/transcripts/{id}/share/{groupID}",
			id:          "unshareTranscriptFromGroup",
			tag:         "contributions",
			description: "Withdraw one owned transcript from one collective and return a status receipt.",
			requests:    []interface{}{transcriptGroupPath},
			response:    new(schema.VillageStatusResponse),
			errorStatuses: []int{
				http.StatusBadRequest,
				http.StatusUnauthorized,
				http.StatusForbidden,
				http.StatusNotFound,
			},
		},
		{
			method:      http.MethodGet,
			path:        "/api/v1/users/me/collectives/contributions",
			id:          "listMyCollectiveContributions",
			tag:         "contributions",
			description: "List collectives the authenticated caller has offered transcripts to, with approved and pending transcript counts and rejected and withdrawn attempt counts.",
			response:    new(schema.VillageContributedCollectivesResponse),
			errorStatuses: []int{
				http.StatusUnauthorized,
				http.StatusInternalServerError,
			},
		},
		{
			method:      http.MethodGet,
			path:        "/api/v1/transcripts/{id}/collectives",
			id:          "listTranscriptCollectives",
			tag:         "contributions",
			description: "List visible collectives that hold a transcript. The server returns an empty collectives array, not a refusal, when memberships are hidden by collective visibility or contributor opt-in policy.",
			requests:    []interface{}{transcriptPath},
			response:    new(schema.VillageTranscriptCollectivesResponse),
			errorStatuses: []int{
				http.StatusBadRequest,
				http.StatusNotFound,
				http.StatusInternalServerError,
			},
		},
		{
			method:      http.MethodGet,
			path:        "/api/v1/users/me/collectives/{groupId}/submissions",
			id:          "listMyCollectiveSubmissions",
			tag:         "contributions",
			description: "List every transcript-collective pair the authenticated caller has offered to one collective, including pairs whose latest event was a withdrawal. A caller with no pair receives 404, matching no-such-collective.",
			requests:    []interface{}{ownerCollectivePath},
			response:    new([]schema.VillageCollectiveSubmission),
			errorStatuses: []int{
				http.StatusBadRequest,
				http.StatusUnauthorized,
				http.StatusNotFound,
				http.StatusInternalServerError,
			},
		},
		{
			method:      http.MethodGet,
			path:        "/api/v1/users/me/collectives/{groupId}/transcripts/{transcriptId}/events",
			id:          "listShareEventHistory",
			tag:         "contributions",
			description: "List the full owner-only event history for one transcript and collective pair, oldest event first. The decided_by_actor field is an actor class, never a moderator user id. event_num identifies an attempt: pending may become approved/rejected/retracted/revoked at the same ordinal with immutable recorded_at and a newly recorded decided_at. An initially auto-approved attempt may have null decided_at. Terminal wire decision fields do not change; withdrawing/removing an approved contribution uses a new ordinal. Validate and reconcile with the canonical schema attempt helper, not a per-poll append log.",
			requests:    []interface{}{shareEventsPath},
			response:    new([]schema.VillageShareEvent),
			errorStatuses: []int{
				http.StatusBadRequest,
				http.StatusUnauthorized,
				http.StatusNotFound,
				http.StatusInternalServerError,
			},
		},
		{
			method:      http.MethodGet,
			path:        "/api/v1/groups/{id}/repositories",
			id:          "listGroupRepositories",
			tag:         "repositories",
			description: "List GitHub repositories linked to a collective. The caller must be an authenticated collective member.",
			requests:    []interface{}{groupPath},
			response:    new(schema.VillageLinkedRepositoriesResponse),
			errorStatuses: []int{
				http.StatusBadRequest,
				http.StatusUnauthorized,
				http.StatusForbidden,
				http.StatusInternalServerError,
			},
		},
		{
			method:      http.MethodGet,
			path:        "/api/v1/groups/{id}/repositories/available",
			id:          "listAvailableGroupRepositories",
			tag:         "repositories",
			description: "List the repositories the GitHub App can offer this collective, from the installation for the collective's linked organization. The caller must be the collective owner; a collective with no linked organization returns an empty list.",
			requests:    []interface{}{groupPath},
			response:    new(schema.VillageAvailableRepositoriesResponse),
			errorStatuses: []int{
				http.StatusBadRequest,
				http.StatusUnauthorized,
				http.StatusForbidden,
				http.StatusNotImplemented,
				http.StatusInternalServerError,
			},
		},
		{
			method:        http.MethodPost,
			path:          "/api/v1/groups/{id}/repositories",
			id:            "linkGroupRepository",
			tag:           "repositories",
			description:   "Link a GitHub repository to an owned collective after validating that the configured GitHub App installation can access it.",
			requests:      []interface{}{groupPath, new(schema.VillageLinkRepositoryRequest)},
			response:      new(schema.VillageLinkedRepository),
			successStatus: http.StatusCreated,
			errorStatuses: []int{
				http.StatusBadRequest,
				http.StatusUnauthorized,
				http.StatusForbidden,
				http.StatusNotImplemented,
				http.StatusInternalServerError,
			},
		},
		{
			method:      http.MethodDelete,
			path:        "/api/v1/groups/{id}/repositories/{owner}/{name}",
			id:          "unlinkGroupRepository",
			tag:         "repositories",
			description: "Unlink a GitHub repository from an owned collective.",
			requests:    []interface{}{repositoryPath},
			response:    new(schema.VillageStatusResponse),
			errorStatuses: []int{
				http.StatusBadRequest,
				http.StatusUnauthorized,
				http.StatusForbidden,
				http.StatusNotFound,
				http.StatusInternalServerError,
			},
		},
		{
			method:      http.MethodGet,
			path:        "/api/v1/groups/{id}/repositories/{owner}/{name}/commits",
			id:          "listGroupRepositoryCommits",
			tag:         "repositories",
			description: "List cached commits for a linked repository. refresh=true fetches from GitHub and requires collective owner access; otherwise any collective member may read the cache.",
			requests:    []interface{}{repositoryCommitsRequest},
			response:    new(schema.VillageRepositoryCommitsResponse),
			errorStatuses: []int{
				http.StatusBadRequest,
				http.StatusUnauthorized,
				http.StatusForbidden,
				http.StatusNotFound,
				http.StatusNotImplemented,
				http.StatusBadGateway,
				http.StatusInternalServerError,
			},
		},
	}

	if err := addVillageOperations(r, operations); err != nil {
		return err
	}
	if err := setTranscriptHeaderReadHeaders(r.Spec, "/api/v1/transcripts/{id}/header"); err != nil {
		return err
	}
	if err := setTranscriptReadOperationHeaders(r.Spec, http.MethodPost, "/api/v1/transcripts/{id}/segments/locate"); err != nil {
		return err
	}
	for _, variant := range []struct {
		path, v1, positioned string
	}{
		{"/api/v1/transcripts/{id}/segments", "SchemaTranscriptSegmentDirectory", "SchemaPositionedDirectory"},
		{"/api/v1/transcripts/{id}/segments/{index}", "SchemaTranscriptSegment", "SchemaPositionedSegment"},
		{"/api/v1/transcripts/{id}/window", "SchemaTranscriptWindow", "SchemaPositionedWindow"},
	} {
		if err := setVillageAlternativeResponse(r.Spec, variant.path, map[string]interface{}{"$ref": "#/components/schemas/" + variant.v1}, variant.positioned); err != nil {
			return err
		}
		if err := setTranscriptReadHeaders(r.Spec, variant.path); err != nil {
			return err
		}
		if err := setSegmentedReadGeneration(r.Spec, variant.path); err != nil {
			return err
		}
	}
	for _, variant := range []struct {
		path    string
		legacy  map[string]interface{}
		grouped string
		extra   []string
	}{
		{"/api/v1/transcripts", map[string]interface{}{"$ref": "#/components/schemas/SchemaVillageTranscriptListResponse"}, "SchemaVillageSessionListPayload", nil},
		{"/api/v1/groups/{id}", map[string]interface{}{"$ref": "#/components/schemas/SchemaVillageCollectiveDetailResponse"}, "SchemaVillageGroupedCollectiveDetailResponse", nil},
		{"/api/v1/groups/{id}/contributable", map[string]interface{}{"$ref": "#/components/schemas/SchemaVillageContributableResponse"}, "SchemaVillageGroupedContributableResponse", villageContributableExtraResponses},
		{"/api/v1/groups/{id}/pending", map[string]interface{}{"type": "array", "items": map[string]interface{}{"$ref": "#/components/schemas/SchemaVillagePendingShare"}}, "SchemaVillageSessionListPayload", nil},
		{"/api/v1/groups/{id}/my-shares", map[string]interface{}{"type": "array", "items": map[string]interface{}{"$ref": "#/components/schemas/SchemaVillageUserCollectiveShare"}}, "SchemaVillageSessionListPayload", nil},
	} {
		if err := setVillageAlternativeResponse(r.Spec, variant.path, variant.legacy, variant.grouped, variant.extra...); err != nil {
			return err
		}
	}

	for _, body := range []struct {
		method string
		path   string
	}{
		{http.MethodPost, "/api/v1/groups"},
		{http.MethodPatch, "/api/v1/groups/{id}"},
		{http.MethodPatch, "/api/v1/groups/{id}/members/{userID}/role"},
		{http.MethodPost, "/api/v1/groups/{id}/shares"},
		// unstring-allow: go-endpoint-literal — this declaration defines the route, and the route members are generated from it
		{http.MethodPost, "/api/v1/groups/{id}/shares/selection"},
		{http.MethodPatch, "/api/v1/groups/{id}/shares"},
		{http.MethodPatch, "/api/v1/groups/{id}/shares/{transcriptID}"},
		{http.MethodPost, "/api/v1/transcripts/{id}/share"},
		{http.MethodPost, "/api/v1/transcripts/{id}/segments/locate"},
		{http.MethodPost, "/api/v1/groups/{id}/repositories"},
	} {
		if err := requireRequestBody(r.Spec, body.method, body.path); err != nil {
			return err
		}
	}

	return nil
}

// villageContributableExtraResponses are the components, after the flat and the
// grouped arm, that the contributable 200 response may also be. They are shared
// by the canonical and the deprecated route so the two unions cannot drift.
var villageContributableExtraResponses = []string{"SchemaVillageContributionPageResponse", "SchemaVillageContributionSnapshotResponse"}

// villageContributionRefusal is a contribution-write refusal that carries a
// closed reason: the common error text plus code and details.
func villageContributionRefusal(status int, description string) villageResponse {
	return villageResponse{status: status, description: description, media: []villageMedia{{mediaType: villageMediaJSON, body: new(schema.VillageContributionErrorResponse)}}}
}

func setSegmentedReadGeneration(spec *openapi31.Spec, path string) error {
	item, ok := spec.Paths.MapOfPathItemValues[path]
	if !ok || item.Get == nil {
		return fmt.Errorf("declare segmented read generation for GET %s: the operation is missing; the selector cannot be documented; register the read first", path)
	}
	generationDescription := segmentedReadGenerationDescription()
	if item.Get.Description == nil {
		return fmt.Errorf("declare segmented read generation for GET %s: the operation description is missing; readers cannot discover the served generations; restore its description", path)
	}
	for _, ref := range item.Get.Parameters {
		if ref.Parameter == nil || ref.Parameter.Name != "v" || ref.Parameter.In != openapi31.ParameterInQuery {
			continue
		}
		if ref.Parameter.Schema == nil {
			return fmt.Errorf("declare segmented read generation for GET %s: the v parameter has no schema; valid selectors cannot be described; restore its integer declaration", path)
		}
		generations := schema.SegmentedReadGenerations()
		values := make([]interface{}, len(generations))
		for i, generation := range generations {
			values[i] = generation
		}
		ref.Parameter.Schema["enum"] = values
		ref.Parameter.WithDescription(generationDescription)
		item.Get.WithDescription(*item.Get.Description + "\n\n" + generationDescription)
		return nil
	}
	return fmt.Errorf("declare segmented read generation for GET %s: the v query parameter is missing; readers cannot select a protocol; restore the generation parameter", path)
}

func setTranscriptHeaderReadHeaders(spec *openapi31.Spec, path string) error {
	item, ok := spec.Paths.MapOfPathItemValues[path]
	if !ok || item.Get == nil || item.Get.Responses == nil {
		return fmt.Errorf("declare transcript header response headers for GET %s: the operation is missing; clients cannot revalidate; register the read first", path)
	}
	item.Get.Responses.MapOfResponseOrReferenceValues["304"] = openapi31.ResponseOrReference{
		Response: &openapi31.Response{Description: "Not modified after authorization and revalidation."},
	}
	spec.Paths.MapOfPathItemValues[path] = item
	if err := setTranscriptReadHeaders(spec, path); err != nil {
		return err
	}
	item = spec.Paths.MapOfPathItemValues[path]
	for _, code := range []string{"200", "304"} {
		response, ok := item.Get.Responses.MapOfResponseOrReferenceValues[code]
		if !ok || response.Response == nil {
			return fmt.Errorf("declare transcript header response headers for GET %s: response %s is missing; clients cannot revalidate; register an inline response", path, code)
		}
		cache := "private, no-cache when the revision is named; no-store when no revision is named or a migration rewrite was not installed."
		etag := "Entity tag over the authorized header's revalidation inputs."
		response.Response.Headers["Cache-Control"] = openapi31.HeaderOrReference{Header: &openapi31.Header{Description: &cache, Schema: map[string]interface{}{"type": "string"}}}
		response.Response.Headers["ETag"] = openapi31.HeaderOrReference{Header: &openapi31.Header{Description: &etag, Schema: map[string]interface{}{"type": "string"}}}
		item.Get.Responses.MapOfResponseOrReferenceValues[code] = response
	}
	spec.Paths.MapOfPathItemValues[path] = item
	return nil
}

func setTranscriptReadHeaders(spec *openapi31.Spec, path string) error {
	return setTranscriptReadOperationHeaders(spec, http.MethodGet, path)
}

func setTranscriptReadOperationHeaders(spec *openapi31.Spec, method, path string) error {
	item, ok := spec.Paths.MapOfPathItemValues[path]
	var operation *openapi31.Operation
	if ok {
		switch method {
		case http.MethodGet:
			operation = item.Get
		case http.MethodPost:
			operation = item.Post
		}
	}
	if operation == nil || operation.Responses == nil {
		return fmt.Errorf("declare response headers for %s %s: the operation is missing; readers cannot rely on cache or retry semantics; register the read first", method, path)
	}
	if _, ok := operation.Responses.MapOfResponseOrReferenceValues["503"]; !ok {
		return fmt.Errorf("declare Retry-After for %s %s: the 503 response is missing; clients cannot retry temporary load refusals; register the refusal first", method, path)
	}
	for code, response := range operation.Responses.MapOfResponseOrReferenceValues {
		if response.Response == nil {
			return fmt.Errorf("declare response headers for %s %s: response %s is not inline; cache semantics cannot be declared; register an inline response", method, path, code)
		}
		if response.Response.Headers == nil {
			response.Response.Headers = map[string]openapi31.HeaderOrReference{}
		}
		cache := "private, no-store for a successful read; no-store for a refusal."
		vary := "Authorization, Cookie"
		response.Response.Headers["Cache-Control"] = openapi31.HeaderOrReference{Header: &openapi31.Header{Description: &cache, Schema: map[string]interface{}{"type": "string"}}}
		response.Response.Headers["Vary"] = openapi31.HeaderOrReference{Header: &openapi31.Header{Description: &vary, Schema: map[string]interface{}{"type": "string"}}}
		if code == "503" {
			description := "When to retry a temporary load or admission refusal."
			response.Response.Headers["Retry-After"] = openapi31.HeaderOrReference{Header: &openapi31.Header{Description: &description, Schema: map[string]interface{}{"type": "string"}}}
		}
		operation.Responses.MapOfResponseOrReferenceValues[code] = response
	}
	spec.Paths.MapOfPathItemValues[path] = item
	return nil
}

// setVillageAlternativeResponse replaces the 200 schema of one GET with a union
// of the legacy shape, the alternate shape and any further response components.
func setVillageAlternativeResponse(spec *openapi31.Spec, path string, legacy map[string]interface{}, alternate string, extra ...string) error {
	item, ok := spec.Paths.MapOfPathItemValues[path]
	if !ok || item.Get == nil || item.Get.Responses == nil {
		return fmt.Errorf("configure response alternatives for GET %s: operation is missing; clients cannot distinguish its response shapes; register the route before its variants", path)
	}
	response, ok := item.Get.Responses.MapOfResponseOrReferenceValues["200"]
	if !ok || response.Response == nil {
		return fmt.Errorf("configure response alternatives for GET %s: success response is missing; clients have no response shapes; register both contracts", path)
	}
	media, ok := response.Response.Content["application/json"]
	if !ok {
		return fmt.Errorf("configure response alternatives for GET %s: JSON media type is missing; clients cannot decode the selected shape; register an application/json response", path)
	}
	arms := []interface{}{legacy, schemaRef(alternate)}
	for _, name := range extra {
		arms = append(arms, schemaRef(name))
	}
	media.Schema = map[string]interface{}{"oneOf": arms}
	response.Response.Content["application/json"] = media
	item.Get.Responses.MapOfResponseOrReferenceValues["200"] = response
	spec.Paths.MapOfPathItemValues[path] = item
	return nil
}

// addVillageOperations declares one table of Village operations. Each
// declaration is checked first, so a contradictory one fails before anything
// is reflected. Every request structure is added, the success response takes
// its declared status, each error status shares the common
// VillageErrorResponse envelope, and the responses the reflector cannot express
// are completed afterwards.
func addVillageOperations(r *openapi31.Reflector, operations []villageOperationSpec) error {
	for _, op := range operations {
		if err := checkVillageOperation(op); err != nil {
			return err
		}
		if err := reflectVillageOperation(r, op); err != nil {
			return err
		}
		if err := declareVillageResponses(r.Spec, op); err != nil {
			return err
		}
		if err := describeVillageErrorSummaries(r.Spec, op); err != nil {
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

// requirePatchRequestBody marks the PATCH request body at one path as required
// after reflection. It fails closed rather than silently doing nothing, because
// a missing path or operation would leave the body advertised as optional while
// every gate stayed green.
func requirePatchRequestBody(spec *openapi31.Spec, path string) error {
	return requireRequestBody(spec, http.MethodPatch, path)
}

func requireRequestBody(spec *openapi31.Spec, method, path string) error {
	if spec == nil || spec.Paths == nil {
		return fmt.Errorf("require %s request body for %s: the specification has no paths, so the body would remain advertised as optional", method, path)
	}
	item, ok := spec.Paths.MapOfPathItemValues[path]
	if !ok {
		return fmt.Errorf("require %s request body for %s: the path is absent from the specification; either the operation moved or this call names a stale path, and the body would remain advertised as optional", method, path)
	}
	required := true
	switch method {
	case http.MethodPost:
		if item.Post == nil {
			return fmt.Errorf("require POST request body for %s: the path declares no POST operation; the body would remain advertised as optional", path)
		}
		if item.Post.RequestBody == nil || item.Post.RequestBody.RequestBody == nil {
			return fmt.Errorf("require POST request body for %s: the operation declares no request body to mark required; the server decodes a body unconditionally, so a contract without one would describe a request that always fails", path)
		}
		item.Post.RequestBody.RequestBody.Required = &required
	case http.MethodPatch:
		if item.Patch == nil {
			return fmt.Errorf("require PATCH request body for %s: the path declares no PATCH operation; the body would remain advertised as optional", path)
		}
		if item.Patch.RequestBody == nil || item.Patch.RequestBody.RequestBody == nil {
			return fmt.Errorf("require PATCH request body for %s: the operation declares no request body to mark required; the server decodes a body unconditionally, so a contract without one would describe a request that always fails", path)
		}
		item.Patch.RequestBody.RequestBody.Required = &required
	case http.MethodPut:
		if item.Put == nil {
			return fmt.Errorf("require PUT request body for %s: the path declares no PUT operation; the body would remain advertised as optional", path)
		}
		if item.Put.RequestBody == nil || item.Put.RequestBody.RequestBody == nil {
			return fmt.Errorf("require PUT request body for %s: the operation declares no request body to mark required; the server decodes a body unconditionally, so a contract without one would describe a request that always fails", path)
		}
		item.Put.RequestBody.RequestBody.Required = &required
	default:
		return fmt.Errorf("require %s request body for %s: unsupported method; extend requireRequestBody before adding this body gate", method, path)
	}
	spec.Paths.MapOfPathItemValues[path] = item
	return nil
}

func registerPublishMetadataComponent(r *openapi31.Reflector) error {
	var definitionErr error
	reflected, err := r.JSONSchemaReflector().Reflect(new(AuthoritativeTranscriptPublishRequest), jsonschema.CollectDefinitions(func(name string, definition jsonschema.Schema) {
		schemaMap, mapErr := definition.ToSchemaOrBool().ToSimpleMap()
		if mapErr != nil {
			definitionErr = fmt.Errorf("marshal multipart metadata dependency %s: %w", name, mapErr)
			return
		}
		fixDefinitionRefs(schemaMap)
		r.SpecEns().ComponentsEns().WithSchemasItem(name, schemaMap)
	}))
	if err != nil {
		return fmt.Errorf("reflect multipart publish metadata: %w", err)
	}
	if definitionErr != nil {
		return definitionErr
	}
	schemaMap, err := reflected.ToSchemaOrBool().ToSimpleMap()
	if err != nil {
		return fmt.Errorf("marshal multipart publish metadata: %w", err)
	}
	fixDefinitionRefs(schemaMap)
	schemaMap["required"] = []interface{}{"contentHash", "model"}
	r.SpecEns().ComponentsEns().WithSchemasItem(publishRequestComponent, schemaMap)
	return nil
}

func setMultipartMetadataEncoding(spec *openapi31.Spec, operationPath string) error {
	item, ok := spec.Paths.MapOfPathItemValues[operationPath]
	if !ok || item.Post == nil || item.Post.RequestBody == nil || item.Post.RequestBody.RequestBody == nil {
		return fmt.Errorf("configure publish multipart encoding: POST %s has no reflected request body", operationPath)
	}
	body := item.Post.RequestBody.RequestBody
	body.WithRequired(true)
	media, ok := body.Content["multipart/form-data"]
	if !ok {
		return fmt.Errorf("configure publish multipart encoding: POST %s has no multipart/form-data media type", operationPath)
	}
	encoding := openapi31.Encoding{}
	encoding.WithContentType("application/json")
	media.WithEncodingItem("metadata", encoding)
	body.Content["multipart/form-data"] = media
	item.Post.RequestBody.RequestBody = body
	spec.Paths.MapOfPathItemValues[operationPath] = item
	return nil
}

// pullContractResponses names, per pull operation, the 0.3.0 and 0.2.0 JSON
// bodies a response may carry. The content read streams a blob and has none.
var pullContractResponses = []struct {
	path    string
	current map[string]interface{}
	legacy  map[string]interface{}
}{
	{"/api/v1/pull/transcripts", schemaRef("SchemaPullListResponse"), schemaRef("SchemaLegacyPullListResponse")},
	{"/api/v1/pull/transcripts/{id}", schemaRef("SchemaPullTranscriptInfo"), schemaRef("SchemaLegacyPullTranscriptInfo")},
	{"/api/v1/pull/transcripts/{id}/annotations", map[string]interface{}{"type": "array", "items": schemaRef("SchemaPullAnnotation")}, map[string]interface{}{"type": "array", "items": schemaRef("SchemaLegacyPullAnnotation")}},
	{"/api/v1/pull/transcripts/{id}/content", nil, nil},
	{"/api/v1/pull/transcripts/{id}/publish-metadata", nil, nil},
}

func schemaRef(name string) map[string]interface{} {
	return map[string]interface{}{"$ref": "#/components/schemas/" + name}
}

// configurePullContractResponses declares, on every pull operation, the
// Peasant-Pull-Contract response header that reports the served envelope and,
// where the response is JSON, the two bodies it selects between.
func configurePullContractResponses(spec *openapi31.Spec) error {
	required := true
	description := "The pull contract version this response was served under. 0.2.0 bodies are the Legacy* envelope; 0.3.0 and any later 0.3.z bodies are the public owner envelope."
	for _, op := range pullContractResponses {
		item, ok := spec.Paths.MapOfPathItemValues[op.path]
		if !ok || item.Get == nil || item.Get.Responses == nil {
			return fmt.Errorf("configure pull contract response for GET %s: operation is missing; clients could not learn which envelope they received; register the pull route first", op.path)
		}
		response, ok := item.Get.Responses.MapOfResponseOrReferenceValues["200"]
		if !ok || response.Response == nil {
			response = openapi31.ResponseOrReference{Response: &openapi31.Response{Description: "OK"}}
		}
		if response.Response.Headers == nil {
			response.Response.Headers = map[string]openapi31.HeaderOrReference{}
		}
		response.Response.Headers[schema.PullContractHeader] = openapi31.HeaderOrReference{Header: &openapi31.Header{
			Description: &description,
			Required:    &required,
			Schema:      map[string]interface{}{"type": "string", "pattern": `^[0-9]+\.[0-9]+\.[0-9]+$`},
		}}
		if op.current != nil {
			media, ok := response.Response.Content["application/json"]
			if !ok {
				return fmt.Errorf("configure pull contract response for GET %s: JSON media type is missing; clients cannot decode either envelope; register an application/json response", op.path)
			}
			// anyOf, not oneOf: neither envelope is a closed object, so an empty
			// page or an empty annotation list matches both. The response header
			// says which one was served.
			media.Schema = map[string]interface{}{"anyOf": []interface{}{op.current, op.legacy}}
			response.Response.Content["application/json"] = media
		}
		item.Get.Responses.MapOfResponseOrReferenceValues["200"] = response
		spec.Paths.MapOfPathItemValues[op.path] = item
	}
	return nil
}
