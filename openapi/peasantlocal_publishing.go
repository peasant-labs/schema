package openapi

import (
	"net/http"

	schema "github.com/peasant-labs/schema"
	"github.com/swaggest/openapi-go/openapi31"
)

// syncRedactionsStatusSummaries is the first sentence of each redaction scan
// error status's description. The codes follow it.
var syncRedactionsStatusSummaries = map[int]string{
	http.StatusNotFound:            "No stored session has this id.",
	http.StatusUnprocessableEntity: "The session exists, but its stored capture cannot be published as it is, so it was not scanned.",
	http.StatusInternalServerError: "The scan could not run.",
}

// syncPushStatusSummaries and cancelSyncJobStatusSummaries give the first
// sentence of each coded refusal's description. The code follows it.
var (
	syncPushStatusSummaries = map[int]string{
		http.StatusConflict: "A session the request names is already being published, or is not what the person reviewed. Nothing was sent for any session.",
	}
	cancelSyncJobStatusSummaries = map[int]string{
		http.StatusNotFound: "Nothing runs for this session, so nothing was stopped. The job may have just ended.",
	}
)

// addLocalPublishingOperations declares the local web's publishing surface:
// the publication read, the typed push, the running jobs, the collectives
// proxy, the Village sign-in routes, the redaction preview, and the settings
// routes.
func addLocalPublishingOperations(r *openapi31.Reflector) error {
	rulePath := new(struct {
		ID string `path:"id" minLength:"1" description:"Auto-publish rule identifier"`
	})
	operations := []localOperationSpec{
		{
			method: http.MethodGet, path: "/api/v1/publications", id: "listPublications", tag: "publications",
			description: "Read the durable publication state of named local sessions for the Village account this computer is signed in to; a signed-out computer reports every session unpublished. This read ignores the saved ingestion and push selection: every requested stored session is returned, with outsideSelection reporting only whether that selection would admit the session to a future ingest or an upload hook. An identifier that names no session on this computer is omitted. include=audience adds the collectives each published transcript is shared with, as [] when it is shared with none, and whether it is public, both as Village answers them now, and returns 502 when Village cannot be read. 400 when sessionIds is missing or empty. 500 when the saved selection or the local store cannot be read: the read reports the failure with an actionable cause instead of omitting a row or guessing a flag, while a selection that merely excludes a session neither fails the read nor omits the row. A client counts the turns recorded after publishedAt to say about how many turns are new; the count is approximate.",
			requests: []interface{}{new(struct {
				SessionIDs string `query:"sessionIds" required:"true" minLength:"1" description:"Comma-separated local session IDs"`
				Include    string `query:"include" enum:"audience" description:"Set to audience to add each published transcript's collectives and whether it is public"`
			})},
			response:      new(schema.LocalPublicationsResponse),
			errorStatuses: []int{http.StatusBadRequest, http.StatusBadGateway, http.StatusInternalServerError},
			errorResponse: new(LocalErrorResponse),
		},
		withErrorCodes(localOperationSpec{
			method: http.MethodPost, path: "/api/v1/sync/push", id: "pushSyncSessions", tag: "sync",
			description: "Publish or update local sessions to Village and change who can read them. No collective is needed: with none, a first publish can be read only by its owner, and an update keeps who can read it. collectives.add shares each transcript with a collective, collectives.remove takes it back, and a collective named in neither keeps its access. The request carries no visibility and no license, unknown fields are refused, and the server applies no default license to a publish that names collectives. Each session result lists its steps in the order they ran, the content step first; its status describes the content, so a push that only changes collectives reports skipped with a skipped content step. A skipped step says why and is not a failure. A failed step keeps what Village had for it and makes the session an error; a later step the server did not run after a failure is not_attempted. The counts tally sessions by status after every step ran. " +
				"The work belongs to the server, so it goes on when the page that sent the request goes away; listSyncJobs shows it while it runs, cancelSyncJob stops one session, and listPublications has the result. A push that names a session already being published is refused whole. " +
				"reviews carries the approval of preparePrivacyReview for every session of the push, or is absent. Each is then published exactly as it was shown, with its subagent sessions, and messages that came later wait. When the rules, the choices or the reviewed messages changed since, the push is refused whole with sync_push_look_again, and with sync_push_undecided while a possible password has no decision.",
			requests:     []interface{}{new(schema.SyncPushRequest)},
			response:     new(schema.SyncPushResponse),
			requiredBody: true,
		}, new(LocalErrorResponse), syncPushStatusSummaries, schema.SyncJobErrorPushRunning, schema.SyncJobErrorLookAgain, schema.SyncJobErrorUndecided),
		{
			method: http.MethodGet, path: "/api/v1/sync/jobs", id: "listSyncJobs", tag: "sync", // unstring-allow: go-endpoint-literal — this declaration defines the route, and the route members are generated from it
			description: "List every publish and privacy check that runs on this computer now, oldest first, one row per session. The list holds running work only, so it is never paged, and it is empty when nothing runs. A job that ends leaves the list whether it finished, failed or was stopped, and listPublications has the result of a publish. Jobs live in the server's memory and end with it. A client reads the session's title and the collectives' names from the reads that own them, and computes the percent and the part being sent from bytes.",
			response:    new(schema.SyncJobsResponse),
		},
		withErrorCodes(localOperationSpec{
			method: http.MethodDelete, path: "/api/v1/sync/jobs/{sessionId}", id: "cancelSyncJob", tag: "sync", // unstring-allow: go-endpoint-literal — this declaration defines the route, and the route members are generated from it
			description: "Stop the job that runs for one session and answer when it has ended. Before the confirming step, stopping ends the work and nothing new is stored on Village, because Village acts only on a complete request. In the confirming or sharing step the publish may already have reached Village, so the server waits for the answer in flight, saves its receipt, and starts no further step. A stopped job can therefore still have published: read listPublications with include=audience after the answer.",
			requests: []interface{}{new(struct {
				SessionID string `path:"sessionId" minLength:"1" description:"Local session whose job to stop"`
			})},
			successStatus: http.StatusNoContent, successSummary: "The job has ended.",
		}, new(LocalErrorResponse), cancelSyncJobStatusSummaries, schema.SyncJobErrorNotFound),
		{
			method: http.MethodGet, path: "/api/v1/village/collectives", id: "listVillageCollectives", tag: "village",
			description: "List the Village collectives the signed-in user belongs to. The local server reads them from Village with this computer's stored credential: 401 when this computer is not signed in, 502 when Village cannot be read. With sessionId, the server suggests collectives by comparing schema.RemoteLabel of the session's git remote with each collective's linked repositories and linked GitHub organization; clients must not normalize remotes themselves.",
			requests: []interface{}{new(struct {
				SessionID string `query:"sessionId" description:"Local session to compute suggestions for"`
			})},
			response:      new(schema.LocalVillageCollectivesResponse),
			errorStatuses: []int{http.StatusUnauthorized, http.StatusBadGateway},
			errorResponse: new(LocalErrorResponse),
		},
		{
			method: http.MethodGet, path: "/api/v1/sync/auth", id: "getSyncAuth", tag: "sync",
			description: "Report whether this computer holds a valid Village credential. A signed-out computer returns authenticated false and names no account. When the last login this server started ended without a login, loginFailure says why, so a client that polls after syncLogin can stop at once.",
			response:    new(schema.SyncAuthResponse),
		},
		{
			method: http.MethodPost, path: "/api/v1/sync/login", id: "syncLogin", tag: "sync",
			description:   "Start the Village sign-in in the browser and return at once. pending means the sign-in started; poll getSyncAuth until it reports authenticated. already_authenticated means nothing started. A login that cannot start is refused and no browser opens: 502 when Village cannot be reached, and 500 when Village answers that it is broken or this computer cannot start the login. A login that starts and then fails is reported by getSyncAuth in loginFailure, which this route clears.",
			response:      new(schema.SyncLoginResponse),
			errorStatuses: []int{http.StatusInternalServerError, http.StatusBadGateway},
			errorResponse: new(LocalErrorResponse),
		},
		{
			method: http.MethodPost, path: "/api/v1/sync/logout", id: "syncLogout", tag: "sync",
			description: "End this computer's Village sign-in by removing its stored Village credential. This route changes local state only. Logging out a computer that holds no credential returns already_logged_out.",
			response:    new(schema.SyncLogoutResponse),
		},
		withErrorCodes(localOperationSpec{
			method: http.MethodGet, path: "/api/v1/sync/redactions", id: "getSyncRedactions", tag: "sync",
			description: "Preview what the redaction engine hides in one session before it leaves the machine, grouped by category and rule. Each item names its line and, when the match lies inside a turn, the entryIndex of the turn that shows it (the TurnDetail.index space) and, for a match in a tool call, its toolCallId. One item stands for every occurrence of the same text under the same rule and names the first. An omitted level uses the configured default; a level the server does not offer is refused. " +
				"A refused scan answers with the shared local error body: 404 when no stored session has the id, 422 when the session exists but cannot be published as stored, and 500 when the scan could not run. " +
				"These refusals carry a code from the closed SyncRedactionsErrorCode set, not a free-form token: the publish popup chooses its line by the code, never by the message, so a new code is a contract change that reaches the server and the client in one release. The body's code field stays a string, so a client parses it against the set and reads a code it does not know as a generic failure. " +
				"A request refused before any scan, for a session_id that is missing or is not a valid SessionID, or a level the server does not offer, answers 400, and a server with no store answers 503; neither carries a code from this set.",
			requests: []interface{}{new(struct {
				SessionID string `query:"session_id" required:"true" minLength:"1" description:"Local session to scan"`
				Level     string `query:"level" description:"Requested redaction level; omit to use the configured default"`
			})},
			response: new(schema.SyncRedactionsResponse),
		}, new(LocalErrorResponse), syncRedactionsStatusSummaries, schema.AllSyncRedactionsErrorCodes...),
		{
			method: http.MethodGet, path: "/api/v1/settings", id: "getSettings", tag: "settings",
			description:   "Read every setting the local settings page shows, with each key's kind, its value in the configuration file (null when unset), the effective value that applies, and metadata, and every auto-publish rule with the recorded repositories it matches and their hook state per event. 500 when the configuration file, a setting, or the auto-publish rules cannot be read, or a saved value has not been applied; 503 when this server runs without a configuration file, or without the session store the auto-publish rules need. A refused read changes nothing.",
			response:      new(schema.LocalSettingsResponse),
			hostRefusal:   true,
			errorStatuses: []int{http.StatusInternalServerError, http.StatusServiceUnavailable},
			errorResponse: new(LocalErrorResponse),
			errorCodes: map[int][]string{
				http.StatusInternalServerError: {"settings_unreadable", "settings_auto_publish_unreadable", "settings_value_not_applied", string(schema.LocalKickstartErrorContractBreach)},
				http.StatusServiceUnavailable:  {"settings_unavailable", "auto_publish_unavailable"},
			},
			errorSummaries: map[int]string{
				http.StatusInternalServerError: "The settings could not be read.",
				http.StatusServiceUnavailable:  "The settings cannot be served now.",
			},
		},
		{
			method: http.MethodPatch, path: "/api/v1/settings", id: "updateSetting", tag: "settings",
			description:   "Change one editable setting. The body names one key and its new value, which must match the key's kind; null unsets the key so the default applies. The response is the setting as saved, with its metadata. A refused update changes nothing and returns the key and the reason: 400 for an unknown or read-only key, a value of the wrong kind, or a configuration the value would make invalid, 500 when the configuration file cannot be read or written, and 503 when another save holds the configuration file, so this update could not take its lock. A 503 changes nothing and carries the same key and reason; send the update again once the other save has finished.",
			requests:      []interface{}{new(schema.LocalSettingUpdateRequest)},
			response:      new(schema.LocalSetting),
			requiredBody:  true,
			errorStatuses: []int{http.StatusBadRequest, http.StatusInternalServerError, http.StatusServiceUnavailable},
			errorResponse: new(schema.LocalSettingRefusal),
		},
		{
			method: http.MethodPut, path: "/api/v1/settings/auto-publish/{id}", id: "saveAutoPublishRule", tag: "settings",
			description:   "Create or replace one auto-publish rule. Supply either kind and match for an explicit pattern, or sessionId alone to resolve a stored session to its current Git repository and save an escaped exact-folder rule. The target modes are mutually exclusive. A session without a resolvable existing directory is refused before saving, without remote or process-directory fallback. Saving a rule installs nothing: the response lists the recorded repositories the rule matches and each one's hook state per event, and installAutoPublishHooks installs in one repository at a time. 400 when the rule is invalid, for example a match pattern the server cannot read for its kind.",
			requests:      []interface{}{rulePath, new(schema.AutoPublishRuleRequest)},
			response:      new(schema.AutoPublishRule),
			requiredBody:  true,
			errorStatuses: []int{http.StatusBadRequest},
			errorResponse: new(LocalErrorResponse),
		},
		{
			method: http.MethodPost, path: "/api/v1/settings/auto-publish/{id}/install", id: "installAutoPublishHooks", tag: "settings",
			description:   "Install the rule's hooks, one per rule event, in one recorded repository the rule matches. Installed hooks require an active auto-publish rule for that repository and event each time they run; removing or pausing the last binding stops publication without removing the hook files. Events are independent: the response reports each event's hook, and a blocked hook carries the remedy, because Peasant never overwrites a hook it does not manage. 400 when the path is not a recorded repository the rule matches, so nothing is installed in an unrecorded repository; 404 when no rule has this identifier.",
			requests:      []interface{}{rulePath, new(schema.AutoPublishInstallRequest)},
			response:      new(schema.AutoPublishRepository),
			requiredBody:  true,
			errorStatuses: []int{http.StatusBadRequest, http.StatusNotFound},
			errorResponse: new(LocalErrorResponse),
		},
		{
			method: http.MethodDelete, path: "/api/v1/settings/auto-publish/{id}", id: "deleteAutoPublishRule", tag: "settings",
			description:   "Remove one auto-publish rule. The response reports the hooks of the repositories it matched as they are. Hook files are retained, but rule-required hooks stop publishing unless another active rule covers the repository and event. Paused rules grant no publishing consent. Separately installed terminal hooks keep their independent consent. 404 when no rule has this identifier.",
			requests:      []interface{}{rulePath},
			response:      new(schema.AutoPublishRemovalResponse),
			errorStatuses: []int{http.StatusNotFound},
			errorResponse: new(LocalErrorResponse),
		},
	}
	return addLocalOperations(r, operations)
}
