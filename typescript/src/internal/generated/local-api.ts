// Code generated from the canonical Go/OpenAPI contract. DO NOT EDIT.
import type * as Schema from "../../index.js";
export interface paths {
    "/api/v1/annotation-types": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** @description List all registered annotation types. */
        get: operations["listAnnotationTypes"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/annotations": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** @description List annotations for a session, each with the optional local owner and author projections kept distinct from the shared annotation summary. */
        get: operations["listAnnotations"];
        put?: never;
        /** @description Create a new annotation. Returns 403 with a JSON error, and changes nothing, when the request did not come from this local server: the request's Host header does not name a loopback address (code request_host_not_local), or a browser sent it from another origin or from a page this server did not serve (code request_origin_not_local). */
        post: operations["createAnnotation"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/annotations/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        /** @description Delete one of the user's own annotations from this computer, with the annotations that target it, directly or through another annotation. 404 when no annotation has this id. 409, and nothing is deleted, for an annotation whose type the user did not create: labels the server derives are not deleted here. There is no edit: to change a note, create the new one first, then delete the old one, so a failure in between never loses the text. Returns 403 with a JSON error, and changes nothing, when the request did not come from this local server: the request's Host header does not name a loopback address (code request_host_not_local), or a browser sent it from another origin or from a page this server did not serve (code request_origin_not_local). */
        delete: operations["deleteAnnotation"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/attachments/{ref}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** @description Read one stored image by its content address. The path parameter ref is a lowercase 64-hex sha256. A well-formed ref whose row and file exist answers 200 with the stored bytes as image/png or image/jpeg and Cache-Control: public, max-age=31536000, immutable, because the URL is the digest and a successful response never changes. A malformed ref is 400 with JSON error code attachment_ref_malformed; the body does not repeat the rejected ref. A well-formed ref with no row, or a row whose file is missing, is 404 with JSON error code attachment_not_found. This is a local read of bytes already stored on this computer. It is not a publication route. */
        get: operations["getAttachment"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/config/capabilities": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** @description Discover optional UI behavior enabled for this server process. */
        get: operations["getUICapabilities"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/config/mock": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** @description Get mock data configuration. */
        get: operations["getMockConfig"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/health": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** @description Health check endpoint. */
        get: operations["getHealth"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/kickstart/sessions": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** @description Open or join the live session for scope. full is the wizard and selection is the selection page. The same scope returns the same id and revision; the other scope returns a different session and leaves the first untouched. The response is the reconnect snapshot, so the page needs no second read. A scope other than full or selection, and a body that is missing or not the declared shape, is 400 and changes nothing. 500 when the configuration file cannot be read or the first draft cannot be built, and 503 when the setup service is unavailable. Returns 403 with a JSON error, and changes nothing, when the request did not come from this local server: the request's Host header does not name a loopback address (code request_host_not_local), or a browser sent it from another origin or from a page this server did not serve (code request_origin_not_local). */
        post: operations["openKickstartSession"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/kickstart/sessions/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** @description Read one session snapshot for reconnect. The forest is not in this body; load it from the tree route. 404 when no session has this id, 500 when the snapshot cannot be built, and 503 when the setup service is unavailable. Returns 403 with a JSON error whose code is request_host_not_local, and serves nothing, when the request's Host header does not name a loopback address. */
        get: operations["getKickstartSession"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        /** @description Apply one stop's answers, the tree's selected ids, conflict resolutions, or the connect offer. revision is the session revision the caller last rendered. A stale write is applied and reported in the body; it is not a separate status. A stale result may carry no overwritten entries when no answered field changed after that revision. 400 when the body is not valid, when the session is being saved, or when an answer is refused: an unknown field, a field outside this scope, a field hidden in the current view, or a value the field does not accept. Nothing is changed on a 400. 404 when no session has this id, 500 when the answer cannot be applied because of a server defect, and 503 when the setup service is unavailable. Returns 403 with a JSON error, and changes nothing, when the request did not come from this local server: the request's Host header does not name a loopback address (code request_host_not_local), or a browser sent it from another origin or from a page this server did not serve (code request_origin_not_local). */
        patch: operations["patchKickstartSession"];
        trace?: never;
    };
    "/api/v1/kickstart/sessions/{id}/commit": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** @description Recompute, merge, swap the configuration, write retention, and start the import. 409 returns the mine/theirs rows and writes nothing. The success body carries the finish actions and the ingest state; it does not install a hook and has no reset control. 400 when the save is refused, for example because an answer is not acceptable or the session is already being saved; nothing is written. 404 when no session has this id. 500 when the configuration file cannot be read or written, and the previous file is unchanged. 503 when another change holds the configuration file, when it kept changing, or when the setup service is unavailable. Returns 403 with a JSON error, and changes nothing, when the request did not come from this local server: the request's Host header does not name a loopback address (code request_host_not_local), or a browser sent it from another origin or from a page this server did not serve (code request_origin_not_local). */
        post: operations["commitKickstartSession"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/kickstart/sessions/{id}/scan": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** @description Rescan the filesystem for one session. Progress is pushed on the kickstart topic; this response is the scan state at accept. The forest is not in the response. 400 when the session is being saved, 404 when no session has this id, 500 when the scan state cannot be built, and 503 when the setup service is unavailable. Returns 403 with a JSON error, and changes nothing, when the request did not come from this local server: the request's Host header does not name a loopback address (code request_host_not_local), or a browser sent it from another origin or from a page this server did not serve (code request_origin_not_local). */
        post: operations["scanKickstartSession"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/kickstart/sessions/{id}/tree": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** @description Read the whole selection forest for one session. Each node carries the server-computed state. locked is a boolean, not a fourth state. The response has no page, cursor, or limit. 404 when no session has this id, 500 when the forest cannot be built, and 503 when the setup service is unavailable. Returns 403 with a JSON error whose code is request_host_not_local, and serves nothing, when the request's Host header does not name a loopback address. */
        get: operations["getKickstartTree"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/kickstart/sessions/{id}/tree/{nodeId}/preview": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** @description Read the bounded typed preview lines for one forest row. 404 when the session or the row does not exist, 500 when the session's transcript cannot be read, and 503 when the setup service is unavailable. Returns 403 with a JSON error whose code is request_host_not_local, and serves nothing, when the request's Host header does not name a loopback address. */
        get: operations["getKickstartPreview"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/kickstart/status": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** @description Read the first-run redirect hook. configured is the only status flag. activeSessionId, when present, is the one full-scope session id; it is omitted when that session is not open. The response is not a session directory and has no per-scope map. 500 when the configuration file cannot be inspected, and 503 when the setup service is unavailable. Returns 403 with a JSON error whose code is request_host_not_local, and serves nothing, when the request's Host header does not name a loopback address. */
        get: operations["getKickstartStatus"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/local-owner": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** @description Read this data directory's one permanent local owner, the most recent claim entries, the full claim total, the claim prompt state, and the ownership counts. Entries are newest first by insertion order (the store's rowid); claimedAt is display data only and never decides the order. nextBefore names the last returned entry and is present exactly when an older entry exists, found by reading one row past the page; a page shorter than 100 never carries it. Pass before=<nextBefore> to read the next older page. A before that names no entry for this local owner, including a foreign entry, answers 400. This is a local read: it needs no Village login and makes no network call. claims is [] when this directory has no claims. */
        get: operations["getLocalOwnerStatus"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/local-owner/claim": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** @description Claim local sessions and annotations for the signed-in Village account. all=false claims only unclaimed artifacts; all=true claims every local session and annotation. An explicit claim always appends one entry and never rewrites an earlier one, including when it moves nothing, and returns its claimId. A successful explicit claim (all true or false) also records the completed prompt state for this local owner plus account scope with the same state write as the prompt, replacing an earlier decline, so a later status read reports completed and a later sign-in does not prompt again. An automatic claim reuses this account's automatic entry only while that entry is the newest in the whole log for this local owner; otherwise it appends one. Pulled transcripts and annotations are never claimed. The answer is the recomputed status plus what this action claimed. Returns 403 with a JSON error, and changes nothing, when the request did not come from this local server: the request's Host header does not name a loopback address (code request_host_not_local), or a browser sent it from another origin or from a page this server did not serve (code request_origin_not_local). */
        post: operations["claimLocalOwner"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/local-owner/decline": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** @description Decline the claim prompt for the signed-in Village account. A decline writes no claim entry; it records only that the prompt was dismissed so the product does not ask again for the same local owner plus account scope. The claim control stays available. Returns 403 with a JSON error, and changes nothing, when the request did not come from this local server: the request's Host header does not name a loopback address (code request_host_not_local), or a browser sent it from another origin or from a page this server did not serve (code request_origin_not_local). */
        post: operations["declineLocalOwnerPrompt"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/map/{projectHash}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** @description Get the full map graph for a project (optionally at a commit). */
        get: operations["getMapGraph"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/map/{projectHash}/node": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** @description Get the rail panel detail for one map node. */
        get: operations["getMapNodeDetail"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/map/{projectHash}/tasks": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** @description List a project's tasks (reverse-chronological, cap 500). */
        get: operations["listProjectTasks"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/projects/resolve": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** @description Resolve one explicit project display identity without enumerating sibling projects. */
        get: operations["resolveProject"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/projects/summary": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** @description List per-project summary rows for the home picker (sessions, recorded coverage, last work, open changes). The sessions count covers every session recorded for a project: the saved ingestion selection never narrows it, and no origin, index-readiness, or account bound applies to it. recordedFiles, totalFiles, openChanges, and lastWorkMs keep their own file-coverage and Git meanings. */
        get: operations["listProjectSummaries"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/publications": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** @description Read the durable publication state of named local sessions for the Village account this computer is signed in to; a signed-out computer reports every session unpublished. This read ignores the saved ingestion and push selection: every requested stored session is returned, with outsideSelection reporting only whether that selection would admit the session to a future ingest or an upload hook. An identifier that names no session on this computer is omitted. include=audience adds the collectives each published transcript is shared with, as [] when it is shared with none, and whether it is public, both as Village answers them now, and returns 502 when Village cannot be read. 400 when sessionIds is missing or empty. 500 when the saved selection or the local store cannot be read: the read reports the failure with an actionable cause instead of omitting a row or guessing a flag, while a selection that merely excludes a session neither fails the read nor omits the row. A client counts the turns recorded after publishedAt to say about how many turns are new; the count is approximate. */
        get: operations["listPublications"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/publications/automatic": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** @description List the sessions that automatic publishing sent from this computer, the newest first and each once, with what the check found in it afterwards. The check never holds an automatic publish back. Who can read a session now is in listPublications with include=audience. */
        get: operations["listAutoPublishedSessions"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/quality": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** @description Read one bounded page of stored session quality rows beside the library-wide analytics summary at the page revision. The summary is computed over the whole library and the rows are the requested page, so no client receives every stored row. page is one-based and omitted defaults to 1; a request past the last page is served the last page. maxItems is omitted or 0 for the default of 25; only 25, 50, and 100 are accepted, and a negative, non-member, or malformed value returns 400. 500 when the page or its summary cannot be read, and 503 when the configured provider cannot serve the paginated quality read. */
        get: operations["getQualityPage"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/review/{projectHash}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** @description List a project's changes (open branches, then merged). */
        get: operations["listReviewChanges"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/review/{projectHash}/change": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** @description Get the Review detail payload for one branch. */
        get: operations["getChangeDetail"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/review/{projectHash}/diff": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** @description Get the rendered per-file unified diff for one changed file of a branch. */
        get: operations["getChangeDiff"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/reviews/{sessionId}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** @description Read the review of a session as it stands, with the choices so far, the suggestions of an agent that came in, and how many messages are newer than the reviewed copy. A client that waits for an agent polls this route. */
        get: operations["getPrivacyReview"];
        put?: never;
        /** @description Start a review of a session and of its subagent sessions as they are stored now, in place of an earlier one, and return it. The server keeps this copy while the session goes on, so what is published later is what was reviewed. Saved choices from an earlier review still hold. Everything stays on this computer. Returns 403 with a JSON error, and changes nothing, when the request did not come from this local server: the request's Host header does not name a loopback address (code request_host_not_local), or a browser sent it from another origin or from a page this server did not serve (code request_origin_not_local). */
        post: operations["startPrivacyReview"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/reviews/{sessionId}/agent": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        /** @description Wait for the suggestions of the person's agent, or stop waiting. Suggestions that come after the person stopped waiting are still kept. Publishing never depends on this. Returns 403 with a JSON error, and changes nothing, when the request did not come from this local server: the request's Host header does not name a loopback address (code request_host_not_local), or a browser sent it from another origin or from a page this server did not serve (code request_origin_not_local). */
        put: operations["setPrivacyReviewAgent"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/reviews/{sessionId}/choices": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        /** @description Save answers of the person and return the review with them. An answer replaces the earlier one about the same thing, and a null choice takes it back. All answers of a request are saved, or none is. A choice holds for later versions of the session too, and for automatic publishing. Only the person's own page may call this: an agent hands in suggestions with the peasant command and never decides. Returns 403 with a JSON error, and changes nothing, when the request did not come from this local server: the request's Host header does not name a loopback address (code request_host_not_local), or a browser sent it from another origin or from a page this server did not serve (code request_origin_not_local). */
        put: operations["setPrivacyReviewChoices"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/reviews/{sessionId}/files": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** @description Read the instruction and memory files that the agent loaded by itself in one session of the review, so the person can see what they decide about. They are here whatever was chosen. The answer may not be cached. */
        get: operations["getPrivacyReviewFiles"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/reviews/{sessionId}/images/{imageId}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** @description Read one image of the reviewed copy, so the person can see what they decide about. The answer may not be cached. */
        get: operations["getPrivacyReviewImage"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/reviews/{sessionId}/result": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** @description Build what publishing the reviewed copy would send, with the choices so far, and return the approval that names it. Nothing is sent and no redacted copy is kept. A later choice, another redaction setting or a changed message makes the approval useless, and new messages do not. review_too_large says that the result is over the size limit; the person can redact images and try again. Returns 403 with a JSON error, and changes nothing, when the request did not come from this local server: the request's Host header does not name a loopback address (code request_host_not_local), or a browser sent it from another origin or from a page this server did not serve (code request_origin_not_local). */
        post: operations["preparePrivacyReview"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/search": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** @description Full-text search across recorded (redacted) message entries; matches the first ~2000 chars of each turn plus truncated tool input/output. The saved ingestion selection never excludes an indexed entry that matches the query. The search index and the query bounds above still apply. On view=grouped, the response is an offset page of top-level units, each an ordinary transcript with its helper groups or a context container. page is one-based and omitted defaults to 1; perPage counts top-level units, 25, 50, or 100, and omitted defaults to 25. A page below 1, a perPage outside that set, and an empty, malformed, or repeated page or perPage return 400, the same rules as the grouped sync read. page and perPage apply only to view=grouped; the flat response is not paged. On view=grouped, only the limit highest-ranked matches (default 20) are grouped, so total and every page count only the units those matches form; raise limit to reach units beyond them. */
        get: operations["searchMessages"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/session-groups/{groupId}/members": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** @description List authorized saved helper sessions within the originating grouped query scope. The scope names that query, not a selection revision: the saved ingestion selection is not part of it, so changing that selection neither revokes an issued scope nor changes which members the originating rule admits. The originating grouped route's own eligibility and query predicate rules are kept, together with parent and group-scope integrity; this read adds no further browsing bound. page and perPage are the shared offset page query, and perPage counts members. */
        get: operations["listLocalHelperGroupMembers"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/session-summaries": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** @description Get session summaries for an explicit set of session identifiers. This operation resolves links, so it applies NEITHER origin scope NOR the saved ingestion selection: a stored session is returned here when its identifier is named, even when its origin keeps it out of a list, and the saved ingestion selection never narrows a stored read. An identifier that names no session on this machine is omitted from the response rather than failing the batch, so a partially stale link still resolves the sessions that do exist. */
        get: operations["getSessionSummariesByID"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/sessions": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** @description List session summaries. The saved ingestion selection never narrows this read: a stored session is not withheld because that selection would leave it out of a future ingest. Independent origin, index-readiness, and query rules still apply, so the list holds every eligible stored session. On view=grouped, the response is an offset page of top-level units, each an ordinary transcript with its helper groups or a context container. page is one-based and omitted defaults to 1; perPage counts top-level units, 25, 50, or 100, and omitted defaults to 25. A page below 1, a perPage outside that set, and an empty, malformed, or repeated page or perPage return 400, the same rules as the grouped sync read. page and perPage apply only to view=grouped; the flat response is not paged. */
        get: operations["listSessions"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/sessions/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** @description Get session detail by ID. The saved ingestion selection never refuses a stored session here: a session this computer has stored is not refused because that selection would leave it out of a future ingest. */
        get: operations["getSession"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/sessions/{id}/children": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** @description List one bounded page of child (subagent) session summaries for a stored parent session. page and perPage are the shared offset page query, and perPage counts children. The saved ingestion selection never narrows this stored read. */
        get: operations["listSessionChildren"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/sessions/{id}/commits": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** @description Get the commits recorded for one stored session. The rows are the session's recorded session-to-commit bindings, the same binding the review surfaces read, rather than a replay of the repository's git log. A stored session with no recorded commits answers an empty array, and an identifier that names no stored session is a 404 rather than an empty list. */
        get: operations["getSessionCommits"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/sessions/{id}/pull-requests": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** @description Get the pull requests detected in one stored session's own `gh pr create` tool calls. A row exists only when one recorded call both invokes `gh pr create` and returns a GitHub pull request URL, so the answer is display-only evidence of what the session did: it is not an access boundary, it never widens who may read the transcript, and nothing is posted to GitHub. A session with no detected pull request answers an empty array, and an identifier that names no stored session is a 404 rather than an empty list. */
        get: operations["getSessionPullRequests"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/sessions/{id}/transcript": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** @description Get the flat additive session transcript by ID. The saved ingestion selection never refuses a stored session here: a session this computer has stored is not refused because that selection would leave it out of a future ingest. */
        get: operations["getSessionTranscript"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/sessions/{id}/transcript/outline": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** @description Read bounded page-1 structural turn outlines for a stored session without opening immutable content blobs. limit defaults to 50 and accepts 1..200. representation optionally revalidates session-scoped coherence and returns 409 on mismatch. The saved ingestion selection never narrows this stored read. */
        get: operations["getSessionTranscriptOutline"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/sessions/{id}/transcript/segments": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * @description Read the transcript segment directory by session ID: the transcript's only global index, one ref per segment with the cut's revision and scalars and no turn content. Each ref names its segment ordinal and the closed range of sparse turn identities it covers; the segment read serves those turns. A session of zero segments answers an empty segments array with totalSegments 0. Above 10,000 segments the read serves one page of 10,000 refs, keeps the true totalSegments, and sets directoryPage and directoryPerPage; page is one-based, omitted defaults to 1, and a request past the last page is served the last page. The directory is cut under the store revision it reports; a segment cut under another revision must not be placed beside it. revision is optional and the current revision is served when it is omitted. The saved ingestion selection never narrows this stored read. With v=2 the positioned directory selects main or a history section using partition and section; its response uses PositionedDirectory. Invalid selectors are 400, a missing partition or page is 404, a stale revision or representation is 409, and temporary load refusal is 503 with Retry-After.
         *
         *     Protocol generation selectors (omission is v=0):
         *     - v=0 -> 0.1.0
         *     - v=1 -> 0.1.0
         *     - v=2 -> 0.2.0
         */
        get: operations["getSessionTranscriptSegments"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/sessions/{id}/transcript/segments/{index}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * @description Read one transcript segment by its directory ordinal. The segment is cut on complete entries and whole turns, so every turn it serves is whole and its firstTurn and lastTurn are exactly the range the directory declared. Each turn row embeds the shared turn detail beside truncated, the pre-bound byteLength, and an optional displayNumber computed by the producer with CookTranscriptRows over the whole stored partition (never over one segment's turns); when any turn in a segment carries displayNumber every turn in that segment carries one, and a consumer shows it as given. hasOlder and hasNewer say whether the transcript continues on that side. revision is optional and the current revision is served when it is omitted. A non-numeric or negative index is a 400, an index at or past totalSegments is a 404 naming the directory's segment count, and a stale revision is a 409 naming both revisions. When the store returns fewer turns than the directory declared, the read answers 409 with the declared and returned ranges and the re-index command rather than serving a short segment. The saved ingestion selection never narrows this stored read. With v=2 the positioned segment uses partition and section and carries server-numbered rows. Invalid selectors are 400, a missing segment is 404, a stale revision or representation is 409, and temporary load refusal is 503 with Retry-After.
         *
         *     Protocol generation selectors (omission is v=0):
         *     - v=0 -> 0.1.0
         *     - v=1 -> 0.1.0
         *     - v=2 -> 0.2.0
         */
        get: operations["getSessionTranscriptSegment"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/sessions/{id}/transcript/window": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * @description Resolve a turn identity to a contiguous transcript window and answer a descriptor that names where the window is, never what is in it. anchor is a non-negative turn identity: when the turn there is a user turn it is the anchor, otherwise the read snaps to the nearest lower user turn, or the nearest higher one when none is lower, and requestedAnchor and anchorTurn report both. span is the number of assistant turns collected on each side, 1..10, and omitted defaults to the design value 10; the parameter narrows a window and cannot widen it. The window is the contiguous range from the first collected turn to the last, so every interleaved user, system, and subagent turn is included. segments is the ordered contiguous run of segment ordinals that covers the range; the viewer loads exactly those through the segment read. hasOlder and hasNewer are true only when the transcript continues past that edge. revision is optional and the current revision is served when it is omitted. A missing, non-numeric, or negative anchor and a span outside 1..10 are 400; a session with no user turn is a 404, because a window requires one; a stale revision is a 409 naming both revisions. The saved ingestion selection never narrows this stored read. With v=2 the positioned window uses partition and section and accepts an omitted anchor for the default window. OpenAPI retains the required v1 anchor because parameter requiredness cannot depend on v. Invalid selectors are 400, a missing window is 404, a stale revision or representation is 409, and temporary load refusal is 503 with Retry-After.
         *
         *     Protocol generation selectors (omission is v=0):
         *     - v=0 -> 0.1.0
         *     - v=1 -> 0.1.0
         *     - v=2 -> 0.2.0
         */
        get: operations["getSessionTranscriptWindow"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/settings": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** @description Read every setting the local settings page shows, with each key's kind, its value in the configuration file (null when unset), the effective value that applies, and metadata, and every auto-publish rule with the recorded repositories it matches and their hook state per event. 500 when the configuration file, a setting, or the auto-publish rules cannot be read, or a saved value has not been applied; 503 when this server runs without a configuration file, or without the session store the auto-publish rules need. A refused read changes nothing. Returns 403 with a JSON error whose code is request_host_not_local, and serves nothing, when the request's Host header does not name a loopback address. */
        get: operations["getSettings"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        /** @description Change one editable setting. The body names one key and its new value, which must match the key's kind; null unsets the key so the default applies. The response is the setting as saved, with its metadata. A refused update changes nothing and returns the key and the reason: 400 for an unknown or read-only key, a value of the wrong kind, or a configuration the value would make invalid, 500 when the configuration file cannot be read or written, and 503 when another save holds the configuration file, so this update could not take its lock. A 503 changes nothing and carries the same key and reason; send the update again once the other save has finished. Returns 403 with a JSON error, and changes nothing, when the request did not come from this local server: the request's Host header does not name a loopback address (code request_host_not_local), or a browser sent it from another origin or from a page this server did not serve (code request_origin_not_local). */
        patch: operations["updateSetting"];
        trace?: never;
    };
    "/api/v1/settings/auto-publish/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        /** @description Create or replace one auto-publish rule. Supply either kind and match for an explicit pattern, or sessionId alone to resolve a stored session to its current Git repository and save an escaped exact-folder rule. The target modes are mutually exclusive. A session without a resolvable existing directory is refused before saving, without remote or process-directory fallback. Saving a rule installs nothing: the response lists the recorded repositories the rule matches and each one's hook state per event, and installAutoPublishHooks installs in one repository at a time. 400 when the rule is invalid, for example a match pattern the server cannot read for its kind. Returns 403 with a JSON error, and changes nothing, when the request did not come from this local server: the request's Host header does not name a loopback address (code request_host_not_local), or a browser sent it from another origin or from a page this server did not serve (code request_origin_not_local). */
        put: operations["saveAutoPublishRule"];
        post?: never;
        /** @description Remove one auto-publish rule. The response reports the hooks of the repositories it matched as they are. Hook files are retained, but rule-required hooks stop publishing unless another active rule covers the repository and event. Paused rules grant no publishing consent. Separately installed terminal hooks keep their independent consent. 404 when no rule has this identifier. Returns 403 with a JSON error, and changes nothing, when the request did not come from this local server: the request's Host header does not name a loopback address (code request_host_not_local), or a browser sent it from another origin or from a page this server did not serve (code request_origin_not_local). */
        delete: operations["deleteAutoPublishRule"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/settings/auto-publish/{id}/install": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** @description Install the rule's hooks, one per rule event, in one recorded repository the rule matches. Installed hooks require an active auto-publish rule for that repository and event each time they run; removing or pausing the last binding stops publication without removing the hook files. Events are independent: the response reports each event's hook, and a blocked hook carries the remedy, because Peasant never overwrites a hook it does not manage. 400 when the path is not a recorded repository the rule matches, so nothing is installed in an unrecorded repository; 404 when no rule has this identifier. Returns 403 with a JSON error, and changes nothing, when the request did not come from this local server: the request's Host header does not name a loopback address (code request_host_not_local), or a browser sent it from another origin or from a page this server did not serve (code request_origin_not_local). */
        post: operations["installAutoPublishHooks"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/shutdown": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** @description Gracefully shutdown the server (localhost only). Returns 403 with a JSON error, and changes nothing, when the request did not come from this local server: the request's Host header does not name a loopback address (code request_host_not_local), or a browser sent it from another origin or from a page this server did not serve (code request_origin_not_local). */
        post: operations["postShutdown"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/sync/auth": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** @description Report whether this computer holds a valid Village credential. A signed-out computer returns authenticated false and names no account. When the last login this server started ended without a login, loginFailure says why, so a client that polls after syncLogin can stop at once. */
        get: operations["getSyncAuth"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/sync/jobs": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** @description List every publish and privacy check that runs on this computer now, oldest first, one row per session. The list holds running work only, so it is never paged, and it is empty when nothing runs. A job that ends leaves the list whether it finished, failed or was stopped, and listPublications has the result of a publish. Jobs live in the server's memory and end with it. A client reads the session's title and the collectives' names from the reads that own them, and computes the percent and the part being sent from bytes. */
        get: operations["listSyncJobs"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/sync/jobs/{sessionId}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        /** @description Stop the job that runs for one session and answer when it has ended. Before the confirming step, stopping ends the work and nothing new is stored on Village, because Village acts only on a complete request. In the confirming or sharing step the publish may already have reached Village, so the server waits for the answer in flight, saves its receipt, and starts no further step. A stopped job can therefore still have published: read listPublications with include=audience after the answer. Returns 403 with a JSON error, and changes nothing, when the request did not come from this local server: the request's Host header does not name a loopback address (code request_host_not_local), or a browser sent it from another origin or from a page this server did not serve (code request_origin_not_local). */
        delete: operations["cancelSyncJob"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/sync/login": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** @description Start the Village sign-in in the browser and return at once. pending means the sign-in started; poll getSyncAuth until it reports authenticated. already_authenticated means nothing started. A login that cannot start is refused and no browser opens: 502 when Village cannot be reached, and 500 when Village answers that it is broken or this computer cannot start the login. A login that starts and then fails is reported by getSyncAuth in loginFailure, which this route clears. Returns 403 with a JSON error, and changes nothing, when the request did not come from this local server: the request's Host header does not name a loopback address (code request_host_not_local), or a browser sent it from another origin or from a page this server did not serve (code request_origin_not_local). */
        post: operations["syncLogin"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/sync/logout": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** @description End this computer's Village sign-in by removing its stored Village credential. This route changes local state only. Logging out a computer that holds no credential returns already_logged_out. Returns 403 with a JSON error, and changes nothing, when the request did not come from this local server: the request's Host header does not name a loopback address (code request_host_not_local), or a browser sent it from another origin or from a page this server did not serve (code request_origin_not_local). */
        post: operations["syncLogout"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/sync/push": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** @description Publish or update local sessions to Village and change who can read them. No collective is needed: with none, a first publish can be read only by its owner, and an update keeps who can read it. collectives.add shares each transcript with a collective, collectives.remove takes it back, and a collective named in neither keeps its access. The request carries no visibility and no license, unknown fields are refused, and the server applies no default license to a publish that names collectives. Each session result lists its steps in the order they ran, the content step first; its status describes the content, so a push that only changes collectives reports skipped with a skipped content step. A skipped step says why and is not a failure. A failed step keeps what Village had for it and makes the session an error; a later step the server did not run after a failure is not_attempted. The counts tally sessions by status after every step ran. The work belongs to the server, so it goes on when the page that sent the request goes away; listSyncJobs shows it while it runs, cancelSyncJob stops one session, and listPublications has the result. A push that names a session already being published is refused whole. reviews carries the approval of preparePrivacyReview for every session of the push, or is absent. Each is then published exactly as it was shown, with its subagent sessions, and messages that came later wait. When the rules, the choices or the reviewed messages changed since, the push is refused whole with sync_push_look_again, and with sync_push_undecided while a possible password has no decision. Returns 403 with a JSON error, and changes nothing, when the request did not come from this local server: the request's Host header does not name a loopback address (code request_host_not_local), or a browser sent it from another origin or from a page this server did not serve (code request_origin_not_local). */
        post: operations["pushSyncSessions"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/sync/redactions": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** @description Preview what the redaction engine hides in one session before it leaves the machine, grouped by category and rule. Each item names its line and, when the match lies inside a turn, the entryIndex of the turn that shows it (the TurnDetail.index space) and, for a match in a tool call, its toolCallId. One item stands for every occurrence of the same text under the same rule and names the first. An omitted level uses the configured default; a level the server does not offer is refused. A refused scan answers with the shared local error body: 404 when no stored session has the id, 422 when the session exists but cannot be published as stored, and 500 when the scan could not run. These refusals carry a code from the closed SyncRedactionsErrorCode set, not a free-form token: the publish popup chooses its line by the code, never by the message, so a new code is a contract change that reaches the server and the client in one release. The body's code field stays a string, so a client parses it against the set and reads a code it does not know as a generic failure. A request refused before any scan, for a session_id that is missing or is not a valid SessionID, or a level the server does not offer, answers 400, and a server with no store answers 503; neither carries a code from this set. */
        get: operations["getSyncRedactions"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/sync/sessions": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** @description Omitted view serves the same bounded offset Home page as view=home; view=grouped preserves helper groups and their membership scopes. view=grouped returns an offset page of top-level units, each an ordinary transcript with its helper groups or a context container. On view=grouped, perPage counts top-level units: 25, 50, or 100, omitted defaults to 25, and zero, any other value, and a malformed or repeated perPage return 400. The grouping is built over the whole eligible set before paging, so a helper group never splits across pages. view=home returns items/nextItems offset pages of stored authoritative roots or general immediate children of parentSessionId, ordered by start time descending then local ID ascending. The saved ingestion selection is not applied as a direct browsing eligibility predicate: it excludes no root, child, or project option that the view's own eligibility rules admit, and counts and empty states derive from the eligible browsing set the caller's explicit filters select. Independent origin, index-readiness, publication, project, parent, and account rules still apply before paging, and an explicit publication=auto filter may reflect legitimate hook eligibility, so that filtered view can change with the selection while no unfiltered stored row is added or removed. For Home (view=home or an omitted view) and view=grouped, page is one-based and omitted defaults to 1, a page below 1 or a malformed or repeated page returns 400, and only empty nextItems means done: short or empty items may continue. For Home, maxItems omitted or zero defaults to 25; only 25, 50, and 100 are accepted, and negative, non-member, malformed or repeated values return 400. pageToken is retired: an empty value is absent, and a nonempty value returns 400 with recovery guidance to drop the continuation and request a page. Offset paging is not snapshot-stable; a new session can shift rows. Root project/publication filters apply before paging; child calls reject them. Unknown parents return 404 without child IDs. Page hydration is limited to returned IDs and includes stored titles, bounded redaction-safe previews and canonical publication state without audience. Auto filtering may inspect scanned candidate repositories. maxItems, parentSessionId, projectHash, and publication require view=home or an omitted view and are rejected for grouped and project-options; perPage requires view=grouped and is rejected for Home; project-options also rejects page and perPage. view=project-options returns the complete metadata-only stored root project picker, sorted by name then hash, deduplicated by hash and independent of publication/current project filters; no counts, Git summaries or enrichment. Reauthorize every request. A hydrated row still needs the saved selection for its publication metadata: when that metadata cannot be determined the read returns 500 with an actionable cause instead of omitting the row or reporting a fabricated flag, while a selection that merely excludes a session neither fails the read nor omits the row. Store failures return 500 and unavailable readers 503, never empty success. */
        get: operations["listSyncSessionsGrouped"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/village/collective-observations": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** @description Read saved account-scoped relevant metadata without contacting Village. Never-fetched and known-empty remain distinct. Signed-out private reads never use a last-account fallback. */
        get: operations["listCollectiveObservations"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/village/collective-observations/fetch": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** @description Synchronously fetch metadata only, with no request body. Complete catalog/history install independently; complete association sets install per transcript. Never transfer bodies, publish, join or alter consent. Typed reports on non-2xx preserve every committed effect and prior completion date. Status precedence: persistence > auth > deadline/cancellation > remote/contract > superseded. 200 only complete; initial auth failure commits nothing. No detached job or refresh alias. Returns 403 with a JSON error, and changes nothing, when the request did not come from this local server: the request's Host header does not name a loopback address (code request_host_not_local), or a browser sent it from another origin or from a page this server did not serve (code request_origin_not_local). */
        post: operations["fetchCollectiveObservations"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/village/collective-observations/{collectiveId}/tracking": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        /** @description Verify selected collective visibility online before storing explicit tracking. No body; tracking grants no membership or publication consent. Verification failure writes no preference; unavailable resources use privacy-safe 404. Returns 403 with a JSON error, and changes nothing, when the request did not come from this local server: the request's Host header does not name a loopback address (code request_host_not_local), or a browser sent it from another origin or from a page this server did not serve (code request_origin_not_local). */
        put: operations["trackCollectiveObservation"];
        post?: never;
        /** @description Idempotently remove an explicit tracking preference using saved identity offline. No remote mutation or publication consent change. Returns 403 with a JSON error, and changes nothing, when the request did not come from this local server: the request's Host header does not name a loopback address (code request_host_not_local), or a browser sent it from another origin or from a page this server did not serve (code request_origin_not_local). */
        delete: operations["untrackCollectiveObservation"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/village/collectives": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** @description List the Village collectives the signed-in user belongs to. The local server reads them from Village with this computer's stored credential: 401 when this computer is not signed in, 502 when Village cannot be read. With sessionId, the server suggests collectives by comparing schema.RemoteLabel of the session's git remote with each collective's linked repositories and linked GitHub organization; clients must not normalize remotes themselves. */
        get: operations["listVillageCollectives"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/village/contributions": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** @description Read exactly one bounded evidence category offline. Default remote-attempts, page 1, limit 50; limit 1..200. Page >1 requires revision. Malformed or missing required token is 400; valid selected scope/incarnation/kind/generation mismatch is 409 with currentTraversalRevision and restart guidance. Filter BEFORE total/page. Read token, coverage, filtered total and rows in one storage snapshot. Order remote attempts by collectiveId/transcriptId/event_num ascending, receipts by confirmedAt/receiptId ascending, diagnostics by attemptedAt/operationId ascending. No overall cache revision, joined catalog labels or poll timestamps participate in traversal. */
        get: operations["listLocalContributionEvidence"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
}
export type webhooks = Record<string, never>;
export interface components {
    schemas: {
        AnnotationsPayload: Schema.AnnotationsPayload;
        /**
         * Harness
         * @description AI coding tool or development environment
         * @example claude-code
         * @example opencode
         * @enum {string}
         */
        BestiaryHarness: Schema.Harness;
        ClientMessage: Schema.ClientMessage;
        DashboardPayload: Schema.DashboardPayload;
        /**
         * Kickstart Close Reason
         * @description Why a kickstart session ended: committed or expired
         * @example committed
         * @example expired
         * @enum {string}
         */
        LocalKickstartCloseReason: Schema.LocalKickstartCloseReason;
        LocalKickstartEvent: Schema.LocalKickstartEvent;
        /**
         * Kickstart Event Kind
         * @description Live kickstart topic discriminator. One event carries one session id
         * @example session
         * @example answers
         * @example conflicts
         * @example scan
         * @example ingest
         * @example closed
         * @enum {string}
         */
        LocalKickstartEventKind: Schema.LocalKickstartEventKind;
        LocalKickstartPreviewDirectory: Schema.LocalKickstartPreviewDirectory;
        LocalKickstartPreviewEvent: Schema.LocalKickstartPreviewEvent;
        LocalKickstartPreviewRequest: Schema.LocalKickstartPreviewRequest;
        LocalKickstartPreviewSegment: Schema.LocalKickstartPreviewSegment;
        LocalSessionPage: Schema.LocalSessionPage;
        LocalSyncProjectOption: Schema.LocalSyncProjectOption;
        LocalSyncProjectOptions: Schema.LocalSyncProjectOptions;
        LocalSyncSessionPage: Schema.LocalSyncSessionPage;
        OpenapiLocalErrorResponse: {
            code?: string;
            error: string;
        };
        QualityPayload: Schema.QualityPayload;
        SchemaActivityEdge: Schema.ActivityEdge;
        /**
         * Actor Origin
         * @description Closed session graph value
         * @example operator
         * @example agent_delegate
         * @example harness
         * @example unknown
         * @enum {string}
         */
        SchemaActorOrigin: Schema.ActorOrigin;
        SchemaAnalyticsSessionStats: Schema.AnalyticsSessionStats;
        /**
         * Annotation Axis
         * @description Subscription dimension for annotation channels
         * @example type
         * @example session
         * @example project
         * @enum {string}
         */
        SchemaAnnotationAxis: Schema.AnnotationAxis;
        /**
         * Annotation Datatype
         * @description Storage type for annotation values (maps to SQLite STRICT column type)
         * @example text
         * @example integer
         * @enum {string}
         */
        SchemaAnnotationDatatype: Schema.AnnotationDatatype;
        /**
         * Annotation Status
         * @description ISO 11179 lifecycle state of an annotation type
         * @example active
         * @example deprecated
         * @enum {string}
         */
        SchemaAnnotationStatus: Schema.AnnotationStatus;
        SchemaAnnotationSummary: Schema.AnnotationSummary;
        SchemaAnnotationTypeSummary: Schema.AnnotationTypeSummary;
        /**
         * Annotator Kind
         * @description Type of entity that produced an annotation: human, agent (AI model), or rule (automated classifier)
         * @example human
         * @example agent
         * @example rule
         * @enum {string}
         */
        SchemaAnnotatorKind: Schema.AnnotatorKind;
        /**
         * Association Conclusion
         * @description Producer-supplied conclusion for a session-to-commit association: confirmed or candidate
         * @example confirmed
         * @example candidate
         * @enum {string}
         */
        SchemaAssociationConclusion: Schema.AssociationConclusion;
        /**
         * Association Evidence Kind
         * @description Atomic observation supporting a session-to-commit association
         * @example recorded_commit
         * @example touched_file
         * @example branch_membership
         * @example time_window
         * @enum {string}
         */
        SchemaAssociationEvidenceKind: Schema.AssociationEvidenceKind;
        SchemaAssociationEvidenceObservation: Schema.AssociationEvidenceObservation;
        /**
         * Association ID
         * @description Opaque durable Peasant identifier for one session-to-commit association
         * @example assoc-20260726:session-a:commit-1
         */
        SchemaAssociationID: Schema.AssociationID;
        /**
         * Auto Publish Event
         * @description Git hook that publishes an auto-publish rule's sessions
         * @example pre-push
         * @example post-commit
         * @enum {string}
         */
        SchemaAutoPublishEvent: Schema.AutoPublishEvent;
        SchemaAutoPublishHook: Schema.AutoPublishHook;
        SchemaAutoPublishHookRemedy: Schema.AutoPublishHookRemedy;
        /**
         * Auto Publish Hook Status
         * @description State of one repository's auto-publish hook for one event
         * @example absent
         * @example installed
         * @example blocked
         * @example failed
         * @enum {string}
         */
        SchemaAutoPublishHookStatus: Schema.AutoPublishHookStatus;
        SchemaAutoPublishInstallRequest: Schema.AutoPublishInstallRequest;
        SchemaAutoPublishRemovalResponse: Schema.AutoPublishRemovalResponse;
        SchemaAutoPublishRepository: Schema.AutoPublishRepository;
        SchemaAutoPublishRule: Schema.AutoPublishRule;
        /**
         * Auto Publish Rule Kind
         * @description What an auto-publish rule's match pattern names
         * @example folder
         * @example remote
         * @enum {string}
         */
        SchemaAutoPublishRuleKind: Schema.AutoPublishRuleKind;
        SchemaAutoPublishRuleRequest: Schema.AutoPublishRuleRequest;
        SchemaAutoPublishedCheck: Schema.AutoPublishedCheck;
        SchemaAutoPublishedSession: Schema.AutoPublishedSession;
        SchemaAutoPublishedSessionsResponse: Schema.AutoPublishedSessionsResponse;
        /**
         * Change Binding
         * @description Strength of the evidence connecting a recorded session to a code change
         * @example bound
         * @example candidate
         * @enum {string}
         */
        SchemaChangeBinding: Schema.ChangeBinding;
        SchemaChangeDetailPayload: Schema.ChangeDetailPayload;
        SchemaChangeDiffPayload: Schema.ChangeDiffPayload;
        SchemaChangeSession: Schema.ChangeSession;
        SchemaChangeSummary: Schema.ChangeSummary;
        SchemaChannelSubscription: Schema.ChannelSubscription;
        /**
         * Channel Topic
         * @description Subscribable WebSocket data stream
         * @example dashboard
         * @example sessions
         * @example session_detail
         * @example trends
         * @example quality
         * @example annotations
         * @example project_familiarity
         * @example kickstart
         * @enum {string}
         */
        SchemaChannelTopic: Schema.ChannelTopic;
        SchemaChildSessionPage: Schema.ChildSessionPage;
        SchemaChildSessionRef: Schema.ChildSessionRef;
        SchemaChildSessionSummary: Schema.ChildSessionSummary;
        /**
         * Collective Evidence Coverage
         * @description Available saved evidence or explicitly unknown source ranges
         * @example available
         * @example unknown
         * @enum {string}
         */
        SchemaCollectiveEvidenceCoverage: Schema.CollectiveEvidenceCoverage;
        SchemaCollectiveFetchAssociationResults: Schema.CollectiveFetchAssociationResults;
        SchemaCollectiveFetchAssociationScopeResult: Schema.CollectiveFetchAssociationScopeResult;
        /**
         * Collective Fetch Commit
         * @description Committed effect, including earlier commits before cancellation
         * @example updated
         * @example unchanged
         * @example retained
         * @enum {string}
         */
        SchemaCollectiveFetchCommit: Schema.CollectiveFetchCommit;
        /**
         * Collective Fetch Domain
         * @description Independently installed complete metadata dataset
         * @example catalog
         * @example history
         * @example associations
         * @enum {string}
         */
        SchemaCollectiveFetchDomain: Schema.CollectiveFetchDomain;
        SchemaCollectiveFetchDomainResult: Schema.CollectiveFetchDomainResult;
        SchemaCollectiveFetchDomainSummary: Schema.CollectiveFetchDomainSummary;
        /**
         * Collective Fetch Outcome
         * @description Complete only when every requested required scope completed
         * @example complete
         * @example partial
         * @example failed
         * @enum {string}
         */
        SchemaCollectiveFetchOutcome: Schema.CollectiveFetchOutcome;
        SchemaCollectiveFetchReport: Schema.CollectiveFetchReport;
        SchemaCollectiveFetchSourceResult: Schema.CollectiveFetchSourceResult;
        /**
         * Collective Fetch State
         * @description One invocation result; a failed domain retains prior completed dates
         * @example complete
         * @example failed
         * @example cancelled
         * @example superseded
         * @example not_requested
         * @enum {string}
         */
        SchemaCollectiveFetchState: Schema.CollectiveFetchState;
        SchemaCollectiveFetchSummary: Schema.CollectiveFetchSummary;
        SchemaCollectiveObservation: Schema.CollectiveObservation;
        /**
         * Collective Observation Reason
         * @description Independent dated relevance reason, not authority
         * @example membership
         * @example contribution
         * @example organization
         * @example explicit
         * @enum {string}
         */
        SchemaCollectiveObservationReason: Schema.CollectiveObservationReason;
        SchemaCollectiveObservationResponse: Schema.CollectiveObservationResponse;
        SchemaCollectiveObservationScope: Schema.CollectiveObservationScope;
        /**
         * Collective Observation Source
         * @description Narrow metadata source, no world directory or transcript content
         * @example membership
         * @example contribution-discovery
         * @example organization
         * @example explicit
         * @example submissions
         * @example attempts
         * @example associations
         * @enum {string}
         */
        SchemaCollectiveObservationSource: Schema.CollectiveObservationSource;
        /**
         * Collective Observation State
         * @description Dated disclosure state, never current authorization
         * @example observed
         * @example unavailable
         * @example invalidated
         * @enum {string}
         */
        SchemaCollectiveObservationState: Schema.CollectiveObservationState;
        /**
         * Collective Operation
         * @description Operation whose actual outcome is recorded
         * @example publish
         * @example share
         * @example fetch
         * @example pull
         * @enum {string}
         */
        SchemaCollectiveOperation: Schema.CollectiveOperation;
        /**
         * Collective Source Outcome
         * @description Privacy-safe source outcome without hidden reasons
         * @example disclosed
         * @example not_disclosed
         * @example failed
         * @enum {string}
         */
        SchemaCollectiveSourceOutcome: Schema.CollectiveSourceOutcome;
        SchemaCommandInvocation: Schema.CommandInvocation;
        SchemaCommitInfo: Schema.CommitInfo;
        SchemaCommitRef: Schema.CommitRef;
        /**
         * Confidence
         * @description Strength of evidence behind a derived relationship: high, medium, or low
         * @example high
         * @example medium
         * @example low
         * @enum {string}
         */
        SchemaConfidence: Schema.Confidence;
        /**
         * Content Origin
         * @description Closed session graph value
         * @example submitted_input
         * @example harness_context
         * @example agent_output
         * @example agent_communication
         * @example tool_activity
         * @example system_control
         * @example generated_summary
         * @example unknown
         * @enum {string}
         */
        SchemaContentOrigin: Schema.ContentOrigin;
        /**
         * Content Ownership
         * @description Closed session graph value
         * @example local
         * @example inherited
         * @example uncertain
         * @enum {string}
         */
        SchemaContentOwnership: Schema.ContentOwnership;
        SchemaContentProvenance: Schema.ContentProvenance;
        /** @description Opaque versioned selected-category traversal token; not cacheRevision or authority */
        SchemaContributionTraversalRevision: Schema.ContributionTraversalRevision;
        SchemaContributorBreakdown: Schema.ContributorBreakdown;
        SchemaConversationTurnSpan: Schema.ConversationTurnSpan;
        SchemaCreateAnnotationRequest: Schema.CreateAnnotationRequest;
        SchemaCreateAnnotationResponse: Schema.CreateAnnotationResponse;
        SchemaDayStats: Schema.DayStats;
        /**
         * Delivery Origin
         * @description Closed session graph value
         * @example session_admission
         * @example guardian_review
         * @example subagent_delivery
         * @example inherited_context
         * @example tool_delivery
         * @example system_lifecycle
         * @example unknown
         * @enum {string}
         */
        SchemaDeliveryOrigin: Schema.DeliveryOrigin;
        SchemaDiffHunk: Schema.DiffHunk;
        SchemaDiffLine: Schema.DiffLine;
        /**
         * Diff Line Kind
         * @description Unified-diff line kind: context, addition, or deletion
         * @example context
         * @example add
         * @example del
         * @enum {string}
         */
        SchemaDiffLineKind: Schema.DiffLineKind;
        SchemaEarlierHistorySection: Schema.EarlierHistorySection;
        /**
         * Earlier History State
         * @description Closed session graph value
         * @example uncertain_migrated
         * @example uncertain_unresolved
         * @enum {string}
         */
        SchemaEarlierHistoryState: Schema.EarlierHistoryState;
        SchemaEdgeViolation: Schema.EdgeViolation;
        /**
         * Edge Violation Kind
         * @description Structural violation detected on a map edge
         * @example cycle
         * @example wrong_way
         * @enum {string}
         */
        SchemaEdgeViolationKind: Schema.EdgeViolationKind;
        /**
         * Entry Type
         * @description Classification of a single entry within an agent session transcript
         * @example text
         * @example tool_use
         * @example tool_result
         * @enum {string}
         */
        SchemaEntryType: Schema.EntryType;
        /**
         * Evidence Kind
         * @description Closed session graph value
         * @example native_typed
         * @example lifecycle_typed
         * @example existing_adapter
         * @example retained_last_good
         * @example unknown
         * @example conflict
         * @enum {string}
         */
        SchemaEvidenceKind: Schema.EvidenceKind;
        SchemaFileChange: Schema.FileChange;
        /**
         * File Change Status
         * @description Git file delta status: modified, added, deleted, or renamed
         * @example M
         * @example A
         * @example D
         * @example R
         * @enum {string}
         */
        SchemaFileChangeStatus: Schema.FileChangeStatus;
        SchemaFrictionCluster: Schema.FrictionCluster;
        SchemaHealthResponse: Schema.HealthResponse;
        SchemaHelperContextSummary: Schema.HelperContextSummary;
        SchemaHelperGroupSummary: Schema.HelperGroupSummary;
        /**
         * Image Media Type
         * @description Recorded image media type: image/png or image/jpeg
         * @example image/png
         * @example image/jpeg
         * @enum {string}
         */
        SchemaImageMediaType: Schema.ImageMediaType;
        SchemaImagePart: Schema.ImagePart;
        /**
         * Input Modality
         * @description Closed session graph value
         * @example none
         * @example text
         * @example media
         * @example user_action
         * @example mixed
         * @example unknown
         * @enum {string}
         */
        SchemaInputModality: Schema.InputModality;
        SchemaInsightClassification: Schema.InsightClassification;
        SchemaInsightEvidence: Schema.InsightEvidence;
        /**
         * Insight Kind
         * @description What a SessionInsight observed: a decision, friction, an unusual rate elevation, or a retry loop
         * @example decision
         * @example friction
         * @example unusual
         * @example retry_loop
         * @enum {string}
         */
        SchemaInsightKind: Schema.InsightKind;
        /**
         * Insight Provenance
         * @description How a SessionInsight was produced: mechanical (rule-derived) or mined
         * @example mechanical
         * @example mined
         * @enum {string}
         */
        SchemaInsightProvenance: Schema.InsightProvenance;
        SchemaInterpretationDiagnostics: Schema.InterpretationDiagnostics;
        SchemaLocalAnnotationRow: Schema.LocalAnnotationRow;
        SchemaLocalArtifactIdentity: Schema.LocalArtifactIdentity;
        /**
         * Local Artifact Identity Kind
         * @description Whose artifact a local read describes: this data directory's local owner, the Village account that claimed it, a foreign pull-manifest owner, or an owner that is projected but withheld
         * @example local
         * @example village
         * @example foreign
         * @example unknown
         * @enum {string}
         */
        SchemaLocalArtifactIdentityKind: Schema.LocalArtifactIdentityKind;
        SchemaLocalClaimEntry: Schema.LocalClaimEntry;
        /**
         * Local Claim Source
         * @description Why one claim entry exists: an explicit command, the sign-in prompt, or an automatic claim of sessions first stored by this harvest
         * @example manual
         * @example sign_in_prompt
         * @example automatic
         * @enum {string}
         */
        SchemaLocalClaimSource: Schema.LocalClaimSource;
        SchemaLocalCollectiveSuggestion: Schema.LocalCollectiveSuggestion;
        /**
         * Local Collective Suggestion Reason
         * @description Why the local server suggests a collective for a session
         * @example linked_repository
         * @example linked_github_org
         * @enum {string}
         */
        SchemaLocalCollectiveSuggestionReason: Schema.LocalCollectiveSuggestionReason;
        /**
         * Confirmed Contribution Outcome
         * @description Actual request effect, never collective approval
         * @example published
         * @example submitted
         * @enum {string}
         */
        SchemaLocalConfirmedContributionOutcome: Schema.LocalConfirmedContributionOutcome;
        SchemaLocalConfirmedContributionReceipt: Schema.LocalConfirmedContributionReceipt;
        /**
         * Local Contribution Evidence Kind
         * @description One independently bounded evidence category
         * @example remote-attempts
         * @example receipts
         * @example operation-diagnostics
         * @enum {string}
         */
        SchemaLocalContributionEvidenceKind: Schema.LocalContributionEvidenceKind;
        SchemaLocalContributionHistoryResponse: Schema.LocalContributionHistoryResponse;
        SchemaLocalContributionTraversalConflict: Schema.LocalContributionTraversalConflict;
        SchemaLocalHelperMembersPayload: Schema.LocalHelperMembersPayload;
        SchemaLocalKickstartAnswers: Schema.LocalKickstartAnswers;
        SchemaLocalKickstartCommitRefusal: Schema.LocalKickstartCommitRefusal;
        SchemaLocalKickstartCommitted: Schema.LocalKickstartCommitted;
        SchemaLocalKickstartConflict: Schema.LocalKickstartConflict;
        SchemaLocalKickstartConnect: Schema.LocalKickstartConnect;
        /**
         * Kickstart Connect Answer
         * @description Boundary offer answer: accept or skip. accept requires village to be connected
         * @example accept
         * @example skip
         * @enum {string}
         */
        SchemaLocalKickstartConnectAnswer: Schema.LocalKickstartConnectAnswer;
        SchemaLocalKickstartDiff: Schema.LocalKickstartDiff;
        SchemaLocalKickstartDiffLine: Schema.LocalKickstartDiffLine;
        /**
         * Kickstart Diff Line Type
         * @description Structured config-diff line: add, del, or ctx
         * @example add
         * @example del
         * @example ctx
         * @enum {string}
         */
        SchemaLocalKickstartDiffLineType: Schema.LocalKickstartDiffLineType;
        /**
         * Kickstart Error Code
         * @description Machine-readable reason a kickstart route refused a request or could not finish it. Each token answers with one HTTP status
         * @example kickstart_body_missing
         * @example kickstart_body_invalid
         * @example kickstart_scope_invalid
         * @example kickstart_answers_invalid
         * @example kickstart_session_committing
         * @example kickstart_revision_ahead
         * @example kickstart_answer_refused
         * @example kickstart_scan_not_done
         * @example kickstart_field_unknown
         * @example kickstart_field_out_of_scope
         * @example kickstart_field_hidden
         * @example kickstart_tree_answer_shape
         * @example kickstart_connect_out_of_scope
         * @example kickstart_connect_not_connected
         * @example kickstart_connect_unknown
         * @example kickstart_commit_refused
         * @example kickstart_session_not_found
         * @example kickstart_preview_row_not_found
         * @example kickstart_preview_capture_not_found
         * @example kickstart_preview_source_changed
         * @example kickstart_preview_late_result
         * @example kickstart_preview_capacity
         * @example kickstart_preview_out_of_order
         * @example kickstart_failed
         * @example kickstart_status_unreadable
         * @example kickstart_config_unreadable
         * @example kickstart_config_unwritable
         * @example kickstart_session_unbuildable
         * @example kickstart_answer_unencodable
         * @example kickstart_preview_unreadable
         * @example publishing_contract_breach
         * @example kickstart_unavailable
         * @example kickstart_config_busy
         * @example kickstart_config_changing
         * @enum {string}
         */
        SchemaLocalKickstartErrorCode: Schema.LocalKickstartErrorCode;
        SchemaLocalKickstartErrorResponse: Schema.LocalKickstartErrorResponse;
        SchemaLocalKickstartField: Schema.LocalKickstartField;
        /**
         * Kickstart Field Kind
         * @description Control shape of one kickstart field
         * @example toggle
         * @example choice
         * @example action
         * @example tree
         * @example notice
         * @enum {string}
         */
        SchemaLocalKickstartFieldKind: Schema.LocalKickstartFieldKind;
        SchemaLocalKickstartGuide: Schema.LocalKickstartGuide;
        SchemaLocalKickstartHunk: Schema.LocalKickstartHunk;
        SchemaLocalKickstartIngest: Schema.LocalKickstartIngest;
        /**
         * Kickstart Ingest State
         * @description Import state pushed on the kickstart topic
         * @example idle
         * @example running
         * @example busy
         * @example failed
         * @enum {string}
         */
        SchemaLocalKickstartIngestState: Schema.LocalKickstartIngestState;
        SchemaLocalKickstartLine: Schema.LocalKickstartLine;
        /**
         * Kickstart Line Kind
         * @description Typed preview or example line
         * @example text
         * @example label
         * @example before
         * @example after
         * @example spacer
         * @enum {string}
         */
        SchemaLocalKickstartLineKind: Schema.LocalKickstartLineKind;
        /**
         * Kickstart Next Step
         * @description One finish action. auto-publish-settings links to the settings section; it does not install a hook
         * @example config
         * @example web-start
         * @example village-login
         * @example village-push
         * @example auto-publish-settings
         * @enum {string}
         */
        SchemaLocalKickstartNextStep: Schema.LocalKickstartNextStep;
        SchemaLocalKickstartNode: Schema.LocalKickstartNode;
        /**
         * Kickstart Node Kind
         * @description Row kind in the selection forest
         * @example project
         * @example group
         * @example branch
         * @example session
         * @enum {string}
         */
        SchemaLocalKickstartNodeKind: Schema.LocalKickstartNodeKind;
        /**
         * Kickstart Node State
         * @description Server-computed selection of one forest row: none, some, or all. locked is a boolean, not a state
         * @example none
         * @example some
         * @example all
         * @enum {string}
         */
        SchemaLocalKickstartNodeState: Schema.LocalKickstartNodeState;
        SchemaLocalKickstartOpenRequest: Schema.LocalKickstartOpenRequest;
        SchemaLocalKickstartOption: Schema.LocalKickstartOption;
        SchemaLocalKickstartOverwrite: Schema.LocalKickstartOverwrite;
        SchemaLocalKickstartPatchResult: Schema.LocalKickstartPatchResult;
        SchemaLocalKickstartPreview: Schema.LocalKickstartPreview;
        /**
         * Preview close reason
         * @description Why the capture closed
         * @example closed_by_client
         * @example replaced
         * @example session_closed
         * @example rescanned
         * @example idle
         * @example evicted
         * @example shutdown
         * @example source_changed
         * @example late_result
         * @example unreadable
         * @example out_of_order
         * @example slow_client
         * @example row_not_found
         * @example not_a_session_row
         * @example unavailable
         * @example no_turns
         * @example capacity
         * @enum {string}
         */
        SchemaLocalKickstartPreviewCloseReason: Schema.LocalKickstartPreviewCloseReason;
        /**
         * Preview continuation
         * @description Whether the capture can continue
         * @example more
         * @example end
         * @example cut
         * @enum {string}
         */
        SchemaLocalKickstartPreviewContinuation: Schema.LocalKickstartPreviewContinuation;
        /**
         * Preview cut reason
         * @description Why the capture ended early
         * @example source_budget
         * @example serialized_budget
         * @example turn_budget
         * @example oversized_record
         * @example origin_not_resumable
         * @enum {string}
         */
        SchemaLocalKickstartPreviewCutReason: Schema.LocalKickstartPreviewCutReason;
        SchemaLocalKickstartPreviewDirectory: Schema.LocalKickstartPreviewDirectory;
        /**
         * Preview event kind
         * @description Kind of capture event
         * @example opened
         * @example segment
         * @example closed
         * @enum {string}
         */
        SchemaLocalKickstartPreviewEventKind: Schema.LocalKickstartPreviewEventKind;
        /**
         * Preview operation
         * @description Operation on a connection-owned capture
         * @example open
         * @example more
         * @example close
         * @enum {string}
         */
        SchemaLocalKickstartPreviewOp: Schema.LocalKickstartPreviewOp;
        SchemaLocalKickstartPreviewRequest: Schema.LocalKickstartPreviewRequest;
        SchemaLocalKickstartPreviewSegment: Schema.LocalKickstartPreviewSegment;
        /**
         * Kickstart Resolution
         * @description Which side of one conflict row to keep: mine is the draft, theirs is the file
         * @example mine
         * @example theirs
         * @enum {string}
         */
        SchemaLocalKickstartResolution: Schema.LocalKickstartResolution;
        SchemaLocalKickstartScan: Schema.LocalKickstartScan;
        /**
         * Kickstart Scan State
         * @description Discovery job state pushed on the kickstart topic
         * @example idle
         * @example running
         * @example done
         * @example error
         * @enum {string}
         */
        SchemaLocalKickstartScanState: Schema.LocalKickstartScanState;
        /**
         * Kickstart Scope
         * @description Answer set a kickstart session collects: the whole wizard, or the selection page
         * @example full
         * @example selection
         * @enum {string}
         */
        SchemaLocalKickstartScope: Schema.LocalKickstartScope;
        SchemaLocalKickstartSession: Schema.LocalKickstartSession;
        SchemaLocalKickstartStatus: Schema.LocalKickstartStatus;
        SchemaLocalKickstartStop: Schema.LocalKickstartStop;
        /**
         * Kickstart Stop Kind
         * @description Layout of one kickstart stop
         * @example connection
         * @example config
         * @example review
         * @example ingest
         * @enum {string}
         */
        SchemaLocalKickstartStopKind: Schema.LocalKickstartStopKind;
        SchemaLocalKickstartSummary: Schema.LocalKickstartSummary;
        SchemaLocalKickstartTree: Schema.LocalKickstartTree;
        SchemaLocalKickstartVillage: Schema.LocalKickstartVillage;
        SchemaLocalOperationDiagnostic: Schema.LocalOperationDiagnostic;
        /**
         * Local Operation Diagnostic Outcome
         * @description Failure or uncertain remote effect, never successful contribution
         * @example failed
         * @example uncertain
         * @enum {string}
         */
        SchemaLocalOperationDiagnosticOutcome: Schema.LocalOperationDiagnosticOutcome;
        SchemaLocalOwner: Schema.LocalOwner;
        SchemaLocalOwnerClaimPrompt: Schema.LocalOwnerClaimPrompt;
        SchemaLocalOwnerClaimRequest: Schema.LocalOwnerClaimRequest;
        SchemaLocalOwnerClaimResult: Schema.LocalOwnerClaimResult;
        SchemaLocalOwnerOwnership: Schema.LocalOwnerOwnership;
        SchemaLocalOwnerOwnershipCounts: Schema.LocalOwnerOwnershipCounts;
        /**
         * Local Owner Prompt State
         * @description The server-computed claim prompt state: no account selected, due, declined, or completed for one local owner plus account scope
         * @example not_applicable
         * @example due
         * @example declined
         * @example completed
         * @enum {string}
         */
        SchemaLocalOwnerPromptState: Schema.LocalOwnerPromptState;
        SchemaLocalOwnerStatus: Schema.LocalOwnerStatus;
        SchemaLocalPublication: Schema.LocalPublication;
        SchemaLocalPublicationAttemptFailure: Schema.LocalPublicationAttemptFailure;
        SchemaLocalPublicationAudienceMember: Schema.LocalPublicationAudienceMember;
        /**
         * Local Publication State
         * @description Whether a local session has a publication on Village
         * @example unpublished
         * @example published
         * @enum {string}
         */
        SchemaLocalPublicationState: Schema.LocalPublicationState;
        SchemaLocalPublicationsResponse: Schema.LocalPublicationsResponse;
        SchemaLocalRemoteContributionAttempt: Schema.LocalRemoteContributionAttempt;
        SchemaLocalSessionListItem: Schema.LocalSessionListItem;
        SchemaLocalSessionListPayload: Schema.LocalSessionListPayload;
        SchemaLocalSessionRow: Schema.LocalSessionRow;
        SchemaLocalSetting: Schema.LocalSetting;
        /**
         * Local Setting Kind
         * @description JSON type of one local setting's value
         * @example boolean
         * @example integer
         * @example string
         * @example string_list
         * @example choice
         * @example structured
         * @enum {string}
         */
        SchemaLocalSettingKind: Schema.LocalSettingKind;
        SchemaLocalSettingRefusal: Schema.LocalSettingRefusal;
        SchemaLocalSettingUpdateRequest: Schema.LocalSettingUpdateRequest;
        /**
         * Local Setting Value
         * @description One setting's value, of the JSON type its kind names; null means the key is unset and the server's default applies
         */
        SchemaLocalSettingValue: Schema.LocalSettingValue;
        SchemaLocalSettingsResponse: Schema.LocalSettingsResponse;
        /**
         * Local Sync Publication Filter
         * @description Root publication filter; auto uses the canonical live hook decision
         * @example all
         * @example not-published
         * @example published
         * @example auto
         * @enum {string}
         */
        SchemaLocalSyncPublicationFilter: Schema.LocalSyncPublicationFilter;
        SchemaLocalSyncSessionRow: Schema.LocalSyncSessionRow;
        SchemaLocalSyncSessionTotals: Schema.LocalSyncSessionTotals;
        SchemaLocalSyncSummary: Schema.LocalSyncSummary;
        SchemaLocalVillageCollective: Schema.LocalVillageCollective;
        SchemaLocalVillageCollectivesResponse: Schema.LocalVillageCollectivesResponse;
        SchemaLongestStreak: Schema.LongestStreak;
        SchemaMapEdge: Schema.MapEdge;
        SchemaMapGraphPayload: Schema.MapGraphPayload;
        SchemaMapNode: Schema.MapNode;
        SchemaMapNodeDetailPayload: Schema.MapNodeDetailPayload;
        /**
         * Map Node Kind
         * @description Path-derived map node classification
         * @example module
         * @example package
         * @example file
         * @enum {string}
         */
        SchemaMapNodeKind: Schema.MapNodeKind;
        SchemaMapSlice: Schema.MapSlice;
        SchemaMedianP90: Schema.MedianP90;
        /**
         * Message Type
         * @description WebSocket message discriminator
         * @example subscribe
         * @example unsubscribe
         * @example dashboard
         * @example sessions
         * @example session_detail
         * @example trends
         * @example quality
         * @example annotations
         * @example project_familiarity
         * @example connected
         * @example error
         * @example kickstart
         * @example kickstart_preview
         * @enum {string}
         */
        SchemaMessageType: Schema.MessageType;
        SchemaMockConfigResponse: Schema.MockConfigResponse;
        SchemaNativeAttachmentRef: Schema.NativeAttachmentRef;
        /**
         * Native Metadata Kind
         * @description Kind of bounded non-conversational native metadata
         * @example pi.custom.data
         * @example pi.custommessage.details
         * @example pi.toolresult.details
         * @example pi.compaction.details
         * @example pi.branchsummary.details
         * @example claude-code.compaction.details
         * @enum {string}
         */
        SchemaNativeMetadataKind: Schema.NativeMetadataKind;
        SchemaNativeMetadataRecord: Schema.NativeMetadataRecord;
        /**
         * Native Metadata Source Type
         * @description Native source category for public metadata
         * @example pi.custom
         * @example pi.custom_message
         * @example pi.message
         * @example pi.compaction
         * @example pi.branch_summary
         * @example claude-code.compaction
         * @enum {string}
         */
        SchemaNativeMetadataSourceType: Schema.NativeMetadataSourceType;
        /**
         * Native Pi Message Role
         * @description Pi message role needed for public metadata validation
         * @example toolResult
         * @enum {string}
         */
        SchemaNativePiMessageRole: Schema.NativePiMessageRole;
        SchemaNativeSourceRef: Schema.NativeSourceRef;
        /**
         * Observed Model ID
         * @description Exact UTF-8 model identifier observed on an assistant-generated turn; producer-enforced as assistant or subagent evidence. Values are non-empty and may not have a Unicode White_Space code point at either edge; all accepted bytes, including Unicode, mixed case, slashes, and internal spaces, are preserved.
         * @example anthropic/Claude-Opus-4-8
         * @example provider/Model Family
         */
        SchemaObservedModelID: Schema.ObservedModelID;
        /**
         * Omitted Reason
         * @description Why an image part carries no bytes: unsupported (wins for a non-recorded media type), too_large, missing, or not_published
         * @example too_large
         * @example unsupported
         * @example missing
         * @example not_published
         * @enum {string}
         */
        SchemaOmittedReason: Schema.OmittedReason;
        SchemaOperationIssue: Schema.OperationIssue;
        /**
         * Operation Issue Code
         * @description Bounded failure category; retry is corrective text only
         * @example auth
         * @example remote
         * @example contract
         * @example deadline
         * @example persistence
         * @example superseded
         * @enum {string}
         */
        SchemaOperationIssueCode: Schema.OperationIssueCode;
        SchemaOutcomeDistribution: Schema.OutcomeDistribution;
        /**
         * Page Size
         * @description Closed page size set for local list reads: 25, 50, or 100. The value is a number on the wire; an omitted maximum maps to 25 before validation.
         * @example 25
         * @example 50
         * @example 100
         * @enum {integer}
         */
        SchemaPageSize: Schema.PageSize;
        SchemaPersonalMedians: Schema.PersonalMedians;
        SchemaPositionedDirectory: Schema.PositionedDirectory;
        SchemaPositionedSegment: Schema.PositionedSegment;
        SchemaPositionedSegmentRef: Schema.PositionedSegmentRef;
        SchemaPositionedWindow: Schema.PositionedWindow;
        SchemaPrivacyReview: Schema.PrivacyReview;
        SchemaPrivacyReviewAgentRequest: Schema.PrivacyReviewAgentRequest;
        /**
         * Privacy Review Agent State
         * @description Where the person's agent is in reading the session
         * @example not-asked
         * @example waiting
         * @example agent-reading
         * @example done
         * @example not-waiting
         * @enum {string}
         */
        SchemaPrivacyReviewAgentState: Schema.PrivacyReviewAgentState;
        SchemaPrivacyReviewAnswer: Schema.PrivacyReviewAnswer;
        /**
         * Privacy Review Choice
         * @description Whether an item is redacted or left in
         * @example redact
         * @example leave-in
         * @enum {string}
         */
        SchemaPrivacyReviewChoice: Schema.PrivacyReviewChoice;
        SchemaPrivacyReviewChoicesRequest: Schema.PrivacyReviewChoicesRequest;
        SchemaPrivacyReviewFile: Schema.PrivacyReviewFile;
        SchemaPrivacyReviewFiles: Schema.PrivacyReviewFiles;
        /**
         * Privacy Review Group
         * @description What an item of a review is, in the order of the review
         * @example images
         * @example own_images
         * @example possible_passwords
         * @example emails
         * @example links
         * @example personal_details
         * @example other
         * @example instructions
         * @example memory
         * @example suggestions
         * @example redacted
         * @example added
         * @enum {string}
         */
        SchemaPrivacyReviewGroup: Schema.PrivacyReviewGroup;
        SchemaPrivacyReviewImage: Schema.PrivacyReviewImage;
        SchemaPrivacyReviewItem: Schema.PrivacyReviewItem;
        SchemaPrivacyReviewLoadedFiles: Schema.PrivacyReviewLoadedFiles;
        SchemaPrivacyReviewPlace: Schema.PrivacyReviewPlace;
        SchemaPrivacyReviewResult: Schema.PrivacyReviewResult;
        SchemaPrivacyReviewSession: Schema.PrivacyReviewSession;
        SchemaProjectAnalytics: Schema.ProjectAnalytics;
        /**
         * Project Hash
         * @description SHA-256 hex digest of the project's origin URL or local path
         * @example a1b2c3d4e5f6a1b2c3d4e5f6a1b2c3d4e5f6a1b2c3d4e5f6a1b2c3d4e5f6a1b2
         */
        SchemaProjectHash: Schema.ProjectHash;
        SchemaProjectResolutionPayload: Schema.ProjectResolutionPayload;
        SchemaProjectSummariesPayload: Schema.ProjectSummariesPayload;
        SchemaProjectSummary: Schema.ProjectSummary;
        SchemaProjectTasksPayload: Schema.ProjectTasksPayload;
        SchemaProvenance: Schema.Provenance;
        /**
         * Public Revision Reference
         * Format: public-ref-utf8-96-bytes
         */
        SchemaPublicRevisionRef: Schema.PublicRevisionRef;
        SchemaPublicSourceAnchor: Schema.PublicSourceAnchor;
        /**
         * Public Source Anchor Kind
         * @description Closed session graph value
         * @example general_source_session
         * @example before_redacted_entry
         * @example through_redacted_entry
         * @enum {string}
         */
        SchemaPublicSourceAnchorKind: Schema.PublicSourceAnchorKind;
        SchemaQualityPage: Schema.QualityPage;
        SchemaQualitySession: Schema.QualitySession;
        /**
         * Read Attribution State
         * @description Whether per-file read attribution is recoverable for a node's editing sessions: complete, partial, or unavailable
         * @example complete
         * @example partial
         * @example unavailable
         * @enum {string}
         */
        SchemaReadAttributionState: Schema.ReadAttributionState;
        /**
         * Read State Grade
         * @description Ordinal explicit read-state act: none, viewed, reviewed, or reviewed_in_detail
         * @example none
         * @example viewed
         * @example reviewed
         * @example reviewed_in_detail
         * @enum {string}
         */
        SchemaReadStateGrade: Schema.ReadStateGrade;
        SchemaRecordedCostDetail: Schema.RecordedCostDetail;
        /**
         * Relationship Navigation Status
         * @description Closed session graph value
         * @example resolved
         * @example general_link_only
         * @example known_unavailable
         * @example inaccessible
         * @example unknown
         * @example conflicting
         * @enum {string}
         */
        SchemaRelationshipNavigationStatus: Schema.RelationshipNavigationStatus;
        /**
         * Relationship Target State
         * @description Closed session graph value
         * @example target_known
         * @example target_known_retained
         * @example explicit_none
         * @example unknown
         * @example conflicting_current_native_evidence
         * @enum {string}
         */
        SchemaRelationshipTargetState: Schema.RelationshipTargetState;
        SchemaRetainedUnknownRecord: Schema.RetainedUnknownRecord;
        SchemaReturningContributorRate: Schema.ReturningContributorRate;
        SchemaReviewListPayload: Schema.ReviewListPayload;
        /**
         * Rewrite Method
         * @description Mechanism the resolver used to map a ghost commit to its successor
         * @example hash
         * @example patch_id
         * @example author_identity
         * @example message_embedded
         * @example temporal
         * @example none
         * @enum {string}
         */
        SchemaRewriteMethod: Schema.RewriteMethod;
        /**
         * Rewrite Resolution
         * @description Whether a ledger-observed commit hash is live, was rewritten, or could not be resolved
         * @example live
         * @example rewritten
         * @example unresolved
         * @enum {string}
         */
        SchemaRewriteResolution: Schema.RewriteResolution;
        SchemaRewrittenCommit: Schema.RewrittenCommit;
        /**
         * Role
         * @description Sender role of a message turn
         * @example user
         * @example assistant
         * @enum {string}
         */
        SchemaRole: Schema.Role;
        /**
         * Scale Kind
         * @description Stevens measurement level: nominal (categories without order), ordinal (ordered categories), continuous (numeric range)
         * @example nominal
         * @example ordinal
         * @example continuous
         * @enum {string}
         */
        SchemaScaleKind: Schema.ScaleKind;
        SchemaSearchResult: Schema.SearchResult;
        SchemaSessionAssociation: Schema.SessionAssociation;
        SchemaSessionCommitsResponse: Schema.SessionCommitsResponse;
        SchemaSessionDetailPayload: Schema.SessionDetailPayload;
        SchemaSessionDetailReadPayload: Schema.SessionDetailReadPayload;
        /**
         * Session ID
         * Format: session-id
         * @description Unique session identifier (UUID, agent-{hex}, ses_{id}, sess_{id} (ACP), msg_{id}, or a Strike session ID)
         * @example 99d59925-36bc-424c-a789-8be54d9702ba
         * @example agent-a3aee4f
         * @example ses_3cd91f52effeXd3QAJ54jOyzv5
         * @example sess_3cd91f52effeXd3QAJ54jOyzv5
         * @example 20260728T123456.123456789Z-ABCDEFGHIJKLMNOPQRST234567
         * @example ABCDEFGHIJKLMNOPQRST234567
         */
        SchemaSessionID: Schema.SessionID;
        SchemaSessionInsight: Schema.SessionInsight;
        /**
         * Session List Item Kind
         * @description Closed session graph value
         * @example transcript
         * @example context_container
         * @enum {string}
         */
        SchemaSessionListItemKind: Schema.SessionListItemKind;
        /**
         * Session Origin
         * @description Who drove a recorded session, as declared by the producer that recorded it
         * @example user
         * @example agent
         * @example unknown
         * @enum {string}
         */
        SchemaSessionOrigin: Schema.SessionOrigin;
        /**
         * Session Outcome
         * @description Resolution status of the session
         * @example resolved
         * @example partial
         * @example failed
         * @enum {string}
         */
        SchemaSessionOutcome: Schema.SessionOutcome;
        SchemaSessionPullRequest: Schema.SessionPullRequest;
        SchemaSessionPullRequestsResponse: Schema.SessionPullRequestsResponse;
        /**
         * Session Purpose
         * @description Closed session graph value
         * @example interaction
         * @example delegated_work
         * @example helper_review
         * @example unknown
         * @enum {string}
         */
        SchemaSessionPurpose: Schema.SessionPurpose;
        SchemaSessionRelationship: Schema.SessionRelationship;
        /**
         * Session Relationship Kind
         * @description Closed session graph value
         * @example started_by
         * @example context_from
         * @enum {string}
         */
        SchemaSessionRelationshipKind: Schema.SessionRelationshipKind;
        SchemaSessionRelationshipNavigation: Schema.SessionRelationshipNavigation;
        SchemaSessionScorecard: Schema.SessionScorecard;
        SchemaSessionSummary: Schema.SessionSummary;
        SchemaSessionTeammate: Schema.SessionTeammate;
        /**
         * Session Teammate Evidence
         * @description Record a local teammate identity rests on; only a native dynamic workflow spawn is recorded
         * @example native_dynamic_workflow
         * @enum {string}
         */
        SchemaSessionTeammateEvidence: Schema.SessionTeammateEvidence;
        SchemaSessionToCommitRate: Schema.SessionToCommitRate;
        SchemaSessionsPayload: Schema.SessionsPayload;
        SchemaShutdownResponse: Schema.ShutdownResponse;
        /**
         * Source Entry Reference
         * Format: public-ref-utf8-96-bytes
         */
        SchemaSourceEntryRef: Schema.SourceEntryRef;
        /**
         * Stop Reason
         * @description Reason why a session or turn ended (ACP-aligned)
         * @example end_turn
         * @example max_tokens
         * @enum {string}
         */
        SchemaStopReason: Schema.StopReason;
        /**
         * Submission Reference
         * Format: public-ref-utf8-96-bytes
         */
        SchemaSubmissionRef: Schema.SubmissionRef;
        SchemaSyncAuthResponse: Schema.SyncAuthResponse;
        /**
         * Sync Hold Reason
         * @description Why a held local session cannot be published yet
         * @example metrics_missing
         * @example metadata_missing
         * @enum {string}
         */
        SchemaSyncHoldReason: Schema.SyncHoldReason;
        SchemaSyncJob: Schema.SyncJob;
        SchemaSyncJobBytes: Schema.SyncJobBytes;
        /**
         * Sync Job Step
         * @description Step of one running publish or privacy check
         * @example checking
         * @example waiting
         * @example preparing
         * @example uploading
         * @example confirming
         * @example sharing
         * @enum {string}
         */
        SchemaSyncJobStep: Schema.SyncJobStep;
        SchemaSyncJobsResponse: Schema.SyncJobsResponse;
        /**
         * Sync Login Failure
         * @description Why a Village sign-in started from the local server ended without a login
         * @example no-answer
         * @example refused-on-provider
         * @example online-failed
         * @example online-unreachable
         * @example not-saved
         * @enum {string}
         */
        SchemaSyncLoginFailure: Schema.SyncLoginFailure;
        SchemaSyncLoginResponse: Schema.SyncLoginResponse;
        /**
         * Sync Login Status
         * @description Result of starting the Village sign-in from the local server
         * @example pending
         * @example already_authenticated
         * @enum {string}
         */
        SchemaSyncLoginStatus: Schema.SyncLoginStatus;
        SchemaSyncLogoutResponse: Schema.SyncLogoutResponse;
        /**
         * Sync Logout Status
         * @description Result of ending this computer's Village sign-in
         * @example logged_out
         * @example already_logged_out
         * @enum {string}
         */
        SchemaSyncLogoutStatus: Schema.SyncLogoutStatus;
        SchemaSyncPushCollectives: Schema.SyncPushCollectives;
        SchemaSyncPushRequest: Schema.SyncPushRequest;
        SchemaSyncPushResponse: Schema.SyncPushResponse;
        SchemaSyncPushReview: Schema.SyncPushReview;
        SchemaSyncPushSessionResult: Schema.SyncPushSessionResult;
        /**
         * Sync Push Session Status
         * @description Outcome of one session in a push
         * @example new
         * @example updated
         * @example skipped
         * @example error
         * @example held
         * @enum {string}
         */
        SchemaSyncPushSessionStatus: Schema.SyncPushSessionStatus;
        /**
         * Sync Push Step
         * @description One step a push runs for a session
         * @example content
         * @example add_collective
         * @example remove_collective
         * @enum {string}
         */
        SchemaSyncPushStep: Schema.SyncPushStep;
        /**
         * Sync Push Step Outcome
         * @description Result of one push step
         * @example succeeded
         * @example pending_approval
         * @example skipped
         * @example failed
         * @example not_attempted
         * @enum {string}
         */
        SchemaSyncPushStepOutcome: Schema.SyncPushStepOutcome;
        SchemaSyncPushStepResult: Schema.SyncPushStepResult;
        SchemaSyncRedactionCategoryGroup: Schema.SyncRedactionCategoryGroup;
        SchemaSyncRedactionItem: Schema.SyncRedactionItem;
        SchemaSyncRedactionRuleGroup: Schema.SyncRedactionRuleGroup;
        SchemaSyncRedactionsResponse: Schema.SyncRedactionsResponse;
        /**
         * Sync Status
         * @description Publication status of one listed local session; held rows always carry a hold reason
         * @example new
         * @example updated
         * @example synced
         * @example held
         * @enum {string}
         */
        SchemaSyncStatus: Schema.SyncStatus;
        /**
         * Target Kind
         * @description What is being annotated: session-level, entry-level (turn/tool call), meta-annotation, project-level, a specific file version (content-hash keyed read-state receipt), or a durable session-to-commit association
         * @example session
         * @example entry
         * @example file_version
         * @example association
         * @enum {string}
         */
        SchemaTargetKind: Schema.TargetKind;
        SchemaTaskSummary: Schema.TaskSummary;
        /**
         * Thinking Level
         * @description Canonical reasoning-effort level of assistant-generated output: off, minimal, low, medium, high, xhigh, max, ultra, ultracode. off is the single disabled state, ultra is above max, and ultracode is a distinct level. Omit the field when the level is unknown; never infer it from token budgets.
         * @example off
         * @example minimal
         * @example low
         * @example medium
         * @example high
         * @example xhigh
         * @example max
         * @example ultra
         * @example ultracode
         * @enum {string}
         */
        SchemaThinkingLevel: Schema.ThinkingLevel;
        SchemaThinkingLevelChange: Schema.ThinkingLevelChange;
        /**
         * Thinking Level Raw
         * Format: thinking-level-raw-utf8-128-bytes
         * @description Exact native thinking-level spelling observed when it differs from the emitted canonical thinkingLevel, including when no canonical level could be mapped. Source evidence, never a canonical value; numeric budgets are never raw. Non-empty, valid UTF-8, at most 128 encoded UTF-8 bytes, and no Unicode White_Space code point at either edge. Omit when nothing was observed or the native spelling is canonical.
         * @example none
         * @example custom
         */
        SchemaThinkingLevelRaw: Schema.ThinkingLevelRaw;
        SchemaTimelineSessionRef: Schema.TimelineSessionRef;
        SchemaTokenUsageDetail: Schema.TokenUsageDetail;
        SchemaToolCallDetail: Schema.ToolCallDetail;
        /**
         * Tool Call Kind
         * @description Classification of a tool call, aligned with ACP ToolCallUpdate.kind
         * @example read
         * @example edit
         * @example execute
         * @enum {string}
         */
        SchemaToolCallKind: Schema.ToolCallKind;
        SchemaTranscriptHistorySection: Schema.TranscriptHistorySection;
        /**
         * Transcript ID
         * Format: uuid
         * @description Village-side transcript identifier (canonical lowercase-hex UUID)
         * @example 99d59925-36bc-424c-a789-8be54d9702ba
         */
        SchemaTranscriptID: Schema.TranscriptID;
        /**
         * Transcript Native Presence
         * @description Closed session graph value
         * @example absent
         * @example present
         * @example withheld
         * @enum {string}
         */
        SchemaTranscriptNativePresence: Schema.TranscriptNativePresence;
        SchemaTranscriptPageOutline: Schema.TranscriptPageOutline;
        SchemaTranscriptReadContext: Schema.TranscriptReadContext;
        SchemaTranscriptReadTransport: Schema.TranscriptReadTransport;
        /**
         * Transcript Read Transport Kind
         * @description Closed session graph value
         * @example local_session
         * @example village_transcript
         * @enum {string}
         */
        SchemaTranscriptReadTransportKind: Schema.TranscriptReadTransportKind;
        /**
         * Transcript Read Validation
         * @description Closed session graph value
         * @example published_strict
         * @example served_legacy
         * @example migrated
         * @enum {string}
         */
        SchemaTranscriptReadValidation: Schema.TranscriptReadValidation;
        /**
         * Transcript Recorded Index State
         * @description Closed session graph value
         * @example present
         * @example absent
         * @example invalid
         * @enum {string}
         */
        SchemaTranscriptRecordedIndexState: Schema.TranscriptRecordedIndexState;
        SchemaTranscriptSegment: Schema.TranscriptSegment;
        SchemaTranscriptSegmentDirectory: Schema.TranscriptSegmentDirectory;
        SchemaTranscriptSegmentPartition: Schema.TranscriptSegmentPartition;
        /**
         * Transcript Segment Partition Kind
         * @description Closed session graph value
         * @example main
         * @example history
         * @enum {string}
         */
        SchemaTranscriptSegmentPartitionKind: Schema.TranscriptSegmentPartitionKind;
        SchemaTranscriptSegmentRef: Schema.TranscriptSegmentRef;
        SchemaTranscriptSegmentRow: Schema.TranscriptSegmentRow;
        SchemaTranscriptServedTurn: Schema.TranscriptServedTurn;
        SchemaTranscriptTurn: Schema.TranscriptTurn;
        /**
         * Transcript Usage Presence
         * @description Closed session graph value
         * @example present
         * @example empty
         * @example unknown
         * @enum {string}
         */
        SchemaTranscriptUsagePresence: Schema.TranscriptUsagePresence;
        SchemaTranscriptWindow: Schema.TranscriptWindow;
        SchemaTurnContentPart: Schema.TurnContentPart;
        SchemaTurnDetail: Schema.TurnDetail;
        SchemaTurnOutlineRow: Schema.TurnOutlineRow;
        SchemaTurnOutlineSubagentStub: Schema.TurnOutlineSubagentStub;
        /**
         * Turn Part Type
         * @description Kind of one ordered turn content part: text or image
         * @example text
         * @example image
         * @enum {string}
         */
        SchemaTurnPartType: Schema.TurnPartType;
        /**
         * Type Origin
         * @description Who created an annotation type: system (built-in), user (individual), or group (shared)
         * @example system
         * @example user
         * @enum {string}
         */
        SchemaTypeOrigin: Schema.TypeOrigin;
        SchemaUnusualSignal: Schema.UnusualSignal;
        SchemaUnverifiedPullRequest: Schema.UnverifiedPullRequest;
        SchemaUnverifiedPullRequestSource: Schema.UnverifiedPullRequestSource;
        /**
         * Usage Completeness
         * @description Completeness of the five base token fields
         * @example complete
         * @example partial
         * @example unknown
         * @enum {string}
         */
        SchemaUsageCompleteness: Schema.UsageCompleteness;
        SchemaUsageDetail: Schema.UsageDetail;
        /**
         * Usage Scope
         * @description Native owner scope for detailed token and cost evidence
         * @example assistant
         * @example tool
         * @example summary
         * @enum {string}
         */
        SchemaUsageScope: Schema.UsageScope;
        SchemaValueDomain: Schema.ValueDomain;
        /**
         * Value Domain Kind
         * @description ISO 11179 value domain: enumerated (finite allowed set) or described (range/pattern constraint)
         * @example enumerated
         * @example described
         * @enum {string}
         */
        SchemaValueDomainKind: Schema.ValueDomainKind;
        /**
         * Village Group Acceptance Mode
         * @description How a collective accepts new members and contributions
         * @example open
         * @example verified_only
         * @example curated
         * @enum {string}
         */
        SchemaVillageCollectiveAcceptanceMode: Schema.VillageCollectiveAcceptanceMode;
        /**
         * Village Group Data Access
         * @description Who may read a collective's pooled transcript data
         * @example members_only
         * @example contributors
         * @example public
         * @enum {string}
         */
        SchemaVillageCollectiveDataAccess: Schema.VillageCollectiveDataAccess;
        /**
         * Village Group Role
         * @description A user's role in one collective
         * @example owner
         * @example member
         * @example contributor
         * @example pending
         * @enum {string}
         */
        SchemaVillageCollectiveRole: Schema.VillageCollectiveRole;
        SchemaVillagePromptRequest: Schema.VillagePromptRequest;
        /**
         * Village Public Owner
         * @description A person as another viewer sees them. The server resolves anonymity per viewer; consumers render what they receive and never re-derive the rule. profile carries id, username, display_name, and avatar_url; anonymous carries only its kind, with no id. Readers treat an unknown kind as anonymous.
         */
        SchemaVillagePublicOwner: Schema.VillagePublicOwner;
        /**
         * Village Pull Request Attachment State
         * @description Current lifecycle state of a pull request's prompt attachment
         * @example requested
         * @example waiting
         * @example preview
         * @example attached
         * @example detached
         * @enum {string}
         */
        SchemaVillagePullRequestAttachmentState: Schema.VillagePullRequestAttachmentState;
        SchemaVillageShareEvent: Schema.VillageShareEvent;
        /**
         * Village Share Event Actor
         * @description Actor class that decided one collective share event
         * @example
         * @example owner
         * @example collective
         * @example moderator
         * @enum {string}
         */
        SchemaVillageShareEventActor: Schema.VillageShareEventActor;
        /**
         * Village Share Status
         * @description Status of one collective share-attempt event. Pending, approved, and rejected can appear in current projections; retracted and revoked are terminal ledger states.
         * @example pending
         * @example approved
         * @example rejected
         * @example retracted
         * @example revoked
         * @enum {string}
         */
        SchemaVillageShareStatus: Schema.VillageShareStatus;
        /**
         * Village Transcript Deletion Policy
         * @description Whether leaving a collective retracts contributed transcripts by default
         * @example user_choice
         * @example mandatory
         * @enum {string}
         */
        SchemaVillageTranscriptDeletionPolicy: Schema.VillageTranscriptDeletionPolicy;
        /**
         * Village UUID
         * Format: uuid
         * @description Village-side canonical lowercase UUID identifier
         * @example 123e4567-e89b-12d3-a456-426614174000
         */
        SchemaVillageUUID: Schema.VillageUUID;
        SchemaVillageUserCollective: Schema.VillageUserCollective;
        SchemaWeekAvgDuration: Schema.WeekAvgDuration;
        SchemaWeekContributors: Schema.WeekContributors;
        SchemaWeekCount: Schema.WeekCount;
        SchemaWeekNewContributors: Schema.WeekNewContributors;
        SearchPayload: Schema.SearchPayload;
        ServerMessage: Schema.ServerMessage;
        SessionDetailHeaderPayload: Schema.SessionDetailHeaderPayload;
        SessionDetailPayload: Schema.SessionDetailPayload;
        SessionDetailReadPayload: Schema.SessionDetailReadPayload;
        TranscriptSegment: Schema.TranscriptSegment;
        TranscriptSegmentDirectory: Schema.TranscriptSegmentDirectory;
        TranscriptSegmentRef: Schema.TranscriptSegmentRef;
        TranscriptTurn: Schema.TranscriptTurn;
        TranscriptWindow: Schema.TranscriptWindow;
        TrendsPayload: Schema.TrendsPayload;
        UICapabilitiesResponse: Schema.UICapabilitiesResponse;
    };
    responses: never;
    parameters: never;
    requestBodies: never;
    headers: never;
    pathItems: never;
}
export type $defs = Record<string, never>;
export interface operations {
    listAnnotationTypes: {
        parameters: {
            query?: {
                /** @description Filter by lifecycle status (active, deprecated, etc.) */
                status?: string;
                /** @description Filter by origin (system, user, group) */
                origin?: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": null | components["schemas"]["SchemaAnnotationTypeSummary"][];
                };
            };
        };
    };
    listAnnotations: {
        parameters: {
            query: {
                /** @description Session ID to filter annotations */
                session_id: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": null | components["schemas"]["SchemaLocalAnnotationRow"][];
                };
            };
        };
    };
    createAnnotation: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": components["schemas"]["SchemaCreateAnnotationRequest"];
            };
        };
        responses: {
            /** @description Created */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaCreateAnnotationResponse"];
                };
            };
            /** @description Refused, and nothing was changed, because the request did not come from this local server. The JSON error code is request_host_not_local when the request's Host header does not name a loopback address, and request_origin_not_local when a browser sent it from another origin or from a page this server did not serve. */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OpenapiLocalErrorResponse"];
                };
            };
        };
    };
    deleteAnnotation: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Annotation identifier */
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description The annotation is deleted. */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Refused, and nothing was changed, because the request did not come from this local server. The JSON error code is request_host_not_local when the request's Host header does not name a loopback address, and request_origin_not_local when a browser sent it from another origin or from a page this server did not serve. */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OpenapiLocalErrorResponse"];
                };
            };
            /** @description Not Found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OpenapiLocalErrorResponse"];
                };
            };
            /** @description Conflict */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OpenapiLocalErrorResponse"];
                };
            };
        };
    };
    getAttachment: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Lowercase 64-hex sha256 content address of the stored image */
                ref: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description The stored image bytes, image/png or image/jpeg, with an immutable Cache-Control header. */
            200: {
                headers: {
                    /** @description A content-addressed image never changes, so a successful response is immutable. */
                    "Cache-Control": "public, max-age=31536000, immutable";
                    [name: string]: unknown;
                };
                content: {
                    "image/jpeg": string;
                    "image/png": string;
                };
            };
            /** @description The ref is not a lowercase 64-hex sha256. The JSON error code is attachment_ref_malformed and the body does not repeat the rejected ref. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OpenapiLocalErrorResponse"];
                };
            };
            /** @description No stored row matches the ref, or the row exists and its file is missing. The JSON error code is attachment_not_found. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OpenapiLocalErrorResponse"];
                };
            };
        };
    };
    getUICapabilities: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["UICapabilitiesResponse"];
                };
            };
        };
    };
    getMockConfig: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaMockConfigResponse"];
                };
            };
        };
    };
    getHealth: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaHealthResponse"];
                };
            };
        };
    };
    openKickstartSession: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["SchemaLocalKickstartOpenRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaLocalKickstartSession"];
                };
            };
            /** @description The request was refused and nothing was changed. The JSON error code is one of: kickstart_body_missing, kickstart_body_invalid, kickstart_scope_invalid. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaLocalKickstartErrorResponse"];
                };
            };
            /** @description Refused, and nothing was changed, because the request did not come from this local server. The JSON error code is request_host_not_local when the request's Host header does not name a loopback address, and request_origin_not_local when a browser sent it from another origin or from a page this server did not serve. */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OpenapiLocalErrorResponse"];
                };
            };
            /** @description The server could not finish the request. The JSON error code is one of: kickstart_config_unreadable, kickstart_session_unbuildable, kickstart_failed, publishing_contract_breach. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaLocalKickstartErrorResponse"];
                };
            };
            /** @description The setup service cannot take the request now. The JSON error code is one of: kickstart_unavailable. */
            503: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaLocalKickstartErrorResponse"];
                };
            };
        };
    };
    getKickstartSession: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Kickstart session id */
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaLocalKickstartSession"];
                };
            };
            /** @description Refused, and nothing was served, because the request's Host header does not name a loopback address. The JSON error code is request_host_not_local. */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OpenapiLocalErrorResponse"];
                };
            };
            /** @description No session or forest row matches. The JSON error code is one of: kickstart_session_not_found. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaLocalKickstartErrorResponse"];
                };
            };
            /** @description The server could not finish the request. The JSON error code is one of: kickstart_failed, publishing_contract_breach. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaLocalKickstartErrorResponse"];
                };
            };
            /** @description The setup service cannot take the request now. The JSON error code is one of: kickstart_unavailable. */
            503: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaLocalKickstartErrorResponse"];
                };
            };
        };
    };
    patchKickstartSession: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Kickstart session id */
                id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["SchemaLocalKickstartAnswers"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaLocalKickstartPatchResult"];
                };
            };
            /** @description The request was refused and nothing was changed. The JSON error code is one of: kickstart_body_missing, kickstart_body_invalid, kickstart_answers_invalid, kickstart_session_committing, kickstart_revision_ahead, kickstart_answer_refused, kickstart_scan_not_done, kickstart_field_unknown, kickstart_field_out_of_scope, kickstart_field_hidden, kickstart_tree_answer_shape, kickstart_connect_out_of_scope, kickstart_connect_not_connected, kickstart_connect_unknown. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaLocalKickstartErrorResponse"];
                };
            };
            /** @description Refused, and nothing was changed, because the request did not come from this local server. The JSON error code is request_host_not_local when the request's Host header does not name a loopback address, and request_origin_not_local when a browser sent it from another origin or from a page this server did not serve. */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OpenapiLocalErrorResponse"];
                };
            };
            /** @description No session or forest row matches. The JSON error code is one of: kickstart_session_not_found. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaLocalKickstartErrorResponse"];
                };
            };
            /** @description The server could not finish the request. The JSON error code is one of: kickstart_answer_unencodable, kickstart_session_unbuildable, kickstart_failed, publishing_contract_breach. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaLocalKickstartErrorResponse"];
                };
            };
            /** @description The setup service cannot take the request now. The JSON error code is one of: kickstart_unavailable. */
            503: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaLocalKickstartErrorResponse"];
                };
            };
        };
    };
    commitKickstartSession: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Kickstart session id */
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaLocalKickstartCommitted"];
                };
            };
            /** @description The request was refused and nothing was changed. The JSON error code is one of: kickstart_session_committing, kickstart_commit_refused. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaLocalKickstartErrorResponse"];
                };
            };
            /** @description Refused, and nothing was changed, because the request did not come from this local server. The JSON error code is request_host_not_local when the request's Host header does not name a loopback address, and request_origin_not_local when a browser sent it from another origin or from a page this server did not serve. */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OpenapiLocalErrorResponse"];
                };
            };
            /** @description No session or forest row matches. The JSON error code is one of: kickstart_session_not_found. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaLocalKickstartErrorResponse"];
                };
            };
            /** @description Conflict */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaLocalKickstartCommitRefusal"];
                };
            };
            /** @description The server could not finish the request. The JSON error code is one of: kickstart_config_unreadable, kickstart_config_unwritable, kickstart_session_unbuildable, kickstart_failed, publishing_contract_breach. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaLocalKickstartErrorResponse"];
                };
            };
            /** @description The setup service cannot take the request now. The JSON error code is one of: kickstart_unavailable, kickstart_config_busy, kickstart_config_changing. */
            503: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaLocalKickstartErrorResponse"];
                };
            };
        };
    };
    scanKickstartSession: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Kickstart session id */
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaLocalKickstartScan"];
                };
            };
            /** @description The request was refused and nothing was changed. The JSON error code is one of: kickstart_session_committing. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaLocalKickstartErrorResponse"];
                };
            };
            /** @description Refused, and nothing was changed, because the request did not come from this local server. The JSON error code is request_host_not_local when the request's Host header does not name a loopback address, and request_origin_not_local when a browser sent it from another origin or from a page this server did not serve. */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OpenapiLocalErrorResponse"];
                };
            };
            /** @description No session or forest row matches. The JSON error code is one of: kickstart_session_not_found. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaLocalKickstartErrorResponse"];
                };
            };
            /** @description The server could not finish the request. The JSON error code is one of: kickstart_failed, publishing_contract_breach. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaLocalKickstartErrorResponse"];
                };
            };
            /** @description The setup service cannot take the request now. The JSON error code is one of: kickstart_unavailable. */
            503: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaLocalKickstartErrorResponse"];
                };
            };
        };
    };
    getKickstartTree: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Kickstart session id */
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaLocalKickstartTree"];
                };
            };
            /** @description Refused, and nothing was served, because the request's Host header does not name a loopback address. The JSON error code is request_host_not_local. */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OpenapiLocalErrorResponse"];
                };
            };
            /** @description No session or forest row matches. The JSON error code is one of: kickstart_session_not_found. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaLocalKickstartErrorResponse"];
                };
            };
            /** @description The server could not finish the request. The JSON error code is one of: kickstart_failed, publishing_contract_breach. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaLocalKickstartErrorResponse"];
                };
            };
            /** @description The setup service cannot take the request now. The JSON error code is one of: kickstart_unavailable. */
            503: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaLocalKickstartErrorResponse"];
                };
            };
        };
    };
    getKickstartPreview: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Kickstart session id */
                id: string;
                /** @description Forest row id */
                nodeId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaLocalKickstartPreview"];
                };
            };
            /** @description Refused, and nothing was served, because the request's Host header does not name a loopback address. The JSON error code is request_host_not_local. */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OpenapiLocalErrorResponse"];
                };
            };
            /** @description No session or forest row matches. The JSON error code is one of: kickstart_session_not_found, kickstart_preview_row_not_found. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaLocalKickstartErrorResponse"];
                };
            };
            /** @description The server could not finish the request. The JSON error code is one of: kickstart_preview_unreadable, publishing_contract_breach. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaLocalKickstartErrorResponse"];
                };
            };
            /** @description The setup service cannot take the request now. The JSON error code is one of: kickstart_unavailable. */
            503: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaLocalKickstartErrorResponse"];
                };
            };
        };
    };
    getKickstartStatus: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaLocalKickstartStatus"];
                };
            };
            /** @description Refused, and nothing was served, because the request's Host header does not name a loopback address. The JSON error code is request_host_not_local. */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OpenapiLocalErrorResponse"];
                };
            };
            /** @description The server could not finish the request. The JSON error code is one of: kickstart_status_unreadable, publishing_contract_breach. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaLocalKickstartErrorResponse"];
                };
            };
            /** @description The setup service cannot take the request now. The JSON error code is one of: kickstart_unavailable. */
            503: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaLocalKickstartErrorResponse"];
                };
            };
        };
    };
    getLocalOwnerStatus: {
        parameters: {
            query?: {
                /** @description Older-page cursor: the nextBefore value from the previous status read. Omit for the most recent page. A value that names no claim entry for this local owner answers 400. */
                before?: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaLocalOwnerStatus"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OpenapiLocalErrorResponse"];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OpenapiLocalErrorResponse"];
                };
            };
        };
    };
    claimLocalOwner: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["SchemaLocalOwnerClaimRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaLocalOwnerClaimResult"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OpenapiLocalErrorResponse"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OpenapiLocalErrorResponse"];
                };
            };
            /** @description Refused, and nothing was changed, because the request did not come from this local server. The JSON error code is request_host_not_local when the request's Host header does not name a loopback address, and request_origin_not_local when a browser sent it from another origin or from a page this server did not serve. */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OpenapiLocalErrorResponse"];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OpenapiLocalErrorResponse"];
                };
            };
        };
    };
    declineLocalOwnerPrompt: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaLocalOwnerStatus"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OpenapiLocalErrorResponse"];
                };
            };
            /** @description Refused, and nothing was changed, because the request did not come from this local server. The JSON error code is request_host_not_local when the request's Host header does not name a loopback address, and request_origin_not_local when a browser sent it from another origin or from a page this server did not serve. */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OpenapiLocalErrorResponse"];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OpenapiLocalErrorResponse"];
                };
            };
        };
    };
    getMapGraph: {
        parameters: {
            query?: {
                /** @description Optional commit SHA to build the graph at (default HEAD) */
                commit?: string;
            };
            header?: never;
            path: {
                /** @description Opaque project hash */
                projectHash: components["schemas"]["SchemaProjectHash"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaMapGraphPayload"];
                };
            };
        };
    };
    getMapNodeDetail: {
        parameters: {
            query: {
                /** @description Repo-relative node ID */
                path: string;
            };
            header?: never;
            path: {
                /** @description Opaque project hash */
                projectHash: components["schemas"]["SchemaProjectHash"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaMapNodeDetailPayload"];
                };
            };
        };
    };
    listProjectTasks: {
        parameters: {
            query?: {
                /** @description Optional file or directory filter */
                file?: string;
            };
            header?: never;
            path: {
                /** @description Opaque project hash */
                projectHash: components["schemas"]["SchemaProjectHash"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaProjectTasksPayload"];
                };
            };
        };
    };
    resolveProject: {
        parameters: {
            query: {
                /** @description Exact project display identity from a saved route */
                name: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaProjectResolutionPayload"];
                };
            };
        };
    };
    listProjectSummaries: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaProjectSummariesPayload"];
                };
            };
        };
    };
    listPublications: {
        parameters: {
            query: {
                /** @description Comma-separated local session IDs */
                sessionIds: string;
                /** @description Set to audience to add each published transcript's collectives and whether it is public */
                include?: "audience";
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaLocalPublicationsResponse"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OpenapiLocalErrorResponse"];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OpenapiLocalErrorResponse"];
                };
            };
            /** @description Bad Gateway */
            502: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OpenapiLocalErrorResponse"];
                };
            };
        };
    };
    listAutoPublishedSessions: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaAutoPublishedSessionsResponse"];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OpenapiLocalErrorResponse"];
                };
            };
        };
    };
    getQualityPage: {
        parameters: {
            query?: {
                /** @description One-based page number; omitted defaults to 1 */
                page?: number;
                /** @description Rows per page: omitted or 0 uses 25; only 25, 50, and 100 are accepted */
                maxItems?: number;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaQualityPage"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OpenapiLocalErrorResponse"];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OpenapiLocalErrorResponse"];
                };
            };
            /** @description Service Unavailable */
            503: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OpenapiLocalErrorResponse"];
                };
            };
        };
    };
    listReviewChanges: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Opaque project hash */
                projectHash: components["schemas"]["SchemaProjectHash"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaReviewListPayload"];
                };
            };
        };
    };
    getChangeDetail: {
        parameters: {
            query: {
                /** @description Branch name (may contain slashes) */
                branch: string;
            };
            header?: never;
            path: {
                /** @description Opaque project hash */
                projectHash: components["schemas"]["SchemaProjectHash"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaChangeDetailPayload"];
                };
            };
        };
    };
    getChangeDiff: {
        parameters: {
            query: {
                /** @description Branch name (may contain slashes) */
                branch: string;
                /** @description Repo-relative file path */
                file: string;
            };
            header?: never;
            path: {
                /** @description Opaque project hash */
                projectHash: components["schemas"]["SchemaProjectHash"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaChangeDiffPayload"];
                };
            };
        };
    };
    getPrivacyReview: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Local session that is reviewed */
                sessionId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaPrivacyReview"];
                };
            };
            /** @description No stored session has this id, or nobody started a review of it. The JSON error code is one of: review_not_found. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OpenapiLocalErrorResponse"];
                };
            };
            /** @description The session cannot be published as it is. The JSON error code is one of: review_not_publishable. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OpenapiLocalErrorResponse"];
                };
            };
        };
    };
    startPrivacyReview: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Local session that is reviewed */
                sessionId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaPrivacyReview"];
                };
            };
            /** @description Refused, and nothing was changed, because the request did not come from this local server. The JSON error code is request_host_not_local when the request's Host header does not name a loopback address, and request_origin_not_local when a browser sent it from another origin or from a page this server did not serve. */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OpenapiLocalErrorResponse"];
                };
            };
            /** @description No stored session has this id, or nobody started a review of it. The JSON error code is one of: review_not_found. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OpenapiLocalErrorResponse"];
                };
            };
            /** @description The session cannot be published as it is. The JSON error code is one of: review_not_publishable. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OpenapiLocalErrorResponse"];
                };
            };
        };
    };
    setPrivacyReviewAgent: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Local session that is reviewed */
                sessionId: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["SchemaPrivacyReviewAgentRequest"];
            };
        };
        responses: {
            /** @description The state was saved. */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Refused, and nothing was changed, because the request did not come from this local server. The JSON error code is request_host_not_local when the request's Host header does not name a loopback address, and request_origin_not_local when a browser sent it from another origin or from a page this server did not serve. */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OpenapiLocalErrorResponse"];
                };
            };
            /** @description No stored session has this id, or nobody started a review of it. The JSON error code is one of: review_not_found. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OpenapiLocalErrorResponse"];
                };
            };
        };
    };
    setPrivacyReviewChoices: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Local session that is reviewed */
                sessionId: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["SchemaPrivacyReviewChoicesRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaPrivacyReview"];
                };
            };
            /** @description Refused, and nothing was changed, because the request did not come from this local server. The JSON error code is request_host_not_local when the request's Host header does not name a loopback address, and request_origin_not_local when a browser sent it from another origin or from a page this server did not serve. */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OpenapiLocalErrorResponse"];
                };
            };
            /** @description No stored session has this id, or nobody started a review of it. The JSON error code is one of: review_not_found. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OpenapiLocalErrorResponse"];
                };
            };
            /** @description What the request is about is not what the person was shown. Nothing was changed. The JSON error code is one of: review_item_gone. */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OpenapiLocalErrorResponse"];
                };
            };
            /** @description The session cannot be published as it is. The JSON error code is one of: review_not_publishable. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OpenapiLocalErrorResponse"];
                };
            };
        };
    };
    getPrivacyReviewFiles: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Session or subagent session that loaded the files */
                sessionId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaPrivacyReviewFiles"];
                };
            };
            /** @description No stored session has this id, or nobody started a review of it. The JSON error code is one of: review_not_found. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OpenapiLocalErrorResponse"];
                };
            };
        };
    };
    getPrivacyReviewImage: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Session or subagent session that holds the image */
                sessionId: string;
                /** @description PrivacyReviewImage.id */
                imageId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description The image bytes, with the media type PrivacyReviewImage names. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "image/*": string;
                };
            };
            /** @description No stored session has this id, or nobody started a review of it. The JSON error code is one of: review_not_found. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OpenapiLocalErrorResponse"];
                };
            };
        };
    };
    preparePrivacyReview: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Local session that is reviewed */
                sessionId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaPrivacyReviewResult"];
                };
            };
            /** @description Refused, and nothing was changed, because the request did not come from this local server. The JSON error code is request_host_not_local when the request's Host header does not name a loopback address, and request_origin_not_local when a browser sent it from another origin or from a page this server did not serve. */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OpenapiLocalErrorResponse"];
                };
            };
            /** @description No stored session has this id, or nobody started a review of it. The JSON error code is one of: review_not_found. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OpenapiLocalErrorResponse"];
                };
            };
            /** @description What the request is about is not what the person was shown. Nothing was changed. The JSON error code is one of: review_look_again. */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OpenapiLocalErrorResponse"];
                };
            };
            /** @description The session cannot be published as it is. The JSON error code is one of: review_not_publishable, review_too_large. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OpenapiLocalErrorResponse"];
                };
            };
        };
    };
    searchMessages: {
        parameters: {
            query: {
                /** @description Search query (min 2 chars; whitespace tokens ANDed) */
                q: string;
                /** @description Max results (default 20, capped at 500) */
                limit?: number;
                /** @description Set to grouped to return owner-nested helper groups */
                view?: "grouped";
                /** @description One-based page number; omitted defaults to 1; a value below 1, or an empty, malformed, or repeated value, is refused with 400. An operation with views takes it only on the views its description names */
                page?: number;
                /** @description Page size from the closed set 25, 50, or 100; omitted defaults to 25; zero, any other value, or an empty, malformed, or repeated value is refused with 400. An operation with views takes it only on the views its description names */
                perPage?: components["schemas"]["SchemaPageSize"];
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SearchPayload"] | components["schemas"]["SchemaLocalSessionListPayload"];
                };
            };
        };
    };
    listLocalHelperGroupMembers: {
        parameters: {
            query: {
                /** @description Opaque member scope from the originating grouped response */
                scope: string;
                /** @description One-based page number; omitted defaults to 1; a value below 1, or an empty, malformed, or repeated value, is refused with 400. An operation with views takes it only on the views its description names */
                page?: number;
                /** @description Page size from the closed set 25, 50, or 100; omitted defaults to 25; zero, any other value, or an empty, malformed, or repeated value is refused with 400. An operation with views takes it only on the views its description names */
                perPage?: components["schemas"]["SchemaPageSize"];
            };
            header?: never;
            path: {
                groupId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaLocalHelperMembersPayload"];
                };
            };
        };
    };
    getSessionSummariesByID: {
        parameters: {
            query: {
                /** @description Comma-separated session IDs to resolve */
                ids: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaSessionsPayload"];
                };
            };
        };
    };
    listSessions: {
        parameters: {
            query?: {
                /** @description Set to grouped to return owner-nested helper groups */
                view?: "grouped";
                /** @description One-based page number; omitted defaults to 1; a value below 1, or an empty, malformed, or repeated value, is refused with 400. An operation with views takes it only on the views its description names */
                page?: number;
                /** @description Page size from the closed set 25, 50, or 100; omitted defaults to 25; zero, any other value, or an empty, malformed, or repeated value is refused with 400. An operation with views takes it only on the views its description names */
                perPage?: components["schemas"]["SchemaPageSize"];
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaSessionsPayload"] | components["schemas"]["SchemaLocalSessionListPayload"];
                };
            };
        };
    };
    getSession: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaSessionDetailReadPayload"];
                };
            };
        };
    };
    listSessionChildren: {
        parameters: {
            query?: {
                /** @description One-based page number; omitted defaults to 1; a value below 1, or an empty, malformed, or repeated value, is refused with 400. An operation with views takes it only on the views its description names */
                page?: number;
                /** @description Page size from the closed set 25, 50, or 100; omitted defaults to 25; zero, any other value, or an empty, malformed, or repeated value is refused with 400. An operation with views takes it only on the views its description names */
                perPage?: components["schemas"]["SchemaPageSize"];
            };
            header?: never;
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaChildSessionPage"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OpenapiLocalErrorResponse"];
                };
            };
            /** @description Not Found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OpenapiLocalErrorResponse"];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OpenapiLocalErrorResponse"];
                };
            };
            /** @description Service Unavailable */
            503: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OpenapiLocalErrorResponse"];
                };
            };
        };
    };
    getSessionCommits: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaSessionCommitsResponse"];
                };
            };
        };
    };
    getSessionPullRequests: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaSessionPullRequestsResponse"];
                };
            };
        };
    };
    getSessionTranscript: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaSessionDetailReadPayload"];
                };
            };
        };
    };
    getSessionTranscriptOutline: {
        parameters: {
            query?: {
                /** @description Maximum number of outline rows to return (1..200, default 50) */
                limit?: number;
                /** @description Optional session-scoped representation to revalidate; a mismatch returns 409. */
                representation?: string;
            };
            header?: never;
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaTranscriptPageOutline"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OpenapiLocalErrorResponse"];
                };
            };
            /** @description Not Found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OpenapiLocalErrorResponse"];
                };
            };
            /** @description Conflict */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OpenapiLocalErrorResponse"];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OpenapiLocalErrorResponse"];
                };
            };
            /** @description Service Unavailable */
            503: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OpenapiLocalErrorResponse"];
                };
            };
        };
    };
    getSessionTranscriptSegments: {
        parameters: {
            query?: {
                /** @description One-based directory page; omitted defaults to 1 */
                page?: number;
                /** @description Revision to read; omitted serves the current revision */
                revision?: string;
                /**
                 * @description Protocol generation selectors (omission is v=0):
                 *     - v=0 -> 0.1.0
                 *     - v=1 -> 0.1.0
                 *     - v=2 -> 0.2.0
                 */
                v?: 0 | 1 | 2;
                /** @description Positioned partition: main or history; omitted selects main. */
                partition?: components["schemas"]["SchemaTranscriptSegmentPartitionKind"];
                /** @description History section index. Required for history and omitted for main. */
                section?: number;
                /** @description Optional positioned representation to revalidate; a mismatch requires reload. */
                representation?: string;
            };
            header?: never;
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaTranscriptSegmentDirectory"] | components["schemas"]["SchemaPositionedDirectory"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OpenapiLocalErrorResponse"];
                };
            };
            /** @description Not Found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OpenapiLocalErrorResponse"];
                };
            };
            /** @description Conflict */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OpenapiLocalErrorResponse"];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OpenapiLocalErrorResponse"];
                };
            };
            /** @description Service Unavailable */
            503: {
                headers: {
                    /** @description When to retry a temporary load or admission refusal. */
                    "Retry-After"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OpenapiLocalErrorResponse"];
                };
            };
        };
    };
    getSessionTranscriptSegment: {
        parameters: {
            query?: {
                /** @description Revision to read; omitted serves the current revision */
                revision?: string;
                /**
                 * @description Protocol generation selectors (omission is v=0):
                 *     - v=0 -> 0.1.0
                 *     - v=1 -> 0.1.0
                 *     - v=2 -> 0.2.0
                 */
                v?: 0 | 1 | 2;
                /** @description Positioned partition: main or history; omitted selects main. */
                partition?: components["schemas"]["SchemaTranscriptSegmentPartitionKind"];
                /** @description History section index. Required for history and omitted for main. */
                section?: number;
                /** @description Optional positioned representation to revalidate; a mismatch requires reload. */
                representation?: string;
            };
            header?: never;
            path: {
                id: string;
                /** @description Segment ordinal from the directory read */
                index: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaTranscriptSegment"] | components["schemas"]["SchemaPositionedSegment"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OpenapiLocalErrorResponse"];
                };
            };
            /** @description Not Found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OpenapiLocalErrorResponse"];
                };
            };
            /** @description Conflict */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OpenapiLocalErrorResponse"];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OpenapiLocalErrorResponse"];
                };
            };
            /** @description Service Unavailable */
            503: {
                headers: {
                    /** @description When to retry a temporary load or admission refusal. */
                    "Retry-After"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OpenapiLocalErrorResponse"];
                };
            };
        };
    };
    getSessionTranscriptWindow: {
        parameters: {
            query: {
                /** @description Turn identity to centre the window on */
                anchor: number;
                /** @description Assistant turns collected on each side, 1..10; omitted defaults to 10 */
                span?: number;
                /** @description Revision to read; omitted serves the current revision */
                revision?: string;
                /**
                 * @description Protocol generation selectors (omission is v=0):
                 *     - v=0 -> 0.1.0
                 *     - v=1 -> 0.1.0
                 *     - v=2 -> 0.2.0
                 */
                v?: 0 | 1 | 2;
                /** @description Positioned partition: main or history; omitted selects main. */
                partition?: components["schemas"]["SchemaTranscriptSegmentPartitionKind"];
                /** @description History section index. Required for history and omitted for main. */
                section?: number;
                /** @description Optional positioned representation to revalidate; a mismatch requires reload. */
                representation?: string;
            };
            header?: never;
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaTranscriptWindow"] | components["schemas"]["SchemaPositionedWindow"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OpenapiLocalErrorResponse"];
                };
            };
            /** @description Not Found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OpenapiLocalErrorResponse"];
                };
            };
            /** @description Conflict */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OpenapiLocalErrorResponse"];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OpenapiLocalErrorResponse"];
                };
            };
            /** @description Service Unavailable */
            503: {
                headers: {
                    /** @description When to retry a temporary load or admission refusal. */
                    "Retry-After"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OpenapiLocalErrorResponse"];
                };
            };
        };
    };
    getSettings: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaLocalSettingsResponse"];
                };
            };
            /** @description Refused, and nothing was served, because the request's Host header does not name a loopback address. The JSON error code is request_host_not_local. */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OpenapiLocalErrorResponse"];
                };
            };
            /** @description The settings could not be read. The JSON error code is one of: settings_unreadable, settings_auto_publish_unreadable, settings_value_not_applied, publishing_contract_breach. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OpenapiLocalErrorResponse"];
                };
            };
            /** @description The settings cannot be served now. The JSON error code is one of: settings_unavailable, auto_publish_unavailable. */
            503: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OpenapiLocalErrorResponse"];
                };
            };
        };
    };
    updateSetting: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["SchemaLocalSettingUpdateRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaLocalSetting"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaLocalSettingRefusal"];
                };
            };
            /** @description Refused, and nothing was changed, because the request did not come from this local server. The JSON error code is request_host_not_local when the request's Host header does not name a loopback address, and request_origin_not_local when a browser sent it from another origin or from a page this server did not serve. */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OpenapiLocalErrorResponse"];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaLocalSettingRefusal"];
                };
            };
            /** @description Service Unavailable */
            503: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaLocalSettingRefusal"];
                };
            };
        };
    };
    saveAutoPublishRule: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Auto-publish rule identifier */
                id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["SchemaAutoPublishRuleRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaAutoPublishRule"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OpenapiLocalErrorResponse"];
                };
            };
            /** @description Refused, and nothing was changed, because the request did not come from this local server. The JSON error code is request_host_not_local when the request's Host header does not name a loopback address, and request_origin_not_local when a browser sent it from another origin or from a page this server did not serve. */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OpenapiLocalErrorResponse"];
                };
            };
        };
    };
    deleteAutoPublishRule: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Auto-publish rule identifier */
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaAutoPublishRemovalResponse"];
                };
            };
            /** @description Refused, and nothing was changed, because the request did not come from this local server. The JSON error code is request_host_not_local when the request's Host header does not name a loopback address, and request_origin_not_local when a browser sent it from another origin or from a page this server did not serve. */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OpenapiLocalErrorResponse"];
                };
            };
            /** @description Not Found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OpenapiLocalErrorResponse"];
                };
            };
        };
    };
    installAutoPublishHooks: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Auto-publish rule identifier */
                id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["SchemaAutoPublishInstallRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaAutoPublishRepository"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OpenapiLocalErrorResponse"];
                };
            };
            /** @description Refused, and nothing was changed, because the request did not come from this local server. The JSON error code is request_host_not_local when the request's Host header does not name a loopback address, and request_origin_not_local when a browser sent it from another origin or from a page this server did not serve. */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OpenapiLocalErrorResponse"];
                };
            };
            /** @description Not Found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OpenapiLocalErrorResponse"];
                };
            };
        };
    };
    postShutdown: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaShutdownResponse"];
                };
            };
            /** @description Refused, and nothing was changed, because the request did not come from this local server. The JSON error code is request_host_not_local when the request's Host header does not name a loopback address, and request_origin_not_local when a browser sent it from another origin or from a page this server did not serve. */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OpenapiLocalErrorResponse"];
                };
            };
        };
    };
    getSyncAuth: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaSyncAuthResponse"];
                };
            };
        };
    };
    listSyncJobs: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaSyncJobsResponse"];
                };
            };
        };
    };
    cancelSyncJob: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Local session whose job to stop */
                sessionId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description The job has ended. */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Refused, and nothing was changed, because the request did not come from this local server. The JSON error code is request_host_not_local when the request's Host header does not name a loopback address, and request_origin_not_local when a browser sent it from another origin or from a page this server did not serve. */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OpenapiLocalErrorResponse"];
                };
            };
            /** @description Nothing runs for this session, so nothing was stopped. The job may have just ended. The JSON error code is one of: sync_job_not_found. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OpenapiLocalErrorResponse"];
                };
            };
        };
    };
    syncLogin: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaSyncLoginResponse"];
                };
            };
            /** @description Refused, and nothing was changed, because the request did not come from this local server. The JSON error code is request_host_not_local when the request's Host header does not name a loopback address, and request_origin_not_local when a browser sent it from another origin or from a page this server did not serve. */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OpenapiLocalErrorResponse"];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OpenapiLocalErrorResponse"];
                };
            };
            /** @description Bad Gateway */
            502: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OpenapiLocalErrorResponse"];
                };
            };
        };
    };
    syncLogout: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaSyncLogoutResponse"];
                };
            };
            /** @description Refused, and nothing was changed, because the request did not come from this local server. The JSON error code is request_host_not_local when the request's Host header does not name a loopback address, and request_origin_not_local when a browser sent it from another origin or from a page this server did not serve. */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OpenapiLocalErrorResponse"];
                };
            };
        };
    };
    pushSyncSessions: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["SchemaSyncPushRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaSyncPushResponse"];
                };
            };
            /** @description Refused, and nothing was changed, because the request did not come from this local server. The JSON error code is request_host_not_local when the request's Host header does not name a loopback address, and request_origin_not_local when a browser sent it from another origin or from a page this server did not serve. */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OpenapiLocalErrorResponse"];
                };
            };
            /** @description A session the request names is already being published, or is not what the person reviewed. Nothing was sent for any session. The JSON error code is one of: sync_push_running, sync_push_look_again, sync_push_undecided. */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OpenapiLocalErrorResponse"];
                };
            };
        };
    };
    getSyncRedactions: {
        parameters: {
            query: {
                /** @description Local session to scan */
                session_id: string;
                /** @description Requested redaction level; omit to use the configured default */
                level?: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaSyncRedactionsResponse"];
                };
            };
            /** @description No stored session has this id. The JSON error code is one of: session_not_found. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OpenapiLocalErrorResponse"];
                };
            };
            /** @description The session exists, but its stored capture cannot be published as it is, so it was not scanned. The JSON error code is one of: too_large_to_publish, session_needs_reindex, no_model_reply. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OpenapiLocalErrorResponse"];
                };
            };
            /** @description The scan could not run. The JSON error code is one of: scan_failed. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OpenapiLocalErrorResponse"];
                };
            };
        };
    };
    listSyncSessionsGrouped: {
        parameters: {
            query?: {
                /** @description Omit for the Home offset page; grouped retains helper groups; home selects forward pages; project-options selects metadata-only root projects */
                view?: "grouped" | "home" | "project-options";
                /** @description Home only: omitted or zero defaults to 25; 25, 50, and 100 are accepted; 26, 101, and negative values are refused */
                maxItems?: number;
                /** @description One-based page number; omitted defaults to 1; a value below 1, or an empty, malformed, or repeated value, is refused with 400. An operation with views takes it only on the views its description names */
                page?: number;
                /** @description Page size from the closed set 25, 50, or 100; omitted defaults to 25; zero, any other value, or an empty, malformed, or repeated value is refused with 400. An operation with views takes it only on the views its description names */
                perPage?: components["schemas"]["SchemaPageSize"];
                /** @description Home only: retired continuation; omitted or empty is absent; a nonempty value is refused so an old client can recover */
                pageToken?: string;
                parentSessionId?: string;
                projectHash?: components["schemas"]["SchemaProjectHash"];
                /** @description Root publication filter; auto uses the canonical live hook decision. This is an explicit publication filter, not selection scope */
                publication?: components["schemas"]["SchemaLocalSyncPublicationFilter"];
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaLocalSessionListPayload"] | components["schemas"]["LocalSyncSessionPage"] | components["schemas"]["LocalSyncProjectOptions"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OpenapiLocalErrorResponse"];
                };
            };
            /** @description Not Found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OpenapiLocalErrorResponse"];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OpenapiLocalErrorResponse"];
                };
            };
            /** @description Service Unavailable */
            503: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OpenapiLocalErrorResponse"];
                };
            };
        };
    };
    listCollectiveObservations: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaCollectiveObservationResponse"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OpenapiLocalErrorResponse"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OpenapiLocalErrorResponse"];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OpenapiLocalErrorResponse"];
                };
            };
        };
    };
    fetchCollectiveObservations: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaCollectiveFetchReport"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaCollectiveFetchReport"] | components["schemas"]["OpenapiLocalErrorResponse"];
                };
            };
            /** @description Refused, and nothing was changed, because the request did not come from this local server. The JSON error code is request_host_not_local when the request's Host header does not name a loopback address, and request_origin_not_local when a browser sent it from another origin or from a page this server did not serve. */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OpenapiLocalErrorResponse"];
                };
            };
            /** @description Conflict */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaCollectiveFetchReport"];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaCollectiveFetchReport"];
                };
            };
            /** @description Bad Gateway */
            502: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaCollectiveFetchReport"];
                };
            };
            /** @description Gateway Timeout */
            504: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaCollectiveFetchReport"];
                };
            };
        };
    };
    trackCollectiveObservation: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                collectiveId: components["schemas"]["SchemaVillageUUID"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaCollectiveObservationResponse"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OpenapiLocalErrorResponse"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OpenapiLocalErrorResponse"];
                };
            };
            /** @description Refused, and nothing was changed, because the request did not come from this local server. The JSON error code is request_host_not_local when the request's Host header does not name a loopback address, and request_origin_not_local when a browser sent it from another origin or from a page this server did not serve. */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OpenapiLocalErrorResponse"];
                };
            };
            /** @description Not Found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OpenapiLocalErrorResponse"];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OpenapiLocalErrorResponse"];
                };
            };
            /** @description Bad Gateway */
            502: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OpenapiLocalErrorResponse"];
                };
            };
            /** @description Gateway Timeout */
            504: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OpenapiLocalErrorResponse"];
                };
            };
        };
    };
    untrackCollectiveObservation: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                collectiveId: components["schemas"]["SchemaVillageUUID"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaCollectiveObservationResponse"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OpenapiLocalErrorResponse"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OpenapiLocalErrorResponse"];
                };
            };
            /** @description Refused, and nothing was changed, because the request did not come from this local server. The JSON error code is request_host_not_local when the request's Host header does not name a loopback address, and request_origin_not_local when a browser sent it from another origin or from a page this server did not serve. */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OpenapiLocalErrorResponse"];
                };
            };
            /** @description Not Found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OpenapiLocalErrorResponse"];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OpenapiLocalErrorResponse"];
                };
            };
            /** @description Bad Gateway */
            502: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OpenapiLocalErrorResponse"];
                };
            };
            /** @description Gateway Timeout */
            504: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OpenapiLocalErrorResponse"];
                };
            };
        };
    };
    listVillageCollectives: {
        parameters: {
            query?: {
                /** @description Local session to compute suggestions for */
                sessionId?: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaLocalVillageCollectivesResponse"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OpenapiLocalErrorResponse"];
                };
            };
            /** @description Bad Gateway */
            502: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OpenapiLocalErrorResponse"];
                };
            };
        };
    };
    listLocalContributionEvidence: {
        parameters: {
            query?: {
                kind?: components["schemas"]["SchemaLocalContributionEvidenceKind"];
                collectiveId?: components["schemas"]["SchemaVillageUUID"];
                page?: number;
                limit?: number;
                revision?: components["schemas"]["SchemaContributionTraversalRevision"];
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaLocalContributionHistoryResponse"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OpenapiLocalErrorResponse"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OpenapiLocalErrorResponse"];
                };
            };
            /** @description Conflict */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaLocalContributionTraversalConflict"];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OpenapiLocalErrorResponse"];
                };
            };
        };
    };
}
