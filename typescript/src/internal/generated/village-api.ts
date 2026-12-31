// Code generated from the canonical Go/OpenAPI contract. DO NOT EDIT.
import type * as Schema from "../../index.js";
export interface paths {
    "/api/v1/annotations": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** @description Push annotations for the authenticated owner. Every item selects exactly one target arm: targetKind association requires only targetAssociationId, while every other target kind rejects targetAssociationId. Entry targets require a non-empty sessionId; endIndex must be greater than entryIndex and is enforced by the request validation boundary. The server resolves association targets owner-scoped before writing the all-or-nothing batch. */
        post: operations["pushAnnotations"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/annotations/manifest": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** @description Return the set of annotation content-hashes the village holds for the authenticated owner (the server-authoritative skip-gate manifest), plus a deterministic digest over the sorted hash set for a no-op short-circuit. */
        get: operations["getAnnotationManifest"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/auth/api-keys": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** @description List API keys newest first, including revoked keys, without plaintext or hashes; an empty list is []. */
        get: operations["listMyAPIKeys"];
        put?: never;
        /** @description Create an API key; plaintext is returned only here. A missing or invalid body gives an empty label. */
        post: operations["createMyAPIKey"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/auth/api-keys/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        /** @description Revoke the caller's API key; a nonmatching key also returns revoked. */
        delete: operations["revokeMyAPIKey"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/auth/cli/exchange": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** @description Exchange an OAuth authorization code and state for API credentials. Called by the CLI's local callback server after receiving the browser redirect. */
        post: operations["cliExchangeCode"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/auth/cli/login": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** @description Initiate CLI login via browser OAuth flow. The CLI opens this URL in the user's browser with a local callback port and CSRF state. After authentication, the village redirects the browser to the CLI's local callback server. */
        get: operations["cliLogin"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/auth/codeberg": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** @description Start Codeberg sign-in by redirecting to the provider. The oauth_state cookie expires after 300 seconds and is HttpOnly and SameSite=Lax; Secure is set for HTTPS. An unconfigured provider returns 503. */
        get: operations["startCodebergSignIn"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/auth/codeberg/callback": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** @description Complete Codeberg sign-in after verifying the oauth_state cookie. The web redirect carries a session token in its query. An unconfigured provider returns 503. */
        get: operations["completeCodebergSignIn"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/auth/github": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** @description Start GitHub sign-in by redirecting to the provider. The oauth_state cookie expires after 300 seconds and is HttpOnly and SameSite=Lax; Secure is set for HTTPS. */
        get: operations["startGitHubSignIn"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/auth/github/callback": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** @description Complete GitHub sign-in after verifying the oauth_state cookie. The web redirect carries a session token in its query. A CLI sign-in instead redirects to its local callback with a one-time exchange code and CLI state. A CLI sign-in that does not finish redirects to the same local callback with the stored CLI state and an error: access_denied when the person refused on GitHub, and server_error when it failed for any other reason, such as another GitHub error, a code GitHub did not exchange, or a one-time code that could not be stored. When that sign-in is no longer stored or has expired, a failure redirects nowhere and ends on an error page. */
        get: operations["completeGitHubSignIn"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/auth/gitlab": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** @description Start GitLab sign-in by redirecting to the provider. The oauth_state cookie expires after 300 seconds and is HttpOnly and SameSite=Lax; Secure is set for HTTPS. An unconfigured provider returns 503. */
        get: operations["startGitLabSignIn"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/auth/gitlab/callback": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** @description Complete GitLab sign-in after verifying the oauth_state cookie. The web redirect carries a session token in its query. An unconfigured provider returns 503. */
        get: operations["completeGitLabSignIn"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/auth/huggingface": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** @description Start Hugging Face sign-in by redirecting to the provider. The oauth_state cookie expires after 300 seconds and is HttpOnly and SameSite=Lax; Secure is set for HTTPS. An unconfigured provider returns 503. */
        get: operations["startHuggingFaceSignIn"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/auth/huggingface/callback": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** @description Complete Hugging Face sign-in after verifying the oauth_state cookie. The web redirect carries a session token in its query. An unconfigured provider returns 503. */
        get: operations["completeHuggingFaceSignIn"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/auth/logout": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** @description Clear the session cookie; bearer tokens are not revoked. */
        post: operations["logOut"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/auth/me": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** @description Read the stable authenticated user UUID before account-scoped metadata fetching. Usernames and credentials are not scope identity. */
        get: operations["getAuthenticatedVillageUser"];
        put?: never;
        post?: never;
        /** @description Permanently delete the authenticated account and clear the session cookie. */
        delete: operations["deleteMyAccount"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/auth/me/settings": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        /**
         * @deprecated
         * @description Deprecated: use PATCH /api/v1/users/me/settings instead; this route is expected to stop answering after its Sunset date. Update discoverability; is_discoverable must be present and non-null.
         */
        patch: operations["setMyDiscoverability"];
        trace?: never;
    };
    "/api/v1/auth/me/username": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        /** @description Set a username after trimming and lowercasing; invalid or reserved names are refused and taken names conflict. */
        patch: operations["setMyUsername"];
        trace?: never;
    };
    "/api/v1/auth/orgs": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** @description Read the authenticated user organizations for scoped metadata discovery. Organization membership alone does not disclose linked collectives; use the viewer-authorized organization collective projection. Query failure is 500, never a successful empty set. */
        get: operations["listAuthenticatedVillageOrganizations"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/auth/orgs/{orgLogin}/visibility": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        /** @description Set organization visibility; omitted visible means false and a nonmatching organization still returns updated. */
        patch: operations["setMyOrganizationVisibility"];
        trace?: never;
    };
    "/api/v1/auth/sourcehut": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** @description Start SourceHut sign-in by redirecting to the provider. The oauth_state cookie expires after 300 seconds and is HttpOnly and SameSite=Lax; Secure is set for HTTPS. An unconfigured provider returns 503. */
        get: operations["startSourceHutSignIn"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/auth/sourcehut/callback": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** @description Complete SourceHut sign-in after verifying the oauth_state cookie. The web redirect carries a session token in its query. An unconfigured provider returns 503. */
        get: operations["completeSourceHutSignIn"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/collectives": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** @description List collectives the authenticated caller belongs to, with the caller's role and membership time. */
        get: operations["listGroups"];
        put?: never;
        /** @description Create a collective. Name is required; acceptance_mode defaults to open and data_access defaults to members_only when omitted. linked_github_org may be omitted or null for no organization, as on update. */
        post: operations["createGroup"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/collectives/public": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** @description List collectives for the public directory as compact rows with member and approved-transcript counts. */
        get: operations["listPublicGroups"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/collectives/search": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** @description Search visible collectives. An empty q returns an empty collectives array; limit defaults to 10 and is capped at 50. */
        get: operations["searchCollectives"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/collectives/visible": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** @description List collectives the authenticated caller may see. Role and member_since are null when the caller sees the collective through public or open visibility but is not a member. */
        get: operations["listVisibleGroups"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/collectives/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** @description Get a collective with roster, stats, model breakdown, contributors, the caller's role, and a transcript page. pending_members is present only for owners. transcripts is an empty array when the caller may see the collective but may not read its data. On the flat read, limit and offset count root transcripts (stats.total_root_transcripts) and transcripts holds each page root followed by its child sessions, so a family is never split across pages. A family has no size cap inside a page. */
        get: operations["getGroup"];
        put?: never;
        post?: never;
        /** @description Delete an owned collective and return a status receipt. */
        delete: operations["deleteGroup"];
        options?: never;
        head?: never;
        /** @description Update an owned collective. Name and description are written from the request body's string values, so a caller that wants to preserve them must send their current values. linked_github_org omitted means preserve, empty string clears, and non-empty sets after visible-org validation. */
        patch: operations["updateGroup"];
        trace?: never;
    };
    "/api/v1/collectives/{id}/contributable": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** @description List the transcripts the authenticated caller may offer to one collective, plus whether each transcript is already live in that collective. Without view the response is the flat whole-library list, which is unpaginated and bounded by the server row limit; a 413 without a code is that row-limit refusal. view=paged returns one page of root sessions, each with its family of helper sessions, ordered by the last activity of the root session, newest first, where last activity is the root's session_end, or its session_start when session_end is unknown, or its published_at when both are unknown; families with the same last activity are ordered by the root's transcript id ascending, and helpers do not affect the position of their family. A session whose chain of parents loops back on itself (for example a session that names itself as its parent) is listed as a root with no helpers taken from the loop, so every session of the library is listed exactly once. view=snapshot returns the compact record of every session in the matching families of one project, in one document, with no record-count cap. The snapshot document is limited to 8 MiB (8388608 bytes) of response body. A snapshot that would exceed the limit is refused whole with a 413 whose code is snapshot_too_large, and nothing partial is returned; the client narrows the search with the q or provider parameter and reads the snapshot again. The parameters q, project_hash, provider, cursor and limit apply only to view=paged and view=snapshot; they are ignored without view and with view=grouped, and those two responses stay unchanged. view=snapshot without project_hash is a 400. The snapshot also refuses with a 503 whose code is snapshot_timeout or snapshot_busy. The project picker is the count authority. */
        get: operations["listContributableTranscripts"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/collectives/{id}/contributable/projects": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** @description List the caller's projects for the contribution picker, with the counts that decide what a selection can hold. A family belongs to its root's project. Every count is in sessions, meaning every transcript in the matching families, while limit counts projects. The picker is the count authority for the paged view. */
        get: operations["listContributionProjects"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/collectives/{id}/invitations": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** @description List an owned collective's open invitations, each as the handle the inviting owner typed. Pending and declined invitations that have not expired are listed alike, with no status, so a decline is not revealed. Every invited name is listed until its invitation expires or is revoked, whether or not an account holds the name. An invitation whose invitee deletes their account stays listed, unchanged, until it expires, so a deletion is not revealed either. An accepted invitation leaves the list and its person appears in the roster; a revoked or expired one leaves the list. */
        get: operations["listGroupInvitations"];
        put?: never;
        /** @description Invite a person to an owned collective by username. The person becomes a member only by accepting. The answer is 202 with status invited for every username, whether no account holds it, its account is not discoverable, or it is discoverable, so inviting never confirms that an account exists. Every invited name gets an invitation that the owners' list shows until it expires or is revoked, whether or not an account holds the name. Any invitation email is sent after this response, off the request path, so the response's timing never depends on the invitee. Inviting the same username again while an invitation is open is the same 202 and notifies no one. An invitation the person declined stays open to the owner, unchanged, until it expires. 409 means the person is already a member who consented; a member whose membership predates invitations may be invited again so that they can consent. An owner's invitation admits the person whatever the collective's acceptance mode, including curated and verified_only. 429 means the inviter or the collective has reached its invitation limit. */
        post: operations["createGroupInvitation"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/collectives/{id}/invitations/{invitationID}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        /** @description Revoke an open invitation of an owned collective. The invitation leaves the invitee's list and nothing is recorded. Revoking any listed invitation answers 200, including one for a name no account holds or one whose invitee has deleted their account, so revoking reveals nothing about the invitee. 404 means the collective has no open invitation with this id. */
        delete: operations["revokeGroupInvitation"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/collectives/{id}/join": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** @description Join an open or verified collective as a contributor. Curated collectives require invitation and refuse this route. */
        post: operations["joinGroup"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/collectives/{id}/members/{userID}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        /** @description Remove a member from a collective. The member may remove themselves; removing somebody else requires owner access. retract=true or a mandatory deletion policy retracts that member's live submissions. */
        delete: operations["removeGroupMember"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/collectives/{id}/members/{userID}/role": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        /** @description Change a collective member's role to contributor or member. Owner and pending are not accepted by this operation. */
        patch: operations["updateGroupMemberRole"];
        trace?: never;
    };
    "/api/v1/collectives/{id}/my-shares": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** @description List the authenticated caller's own live submissions to one collective, including pending and approved rows. */
        get: operations["listMyGroupShares"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/collectives/{id}/pending": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** @description List pending transcript submissions for an owned collective, oldest first. */
        get: operations["listPendingShares"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/collectives/{id}/repositories": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** @description List GitHub repositories linked to a collective. The caller must be an authenticated collective member. */
        get: operations["listGroupRepositories"];
        put?: never;
        /** @description Link a GitHub repository to an owned collective after validating that the configured GitHub App installation can access it. */
        post: operations["linkGroupRepository"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/collectives/{id}/repositories/available": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** @description List the repositories the GitHub App can offer this collective, from the installation for the collective's linked organization. The caller must be the collective owner; a collective with no linked organization returns an empty list. */
        get: operations["listAvailableGroupRepositories"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/collectives/{id}/repositories/{owner}/{name}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        /** @description Unlink a GitHub repository from an owned collective. */
        delete: operations["unlinkGroupRepository"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/collectives/{id}/repositories/{owner}/{name}/commits": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** @description List cached commits for a linked repository. refresh=true fetches from GitHub and requires collective owner access; otherwise any collective member may read the cache. */
        get: operations["listGroupRepositoryCommits"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/collectives/{id}/shares": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** @description Offer selected transcripts from one owned project to one collective in one transaction. Omitted or empty transcript_ids means every owned transcript in the project. visibility_confirmed must be true when any selected private transcript would become visible to the collective. */
        post: operations["batchShareProject"];
        delete?: never;
        options?: never;
        head?: never;
        /** @description Approve or reject many pending submissions in one owner-only action. The response separates ids that were decided by this action from ids that were already decided, never submitted to this collective, or stale. */
        patch: operations["batchReviewShares"];
        trace?: never;
    };
    "/api/v1/collectives/{id}/shares/selection": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** @description Offer one exact selection of sessions from one project to one collective in one transaction. transcript_ids is required and non-empty, holds at most 1000 ids and lists roots and helpers alike; the server offers exactly the listed transcript_ids and never expands a root into its helpers. project_hash is the project of the selected roots; helpers may belong to other projects and are not checked against it. private_approvals lists the private transcripts among them whose visibility the owner approved and holds at most 1000 ids. One request offers at most 1000 sessions; a client with a larger selection sends it as several requests. A refusal with a closed reason is a VillageContributionErrorResponse: the common error text plus a code (VillageContributionErrorCode) and per-transcript details, and the status says which kind of refusal it is. 400: the request body violates the contract, including a transcript_ids or private_approvals list of more than 1000 ids; it carries no closed code, only the standard error. 403 with code membership: the caller may not contribute to the collective. 403 with code policy: the collective's policy refuses the request as a whole, and its detail has no transcript_id. 409 with code moved, missing, private_unapproved, conflict or stale_selection: a true refusal; the WHOLE request is refused and nothing is written, and details lists every offending transcript with its code. 413: the request body is larger than 1 MiB and nothing was written. A transcript that is already live in the collective, or becomes live before the write commits, is not a refusal: it is returned under already_shared in the 200 response and the rest are shared. The response separates shared from already_shared. */
        post: operations["batchShareSelection"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/collectives/{id}/shares/{transcriptID}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        /** @description Approve or reject one pending submission to an owned collective. The decision changes the share-attempt status and does not mutate transcript visibility. */
        patch: operations["reviewShare"];
        trace?: never;
    };
    "/api/v1/collectives/{id}/transcripts/{transcriptID}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        /** @description Remove or revoke a transcript contribution from an owned collective without deleting the transcript from its owner's library. */
        delete: operations["removeGroupTranscript"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/email/unsubscribe": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** @description Turn off invitation emails for the account a signed unsubscribe token names, without signing in. This is the one-click unsubscribe target (RFC 8058) that every invitation email links to; a request body, such as List-Unsubscribe=One-Click, is ignored. The token can only turn this one setting off. 400 means the token is malformed, forged, or expired. */
        post: operations["unsubscribeInvitationEmails"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/groups": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * @deprecated
         * @description List collectives the authenticated caller belongs to, with the caller's role and membership time.
         */
        get: operations["listGroupsDeprecated"];
        put?: never;
        /**
         * @deprecated
         * @description Create a collective. Name is required; acceptance_mode defaults to open and data_access defaults to members_only when omitted. linked_github_org may be omitted or null for no organization, as on update.
         */
        post: operations["createGroupDeprecated"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/groups/public": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * @deprecated
         * @description List collectives for the public directory as compact rows with member and approved-transcript counts.
         */
        get: operations["listPublicGroupsDeprecated"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/groups/search": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * @deprecated
         * @description Search visible collectives. An empty q returns an empty collectives array; limit defaults to 10 and is capped at 50.
         */
        get: operations["searchCollectivesDeprecated"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/groups/visible": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * @deprecated
         * @description List collectives the authenticated caller may see. Role and member_since are null when the caller sees the collective through public or open visibility but is not a member.
         */
        get: operations["listVisibleGroupsDeprecated"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/groups/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * @deprecated
         * @description Get a collective with roster, stats, model breakdown, contributors, the caller's role, and a transcript page. pending_members is present only for owners. transcripts is an empty array when the caller may see the collective but may not read its data. On the flat read, limit and offset count root transcripts (stats.total_root_transcripts) and transcripts holds each page root followed by its child sessions, so a family is never split across pages. A family has no size cap inside a page.
         */
        get: operations["getGroupDeprecated"];
        put?: never;
        post?: never;
        /**
         * @deprecated
         * @description Delete an owned collective and return a status receipt.
         */
        delete: operations["deleteGroupDeprecated"];
        options?: never;
        head?: never;
        /**
         * @deprecated
         * @description Update an owned collective. Name and description are written from the request body's string values, so a caller that wants to preserve them must send their current values. linked_github_org omitted means preserve, empty string clears, and non-empty sets after visible-org validation.
         */
        patch: operations["updateGroupDeprecated"];
        trace?: never;
    };
    "/api/v1/groups/{id}/contributable": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * @deprecated
         * @description List the transcripts the authenticated caller may offer to one collective, plus whether each transcript is already live in that collective. Without view the response is the flat whole-library list, which is unpaginated and bounded by the server row limit; a 413 without a code is that row-limit refusal. view=paged returns one page of root sessions, each with its family of helper sessions, ordered by the last activity of the root session, newest first, where last activity is the root's session_end, or its session_start when session_end is unknown, or its published_at when both are unknown; families with the same last activity are ordered by the root's transcript id ascending, and helpers do not affect the position of their family. A session whose chain of parents loops back on itself (for example a session that names itself as its parent) is listed as a root with no helpers taken from the loop, so every session of the library is listed exactly once. view=snapshot returns the compact record of every session in the matching families of one project, in one document, with no record-count cap. The snapshot document is limited to 8 MiB (8388608 bytes) of response body. A snapshot that would exceed the limit is refused whole with a 413 whose code is snapshot_too_large, and nothing partial is returned; the client narrows the search with the q or provider parameter and reads the snapshot again. The parameters q, project_hash, provider, cursor and limit apply only to view=paged and view=snapshot; they are ignored without view and with view=grouped, and those two responses stay unchanged. view=snapshot without project_hash is a 400. The snapshot also refuses with a 503 whose code is snapshot_timeout or snapshot_busy. The project picker is the count authority.
         */
        get: operations["listContributableTranscriptsDeprecated"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/groups/{id}/contributable/projects": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * @deprecated
         * @description List the caller's projects for the contribution picker, with the counts that decide what a selection can hold. A family belongs to its root's project. Every count is in sessions, meaning every transcript in the matching families, while limit counts projects. The picker is the count authority for the paged view.
         */
        get: operations["listContributionProjectsDeprecated"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/groups/{id}/invitations": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * @deprecated
         * @description List an owned collective's open invitations, each as the handle the inviting owner typed. Pending and declined invitations that have not expired are listed alike, with no status, so a decline is not revealed. Every invited name is listed until its invitation expires or is revoked, whether or not an account holds the name. An invitation whose invitee deletes their account stays listed, unchanged, until it expires, so a deletion is not revealed either. An accepted invitation leaves the list and its person appears in the roster; a revoked or expired one leaves the list.
         */
        get: operations["listGroupInvitationsDeprecated"];
        put?: never;
        /**
         * @deprecated
         * @description Invite a person to an owned collective by username. The person becomes a member only by accepting. The answer is 202 with status invited for every username, whether no account holds it, its account is not discoverable, or it is discoverable, so inviting never confirms that an account exists. Every invited name gets an invitation that the owners' list shows until it expires or is revoked, whether or not an account holds the name. Any invitation email is sent after this response, off the request path, so the response's timing never depends on the invitee. Inviting the same username again while an invitation is open is the same 202 and notifies no one. An invitation the person declined stays open to the owner, unchanged, until it expires. 409 means the person is already a member who consented; a member whose membership predates invitations may be invited again so that they can consent. An owner's invitation admits the person whatever the collective's acceptance mode, including curated and verified_only. 429 means the inviter or the collective has reached its invitation limit.
         */
        post: operations["createGroupInvitationDeprecated"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/groups/{id}/invitations/{invitationID}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        /**
         * @deprecated
         * @description Revoke an open invitation of an owned collective. The invitation leaves the invitee's list and nothing is recorded. Revoking any listed invitation answers 200, including one for a name no account holds or one whose invitee has deleted their account, so revoking reveals nothing about the invitee. 404 means the collective has no open invitation with this id.
         */
        delete: operations["revokeGroupInvitationDeprecated"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/groups/{id}/join": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * @deprecated
         * @description Join an open or verified collective as a contributor. Curated collectives require invitation and refuse this route.
         */
        post: operations["joinGroupDeprecated"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/groups/{id}/members/{userID}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        /**
         * @deprecated
         * @description Remove a member from a collective. The member may remove themselves; removing somebody else requires owner access. retract=true or a mandatory deletion policy retracts that member's live submissions.
         */
        delete: operations["removeGroupMemberDeprecated"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/groups/{id}/members/{userID}/role": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        /**
         * @deprecated
         * @description Change a collective member's role to contributor or member. Owner and pending are not accepted by this operation.
         */
        patch: operations["updateGroupMemberRoleDeprecated"];
        trace?: never;
    };
    "/api/v1/groups/{id}/my-shares": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * @deprecated
         * @description List the authenticated caller's own live submissions to one collective, including pending and approved rows.
         */
        get: operations["listMyGroupSharesDeprecated"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/groups/{id}/pending": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * @deprecated
         * @description List pending transcript submissions for an owned collective, oldest first.
         */
        get: operations["listPendingSharesDeprecated"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/groups/{id}/repositories": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * @deprecated
         * @description List GitHub repositories linked to a collective. The caller must be an authenticated collective member.
         */
        get: operations["listGroupRepositoriesDeprecated"];
        put?: never;
        /**
         * @deprecated
         * @description Link a GitHub repository to an owned collective after validating that the configured GitHub App installation can access it.
         */
        post: operations["linkGroupRepositoryDeprecated"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/groups/{id}/repositories/available": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * @deprecated
         * @description List the repositories the GitHub App can offer this collective, from the installation for the collective's linked organization. The caller must be the collective owner; a collective with no linked organization returns an empty list.
         */
        get: operations["listAvailableGroupRepositoriesDeprecated"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/groups/{id}/repositories/{owner}/{name}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        /**
         * @deprecated
         * @description Unlink a GitHub repository from an owned collective.
         */
        delete: operations["unlinkGroupRepositoryDeprecated"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/groups/{id}/repositories/{owner}/{name}/commits": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * @deprecated
         * @description List cached commits for a linked repository. refresh=true fetches from GitHub and requires collective owner access; otherwise any collective member may read the cache.
         */
        get: operations["listGroupRepositoryCommitsDeprecated"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/groups/{id}/shares": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * @deprecated
         * @description Offer selected transcripts from one owned project to one collective in one transaction. Omitted or empty transcript_ids means every owned transcript in the project. visibility_confirmed must be true when any selected private transcript would become visible to the collective.
         */
        post: operations["batchShareProjectDeprecated"];
        delete?: never;
        options?: never;
        head?: never;
        /**
         * @deprecated
         * @description Approve or reject many pending submissions in one owner-only action. The response separates ids that were decided by this action from ids that were already decided, never submitted to this collective, or stale.
         */
        patch: operations["batchReviewSharesDeprecated"];
        trace?: never;
    };
    "/api/v1/groups/{id}/shares/selection": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * @deprecated
         * @description Offer one exact selection of sessions from one project to one collective in one transaction. transcript_ids is required and non-empty, holds at most 1000 ids and lists roots and helpers alike; the server offers exactly the listed transcript_ids and never expands a root into its helpers. project_hash is the project of the selected roots; helpers may belong to other projects and are not checked against it. private_approvals lists the private transcripts among them whose visibility the owner approved and holds at most 1000 ids. One request offers at most 1000 sessions; a client with a larger selection sends it as several requests. A refusal with a closed reason is a VillageContributionErrorResponse: the common error text plus a code (VillageContributionErrorCode) and per-transcript details, and the status says which kind of refusal it is. 400: the request body violates the contract, including a transcript_ids or private_approvals list of more than 1000 ids; it carries no closed code, only the standard error. 403 with code membership: the caller may not contribute to the collective. 403 with code policy: the collective's policy refuses the request as a whole, and its detail has no transcript_id. 409 with code moved, missing, private_unapproved, conflict or stale_selection: a true refusal; the WHOLE request is refused and nothing is written, and details lists every offending transcript with its code. 413: the request body is larger than 1 MiB and nothing was written. A transcript that is already live in the collective, or becomes live before the write commits, is not a refusal: it is returned under already_shared in the 200 response and the rest are shared. The response separates shared from already_shared.
         */
        post: operations["batchShareSelectionDeprecated"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/groups/{id}/shares/{transcriptID}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        /**
         * @deprecated
         * @description Approve or reject one pending submission to an owned collective. The decision changes the share-attempt status and does not mutate transcript visibility.
         */
        patch: operations["reviewShareDeprecated"];
        trace?: never;
    };
    "/api/v1/groups/{id}/transcripts/{transcriptID}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        /**
         * @deprecated
         * @description Remove or revoke a transcript contribution from an owned collective without deleting the transcript from its owner's library.
         */
        delete: operations["removeGroupTranscriptDeprecated"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/integrations/github/callback": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** @description Record a GitHub App installation and redirect to the bound collective settings or the collective list. */
        get: operations["completeGitHubAppInstall"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/integrations/github/install": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** @description Start a GitHub App installation for a collective owned by the caller. */
        get: operations["startGitHubAppInstall"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/integrations/github/webhook": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** @description Receive a GitHub App webhook delivery. The body is GitHub's payload, authenticated by the X-Hub-Signature-256 HMAC over the raw body; X-GitHub-Delivery makes redelivery idempotent. Handles installation, pull_request, check_run, and issue_comment events and acknowledges every other event without acting. Returns 501 when the App or its webhook secret is not configured. */
        post: operations["receiveGitHubWebhook"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/openapi.json": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** @description Return the frozen Village API document this server pins, which declares this operation. */
        get: operations["getVillageAPIDocument"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/orgs/search": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** @description Search organizations by login. Results are ordered by member count then transcript count, descending; an empty query returns an empty list. */
        get: operations["searchOrganizations"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/orgs/{login}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** @description Read the existing organization response's viewer-permitted collectives projection. Additional organization statistics and members may be present but metadata consumers retain only the disclosed collective projection. Query errors, including linked-collective lookup failure, are 500 rather than fabricated empty success; unavailable organization is privacy-safe 404. Server disclosure remains authoritative. */
        get: operations["getVillageOrganizationCollectives"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/pull/transcripts": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** @description List transcripts the authenticated user may pull (own + group-shared; public excluded by the canPullTranscript policy). Offset pagination. The optional collectives filter narrows the list to the approved shares of the listed collectives the caller belongs to; a collective the caller is not in contributes nothing. */
        get: operations["listPullableTranscripts"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/pull/transcripts/skip-gate": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** @description Batch currency check for a pulling client: per transcript it holds, send the id, the content-hash it holds, and its own annotation-hash set; receive per pullable id {contentCurrent, annotationsCurrent}. Non-pullable ids are withheld by omission from results. */
        post: operations["pullSkipGate"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/pull/transcripts/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** @description Get a pullable transcript's metadata (the owner as the caller may see them, visibility, server-computed content_hash, push contract version). The server resolves the owner per viewer; a caller always sees its own profile on its own transcripts. 404 (not 403) when not pullable. */
        get: operations["getPullTranscript"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/pull/transcripts/{id}/annotations": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** @description List a transcript's annotations as PullAnnotation rows (AnnotationSummary plus the author as the caller may see them, resolved by the server per viewer). The caller's own rows carry the caller's profile, so own-authored rows are excluded by comparing the author's profile id with the caller's account; an anonymous author is never the caller and is foreign-marked. */
        get: operations["getPullTranscriptAnnotations"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/pull/transcripts/{id}/content": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** @description Stream the transcript blob as served. Sends ETag: "<content_hash>"; a matching If-None-Match request yields 304 Not Modified. */
        get: operations["getPullTranscriptContent"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/pull/transcripts/{id}/publish-metadata": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** @description Get the publish metadata village stored for the transcript: the validated publish request, re-encoded, not a reconstruction. Only the transcript's owner, or an owner of a collective the transcript was submitted to (pending or approved), may read it. Every other caller gets 404, including one who can read the transcript, so the route never reveals more than the transcript does. It also answers 404 when the transcript's owner is anonymous to the caller (the public-owner rule decides), so it never exposes a hidden owner's repository, paths or commit authors. 404 also means village holds no stored metadata for the transcript (transcripts published before metadata was stored). 406 means the requested pull contract is below village's minimum. */
        get: operations["getPullTranscriptPublishMetadata"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/pulls/{owner}/{name}/{number}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** @description Read one pull request's prompt attachment. The digest is null until the attachment reaches preview or attached; viewer_is_author is true when the caller is the pull request author. Readers who may not see the attached transcripts receive 403. */
        get: operations["getPullRequestAttachment"];
        put?: never;
        post?: never;
        /** @description Detach the prompts from a pull request. Only the pull request author may detach. Deletes the comment, resets the check, and restores each transcript's previous visibility; an attachment already detached returns 409. */
        delete: operations["detachPullRequestAttachment"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/pulls/{owner}/{name}/{number}/confirm": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** @description Confirm a preview and post it. Only the pull request author may confirm; the attachment must be in preview, otherwise 409. A failed post to GitHub returns 502 and leaves the attachment in preview. */
        post: operations["confirmPullRequestAttachment"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/schema/version": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** @description Advertise the annotation schema version plus push and pull contract windows and the deployment-specific content-capability set. segmentedReadVersion and minSegmentedReadVersion are emitted together or omitted together; a lone member is invalid, and an absent or empty pair means 0.1.0 only. An empty string counts as absent; null and non-string members are invalid. Clients compare these opaque versions by exact token membership, never inferred ordering. contentCapabilities omitted or empty means none and null is invalid. Its items are opaque, forward-open revision strings: clients match exactly without SemVer or suffix parsing, ignore unknown tokens, and tolerate/deduplicate duplicates; server output contains only pinned known tokens, rejects duplicates, has no semantic order, and is serialized lexicographically. observed_model_v1 is required exactly when any root or nested assistant turn carries observedModel, not for session model alone. It guarantees assistant-only value validation before persistence with no invalid database or blob side effects and byte-exact accepted observedModel strings through storage, typed migration, rewrite, serving, and pull; JSON whitespace and key order are not guaranteed. */
        get: operations["getSchemaVersion"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/tags": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** @description List tags ordered by name, including tags with no transcripts. */
        get: operations["listTags"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/tags/popular": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** @description List tags with transcripts by descending usage. The limit defaults to 10 and has no cap. */
        get: operations["listPopularTags"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/transcript-groups/{groupId}/members": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** @description Page the authorized saved helper threads selected by an originating grouped list. The required opaque scope is replayed with current authorization and cannot widen the original route filters. */
        get: operations["listTranscriptGroupMembers"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/transcripts": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** @description List authorized transcripts using the existing global, recent, explore, profile, project, and search filters. view=grouped returns grouped list items; omitting view preserves the flat transcript array. The owner and org filters match only transcripts whose owner this viewer may see as a profile: a person shown to this viewer as anonymous never matches a username or an organization filter, so a filter cannot reveal who an anonymous owner is. */
        get: operations["listTranscripts"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/transcripts/publish": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** @description Publish exact transcript bytes with typed JSON metadata. Capability negotiation is deployment-specific and uses exact string membership, never SemVer ordering. A client with required capabilities missing from the destination MUST refuse before remote upload and MUST NOT strip evidence; dry-run negotiation is local only. A server advertising observed_model_v1 MUST validate assistant-only attribution and observedModel values before persistence or any side effect, and MUST preserve accepted observedModel string bytes through storage, migration, rewrite, and serving; JSON formatting is excluded. Assistant includes nested subagent output represented by role assistant. Creation returns 201 and replacement returns 200; both carry the complete authoritative receipt. */
        post: operations["publishTranscript"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/transcripts/publish/batch": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** @description A declared stub: batch publish has no behaviour, and every request with a valid session answers 501. This operation declares no request body and no success response. */
        post: operations["publishTranscriptBatch"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/transcripts/uploads": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** @description Start a publish that is sent in parts. The request announces the sizes of the two documents publishTranscript takes, metadata and transcript_file. The upload is the metadata document followed directly by the transcript document, and the answer gives the part size Village chose; send each part with putTranscriptUploadPart, then publish with completeTranscriptUpload. Capability negotiation is the same as for publishTranscript: a client with required capabilities missing from the destination MUST refuse before it starts the upload and MUST NOT strip evidence. An unfinished upload is not a transcript: no list, page, count or pull shows it. It expires 24 hours after it starts. A Village that has this operation never answers it with 404, 405 or 501, so a client that gets one of those is talking to an older Village and publishes with publishTranscript instead. */
        post: operations["startTranscriptUpload"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/transcripts/uploads/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        /** @description Drop an unfinished upload and the parts Village holds for it. Nothing is published, and a transcript that is already published does not change. */
        delete: operations["cancelTranscriptUpload"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/transcripts/uploads/{id}/complete": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** @description Publish the two documents of an upload whose parts all arrived. Village runs the publish over them with the same validation, receipt and refusals as publishTranscript; the way the bytes arrived changes nothing. The operation takes no request body. When the publish refuses the documents with 400, 409 or 422, nothing is published and the upload stays open: the client can send corrected parts of the same sizes and complete it again, or cancel the upload. An upload is gone once it is published, so a client that did not get the answer and repeats the call gets 404 and cannot tell from it whether the publish landed. It then sends the publish again from the start, which is safe: publishing the same session again replaces the same transcript and never makes a second one, keeps its visibility, and keeps its license when the request names none. */
        post: operations["completeTranscriptUpload"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/transcripts/uploads/{id}/parts/{number}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        /** @description Send one part of an upload as raw bytes. Part number holds the upload's bytes from offset (number - 1) * partBytes, partBytes long, and only the last part is shorter. Parts can arrive in any order. Sending a part again replaces it, so a client repeats a part whose answer it did not get. */
        put: operations["putTranscriptUploadPart"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/transcripts/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** @description Get transcript metadata and viewer-authorized relationship navigation. Navigation is read-only and is never stored in transcript content. Nonowner collective associations use the same narrow viewer-visible/contributor-discoverable projection as the dedicated collective read; omitted associations do not disclose hidden existence. Query failures are 500, never successful empty arrays. integrity is present only when the transcript is flagged, for any reader allowed to read the transcript, whatever its visibility; its presence is the flag. Its flagged_turns are zero-based positions in the top-level sessionDetail.turns array (never TurnDetail.index values, never earlierHistory or child sessions) of the content whose bare hash is transcript.content_hash. The header read's flaggedTurns use served main-partition positions after filtering instead. A reader highlights turns only when the content read's Village-Content-Hash header equals transcript.content_hash. An empty list means the flag stands with no turn flagged in the current copy. A clean, pending or failed check adds nothing. A transcript its publisher retracted answers 410 to its last audience, and 404 to every other viewer and to a retracted private transcript; the pull reads answer 404 in every such case. */
        get: operations["getTranscriptMetadata"];
        put?: never;
        post?: never;
        /** @description Delete an owned transcript and its stored content, and the transcripts of its subagent sessions with theirs. None of them can be read afterwards. A missing blob store also returns 503; Retry-After is present only for a session lookup failure. */
        delete: operations["deleteTranscript"];
        options?: never;
        head?: never;
        /** @description Update an owned transcript's metadata and governance axes. Every field is optional: omission preserves stored state; empty title, description, or tags clear those fields; license null requests clear; and a canonical license replaces. Explicit null for title, description, tags, or visibility is rejected, as are unknown fields and invalid or duplicate tags. Clearing an already granted Creative Commons license remains subject to the server's irrevocability rule. Only the owner may call this operation. A successful update returns the complete typed authoritative editable state, including the canonical transcript URL and positive update timestamp. Visibility accepts private and public; organization-scoped visibility remains deferred. */
        patch: operations["updateTranscript"];
        trace?: never;
    };
    "/api/v1/transcripts/{id}/annotations": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** @description List annotations on a visible transcript; inaccessible transcripts return 404. */
        get: operations["listTranscriptAnnotations"];
        put?: never;
        /** @description Create a manual entry annotation on a visible transcript. */
        post: operations["createTranscriptAnnotation"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/transcripts/{id}/attestations": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** @description List attestations for a visible transcript; inaccessible transcripts return 404. */
        get: operations["listTranscriptAttestations"];
        put?: never;
        /** @description Attest to a visible transcript as a verified organization member. A caller who is not a verified member of the organization, and a duplicate of an existing attestation, are both refused with 403. */
        post: operations["createTranscriptAttestation"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/transcripts/{id}/attestations/{attestationID}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        /** @description Delete the caller's attestation; also returns deleted when none matched. The transcript id is not checked. */
        delete: operations["deleteTranscriptAttestation"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/transcripts/{id}/collectives": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** @description List visible collectives that hold a transcript. The server returns an empty collectives array, not a refusal, when memberships are hidden by collective visibility or contributor opt-in policy. */
        get: operations["listTranscriptCollectives"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/transcripts/{id}/commits": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** @description List persisted commits on a visible transcript in payload order; inaccessible transcripts return 404. When the transcript's owner is anonymous to the caller, every commit's message, authorName and authorEmail are null. */
        get: operations["listTranscriptCommits"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/transcripts/{id}/content": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** @description Get the durable transcript content envelope. This response never includes authorized relationship navigation. When the transcript's owner is anonymous to this viewer, sessionDetail is served without its repository identity: project, workingDirectory, gitBranch, gitRemote and every childSessions[].project are absent. Text inside the conversation is content and is not covered. A transcript whose stored content an operator recorded as lost answers 410 after access is decided. */
        get: operations["getTranscriptContent"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/transcripts/{id}/header": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** @description Read bounded session metadata without turns or retained records. The header carries its revision and representation, optional stored-content hash, served-position integrity marks and retained-evidence availability. A mark's turn identity is omitted when the served row has no usable recorded index. The hash and marks are omitted for migrated or repository-withheld projections. Repository fields follow getTranscriptContent's withholding rule. Access, owner visibility and integrity are checked before conditional revalidation; denied viewers receive 404, stale revision or representation receives 409, and a temporary load refusal receives 503 with Retry-After. Successful headers require private revalidation with ETag; refusal responses are no-store. A transcript whose stored content an operator recorded as lost answers 410 after access is decided. */
        get: operations["getTranscriptHeader"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/transcripts/{id}/images/{ref}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** @description Read the file of one published image of a transcript. Access is the transcript's own and is decided first, on every request: a viewer who may not read the transcript receives the same 404 as for an image it does not have. The media type is the one in the transcript, image/png or image/jpeg, and no other is ever served. The file holds no descriptive data such as a place, a camera or an author. It is gone when the transcript is deleted. A ref that is not a lowercase 64-hex sha256 is 400. A temporary load refusal is 503 with Retry-After. Refusals are no-store. A transcript whose stored content an operator recorded as lost answers 410 after access is decided. */
        get: operations["getTranscriptImage"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/transcripts/{id}/pulls": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** @description List the pull requests whose prompt attachment includes this transcript, attached or detached, with each pull request's title and head branch. A requested, waiting, or preview attachment is never listed. An attachment on a private repository is listed only to the pull request author, a member of the collective the attachment belongs to, or, for an attached attachment, a reader of the repository; any other attachment on a private repository is omitted rather than refused, and so is one whose visibility check cannot complete. A caller who may not read the transcript receives 404, never 403, so the read does not reveal that the transcript exists. 429 means the private-repository visibility check is rate limited; retry later. A pull request the owner attached is shown even when the owner is anonymous to this viewer; attaching is the owner's own act. */
        get: operations["listTranscriptPullRequests"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/transcripts/{id}/segments": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * @description Read a transcript's segment directory, without turn content, using the shared whole-turn cut. V1 is unchanged; v=2 opts into the additive positioned protocol. The positioned protocol serves every legacy shape /content serves, preserving route and content identities separately; rows are cooked before cutting and carry their producer-assigned display numbers. Select main or a history section with partition and section. A directory at or below 10000 refs is unpaged; above it each response holds one page of at most 10000 refs with the true total. page is one-based, defaults to 1, is rejected with 400 when invalid, and a page beyond the end is 404 after access is decided. Revision and representation are optional echoes; a mismatch is 409. Access follows getTranscriptContent; a denied viewer receives 404. A temporary load refusal is 503 with Retry-After. A transcript whose stored content an operator recorded as lost answers 410 after access is decided.
         *
         *     Protocol generation selectors (omission is v=0):
         *     - v=0 -> 0.1.0
         *     - v=1 -> 0.1.0
         *     - v=2 -> 0.2.0
         */
        get: operations["getTranscriptSegments"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/transcripts/{id}/segments/locate": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** @description Locate a reference in the served main partition. The request carries the expected revision, representation and public content hash, but no location kind or partition selector. After access and hash verification, the first exact source, tool call or tool result member in served order wins. A denied viewer and a missing reference receive the same non-disclosing 404; the reference is never echoed. A stale revision or representation is 409, and a temporary load refusal is 503 with Retry-After. A transcript whose stored content an operator recorded as lost answers 410 after access is decided. */
        post: operations["locateTranscriptEntry"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/transcripts/{id}/segments/{index}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * @description Read one whole-turn segment by directory ordinal. V1 is unchanged; its firstTurn and lastTurn match the directory and each turn carries its truncated flag, pre-bound byteLength, and optional displayNumber computed by the producer with CookTranscriptRows over the whole stored partition (never over one segment's turns); when any turn in a segment carries displayNumber every turn in that segment carries one, and a consumer shows it as given. A v1 segment that cannot be served whole is refused with 409, never served short. v=2 opts into the additive positioned protocol. The positioned protocol carries the served rows, including each producer-assigned display number, with native records attached to rows in this segment. Legacy turns retain their served shape. Select main or a history section with partition and section. A non-numeric or negative index is 400, an index beyond the directory is 404, and a stale revision or representation is 409. Access and repository withholding follow getTranscriptContent; a denied viewer receives 404. A temporary load refusal is 503 with Retry-After. A transcript whose stored content an operator recorded as lost answers 410 after access is decided.
         *
         *     Protocol generation selectors (omission is v=0):
         *     - v=0 -> 0.1.0
         *     - v=1 -> 0.1.0
         *     - v=2 -> 0.2.0
         */
        get: operations["getTranscriptSegment"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/transcripts/{id}/share": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** @description Offer one owned transcript to one or more collectives. The response is the transcript's share list, while duplicate or refused collectives are skipped unless every requested collective is already live. */
        post: operations["shareTranscriptWithGroups"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/transcripts/{id}/share/{groupID}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        /** @description Withdraw one owned transcript from one collective and return a status receipt. */
        delete: operations["unshareTranscriptFromGroup"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/transcripts/{id}/window": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * @description Resolve a transcript window to a descriptor, never turn content. V1 requires an anchor and retains its existing shared resolver. The positioned protocol is opt-in with v=2, and omitting anchor selects the default window; otherwise the shared positioned resolver snaps the recorded identity to a user row. OpenAPI retains the shared required v1 anchor because one parameter cannot express version-conditional requiredness; the positioned route accepts omission. The contiguous segment run covers the window and the requested row when one exists. span is 1..10 assistant turns on each side, default 10. Select main or a history section with partition and section. Invalid anchor or span is 400; an unresolvable window is 404; a stale revision or representation is 409. Access follows getTranscriptContent; a denied viewer receives 404. A temporary load refusal is 503 with Retry-After. A transcript whose stored content an operator recorded as lost answers 410 after access is decided.
         *
         *     Protocol generation selectors (omission is v=0):
         *     - v=0 -> 0.1.0
         *     - v=1 -> 0.1.0
         *     - v=2 -> 0.2.0
         */
        get: operations["getTranscriptWindow"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/users/me/collectives/contributions": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** @description List collectives the authenticated caller has offered transcripts to, with approved and pending transcript counts and rejected and withdrawn attempt counts. */
        get: operations["listMyCollectiveContributions"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/users/me/collectives/{groupId}/submissions": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** @description List every transcript-collective pair the authenticated caller has offered to one collective, including pairs whose latest event was a withdrawal. A caller with no pair receives 404, matching no-such-collective. */
        get: operations["listMyCollectiveSubmissions"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/users/me/collectives/{groupId}/transcripts/{transcriptId}/events": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** @description List the full owner-only event history for one transcript and collective pair, oldest event first. The decided_by_actor field is an actor class, never a moderator user id. event_num identifies an attempt: pending may become approved/rejected/retracted/revoked at the same ordinal with immutable recorded_at and a newly recorded decided_at. An initially auto-approved attempt may have null decided_at. Terminal wire decision fields do not change; withdrawing/removing an approved contribution uses a new ordinal. Validate and reconcile with the canonical schema attempt helper, not a per-poll append log. */
        get: operations["listShareEventHistory"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/users/me/email": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        /** @description Set the caller's notification email address, replacing any earlier one, and email a verification token to it. The address is unverified until the token is confirmed, and Village emails invitations only to a verified address. The answer is the caller's own settings. 429 means too many verification emails were requested; 501 means this Village sends no email. */
        put: operations["setMyNotificationEmail"];
        post?: never;
        /** @description Remove the caller's notification email address. Village keeps no copy of it. The answer is the caller's own settings. */
        delete: operations["removeMyNotificationEmail"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/users/me/email/verify": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** @description Confirm the caller's notification email address with the token Village emailed to it. The token is bound to the caller's account and to that address, so it confirms nothing for anyone else. 400 means the token is wrong, expired, or for an address the caller has since replaced; the answer does not say which. The answer is the caller's own settings. */
        post: operations["verifyMyNotificationEmail"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/users/me/invitations": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** @description List the caller's own pending invitations that have not expired, each with the collective's summary and the inviting owner as the caller may see them. The summary is disclosed even for a collective visible only to its members. Another person's invitations are never listed. */
        get: operations["listMyInvitations"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/users/me/invitations/{invitationID}/accept": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** @description Accept one of the caller's pending invitations and join the collective as a member. Accepting is consent: the collective's owners may then see the caller's profile, while other members still see the caller as anonymous. Accepting when the caller is already a member who consented joins nothing new and answers 200. 404 means the caller holds no pending, unexpired invitation with this id, including one addressed to someone else. The operation takes no body; a later choice made at the moment of joining, such as how the caller is credited, would be an optional body. */
        post: operations["acceptMyInvitation"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/users/me/invitations/{invitationID}/decline": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** @description Decline one of the caller's pending invitations. The owners are not told: the invitation stays in their list unchanged until it expires, and inviting the caller again from the same collective before then notifies no one. 404 means the caller holds no pending, unexpired invitation with this id, including one addressed to someone else. */
        post: operations["declineMyInvitation"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/users/me/projects/{projectHash}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        /** @description Set the display name of the caller's project. The name is trimmed and must be non-empty and at most 255 bytes. */
        patch: operations["setMyProjectDisplayName"];
        trace?: never;
    };
    "/api/v1/users/me/projects/{projectHash}/display-name": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        /** @description Remove the caller's project display-name correction. A missing correction answers 404. */
        delete: operations["clearMyProjectDisplayName"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/users/me/prompt-requests": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** @description List the caller's attachments that are waiting for a transcript from the caller's machine, naming both the base and head remotes of each pull request so a client can match the repository it is about to push against either. */
        get: operations["listMyPromptRequests"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/users/me/settings": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** @description Read the caller's settings, including preview_before_attach, auto_attach_pull_requests, and profile discoverability (is_discoverable). auto_attach_pull_requests is off by default; when on, Village links the caller's transcripts that trace a pull request's commits when the pull request opens in a repository one of the caller's collectives links, and never changes who can read them. notification_email is the caller's own notification address with whether it is verified, or null; this is the only response that carries an email address, and only its owner receives it. email_invitations is on by default and decides whether Village emails the caller when a collective invites them, once the address is verified. is_discoverable controls whether the caller's profile is publicly discoverable. */
        get: operations["getMySettings"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        /** @description Patch the caller's settings, including profile discoverability (is_discoverable). Partial update: an absent field keeps the stored value, and is_discoverable must be non-null when present. The notification address is set, verified, and removed through its own operations under /api/v1/users/me/email, because setting it sends mail. */
        patch: operations["updateMySettings"];
        trace?: never;
    };
    "/api/v1/users/me/stats": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** @description Read totals over every transcript the caller published: transcripts, turns, recorded duration, tokens, and the distinct pull requests attached to those transcripts that the caller may read under the visibility rule of listTranscriptPullRequests (state attached; detached pull requests are not counted). The totals cover every transcript, not one page of a list. */
        get: operations["getMyStats"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/users/{username}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** @description Read a public profile. An unknown or undiscoverable user answers 404 unless the caller owns the hidden profile. */
        get: operations["getUserProfile"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/users/{username}/orgs": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** @description List the visible organizations of a discoverable user, or the caller's own hidden profile. Unknown and hidden users answer 404. */
        get: operations["listUserOrganizations"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/users/{username}/projects/{projectHash}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** @description Read a user's project and the transcripts and collectives visible to the caller. Unknown users, hidden users and unowned hashes share one 404. */
        get: operations["getUserProject"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/health": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** @description Liveness probe. Answers 200 whenever the process runs; migrations is absent when the migration registry could not be read. */
        get: operations["getHealth"];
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
        /**
         * Harness
         * @description AI coding tool or development environment
         * @example claude-code
         * @example opencode
         * @enum {string}
         */
        BestiaryHarness: Schema.Harness;
        FormDataOpenapiTranscriptPublishMultipartRequest: {
            /** @description PublishRequest JSON encoded with Content-Type application/json. */
            metadata: components["schemas"]["OpenapiAuthoritativeTranscriptPublishRequest"];
            /** @description Exact transcript bytes whose SHA3-256 digest equals metadata.contentHash. */
            transcript_file: components["schemas"]["MultipartFileHeader"];
        };
        /** Format: binary */
        MultipartFileHeader: string;
        OpenapiAuthoritativeTranscriptPublishRequest: {
            client?: components["schemas"]["SchemaAuthoritativeClientInfo"];
            contentHash: components["schemas"]["SchemaTranscriptContentHash"];
            diagnostics?: components["schemas"]["SchemaAuthoritativeDiagnosticsInfo"];
            entries?: components["schemas"]["SchemaAuthoritativeSessionEntry"][];
            git?: components["schemas"]["SchemaAuthoritativeGitContext"];
            identity?: components["schemas"]["SchemaAuthoritativeSessionIdentity"];
            license?: components["schemas"]["SchemaLicense"];
            model: components["schemas"]["SchemaAuthoritativeModelInfo"];
            project?: components["schemas"]["SchemaAuthoritativeProjectContext"];
            quality?: components["schemas"]["SchemaAuthoritativeQualityMetrics"];
            source?: components["schemas"]["SchemaAuthoritativeSourceInfo"];
            stats?: components["schemas"]["SchemaAuthoritativeSessionStats"];
            subagents?: components["schemas"]["SchemaAuthoritativeSubagentRef"][];
            timestamp?: components["schemas"]["SchemaAuthoritativeTimestampInfo"];
            visibilityIntent?: components["schemas"]["SchemaVisibilityIntent"];
        };
        OpenapiTranscriptUpdateErrorResponse: {
            error: string;
        };
        /** @description An OpenAPI 3.1 document: the frozen Village API document the server pins. Only its envelope is described here; the document itself is the contract for its members. */
        OpenapiVillageAPIDocument: {
            info: {
                [key: string]: unknown;
            };
            openapi: string;
            paths: {
                [key: string]: unknown;
            };
        };
        /** @enum {string} */
        OpenapiVillageGroupedView: "grouped";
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
        SchemaAnnotationEntryTarget: Schema.AnnotationEntryTarget;
        SchemaAnnotationManifestResponse: Schema.AnnotationManifestResponse;
        SchemaAnnotationPushItem: Schema.AnnotationPushItem;
        SchemaAnnotationPushRequest: Schema.AnnotationPushRequest;
        SchemaAnnotationPushResponse: Schema.AnnotationPushResponse;
        SchemaAnnotationPushResult: Schema.AnnotationPushResult;
        /**
         * Annotation Push Status
         * @description Per-item annotation push outcome
         * @example created
         * @example updated
         * @example skipped
         * @example error
         * @enum {string}
         */
        SchemaAnnotationPushStatus: Schema.AnnotationPushStatus;
        SchemaAnnotationSummary: Schema.AnnotationSummary;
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
         * Association ID
         * @description Opaque durable Peasant identifier for one session-to-commit association
         * @example assoc-20260726:session-a:commit-1
         */
        SchemaAssociationID: Schema.AssociationID;
        SchemaAuthoritativeClientInfo: Schema.AuthoritativeClientInfo;
        SchemaAuthoritativeCommitInfo: Schema.AuthoritativeCommitInfo;
        SchemaAuthoritativeDiagnosticEntry: Schema.AuthoritativeDiagnosticEntry;
        SchemaAuthoritativeDiagnosticsInfo: Schema.AuthoritativeDiagnosticsInfo;
        SchemaAuthoritativeGitContext: Schema.AuthoritativeGitContext;
        SchemaAuthoritativeModelInfo: Schema.AuthoritativeModelInfo;
        SchemaAuthoritativeProjectContext: Schema.AuthoritativeProjectContext;
        SchemaAuthoritativePublishRequest: Schema.AuthoritativePublishRequest;
        SchemaAuthoritativePublishResponse: Schema.AuthoritativePublishResponse;
        SchemaAuthoritativeQualityMetrics: Schema.AuthoritativeQualityMetrics;
        SchemaAuthoritativeSessionEntry: Schema.AuthoritativeSessionEntry;
        SchemaAuthoritativeSessionIdentity: Schema.AuthoritativeSessionIdentity;
        SchemaAuthoritativeSessionStats: Schema.AuthoritativeSessionStats;
        SchemaAuthoritativeSourceInfo: Schema.AuthoritativeSourceInfo;
        SchemaAuthoritativeSubagentRef: Schema.AuthoritativeSubagentRef;
        SchemaAuthoritativeTimestampInfo: Schema.AuthoritativeTimestampInfo;
        SchemaChildSessionRef: Schema.ChildSessionRef;
        SchemaCommandInvocation: Schema.CommandInvocation;
        /**
         * Content Kind
         * @description Payload kind carried by a transcript content envelope
         * @example session_detail
         * @enum {string}
         */
        SchemaContentKind: Schema.ContentKind;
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
        SchemaConversationTurnSpan: Schema.ConversationTurnSpan;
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
        SchemaDiagnosticEntry: Schema.DiagnosticEntry;
        /**
         * Digest Item Kind
         * @description Kind of one item in the prompt digest chain: a session boundary, a human prompt, a skill invocation marker, or a commit anchor
         * @example session
         * @example prompt
         * @example skill
         * @example commit
         * @enum {string}
         */
        SchemaDigestItemKind: Schema.DigestItemKind;
        SchemaEarlierHistorySection: Schema.EarlierHistorySection;
        /**
         * Earlier History State
         * @description Closed session graph value
         * @example uncertain_migrated
         * @example uncertain_unresolved
         * @enum {string}
         */
        SchemaEarlierHistoryState: Schema.EarlierHistoryState;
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
        SchemaExchangeCodeRequest: Schema.ExchangeCodeRequest;
        SchemaExchangeCodeResponse: Schema.ExchangeCodeResponse;
        SchemaHelperContextSummary: Schema.HelperContextSummary;
        SchemaHelperGroupSummary: Schema.HelperGroupSummary;
        /**
         * Host Slug
         * @description Sanitized, filesystem-safe identifier derived from git remote; contains only [a-zA-Z0-9._<>-]
         * @example github.com--user--repo
         * @example local--home-user-projects-myapp
         */
        SchemaHostSlug: Schema.HostSlug;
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
        SchemaInterpretationDiagnostics: Schema.InterpretationDiagnostics;
        SchemaLegacyPullAnnotation: Schema.LegacyPullAnnotation;
        SchemaLegacyPullListResponse: Schema.LegacyPullListResponse;
        SchemaLegacyPullTranscriptInfo: Schema.LegacyPullTranscriptInfo;
        /**
         * License
         * @description Content license for a published transcript
         * @example CC0-1.0
         * @enum {string}
         */
        SchemaLicense: Schema.License;
        /**
         * Model ID
         * @description Model identifier (e.g. 'claude-opus-4-6', 'gemini-2.0-flash')
         * @example claude-opus-4-6
         * @example gemini-2.0-flash
         * @example codex-mini-latest
         */
        SchemaModelID: Schema.ModelID;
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
        SchemaOwnerTranscriptUpdateRequest: Schema.OwnerTranscriptUpdateRequest;
        SchemaOwnerTranscriptUpdateResponse: Schema.OwnerTranscriptUpdateResponse;
        /** @description Omitted preserves, null requests clear, and a canonical license replaces */
        SchemaOwnerUpdateLicenseIntent: Schema.OwnerUpdateLicenseIntent;
        /**
         * Page Size
         * @description Closed page size set for local list reads: 25, 50, or 100. The value is a number on the wire; an omitted maximum maps to 25 before validation.
         * @example 25
         * @example 50
         * @example 100
         * @enum {integer}
         */
        SchemaPageSize: Schema.PageSize;
        SchemaPositionedDirectory: Schema.PositionedDirectory;
        SchemaPositionedSegment: Schema.PositionedSegment;
        SchemaPositionedSegmentRef: Schema.PositionedSegmentRef;
        SchemaPositionedWindow: Schema.PositionedWindow;
        /**
         * Project Hash
         * @description SHA-256 hex digest of the project's origin URL or local path
         * @example a1b2c3d4e5f6a1b2c3d4e5f6a1b2c3d4e5f6a1b2c3d4e5f6a1b2c3d4e5f6a1b2
         */
        SchemaProjectHash: Schema.ProjectHash;
        SchemaPromptDigest: Schema.PromptDigest;
        SchemaPromptDigestHeader: Schema.PromptDigestHeader;
        SchemaPromptDigestItem: Schema.PromptDigestItem;
        SchemaPromptDigestSkill: Schema.PromptDigestSkill;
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
        SchemaPublishAppliedState: Schema.PublishAppliedState;
        SchemaPublishNormalizedValues: Schema.PublishNormalizedValues;
        /**
         * Publish Request Fingerprint
         * @description SHA3-256 digest of the canonical domain-separated publish operation
         */
        SchemaPublishRequestFingerprint: Schema.PublishRequestFingerprint;
        SchemaPublishedAssociation: Schema.PublishedAssociation;
        SchemaPullAnnotation: Schema.PullAnnotation;
        SchemaPullListResponse: Schema.PullListResponse;
        SchemaPullSkipGateItem: Schema.PullSkipGateItem;
        SchemaPullSkipGateRequest: Schema.PullSkipGateRequest;
        SchemaPullSkipGateResponse: Schema.PullSkipGateResponse;
        SchemaPullSkipGateResult: Schema.PullSkipGateResult;
        SchemaPullTranscriptInfo: Schema.PullTranscriptInfo;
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
        /**
         * Role
         * @description Sender role of a message turn
         * @example user
         * @example assistant
         * @enum {string}
         */
        SchemaRole: Schema.Role;
        SchemaSchemaVersionResponse: Schema.SchemaVersionResponse;
        SchemaSessionDetailPayload: Schema.SessionDetailPayload;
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
        /**
         * Source Entry Reference
         * Format: public-ref-utf8-96-bytes
         */
        SchemaSourceEntryRef: Schema.SourceEntryRef;
        /**
         * Source Format
         * @description Transcript file format
         * @example jsonl
         * @example json
         * @enum {string}
         */
        SchemaSourceFormat: Schema.SourceFormat;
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
        SchemaTranscriptContent: Schema.TranscriptContent;
        /**
         * Transcript Content Hash
         * @description SHA3-256 digest of the exact transcript file bytes
         */
        SchemaTranscriptContentHash: Schema.TranscriptContentHash;
        SchemaTranscriptContentHeader: Schema.TranscriptContentHeader;
        SchemaTranscriptEntryLocateRequest: Schema.TranscriptEntryLocateRequest;
        SchemaTranscriptEntryMatch: Schema.TranscriptEntryMatch;
        /**
         * Transcript Entry Reference Kind
         * @description Closed session graph value
         * @example source
         * @example tool_call
         * @example tool_result
         * @enum {string}
         */
        SchemaTranscriptEntryReferenceKind: Schema.TranscriptEntryReferenceKind;
        SchemaTranscriptFlaggedTurn: Schema.TranscriptFlaggedTurn;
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
        /**
         * Transcript Retained State
         * @description Closed session graph value
         * @example absent
         * @example deferred
         * @enum {string}
         */
        SchemaTranscriptRetainedState: Schema.TranscriptRetainedState;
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
        SchemaTranscriptSessionHeader: Schema.TranscriptSessionHeader;
        SchemaTranscriptTurn: Schema.TranscriptTurn;
        /**
         * TranscriptUpdateVisibility
         * @description Visibility values accepted by the owner transcript update operation. Organization-scoped visibility is deferred and is deliberately not offered here.
         * @example public
         * @example private
         * @enum {string}
         */
        SchemaTranscriptUpdateVisibility: Schema.TranscriptUpdateVisibility;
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
        SchemaTurnOutlineSubagentStub: Schema.TurnOutlineSubagentStub;
        /**
         * Turn Part Type
         * @description Kind of one ordered turn content part: text or image
         * @example text
         * @example image
         * @enum {string}
         */
        SchemaTurnPartType: Schema.TurnPartType;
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
        SchemaVillageAPIKey: Schema.VillageAPIKey;
        /**
         * Village Assignable Group Role
         * @description Collective roles an owner may assign through the member role endpoint
         * @example contributor
         * @example member
         * @enum {string}
         */
        SchemaVillageAssignableCollectiveRole: Schema.VillageAssignableCollectiveRole;
        /**
         * Village Attestation Type
         * @description Usage attestation type
         * @example used_in_training
         * @example referenced
         * @example evaluated
         * @example deployed
         * @enum {string}
         */
        SchemaVillageAttestationType: Schema.VillageAttestationType;
        SchemaVillageAvailableRepositoriesResponse: Schema.VillageAvailableRepositoriesResponse;
        SchemaVillageAvailableRepository: Schema.VillageAvailableRepository;
        SchemaVillageBatchReviewRequest: Schema.VillageBatchReviewRequest;
        SchemaVillageBatchReviewResponse: Schema.VillageBatchReviewResponse;
        SchemaVillageBatchShareEntry: Schema.VillageBatchShareEntry;
        SchemaVillageBatchShareRequest: Schema.VillageBatchShareRequest;
        SchemaVillageBatchShareResponse: Schema.VillageBatchShareResponse;
        SchemaVillageBatchShareSelectionRequest: Schema.VillageBatchShareSelectionRequest;
        SchemaVillageCollective: Schema.VillageCollective;
        /**
         * Village Group Acceptance Mode
         * @description How a collective accepts new members and contributions
         * @example open
         * @example verified_only
         * @example curated
         * @enum {string}
         */
        SchemaVillageCollectiveAcceptanceMode: Schema.VillageCollectiveAcceptanceMode;
        SchemaVillageCollectiveContributor: Schema.VillageCollectiveContributor;
        /**
         * Village Group Data Access
         * @description Who may read a collective's pooled transcript data
         * @example members_only
         * @example contributors
         * @example public
         * @enum {string}
         */
        SchemaVillageCollectiveDataAccess: Schema.VillageCollectiveDataAccess;
        SchemaVillageCollectiveDetailRecord: Schema.VillageCollectiveDetailRecord;
        SchemaVillageCollectiveDetailResponse: Schema.VillageCollectiveDetailResponse;
        SchemaVillageCollectiveInvitation: Schema.VillageCollectiveInvitation;
        SchemaVillageCollectiveInvitationRequest: Schema.VillageCollectiveInvitationRequest;
        SchemaVillageCollectiveInvitationSent: Schema.VillageCollectiveInvitationSent;
        SchemaVillageCollectiveInvitationsSentResponse: Schema.VillageCollectiveInvitationsSentResponse;
        SchemaVillageCollectiveMember: Schema.VillageCollectiveMember;
        SchemaVillageCollectiveMemberRoleRequest: Schema.VillageCollectiveMemberRoleRequest;
        SchemaVillageCollectiveModelBreakdown: Schema.VillageCollectiveModelBreakdown;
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
        SchemaVillageCollectiveSearchResponse: Schema.VillageCollectiveSearchResponse;
        SchemaVillageCollectiveSearchResult: Schema.VillageCollectiveSearchResult;
        SchemaVillageCollectiveStatusRoleResponse: Schema.VillageCollectiveStatusRoleResponse;
        SchemaVillageCollectiveSubmission: Schema.VillageCollectiveSubmission;
        SchemaVillageCollectiveTranscript: Schema.VillageCollectiveTranscript;
        SchemaVillageCollectiveTranscriptStats: Schema.VillageCollectiveTranscriptStats;
        /**
         * Village Group Viewer Role
         * @description The caller's role in a collective, or an empty string when the caller has none
         * @example
         * @example owner
         * @example member
         * @example contributor
         * @example pending
         * @enum {string}
         */
        SchemaVillageCollectiveViewerRole: Schema.VillageCollectiveViewerRole;
        SchemaVillageCollectiveWeek: Schema.VillageCollectiveWeek;
        SchemaVillageContributableResponse: Schema.VillageContributableResponse;
        SchemaVillageContributableTranscript: Schema.VillageContributableTranscript;
        /**
         * Village Contributable View
         * @description The view of the contributable operation. Omission keeps the flat response; grouped, paged and snapshot select the other envelopes. Any other value is refused with a 400 that names the accepted values.
         * @example grouped
         * @example paged
         * @example snapshot
         * @enum {string}
         */
        SchemaVillageContributableView: Schema.VillageContributableView;
        SchemaVillageContributedCollective: Schema.VillageContributedCollective;
        SchemaVillageContributedCollectivesResponse: Schema.VillageContributedCollectivesResponse;
        /**
         * Village Contribution Error Code
         * @description Machine-readable reason a contribution request was refused
         * @example moved
         * @example missing
         * @example private_unapproved
         * @example conflict
         * @example policy
         * @example membership
         * @example stale_selection
         * @example snapshot_timeout
         * @example snapshot_busy
         * @example snapshot_too_large
         * @enum {string}
         */
        SchemaVillageContributionErrorCode: Schema.VillageContributionErrorCode;
        SchemaVillageContributionErrorDetail: Schema.VillageContributionErrorDetail;
        SchemaVillageContributionErrorResponse: Schema.VillageContributionErrorResponse;
        SchemaVillageContributionFamilyMember: Schema.VillageContributionFamilyMember;
        SchemaVillageContributionPageItem: Schema.VillageContributionPageItem;
        SchemaVillageContributionPageResponse: Schema.VillageContributionPageResponse;
        SchemaVillageContributionProjectPage: Schema.VillageContributionProjectPage;
        SchemaVillageContributionProjectSummary: Schema.VillageContributionProjectSummary;
        SchemaVillageContributionProviderFacet: Schema.VillageContributionProviderFacet;
        SchemaVillageContributionSnapshotRecord: Schema.VillageContributionSnapshotRecord;
        /** @description The compact record of every session in the matching families of one project, in one document. The document is limited to 8 MiB (8388608 bytes) of response body and there is no record-count cap. A snapshot that would exceed the limit is refused whole with a 413 whose code is snapshot_too_large, and nothing partial is returned; narrow the search with q or provider and read the snapshot again. The limit is a contract constant, so no limit parameter or field exists. */
        SchemaVillageContributionSnapshotResponse: Schema.VillageContributionSnapshotResponse;
        /**
         * Village Contribution Status
         * @description Status assigned when a new collective contribution is opened
         * @example approved
         * @example pending
         * @enum {string}
         */
        SchemaVillageContributionStatus: Schema.VillageContributionStatus;
        SchemaVillageCreateAPIKeyRequest: Schema.VillageCreateAPIKeyRequest;
        SchemaVillageCreateAttestationRequest: Schema.VillageCreateAttestationRequest;
        SchemaVillageCreateCollectiveRequest: Schema.VillageCreateCollectiveRequest;
        SchemaVillageCreatedAPIKey: Schema.VillageCreatedAPIKey;
        /**
         * @deprecated
         * @description Released groupId envelope for GET /api/v1/groups/{id}/contributable during the alias window. Use VillageGroupedContributableResponse on /api/v1/collectives/{id}/contributable.
         */
        SchemaVillageDeprecatedGroupedContributableResponse: Schema.VillageDeprecatedGroupedContributableResponse;
        SchemaVillageDiscoverabilityRequest: Schema.VillageDiscoverabilityRequest;
        SchemaVillageEnrichedTranscriptShare: Schema.VillageEnrichedTranscriptShare;
        SchemaVillageErrorResponse: Schema.VillageErrorResponse;
        /**
         * GitHub Webhook Payload
         * @description GitHub event payload forwarded verbatim; validated by the X-Hub-Signature-256 HMAC over the raw body, never by shape
         */
        SchemaVillageGitHubWebhookPayload: Schema.VillageGitHubWebhookPayload;
        SchemaVillageGroupedCollectiveDetailResponse: Schema.VillageGroupedCollectiveDetailResponse;
        SchemaVillageGroupedContributableResponse: Schema.VillageGroupedContributableResponse;
        SchemaVillageHealthResponse: Schema.VillageHealthResponse;
        SchemaVillageHelperMembersPayload: Schema.VillageHelperMembersPayload;
        SchemaVillageInvitedCollective: Schema.VillageInvitedCollective;
        SchemaVillageLinkRepositoryRequest: Schema.VillageLinkRepositoryRequest;
        SchemaVillageLinkedRepositoriesResponse: Schema.VillageLinkedRepositoriesResponse;
        SchemaVillageLinkedRepository: Schema.VillageLinkedRepository;
        SchemaVillageListTranscriptAttestation: Schema.VillageListTranscriptAttestation;
        SchemaVillageListUserOrganization: Schema.VillageListUserOrganization;
        SchemaVillageManualAnnotationRequest: Schema.VillageManualAnnotationRequest;
        SchemaVillageMetadataUserOrganization: Schema.VillageMetadataUserOrganization;
        SchemaVillageMyInvitationsResponse: Schema.VillageMyInvitationsResponse;
        SchemaVillageNotificationEmail: Schema.VillageNotificationEmail;
        SchemaVillageOrganizationCollective: Schema.VillageOrganizationCollective;
        SchemaVillageOrganizationCollectivesResponse: Schema.VillageOrganizationCollectivesResponse;
        SchemaVillageOrganizationSearchResponse: Schema.VillageOrganizationSearchResponse;
        SchemaVillageOrganizationSearchResult: Schema.VillageOrganizationSearchResult;
        SchemaVillageOrganizationVisibilityRequest: Schema.VillageOrganizationVisibilityRequest;
        SchemaVillageOrganizationVisibilityResponse: Schema.VillageOrganizationVisibilityResponse;
        SchemaVillagePendingShare: Schema.VillagePendingShare;
        SchemaVillageProjectCollective: Schema.VillageProjectCollective;
        SchemaVillageProjectDisplayNameRequest: Schema.VillageProjectDisplayNameRequest;
        /**
         * Village Project Name Source
         * @description Which source tier produced a resolved project display name
         * @example override
         * @example consented
         * @example remote
         * @example path
         * @example privacy
         * @enum {string}
         */
        SchemaVillageProjectNameSource: Schema.VillageProjectNameSource;
        SchemaVillagePromptRequest: Schema.VillagePromptRequest;
        SchemaVillagePromptRequestsResponse: Schema.VillagePromptRequestsResponse;
        /**
         * Village Prompts Check Mode
         * @description Check-run conclusion policy for a collective's linked repositories when no prompts are attached
         * @example informational
         * @example required
         * @enum {string}
         */
        SchemaVillagePromptsCheckMode: Schema.VillagePromptsCheckMode;
        SchemaVillagePublicCollective: Schema.VillagePublicCollective;
        /**
         * Village Public Owner
         * @description A person as another viewer sees them. The server resolves anonymity per viewer; consumers render what they receive and never re-derive the rule. profile carries id, username, display_name, and avatar_url; anonymous carries only its kind, with no id. Readers treat an unknown kind as anonymous.
         */
        SchemaVillagePublicOwner: Schema.VillagePublicOwner;
        SchemaVillagePullRequestAttachedTranscript: Schema.VillagePullRequestAttachedTranscript;
        SchemaVillagePullRequestAttachment: Schema.VillagePullRequestAttachment;
        SchemaVillagePullRequestAttachmentResponse: Schema.VillagePullRequestAttachmentResponse;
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
        SchemaVillagePullRequestRef: Schema.VillagePullRequestRef;
        SchemaVillagePullRequestsSummary: Schema.VillagePullRequestsSummary;
        SchemaVillageRemoveCollectiveMemberResponse: Schema.VillageRemoveCollectiveMemberResponse;
        SchemaVillageRepositoryCommit: Schema.VillageRepositoryCommit;
        SchemaVillageRepositoryCommitsResponse: Schema.VillageRepositoryCommitsResponse;
        SchemaVillageResolvedProject: Schema.VillageResolvedProject;
        /**
         * Village Review Decision
         * @description Decision applied by a collective owner to pending submissions
         * @example approved
         * @example rejected
         * @enum {string}
         */
        SchemaVillageReviewDecision: Schema.VillageReviewDecision;
        SchemaVillageReviewShareRequest: Schema.VillageReviewShareRequest;
        SchemaVillageReviewShareResponse: Schema.VillageReviewShareResponse;
        SchemaVillageSessionListItem: Schema.VillageSessionListItem;
        SchemaVillageSessionListPayload: Schema.VillageSessionListPayload;
        SchemaVillageSessionRow: Schema.VillageSessionRow;
        SchemaVillageSetNotificationEmailRequest: Schema.VillageSetNotificationEmailRequest;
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
        SchemaVillageShareTranscriptRequest: Schema.VillageShareTranscriptRequest;
        SchemaVillageStatusResponse: Schema.VillageStatusResponse;
        SchemaVillageTag: Schema.VillageTag;
        SchemaVillageTagUsage: Schema.VillageTagUsage;
        SchemaVillageTranscript: Schema.VillageTranscript;
        SchemaVillageTranscriptAnnotationsResponse: Schema.VillageTranscriptAnnotationsResponse;
        SchemaVillageTranscriptAttestation: Schema.VillageTranscriptAttestation;
        SchemaVillageTranscriptCollective: Schema.VillageTranscriptCollective;
        SchemaVillageTranscriptCollectivesResponse: Schema.VillageTranscriptCollectivesResponse;
        SchemaVillageTranscriptCommit: Schema.VillageTranscriptCommit;
        SchemaVillageTranscriptCommitsResponse: Schema.VillageTranscriptCommitsResponse;
        /**
         * Village Transcript Deletion Policy
         * @description Whether leaving a collective retracts contributed transcripts by default
         * @example user_choice
         * @example mandatory
         * @enum {string}
         */
        SchemaVillageTranscriptDeletionPolicy: Schema.VillageTranscriptDeletionPolicy;
        SchemaVillageTranscriptIntegrity: Schema.VillageTranscriptIntegrity;
        SchemaVillageTranscriptListResponse: Schema.VillageTranscriptListResponse;
        SchemaVillageTranscriptListRow: Schema.VillageTranscriptListRow;
        SchemaVillageTranscriptMetadataResponse: Schema.VillageTranscriptMetadataResponse;
        SchemaVillageTranscriptPullRequest: Schema.VillageTranscriptPullRequest;
        SchemaVillageTranscriptPullRequestsResponse: Schema.VillageTranscriptPullRequestsResponse;
        SchemaVillageTranscriptShare: Schema.VillageTranscriptShare;
        SchemaVillageTranscriptUpload: Schema.VillageTranscriptUpload;
        SchemaVillageTranscriptUploadRequest: Schema.VillageTranscriptUploadRequest;
        /**
         * Village Transcript Visibility
         * @description Village transcript visibility as stored and served by web routes
         * @example private
         * @example shared
         * @example public
         * @enum {string}
         */
        SchemaVillageTranscriptVisibility: Schema.VillageTranscriptVisibility;
        /**
         * Village UUID
         * Format: uuid
         * @description Village-side canonical lowercase UUID identifier
         * @example 123e4567-e89b-12d3-a456-426614174000
         */
        SchemaVillageUUID: Schema.VillageUUID;
        SchemaVillageUpdateCollectiveRequest: Schema.VillageUpdateCollectiveRequest;
        SchemaVillageUpdateUserSettingsRequest: Schema.VillageUpdateUserSettingsRequest;
        SchemaVillageUser: Schema.VillageUser;
        SchemaVillageUserCollective: Schema.VillageUserCollective;
        SchemaVillageUserCollectiveShare: Schema.VillageUserCollectiveShare;
        SchemaVillageUserProjectResponse: Schema.VillageUserProjectResponse;
        SchemaVillageUserSettings: Schema.VillageUserSettings;
        SchemaVillageUserStats: Schema.VillageUserStats;
        SchemaVillageUsernameRequest: Schema.VillageUsernameRequest;
        SchemaVillageVerifyNotificationEmailRequest: Schema.VillageVerifyNotificationEmailRequest;
        SchemaVillageVisibleCollective: Schema.VillageVisibleCollective;
        /**
         * Visibility
         * @description Access control level for a published transcript
         * @example public
         * @example private
         * @enum {string}
         */
        SchemaVisibility: Schema.Visibility;
        /**
         * Visibility Intent
         * @description Optional desired final access for legacy compatibility; content replacement remains private and widening occurs separately
         * @example private
         * @example public
         * @enum {string}
         */
        SchemaVisibilityIntent: Schema.VisibilityIntent;
        /**
         * Visibility
         * @description Access control level for a published transcript
         * @example public
         * @example private
         * @enum {string}
         */
        Visibility: Schema.Visibility;
    };
    responses: never;
    parameters: never;
    requestBodies: never;
    headers: never;
    pathItems: never;
}
export type $defs = Record<string, never>;
export interface operations {
    pushAnnotations: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": components["schemas"]["SchemaAnnotationPushRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaAnnotationPushResponse"];
                };
            };
        };
    };
    getAnnotationManifest: {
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
                    "application/json": components["schemas"]["SchemaAnnotationManifestResponse"];
                };
            };
        };
    };
    listMyAPIKeys: {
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
                    "application/json": components["schemas"]["SchemaVillageAPIKey"][];
                };
            };
            /** @description Unauthorized. The request carries no valid session or API key. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Service Unavailable. The account behind the session could not be read; retry after the Retry-After delay. */
            503: {
                headers: {
                    /** @description Seconds to wait before retrying the account lookup behind the session. */
                    "Retry-After": number;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
        };
    };
    createMyAPIKey: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": components["schemas"]["SchemaVillageCreateAPIKeyRequest"];
            };
        };
        responses: {
            /** @description Created */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageCreatedAPIKey"];
                };
            };
            /** @description Unauthorized. The request carries no valid session or API key. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Service Unavailable. The account behind the session could not be read; retry after the Retry-After delay. */
            503: {
                headers: {
                    /** @description Seconds to wait before retrying the account lookup behind the session. */
                    "Retry-After": number;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
        };
    };
    revokeMyAPIKey: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: components["schemas"]["SchemaVillageUUID"];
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
                    "application/json": components["schemas"]["SchemaVillageStatusResponse"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Unauthorized. The request carries no valid session or API key. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Service Unavailable. The account behind the session could not be read; retry after the Retry-After delay. */
            503: {
                headers: {
                    /** @description Seconds to wait before retrying the account lookup behind the session. */
                    "Retry-After": number;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
        };
    };
    cliExchangeCode: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["SchemaExchangeCodeRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    /** @description Requests one client may make in the current window. */
                    "X-RateLimit-Limit": number;
                    /** @description Requests the client has left in the current window. */
                    "X-RateLimit-Remaining": number;
                    /** @description Unix time, in seconds, at which the current window ends. */
                    "X-RateLimit-Reset": number;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaExchangeCodeResponse"];
                };
            };
            /** @description Bad Request. The body is missing or does not decode as the request, or code or state is empty. */
            400: {
                headers: {
                    /** @description Requests one client may make in the current window. */
                    "X-RateLimit-Limit": number;
                    /** @description Requests the client has left in the current window. */
                    "X-RateLimit-Remaining": number;
                    /** @description Unix time, in seconds, at which the current window ends. */
                    "X-RateLimit-Reset": number;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Unauthorized. No unexchanged code issued within the last five minutes matches this code and state. */
            401: {
                headers: {
                    /** @description Requests one client may make in the current window. */
                    "X-RateLimit-Limit": number;
                    /** @description Requests the client has left in the current window. */
                    "X-RateLimit-Remaining": number;
                    /** @description Unix time, in seconds, at which the current window ends. */
                    "X-RateLimit-Reset": number;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Too Many Requests. The client made more requests in the current window than the limiter allows. The body is the plain text Too Many Requests. */
            429: {
                headers: {
                    /** @description Seconds to wait before the window allows another request. */
                    "Retry-After": number;
                    /** @description nosniff: the plain-text refusal must not be read as another media type. The limiter writes its refusal with Go's http.Error, which always sets it. */
                    "X-Content-Type-Options": string;
                    /** @description Requests one client may make in the current window. */
                    "X-RateLimit-Limit": number;
                    /** @description Requests the client has left in the current window. */
                    "X-RateLimit-Remaining": number;
                    /** @description Unix time, in seconds, at which the current window ends. */
                    "X-RateLimit-Reset": number;
                    [name: string]: unknown;
                };
                content: {
                    "text/plain": string;
                };
            };
            /** @description Internal Server Error. The API key could not be generated or stored. */
            500: {
                headers: {
                    /** @description Requests one client may make in the current window. */
                    "X-RateLimit-Limit": number;
                    /** @description Requests the client has left in the current window. */
                    "X-RateLimit-Remaining": number;
                    /** @description Unix time, in seconds, at which the current window ends. */
                    "X-RateLimit-Reset": number;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
        };
    };
    cliLogin: {
        parameters: {
            query: {
                /** @description Local callback server port */
                port: number;
                /** @description OAuth state parameter for CSRF protection */
                state: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Redirect to GitHub with an OAuth state cookie. */
            307: {
                headers: {
                    /** @description Redirect destination. */
                    Location: string;
                    /** @description oauth_state cookie with Path=/, Max-Age=300, HttpOnly and SameSite=Lax; Secure when the server base URL is HTTPS. */
                    "Set-Cookie": string;
                    /** @description Requests one client may make in the current window. */
                    "X-RateLimit-Limit": number;
                    /** @description Requests the client has left in the current window. */
                    "X-RateLimit-Remaining": number;
                    /** @description Unix time, in seconds, at which the current window ends. */
                    "X-RateLimit-Reset": number;
                    [name: string]: unknown;
                };
                content: {
                    "text/html": string;
                };
            };
            /** @description Bad Request. Sent as an HTML page (text/html) when the first recognised media type in Accept is text/html or application/xhtml+xml; otherwise, including with no Accept or *\/*, as a VillageErrorResponse (application/json). The status is the same both ways. */
            400: {
                headers: {
                    /** @description Present only on the text/html variant: a restrictive policy that denies everything by default and allows only the page's styles and web fonts, so the page runs no script, cannot be framed and submits no form. Absent on the application/json variant. */
                    "Content-Security-Policy"?: string;
                    /** @description Present only on the text/html variant, with the value nosniff. Absent on the application/json variant. */
                    "X-Content-Type-Options"?: string;
                    /** @description Requests one client may make in the current window. */
                    "X-RateLimit-Limit": number;
                    /** @description Requests the client has left in the current window. */
                    "X-RateLimit-Remaining": number;
                    /** @description Unix time, in seconds, at which the current window ends. */
                    "X-RateLimit-Reset": number;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                    "text/html": string;
                };
            };
            /** @description Too Many Requests. The client made more requests in the current window than the limiter allows. The body is the plain text Too Many Requests. */
            429: {
                headers: {
                    /** @description Seconds to wait before the window allows another request. */
                    "Retry-After": number;
                    /** @description nosniff: the plain-text refusal must not be read as another media type. The limiter writes its refusal with Go's http.Error, which always sets it. */
                    "X-Content-Type-Options": string;
                    /** @description Requests one client may make in the current window. */
                    "X-RateLimit-Limit": number;
                    /** @description Requests the client has left in the current window. */
                    "X-RateLimit-Remaining": number;
                    /** @description Unix time, in seconds, at which the current window ends. */
                    "X-RateLimit-Reset": number;
                    [name: string]: unknown;
                };
                content: {
                    "text/plain": string;
                };
            };
            /** @description Internal Server Error. Sent as an HTML page (text/html) when the first recognised media type in Accept is text/html or application/xhtml+xml; otherwise, including with no Accept or *\/*, as a VillageErrorResponse (application/json). The status is the same both ways. */
            500: {
                headers: {
                    /** @description Present only on the text/html variant: a restrictive policy that denies everything by default and allows only the page's styles and web fonts, so the page runs no script, cannot be framed and submits no form. Absent on the application/json variant. */
                    "Content-Security-Policy"?: string;
                    /** @description Present only on the text/html variant, with the value nosniff. Absent on the application/json variant. */
                    "X-Content-Type-Options"?: string;
                    /** @description Requests one client may make in the current window. */
                    "X-RateLimit-Limit": number;
                    /** @description Requests the client has left in the current window. */
                    "X-RateLimit-Remaining": number;
                    /** @description Unix time, in seconds, at which the current window ends. */
                    "X-RateLimit-Reset": number;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                    "text/html": string;
                };
            };
        };
    };
    startCodebergSignIn: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Redirect to the provider authorization URL, including client_id, redirect_uri, response_type, scope and state. */
            307: {
                headers: {
                    /** @description Redirect destination. */
                    Location: string;
                    /** @description oauth_state cookie with Path=/, Max-Age=300, HttpOnly and SameSite=Lax; Secure when the server base URL is HTTPS. */
                    "Set-Cookie": string;
                    /** @description Requests one client may make in the current window. */
                    "X-RateLimit-Limit": number;
                    /** @description Requests the client has left in the current window. */
                    "X-RateLimit-Remaining": number;
                    /** @description Unix time, in seconds, at which the current window ends. */
                    "X-RateLimit-Reset": number;
                    [name: string]: unknown;
                };
                content: {
                    "text/html": string;
                };
            };
            /** @description Too Many Requests. The client made more requests in the current window than the limiter allows. The body is the plain text Too Many Requests. */
            429: {
                headers: {
                    /** @description Seconds to wait before the window allows another request. */
                    "Retry-After": number;
                    /** @description nosniff: the plain-text refusal must not be read as another media type. The limiter writes its refusal with Go's http.Error, which always sets it. */
                    "X-Content-Type-Options": string;
                    /** @description Requests one client may make in the current window. */
                    "X-RateLimit-Limit": number;
                    /** @description Requests the client has left in the current window. */
                    "X-RateLimit-Remaining": number;
                    /** @description Unix time, in seconds, at which the current window ends. */
                    "X-RateLimit-Reset": number;
                    [name: string]: unknown;
                };
                content: {
                    "text/plain": string;
                };
            };
            /** @description Service Unavailable. Sent as an HTML page (text/html) when the first recognised media type in Accept is text/html or application/xhtml+xml; otherwise, including with no Accept or *\/*, as a VillageErrorResponse (application/json). The status is the same both ways. */
            503: {
                headers: {
                    /** @description Present only on the text/html variant: a restrictive policy that denies everything by default and allows only the page's styles and web fonts, so the page runs no script, cannot be framed and submits no form. Absent on the application/json variant. */
                    "Content-Security-Policy"?: string;
                    /** @description Present only on the text/html variant, with the value nosniff. Absent on the application/json variant. */
                    "X-Content-Type-Options"?: string;
                    /** @description Requests one client may make in the current window. */
                    "X-RateLimit-Limit": number;
                    /** @description Requests the client has left in the current window. */
                    "X-RateLimit-Remaining": number;
                    /** @description Unix time, in seconds, at which the current window ends. */
                    "X-RateLimit-Reset": number;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                    "text/html": string;
                };
            };
        };
    };
    completeCodebergSignIn: {
        parameters: {
            query?: {
                /** @description Authorization code from the provider. */
                code?: string;
                /** @description State echoed by the provider. */
                state?: string;
                /** @description Provider refusal, when present. */
                error?: string;
            };
            header?: never;
            path?: never;
            cookie?: {
                /** @description State cookie set at sign-in. */
                oauth_state?: string;
            };
        };
        requestBody?: never;
        responses: {
            /** @description Redirect to the sign-in destination. The web destination carries the session token; GitHub CLI sign-in uses a loopback URL with an exchange code and CLI state. */
            307: {
                headers: {
                    /** @description Redirect destination. */
                    Location: string;
                    [name: string]: unknown;
                };
                content: {
                    "text/html": string;
                };
            };
            /** @description Bad Request. Sent as an HTML page (text/html) when the first recognised media type in Accept is text/html or application/xhtml+xml; otherwise, including with no Accept or *\/*, as a VillageErrorResponse (application/json). The status is the same both ways. */
            400: {
                headers: {
                    /** @description Present only on the text/html variant: a restrictive policy that denies everything by default and allows only the page's styles and web fonts, so the page runs no script, cannot be framed and submits no form. Absent on the application/json variant. */
                    "Content-Security-Policy"?: string;
                    /** @description Present only on the text/html variant, with the value nosniff. Absent on the application/json variant. */
                    "X-Content-Type-Options"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                    "text/html": string;
                };
            };
            /** @description Internal Server Error. Sent as an HTML page (text/html) when the first recognised media type in Accept is text/html or application/xhtml+xml; otherwise, including with no Accept or *\/*, as a VillageErrorResponse (application/json). The status is the same both ways. */
            500: {
                headers: {
                    /** @description Present only on the text/html variant: a restrictive policy that denies everything by default and allows only the page's styles and web fonts, so the page runs no script, cannot be framed and submits no form. Absent on the application/json variant. */
                    "Content-Security-Policy"?: string;
                    /** @description Present only on the text/html variant, with the value nosniff. Absent on the application/json variant. */
                    "X-Content-Type-Options"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                    "text/html": string;
                };
            };
            /** @description Service Unavailable. Sent as an HTML page (text/html) when the first recognised media type in Accept is text/html or application/xhtml+xml; otherwise, including with no Accept or *\/*, as a VillageErrorResponse (application/json). The status is the same both ways. */
            503: {
                headers: {
                    /** @description Present only on the text/html variant: a restrictive policy that denies everything by default and allows only the page's styles and web fonts, so the page runs no script, cannot be framed and submits no form. Absent on the application/json variant. */
                    "Content-Security-Policy"?: string;
                    /** @description Present only on the text/html variant, with the value nosniff. Absent on the application/json variant. */
                    "X-Content-Type-Options"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                    "text/html": string;
                };
            };
        };
    };
    startGitHubSignIn: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Redirect to the provider authorization URL, including client_id, redirect_uri, response_type, scope and state. */
            307: {
                headers: {
                    /** @description Redirect destination. */
                    Location: string;
                    /** @description oauth_state cookie with Path=/, Max-Age=300, HttpOnly and SameSite=Lax; Secure when the server base URL is HTTPS. */
                    "Set-Cookie": string;
                    /** @description Requests one client may make in the current window. */
                    "X-RateLimit-Limit": number;
                    /** @description Requests the client has left in the current window. */
                    "X-RateLimit-Remaining": number;
                    /** @description Unix time, in seconds, at which the current window ends. */
                    "X-RateLimit-Reset": number;
                    [name: string]: unknown;
                };
                content: {
                    "text/html": string;
                };
            };
            /** @description Too Many Requests. The client made more requests in the current window than the limiter allows. The body is the plain text Too Many Requests. */
            429: {
                headers: {
                    /** @description Seconds to wait before the window allows another request. */
                    "Retry-After": number;
                    /** @description nosniff: the plain-text refusal must not be read as another media type. The limiter writes its refusal with Go's http.Error, which always sets it. */
                    "X-Content-Type-Options": string;
                    /** @description Requests one client may make in the current window. */
                    "X-RateLimit-Limit": number;
                    /** @description Requests the client has left in the current window. */
                    "X-RateLimit-Remaining": number;
                    /** @description Unix time, in seconds, at which the current window ends. */
                    "X-RateLimit-Reset": number;
                    [name: string]: unknown;
                };
                content: {
                    "text/plain": string;
                };
            };
        };
    };
    completeGitHubSignIn: {
        parameters: {
            query?: {
                /** @description Authorization code from the provider. */
                code?: string;
                /** @description State echoed by the provider. */
                state?: string;
                /** @description Provider refusal, when present. */
                error?: string;
            };
            header?: never;
            path?: never;
            cookie?: {
                /** @description State cookie set at sign-in. */
                oauth_state?: string;
            };
        };
        requestBody?: never;
        responses: {
            /** @description Redirect to the sign-in destination. The web destination carries the session token; a CLI sign-in uses a loopback URL with the CLI state and an exchange code or an error. */
            307: {
                headers: {
                    /** @description Redirect destination. */
                    Location: string;
                    [name: string]: unknown;
                };
                content: {
                    "text/html": string;
                };
            };
            /** @description Bad Request. Sent as an HTML page (text/html) when the first recognised media type in Accept is text/html or application/xhtml+xml; otherwise, including with no Accept or *\/*, as a VillageErrorResponse (application/json). The status is the same both ways. */
            400: {
                headers: {
                    /** @description Present only on the text/html variant: a restrictive policy that denies everything by default and allows only the page's styles and web fonts, so the page runs no script, cannot be framed and submits no form. Absent on the application/json variant. */
                    "Content-Security-Policy"?: string;
                    /** @description Present only on the text/html variant, with the value nosniff. Absent on the application/json variant. */
                    "X-Content-Type-Options"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                    "text/html": string;
                };
            };
            /** @description Internal Server Error. Sent as an HTML page (text/html) when the first recognised media type in Accept is text/html or application/xhtml+xml; otherwise, including with no Accept or *\/*, as a VillageErrorResponse (application/json). The status is the same both ways. */
            500: {
                headers: {
                    /** @description Present only on the text/html variant: a restrictive policy that denies everything by default and allows only the page's styles and web fonts, so the page runs no script, cannot be framed and submits no form. Absent on the application/json variant. */
                    "Content-Security-Policy"?: string;
                    /** @description Present only on the text/html variant, with the value nosniff. Absent on the application/json variant. */
                    "X-Content-Type-Options"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                    "text/html": string;
                };
            };
        };
    };
    startGitLabSignIn: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Redirect to the provider authorization URL, including client_id, redirect_uri, response_type, scope and state. */
            307: {
                headers: {
                    /** @description Redirect destination. */
                    Location: string;
                    /** @description oauth_state cookie with Path=/, Max-Age=300, HttpOnly and SameSite=Lax; Secure when the server base URL is HTTPS. */
                    "Set-Cookie": string;
                    /** @description Requests one client may make in the current window. */
                    "X-RateLimit-Limit": number;
                    /** @description Requests the client has left in the current window. */
                    "X-RateLimit-Remaining": number;
                    /** @description Unix time, in seconds, at which the current window ends. */
                    "X-RateLimit-Reset": number;
                    [name: string]: unknown;
                };
                content: {
                    "text/html": string;
                };
            };
            /** @description Too Many Requests. The client made more requests in the current window than the limiter allows. The body is the plain text Too Many Requests. */
            429: {
                headers: {
                    /** @description Seconds to wait before the window allows another request. */
                    "Retry-After": number;
                    /** @description nosniff: the plain-text refusal must not be read as another media type. The limiter writes its refusal with Go's http.Error, which always sets it. */
                    "X-Content-Type-Options": string;
                    /** @description Requests one client may make in the current window. */
                    "X-RateLimit-Limit": number;
                    /** @description Requests the client has left in the current window. */
                    "X-RateLimit-Remaining": number;
                    /** @description Unix time, in seconds, at which the current window ends. */
                    "X-RateLimit-Reset": number;
                    [name: string]: unknown;
                };
                content: {
                    "text/plain": string;
                };
            };
            /** @description Service Unavailable. Sent as an HTML page (text/html) when the first recognised media type in Accept is text/html or application/xhtml+xml; otherwise, including with no Accept or *\/*, as a VillageErrorResponse (application/json). The status is the same both ways. */
            503: {
                headers: {
                    /** @description Present only on the text/html variant: a restrictive policy that denies everything by default and allows only the page's styles and web fonts, so the page runs no script, cannot be framed and submits no form. Absent on the application/json variant. */
                    "Content-Security-Policy"?: string;
                    /** @description Present only on the text/html variant, with the value nosniff. Absent on the application/json variant. */
                    "X-Content-Type-Options"?: string;
                    /** @description Requests one client may make in the current window. */
                    "X-RateLimit-Limit": number;
                    /** @description Requests the client has left in the current window. */
                    "X-RateLimit-Remaining": number;
                    /** @description Unix time, in seconds, at which the current window ends. */
                    "X-RateLimit-Reset": number;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                    "text/html": string;
                };
            };
        };
    };
    completeGitLabSignIn: {
        parameters: {
            query?: {
                /** @description Authorization code from the provider. */
                code?: string;
                /** @description State echoed by the provider. */
                state?: string;
                /** @description Provider refusal, when present. */
                error?: string;
            };
            header?: never;
            path?: never;
            cookie?: {
                /** @description State cookie set at sign-in. */
                oauth_state?: string;
            };
        };
        requestBody?: never;
        responses: {
            /** @description Redirect to the sign-in destination. The web destination carries the session token; GitHub CLI sign-in uses a loopback URL with an exchange code and CLI state. */
            307: {
                headers: {
                    /** @description Redirect destination. */
                    Location: string;
                    [name: string]: unknown;
                };
                content: {
                    "text/html": string;
                };
            };
            /** @description Bad Request. Sent as an HTML page (text/html) when the first recognised media type in Accept is text/html or application/xhtml+xml; otherwise, including with no Accept or *\/*, as a VillageErrorResponse (application/json). The status is the same both ways. */
            400: {
                headers: {
                    /** @description Present only on the text/html variant: a restrictive policy that denies everything by default and allows only the page's styles and web fonts, so the page runs no script, cannot be framed and submits no form. Absent on the application/json variant. */
                    "Content-Security-Policy"?: string;
                    /** @description Present only on the text/html variant, with the value nosniff. Absent on the application/json variant. */
                    "X-Content-Type-Options"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                    "text/html": string;
                };
            };
            /** @description Internal Server Error. Sent as an HTML page (text/html) when the first recognised media type in Accept is text/html or application/xhtml+xml; otherwise, including with no Accept or *\/*, as a VillageErrorResponse (application/json). The status is the same both ways. */
            500: {
                headers: {
                    /** @description Present only on the text/html variant: a restrictive policy that denies everything by default and allows only the page's styles and web fonts, so the page runs no script, cannot be framed and submits no form. Absent on the application/json variant. */
                    "Content-Security-Policy"?: string;
                    /** @description Present only on the text/html variant, with the value nosniff. Absent on the application/json variant. */
                    "X-Content-Type-Options"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                    "text/html": string;
                };
            };
            /** @description Service Unavailable. Sent as an HTML page (text/html) when the first recognised media type in Accept is text/html or application/xhtml+xml; otherwise, including with no Accept or *\/*, as a VillageErrorResponse (application/json). The status is the same both ways. */
            503: {
                headers: {
                    /** @description Present only on the text/html variant: a restrictive policy that denies everything by default and allows only the page's styles and web fonts, so the page runs no script, cannot be framed and submits no form. Absent on the application/json variant. */
                    "Content-Security-Policy"?: string;
                    /** @description Present only on the text/html variant, with the value nosniff. Absent on the application/json variant. */
                    "X-Content-Type-Options"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                    "text/html": string;
                };
            };
        };
    };
    startHuggingFaceSignIn: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Redirect to the provider authorization URL, including client_id, redirect_uri, response_type, scope and state. */
            307: {
                headers: {
                    /** @description Redirect destination. */
                    Location: string;
                    /** @description oauth_state cookie with Path=/, Max-Age=300, HttpOnly and SameSite=Lax; Secure when the server base URL is HTTPS. */
                    "Set-Cookie": string;
                    /** @description Requests one client may make in the current window. */
                    "X-RateLimit-Limit": number;
                    /** @description Requests the client has left in the current window. */
                    "X-RateLimit-Remaining": number;
                    /** @description Unix time, in seconds, at which the current window ends. */
                    "X-RateLimit-Reset": number;
                    [name: string]: unknown;
                };
                content: {
                    "text/html": string;
                };
            };
            /** @description Too Many Requests. The client made more requests in the current window than the limiter allows. The body is the plain text Too Many Requests. */
            429: {
                headers: {
                    /** @description Seconds to wait before the window allows another request. */
                    "Retry-After": number;
                    /** @description nosniff: the plain-text refusal must not be read as another media type. The limiter writes its refusal with Go's http.Error, which always sets it. */
                    "X-Content-Type-Options": string;
                    /** @description Requests one client may make in the current window. */
                    "X-RateLimit-Limit": number;
                    /** @description Requests the client has left in the current window. */
                    "X-RateLimit-Remaining": number;
                    /** @description Unix time, in seconds, at which the current window ends. */
                    "X-RateLimit-Reset": number;
                    [name: string]: unknown;
                };
                content: {
                    "text/plain": string;
                };
            };
            /** @description Service Unavailable. Sent as an HTML page (text/html) when the first recognised media type in Accept is text/html or application/xhtml+xml; otherwise, including with no Accept or *\/*, as a VillageErrorResponse (application/json). The status is the same both ways. */
            503: {
                headers: {
                    /** @description Present only on the text/html variant: a restrictive policy that denies everything by default and allows only the page's styles and web fonts, so the page runs no script, cannot be framed and submits no form. Absent on the application/json variant. */
                    "Content-Security-Policy"?: string;
                    /** @description Present only on the text/html variant, with the value nosniff. Absent on the application/json variant. */
                    "X-Content-Type-Options"?: string;
                    /** @description Requests one client may make in the current window. */
                    "X-RateLimit-Limit": number;
                    /** @description Requests the client has left in the current window. */
                    "X-RateLimit-Remaining": number;
                    /** @description Unix time, in seconds, at which the current window ends. */
                    "X-RateLimit-Reset": number;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                    "text/html": string;
                };
            };
        };
    };
    completeHuggingFaceSignIn: {
        parameters: {
            query?: {
                /** @description Authorization code from the provider. */
                code?: string;
                /** @description State echoed by the provider. */
                state?: string;
                /** @description Provider refusal, when present. */
                error?: string;
            };
            header?: never;
            path?: never;
            cookie?: {
                /** @description State cookie set at sign-in. */
                oauth_state?: string;
            };
        };
        requestBody?: never;
        responses: {
            /** @description Redirect to the sign-in destination. The web destination carries the session token; GitHub CLI sign-in uses a loopback URL with an exchange code and CLI state. */
            307: {
                headers: {
                    /** @description Redirect destination. */
                    Location: string;
                    [name: string]: unknown;
                };
                content: {
                    "text/html": string;
                };
            };
            /** @description Bad Request. Sent as an HTML page (text/html) when the first recognised media type in Accept is text/html or application/xhtml+xml; otherwise, including with no Accept or *\/*, as a VillageErrorResponse (application/json). The status is the same both ways. */
            400: {
                headers: {
                    /** @description Present only on the text/html variant: a restrictive policy that denies everything by default and allows only the page's styles and web fonts, so the page runs no script, cannot be framed and submits no form. Absent on the application/json variant. */
                    "Content-Security-Policy"?: string;
                    /** @description Present only on the text/html variant, with the value nosniff. Absent on the application/json variant. */
                    "X-Content-Type-Options"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                    "text/html": string;
                };
            };
            /** @description Internal Server Error. Sent as an HTML page (text/html) when the first recognised media type in Accept is text/html or application/xhtml+xml; otherwise, including with no Accept or *\/*, as a VillageErrorResponse (application/json). The status is the same both ways. */
            500: {
                headers: {
                    /** @description Present only on the text/html variant: a restrictive policy that denies everything by default and allows only the page's styles and web fonts, so the page runs no script, cannot be framed and submits no form. Absent on the application/json variant. */
                    "Content-Security-Policy"?: string;
                    /** @description Present only on the text/html variant, with the value nosniff. Absent on the application/json variant. */
                    "X-Content-Type-Options"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                    "text/html": string;
                };
            };
            /** @description Service Unavailable. Sent as an HTML page (text/html) when the first recognised media type in Accept is text/html or application/xhtml+xml; otherwise, including with no Accept or *\/*, as a VillageErrorResponse (application/json). The status is the same both ways. */
            503: {
                headers: {
                    /** @description Present only on the text/html variant: a restrictive policy that denies everything by default and allows only the page's styles and web fonts, so the page runs no script, cannot be framed and submits no form. Absent on the application/json variant. */
                    "Content-Security-Policy"?: string;
                    /** @description Present only on the text/html variant, with the value nosniff. Absent on the application/json variant. */
                    "X-Content-Type-Options"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                    "text/html": string;
                };
            };
        };
    };
    logOut: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Logged out. */
            200: {
                headers: {
                    /** @description Clears peasant_token with Path=/, Max-Age=0 and HttpOnly. */
                    "Set-Cookie": string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageStatusResponse"];
                };
            };
        };
    };
    getAuthenticatedVillageUser: {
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
                    "application/json": components["schemas"]["SchemaVillageUser"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
        };
    };
    deleteMyAccount: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Deleted. */
            200: {
                headers: {
                    /** @description Clears peasant_token with Path=/, Max-Age=0 and HttpOnly. */
                    "Set-Cookie": string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageStatusResponse"];
                };
            };
            /** @description Unauthorized. The request carries no valid session or API key. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Service Unavailable. The account behind the session could not be read; retry after the Retry-After delay. */
            503: {
                headers: {
                    /** @description Seconds to wait before retrying the account lookup behind the session. */
                    "Retry-After": number;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
        };
    };
    setMyDiscoverability: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["SchemaVillageDiscoverabilityRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    /** @description RFC 9745 deprecation date as an RFC 9651 structured Date (for example @1796083200), indicating when this route was deprecated. */
                    Deprecation: string;
                    /** @description RFC 8594 HTTP-date after which this route is expected to stop answering. */
                    Sunset: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageUser"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    /** @description RFC 9745 deprecation date as an RFC 9651 structured Date (for example @1796083200), indicating when this route was deprecated. */
                    Deprecation: string;
                    /** @description RFC 8594 HTTP-date after which this route is expected to stop answering. */
                    Sunset: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Unauthorized. The request carries no valid session or API key. */
            401: {
                headers: {
                    /** @description RFC 9745 deprecation date as an RFC 9651 structured Date (for example @1796083200), indicating when this route was deprecated. */
                    Deprecation: string;
                    /** @description RFC 8594 HTTP-date after which this route is expected to stop answering. */
                    Sunset: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    /** @description RFC 9745 deprecation date as an RFC 9651 structured Date (for example @1796083200), indicating when this route was deprecated. */
                    Deprecation: string;
                    /** @description RFC 8594 HTTP-date after which this route is expected to stop answering. */
                    Sunset: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Service Unavailable. The account behind the session could not be read; retry after the Retry-After delay. */
            503: {
                headers: {
                    /** @description RFC 9745 deprecation date as an RFC 9651 structured Date (for example @1796083200), indicating when this route was deprecated. */
                    Deprecation: string;
                    /** @description Seconds to wait before retrying the account lookup behind the session. */
                    "Retry-After": number;
                    /** @description RFC 8594 HTTP-date after which this route is expected to stop answering. */
                    Sunset: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
        };
    };
    setMyUsername: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["SchemaVillageUsernameRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageUser"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Unauthorized. The request carries no valid session or API key. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Conflict */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Service Unavailable. The account behind the session could not be read; retry after the Retry-After delay. */
            503: {
                headers: {
                    /** @description Seconds to wait before retrying the account lookup behind the session. */
                    "Retry-After": number;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
        };
    };
    listAuthenticatedVillageOrganizations: {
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
                    "application/json": components["schemas"]["SchemaVillageMetadataUserOrganization"][];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
        };
    };
    setMyOrganizationVisibility: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                orgLogin: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["SchemaVillageOrganizationVisibilityRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageOrganizationVisibilityResponse"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Unauthorized. The request carries no valid session or API key. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Service Unavailable. The account behind the session could not be read; retry after the Retry-After delay. */
            503: {
                headers: {
                    /** @description Seconds to wait before retrying the account lookup behind the session. */
                    "Retry-After": number;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
        };
    };
    startSourceHutSignIn: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Redirect to the provider authorization URL, including client_id, redirect_uri, response_type, scope and state. */
            307: {
                headers: {
                    /** @description Redirect destination. */
                    Location: string;
                    /** @description oauth_state cookie with Path=/, Max-Age=300, HttpOnly and SameSite=Lax; Secure when the server base URL is HTTPS. */
                    "Set-Cookie": string;
                    /** @description Requests one client may make in the current window. */
                    "X-RateLimit-Limit": number;
                    /** @description Requests the client has left in the current window. */
                    "X-RateLimit-Remaining": number;
                    /** @description Unix time, in seconds, at which the current window ends. */
                    "X-RateLimit-Reset": number;
                    [name: string]: unknown;
                };
                content: {
                    "text/html": string;
                };
            };
            /** @description Too Many Requests. The client made more requests in the current window than the limiter allows. The body is the plain text Too Many Requests. */
            429: {
                headers: {
                    /** @description Seconds to wait before the window allows another request. */
                    "Retry-After": number;
                    /** @description nosniff: the plain-text refusal must not be read as another media type. The limiter writes its refusal with Go's http.Error, which always sets it. */
                    "X-Content-Type-Options": string;
                    /** @description Requests one client may make in the current window. */
                    "X-RateLimit-Limit": number;
                    /** @description Requests the client has left in the current window. */
                    "X-RateLimit-Remaining": number;
                    /** @description Unix time, in seconds, at which the current window ends. */
                    "X-RateLimit-Reset": number;
                    [name: string]: unknown;
                };
                content: {
                    "text/plain": string;
                };
            };
            /** @description Service Unavailable. Sent as an HTML page (text/html) when the first recognised media type in Accept is text/html or application/xhtml+xml; otherwise, including with no Accept or *\/*, as a VillageErrorResponse (application/json). The status is the same both ways. */
            503: {
                headers: {
                    /** @description Present only on the text/html variant: a restrictive policy that denies everything by default and allows only the page's styles and web fonts, so the page runs no script, cannot be framed and submits no form. Absent on the application/json variant. */
                    "Content-Security-Policy"?: string;
                    /** @description Present only on the text/html variant, with the value nosniff. Absent on the application/json variant. */
                    "X-Content-Type-Options"?: string;
                    /** @description Requests one client may make in the current window. */
                    "X-RateLimit-Limit": number;
                    /** @description Requests the client has left in the current window. */
                    "X-RateLimit-Remaining": number;
                    /** @description Unix time, in seconds, at which the current window ends. */
                    "X-RateLimit-Reset": number;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                    "text/html": string;
                };
            };
        };
    };
    completeSourceHutSignIn: {
        parameters: {
            query?: {
                /** @description Authorization code from the provider. */
                code?: string;
                /** @description State echoed by the provider. */
                state?: string;
                /** @description Provider refusal, when present. */
                error?: string;
            };
            header?: never;
            path?: never;
            cookie?: {
                /** @description State cookie set at sign-in. */
                oauth_state?: string;
            };
        };
        requestBody?: never;
        responses: {
            /** @description Redirect to the sign-in destination. The web destination carries the session token; GitHub CLI sign-in uses a loopback URL with an exchange code and CLI state. */
            307: {
                headers: {
                    /** @description Redirect destination. */
                    Location: string;
                    [name: string]: unknown;
                };
                content: {
                    "text/html": string;
                };
            };
            /** @description Bad Request. Sent as an HTML page (text/html) when the first recognised media type in Accept is text/html or application/xhtml+xml; otherwise, including with no Accept or *\/*, as a VillageErrorResponse (application/json). The status is the same both ways. */
            400: {
                headers: {
                    /** @description Present only on the text/html variant: a restrictive policy that denies everything by default and allows only the page's styles and web fonts, so the page runs no script, cannot be framed and submits no form. Absent on the application/json variant. */
                    "Content-Security-Policy"?: string;
                    /** @description Present only on the text/html variant, with the value nosniff. Absent on the application/json variant. */
                    "X-Content-Type-Options"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                    "text/html": string;
                };
            };
            /** @description Internal Server Error. Sent as an HTML page (text/html) when the first recognised media type in Accept is text/html or application/xhtml+xml; otherwise, including with no Accept or *\/*, as a VillageErrorResponse (application/json). The status is the same both ways. */
            500: {
                headers: {
                    /** @description Present only on the text/html variant: a restrictive policy that denies everything by default and allows only the page's styles and web fonts, so the page runs no script, cannot be framed and submits no form. Absent on the application/json variant. */
                    "Content-Security-Policy"?: string;
                    /** @description Present only on the text/html variant, with the value nosniff. Absent on the application/json variant. */
                    "X-Content-Type-Options"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                    "text/html": string;
                };
            };
            /** @description Service Unavailable. Sent as an HTML page (text/html) when the first recognised media type in Accept is text/html or application/xhtml+xml; otherwise, including with no Accept or *\/*, as a VillageErrorResponse (application/json). The status is the same both ways. */
            503: {
                headers: {
                    /** @description Present only on the text/html variant: a restrictive policy that denies everything by default and allows only the page's styles and web fonts, so the page runs no script, cannot be framed and submits no form. Absent on the application/json variant. */
                    "Content-Security-Policy"?: string;
                    /** @description Present only on the text/html variant, with the value nosniff. Absent on the application/json variant. */
                    "X-Content-Type-Options"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                    "text/html": string;
                };
            };
        };
    };
    listGroups: {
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
                    "application/json": components["schemas"]["SchemaVillageUserCollective"][];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
        };
    };
    createGroup: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["SchemaVillageCreateCollectiveRequest"];
            };
        };
        responses: {
            /** @description Created */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageCollective"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
        };
    };
    listPublicGroups: {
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
                    "application/json": components["schemas"]["SchemaVillagePublicCollective"][];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
        };
    };
    searchCollectives: {
        parameters: {
            query?: {
                q?: string;
                limit?: number;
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
                    "application/json": components["schemas"]["SchemaVillageCollectiveSearchResponse"];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
        };
    };
    listVisibleGroups: {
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
                    "application/json": components["schemas"]["SchemaVillageVisibleCollective"][];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
        };
    };
    getGroup: {
        parameters: {
            query?: {
                limit?: number;
                offset?: number;
                /** @description Set to grouped to request helper-group list items; omission preserves the legacy response. */
                view?: components["schemas"]["OpenapiVillageGroupedView"];
            };
            header?: never;
            path: {
                /** @description Collective identifier */
                id: components["schemas"]["SchemaVillageUUID"];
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
                    "application/json": components["schemas"]["SchemaVillageCollectiveDetailResponse"] | components["schemas"]["SchemaVillageGroupedCollectiveDetailResponse"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Not Found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
        };
    };
    deleteGroup: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Collective identifier */
                id: components["schemas"]["SchemaVillageUUID"];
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
                    "application/json": components["schemas"]["SchemaVillageStatusResponse"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Forbidden */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
        };
    };
    updateGroup: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Collective identifier */
                id: components["schemas"]["SchemaVillageUUID"];
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["SchemaVillageUpdateCollectiveRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageCollective"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Forbidden */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Not Found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
        };
    };
    listContributableTranscripts: {
        parameters: {
            query?: {
                /** @description grouped selects the helper-group list, paged selects one page of root sessions each with its helper family, snapshot selects the compact records of one project. Omission preserves the flat response. Any other value is refused with 400 and the accepted values are named. */
                view?: components["schemas"]["SchemaVillageContributableView"];
                /** @description Paged and snapshot views only; ignored without view and with view=grouped. One search text matched against project display names, root and helper titles, and exact transcript ids. A family is returned when its root or any helper matches, and each returned member carries matched. Matching is the server's rule. */
                q?: string;
                /** @description Paged view: keep only the families whose root is in this project. Snapshot view: required, the project whose families are recorded; omitting it is a 400. Ignored without view and with view=grouped. */
                project_hash?: components["schemas"]["SchemaProjectHash"];
                /** @description Paged and snapshot views only; ignored without view and with view=grouped. Keep only the families that hold a session of this model provider. */
                provider?: string;
                /** @description Paged view only; ignored without view and with view=grouped. The opaque next_cursor of the previous page; omitted reads the first page. */
                cursor?: string;
                /** @description Paged view only; ignored without view and with view=grouped. Page size in ROOT sessions, 1 to 500, omitted reads 500. A root is a session with no parent_session_id, or whose parent is not among the owner's published transcripts. A session whose chain of parents loops back on itself (for example a session that names itself as its parent) is listed as a root with no helpers taken from the loop, so every session of the library is listed exactly once. Each item carries its root and its whole family of helpers, so a page can hold more transcripts than limit. */
                limit?: number;
            };
            header?: never;
            path: {
                /** @description Collective identifier */
                id: components["schemas"]["SchemaVillageUUID"];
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
                    "application/json": components["schemas"]["SchemaVillageContributableResponse"] | components["schemas"]["SchemaVillageGroupedContributableResponse"] | components["schemas"]["SchemaVillageContributionPageResponse"] | components["schemas"]["SchemaVillageContributionSnapshotResponse"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Forbidden */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Request Entity Too Large */
            413: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Service Unavailable */
            503: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
        };
    };
    listContributionProjects: {
        parameters: {
            query?: {
                /** @description One search text matched against project display names, root and helper titles, and exact transcript ids. Counts cover the matching families. */
                q?: string;
                /** @description Keep only the families that hold a session of this model provider. */
                provider?: string;
                /** @description The opaque next_cursor of the previous page; omitted reads the first page. */
                cursor?: string;
                /** @description Page size in PROJECTS, 1 to 500, omitted reads 500. */
                limit?: number;
            };
            header?: never;
            path: {
                /** @description Collective identifier */
                id: components["schemas"]["SchemaVillageUUID"];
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
                    "application/json": components["schemas"]["SchemaVillageContributionProjectPage"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Forbidden */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
        };
    };
    listGroupInvitations: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Collective identifier */
                id: components["schemas"]["SchemaVillageUUID"];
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
                    "application/json": components["schemas"]["SchemaVillageCollectiveInvitationsSentResponse"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Forbidden */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
        };
    };
    createGroupInvitation: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Collective identifier */
                id: components["schemas"]["SchemaVillageUUID"];
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["SchemaVillageCollectiveInvitationRequest"];
            };
        };
        responses: {
            /** @description Accepted */
            202: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageStatusResponse"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Forbidden */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Conflict */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Too Many Requests */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
        };
    };
    revokeGroupInvitation: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Collective identifier */
                id: components["schemas"]["SchemaVillageUUID"];
                /** @description Invitation identifier */
                invitationID: components["schemas"]["SchemaVillageUUID"];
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
                    "application/json": components["schemas"]["SchemaVillageStatusResponse"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Forbidden */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Not Found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
        };
    };
    joinGroup: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Collective identifier */
                id: components["schemas"]["SchemaVillageUUID"];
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
                    "application/json": components["schemas"]["SchemaVillageCollectiveStatusRoleResponse"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Forbidden */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Not Found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Conflict */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
        };
    };
    removeGroupMember: {
        parameters: {
            query?: {
                retract?: boolean;
            };
            header?: never;
            path: {
                /** @description Collective identifier */
                id: components["schemas"]["SchemaVillageUUID"];
                /** @description Member user identifier */
                userID: components["schemas"]["SchemaVillageUUID"];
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
                    "application/json": components["schemas"]["SchemaVillageRemoveCollectiveMemberResponse"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Forbidden */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
        };
    };
    updateGroupMemberRole: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Collective identifier */
                id: components["schemas"]["SchemaVillageUUID"];
                /** @description Member user identifier */
                userID: components["schemas"]["SchemaVillageUUID"];
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["SchemaVillageCollectiveMemberRoleRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageCollectiveStatusRoleResponse"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Forbidden */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Not Found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
        };
    };
    listMyGroupShares: {
        parameters: {
            query?: {
                /** @description Set to grouped to request helper-group list items; omission preserves the legacy response. */
                view?: components["schemas"]["OpenapiVillageGroupedView"];
            };
            header?: never;
            path: {
                /** @description Collective identifier */
                id: components["schemas"]["SchemaVillageUUID"];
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
                    "application/json": components["schemas"]["SchemaVillageUserCollectiveShare"][] | components["schemas"]["SchemaVillageSessionListPayload"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
        };
    };
    listPendingShares: {
        parameters: {
            query?: {
                /** @description Set to grouped to request helper-group list items; omission preserves the legacy response. */
                view?: components["schemas"]["OpenapiVillageGroupedView"];
            };
            header?: never;
            path: {
                /** @description Collective identifier */
                id: components["schemas"]["SchemaVillageUUID"];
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
                    "application/json": components["schemas"]["SchemaVillagePendingShare"][] | components["schemas"]["SchemaVillageSessionListPayload"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Forbidden */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
        };
    };
    listGroupRepositories: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Collective identifier */
                id: components["schemas"]["SchemaVillageUUID"];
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
                    "application/json": components["schemas"]["SchemaVillageLinkedRepositoriesResponse"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Forbidden */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
        };
    };
    linkGroupRepository: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Collective identifier */
                id: components["schemas"]["SchemaVillageUUID"];
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["SchemaVillageLinkRepositoryRequest"];
            };
        };
        responses: {
            /** @description Created */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageLinkedRepository"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Forbidden */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Not Implemented */
            501: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
        };
    };
    listAvailableGroupRepositories: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Collective identifier */
                id: components["schemas"]["SchemaVillageUUID"];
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
                    "application/json": components["schemas"]["SchemaVillageAvailableRepositoriesResponse"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Forbidden */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Not Implemented */
            501: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
        };
    };
    unlinkGroupRepository: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Collective identifier */
                id: components["schemas"]["SchemaVillageUUID"];
                /** @description Repository owner login */
                owner: string;
                /** @description Repository name */
                name: string;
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
                    "application/json": components["schemas"]["SchemaVillageStatusResponse"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Forbidden */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Not Found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
        };
    };
    listGroupRepositoryCommits: {
        parameters: {
            query?: {
                refresh?: boolean;
            };
            header?: never;
            path: {
                /** @description Collective identifier */
                id: components["schemas"]["SchemaVillageUUID"];
                /** @description Repository owner login */
                owner: string;
                /** @description Repository name */
                name: string;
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
                    "application/json": components["schemas"]["SchemaVillageRepositoryCommitsResponse"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Forbidden */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Not Found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Not Implemented */
            501: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Bad Gateway */
            502: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
        };
    };
    batchShareProject: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Collective identifier */
                id: components["schemas"]["SchemaVillageUUID"];
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["SchemaVillageBatchShareRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageBatchShareResponse"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Forbidden */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Not Found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Conflict */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Unprocessable Entity */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
        };
    };
    batchReviewShares: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Collective identifier */
                id: components["schemas"]["SchemaVillageUUID"];
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["SchemaVillageBatchReviewRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageBatchReviewResponse"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Forbidden */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
        };
    };
    batchShareSelection: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Collective identifier */
                id: components["schemas"]["SchemaVillageUUID"];
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["SchemaVillageBatchShareSelectionRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageBatchShareResponse"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description The caller may not contribute to the collective (code membership), or the collective's policy refuses the request as a whole (code policy). */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageContributionErrorResponse"];
                };
            };
            /** @description Not Found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description The whole request is refused and nothing is written (code moved, missing, private_unapproved, conflict or stale_selection); details lists every offending transcript with its code. */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageContributionErrorResponse"];
                };
            };
            /** @description Request Entity Too Large */
            413: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
        };
    };
    reviewShare: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Collective identifier */
                id: components["schemas"]["SchemaVillageUUID"];
                /** @description Transcript identifier */
                transcriptID: components["schemas"]["SchemaTranscriptID"];
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["SchemaVillageReviewShareRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageReviewShareResponse"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Forbidden */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
        };
    };
    removeGroupTranscript: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Collective identifier */
                id: components["schemas"]["SchemaVillageUUID"];
                /** @description Transcript identifier */
                transcriptID: components["schemas"]["SchemaTranscriptID"];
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
                    "application/json": components["schemas"]["SchemaVillageStatusResponse"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Forbidden */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
        };
    };
    unsubscribeInvitationEmails: {
        parameters: {
            query: {
                /** @description The signed token from the email's unsubscribe link */
                token: string;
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
                    /** @description Requests one client may make in the current window. */
                    "X-RateLimit-Limit": number;
                    /** @description Requests the client has left in the current window. */
                    "X-RateLimit-Remaining": number;
                    /** @description Unix time, in seconds, at which the current window ends. */
                    "X-RateLimit-Reset": number;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageStatusResponse"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    /** @description Requests one client may make in the current window. */
                    "X-RateLimit-Limit": number;
                    /** @description Requests the client has left in the current window. */
                    "X-RateLimit-Remaining": number;
                    /** @description Unix time, in seconds, at which the current window ends. */
                    "X-RateLimit-Reset": number;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Too Many Requests. The client made more requests in the current window than the limiter allows. The body is the plain text Too Many Requests. */
            429: {
                headers: {
                    /** @description Seconds to wait before the window allows another request. */
                    "Retry-After": number;
                    /** @description nosniff: the plain-text refusal must not be read as another media type. The limiter writes its refusal with Go's http.Error, which always sets it. */
                    "X-Content-Type-Options": string;
                    /** @description Requests one client may make in the current window. */
                    "X-RateLimit-Limit": number;
                    /** @description Requests the client has left in the current window. */
                    "X-RateLimit-Remaining": number;
                    /** @description Unix time, in seconds, at which the current window ends. */
                    "X-RateLimit-Reset": number;
                    [name: string]: unknown;
                };
                content: {
                    "text/plain": string;
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    /** @description Requests one client may make in the current window. */
                    "X-RateLimit-Limit": number;
                    /** @description Requests the client has left in the current window. */
                    "X-RateLimit-Remaining": number;
                    /** @description Unix time, in seconds, at which the current window ends. */
                    "X-RateLimit-Reset": number;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
        };
    };
    listGroupsDeprecated: {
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
                    "application/json": components["schemas"]["SchemaVillageUserCollective"][];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
        };
    };
    createGroupDeprecated: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["SchemaVillageCreateCollectiveRequest"];
            };
        };
        responses: {
            /** @description Created */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageCollective"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
        };
    };
    listPublicGroupsDeprecated: {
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
                    "application/json": components["schemas"]["SchemaVillagePublicCollective"][];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
        };
    };
    searchCollectivesDeprecated: {
        parameters: {
            query?: {
                q?: string;
                limit?: number;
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
                    "application/json": components["schemas"]["SchemaVillageCollectiveSearchResponse"];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
        };
    };
    listVisibleGroupsDeprecated: {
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
                    "application/json": components["schemas"]["SchemaVillageVisibleCollective"][];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
        };
    };
    getGroupDeprecated: {
        parameters: {
            query?: {
                limit?: number;
                offset?: number;
                /** @description Set to grouped to request helper-group list items; omission preserves the legacy response. */
                view?: components["schemas"]["OpenapiVillageGroupedView"];
            };
            header?: never;
            path: {
                /** @description Collective identifier */
                id: components["schemas"]["SchemaVillageUUID"];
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
                    "application/json": components["schemas"]["SchemaVillageCollectiveDetailResponse"] | components["schemas"]["SchemaVillageGroupedCollectiveDetailResponse"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Not Found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
        };
    };
    deleteGroupDeprecated: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Collective identifier */
                id: components["schemas"]["SchemaVillageUUID"];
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
                    "application/json": components["schemas"]["SchemaVillageStatusResponse"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Forbidden */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
        };
    };
    updateGroupDeprecated: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Collective identifier */
                id: components["schemas"]["SchemaVillageUUID"];
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["SchemaVillageUpdateCollectiveRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageCollective"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Forbidden */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Not Found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
        };
    };
    listContributableTranscriptsDeprecated: {
        parameters: {
            query?: {
                /** @description grouped selects the helper-group list, paged selects one page of root sessions each with its helper family, snapshot selects the compact records of one project. Omission preserves the flat response. Any other value is refused with 400 and the accepted values are named. */
                view?: components["schemas"]["SchemaVillageContributableView"];
                /** @description Paged and snapshot views only; ignored without view and with view=grouped. One search text matched against project display names, root and helper titles, and exact transcript ids. A family is returned when its root or any helper matches, and each returned member carries matched. Matching is the server's rule. */
                q?: string;
                /** @description Paged view: keep only the families whose root is in this project. Snapshot view: required, the project whose families are recorded; omitting it is a 400. Ignored without view and with view=grouped. */
                project_hash?: components["schemas"]["SchemaProjectHash"];
                /** @description Paged and snapshot views only; ignored without view and with view=grouped. Keep only the families that hold a session of this model provider. */
                provider?: string;
                /** @description Paged view only; ignored without view and with view=grouped. The opaque next_cursor of the previous page; omitted reads the first page. */
                cursor?: string;
                /** @description Paged view only; ignored without view and with view=grouped. Page size in ROOT sessions, 1 to 500, omitted reads 500. A root is a session with no parent_session_id, or whose parent is not among the owner's published transcripts. A session whose chain of parents loops back on itself (for example a session that names itself as its parent) is listed as a root with no helpers taken from the loop, so every session of the library is listed exactly once. Each item carries its root and its whole family of helpers, so a page can hold more transcripts than limit. */
                limit?: number;
            };
            header?: never;
            path: {
                /** @description Collective identifier */
                id: components["schemas"]["SchemaVillageUUID"];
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
                    "application/json": components["schemas"]["SchemaVillageContributableResponse"] | components["schemas"]["SchemaVillageDeprecatedGroupedContributableResponse"] | components["schemas"]["SchemaVillageContributionPageResponse"] | components["schemas"]["SchemaVillageContributionSnapshotResponse"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Forbidden */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Request Entity Too Large */
            413: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Service Unavailable */
            503: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
        };
    };
    listContributionProjectsDeprecated: {
        parameters: {
            query?: {
                /** @description One search text matched against project display names, root and helper titles, and exact transcript ids. Counts cover the matching families. */
                q?: string;
                /** @description Keep only the families that hold a session of this model provider. */
                provider?: string;
                /** @description The opaque next_cursor of the previous page; omitted reads the first page. */
                cursor?: string;
                /** @description Page size in PROJECTS, 1 to 500, omitted reads 500. */
                limit?: number;
            };
            header?: never;
            path: {
                /** @description Collective identifier */
                id: components["schemas"]["SchemaVillageUUID"];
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
                    "application/json": components["schemas"]["SchemaVillageContributionProjectPage"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Forbidden */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
        };
    };
    listGroupInvitationsDeprecated: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Collective identifier */
                id: components["schemas"]["SchemaVillageUUID"];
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
                    "application/json": components["schemas"]["SchemaVillageCollectiveInvitationsSentResponse"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Forbidden */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
        };
    };
    createGroupInvitationDeprecated: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Collective identifier */
                id: components["schemas"]["SchemaVillageUUID"];
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["SchemaVillageCollectiveInvitationRequest"];
            };
        };
        responses: {
            /** @description Accepted */
            202: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageStatusResponse"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Forbidden */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Conflict */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Too Many Requests */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
        };
    };
    revokeGroupInvitationDeprecated: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Collective identifier */
                id: components["schemas"]["SchemaVillageUUID"];
                /** @description Invitation identifier */
                invitationID: components["schemas"]["SchemaVillageUUID"];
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
                    "application/json": components["schemas"]["SchemaVillageStatusResponse"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Forbidden */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Not Found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
        };
    };
    joinGroupDeprecated: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Collective identifier */
                id: components["schemas"]["SchemaVillageUUID"];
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
                    "application/json": components["schemas"]["SchemaVillageCollectiveStatusRoleResponse"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Forbidden */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Not Found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Conflict */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
        };
    };
    removeGroupMemberDeprecated: {
        parameters: {
            query?: {
                retract?: boolean;
            };
            header?: never;
            path: {
                /** @description Collective identifier */
                id: components["schemas"]["SchemaVillageUUID"];
                /** @description Member user identifier */
                userID: components["schemas"]["SchemaVillageUUID"];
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
                    "application/json": components["schemas"]["SchemaVillageRemoveCollectiveMemberResponse"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Forbidden */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
        };
    };
    updateGroupMemberRoleDeprecated: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Collective identifier */
                id: components["schemas"]["SchemaVillageUUID"];
                /** @description Member user identifier */
                userID: components["schemas"]["SchemaVillageUUID"];
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["SchemaVillageCollectiveMemberRoleRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageCollectiveStatusRoleResponse"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Forbidden */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Not Found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
        };
    };
    listMyGroupSharesDeprecated: {
        parameters: {
            query?: {
                /** @description Set to grouped to request helper-group list items; omission preserves the legacy response. */
                view?: components["schemas"]["OpenapiVillageGroupedView"];
            };
            header?: never;
            path: {
                /** @description Collective identifier */
                id: components["schemas"]["SchemaVillageUUID"];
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
                    "application/json": components["schemas"]["SchemaVillageUserCollectiveShare"][] | components["schemas"]["SchemaVillageSessionListPayload"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
        };
    };
    listPendingSharesDeprecated: {
        parameters: {
            query?: {
                /** @description Set to grouped to request helper-group list items; omission preserves the legacy response. */
                view?: components["schemas"]["OpenapiVillageGroupedView"];
            };
            header?: never;
            path: {
                /** @description Collective identifier */
                id: components["schemas"]["SchemaVillageUUID"];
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
                    "application/json": components["schemas"]["SchemaVillagePendingShare"][] | components["schemas"]["SchemaVillageSessionListPayload"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Forbidden */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
        };
    };
    listGroupRepositoriesDeprecated: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Collective identifier */
                id: components["schemas"]["SchemaVillageUUID"];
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
                    "application/json": components["schemas"]["SchemaVillageLinkedRepositoriesResponse"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Forbidden */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
        };
    };
    linkGroupRepositoryDeprecated: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Collective identifier */
                id: components["schemas"]["SchemaVillageUUID"];
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["SchemaVillageLinkRepositoryRequest"];
            };
        };
        responses: {
            /** @description Created */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageLinkedRepository"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Forbidden */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Not Implemented */
            501: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
        };
    };
    listAvailableGroupRepositoriesDeprecated: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Collective identifier */
                id: components["schemas"]["SchemaVillageUUID"];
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
                    "application/json": components["schemas"]["SchemaVillageAvailableRepositoriesResponse"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Forbidden */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Not Implemented */
            501: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
        };
    };
    unlinkGroupRepositoryDeprecated: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Collective identifier */
                id: components["schemas"]["SchemaVillageUUID"];
                /** @description Repository owner login */
                owner: string;
                /** @description Repository name */
                name: string;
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
                    "application/json": components["schemas"]["SchemaVillageStatusResponse"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Forbidden */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Not Found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
        };
    };
    listGroupRepositoryCommitsDeprecated: {
        parameters: {
            query?: {
                refresh?: boolean;
            };
            header?: never;
            path: {
                /** @description Collective identifier */
                id: components["schemas"]["SchemaVillageUUID"];
                /** @description Repository owner login */
                owner: string;
                /** @description Repository name */
                name: string;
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
                    "application/json": components["schemas"]["SchemaVillageRepositoryCommitsResponse"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Forbidden */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Not Found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Not Implemented */
            501: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Bad Gateway */
            502: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
        };
    };
    batchShareProjectDeprecated: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Collective identifier */
                id: components["schemas"]["SchemaVillageUUID"];
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["SchemaVillageBatchShareRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageBatchShareResponse"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Forbidden */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Not Found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Conflict */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Unprocessable Entity */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
        };
    };
    batchReviewSharesDeprecated: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Collective identifier */
                id: components["schemas"]["SchemaVillageUUID"];
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["SchemaVillageBatchReviewRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageBatchReviewResponse"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Forbidden */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
        };
    };
    batchShareSelectionDeprecated: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Collective identifier */
                id: components["schemas"]["SchemaVillageUUID"];
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["SchemaVillageBatchShareSelectionRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageBatchShareResponse"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description The caller may not contribute to the collective (code membership), or the collective's policy refuses the request as a whole (code policy). */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageContributionErrorResponse"];
                };
            };
            /** @description Not Found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description The whole request is refused and nothing is written (code moved, missing, private_unapproved, conflict or stale_selection); details lists every offending transcript with its code. */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageContributionErrorResponse"];
                };
            };
            /** @description Request Entity Too Large */
            413: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
        };
    };
    reviewShareDeprecated: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Collective identifier */
                id: components["schemas"]["SchemaVillageUUID"];
                /** @description Transcript identifier */
                transcriptID: components["schemas"]["SchemaTranscriptID"];
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["SchemaVillageReviewShareRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageReviewShareResponse"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Forbidden */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
        };
    };
    removeGroupTranscriptDeprecated: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Collective identifier */
                id: components["schemas"]["SchemaVillageUUID"];
                /** @description Transcript identifier */
                transcriptID: components["schemas"]["SchemaTranscriptID"];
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
                    "application/json": components["schemas"]["SchemaVillageStatusResponse"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Forbidden */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
        };
    };
    completeGitHubAppInstall: {
        parameters: {
            query: {
                /** @description GitHub App installation ID. */
                installation_id: number;
                /** @description Optional signed installation state. */
                state?: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Redirect to the collective destination. */
            302: {
                headers: {
                    /** @description Redirect destination. */
                    Location: string;
                    [name: string]: unknown;
                };
                content: {
                    "text/html": string;
                };
            };
            /** @description Bad Request. Sent as an HTML page (text/html) when the first recognised media type in Accept is text/html or application/xhtml+xml; otherwise, including with no Accept or *\/*, as a VillageErrorResponse (application/json). The status is the same both ways. */
            400: {
                headers: {
                    /** @description Present only on the text/html variant: a restrictive policy that denies everything by default and allows only the page's styles and web fonts, so the page runs no script, cannot be framed and submits no form. Absent on the application/json variant. */
                    "Content-Security-Policy"?: string;
                    /** @description Present only on the text/html variant, with the value nosniff. Absent on the application/json variant. */
                    "X-Content-Type-Options"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                    "text/html": string;
                };
            };
            /** @description Unauthorized. The request carries no valid session or API key. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Internal Server Error. Sent as an HTML page (text/html) when the first recognised media type in Accept is text/html or application/xhtml+xml; otherwise, including with no Accept or *\/*, as a VillageErrorResponse (application/json). The status is the same both ways. */
            500: {
                headers: {
                    /** @description Present only on the text/html variant: a restrictive policy that denies everything by default and allows only the page's styles and web fonts, so the page runs no script, cannot be framed and submits no form. Absent on the application/json variant. */
                    "Content-Security-Policy"?: string;
                    /** @description Present only on the text/html variant, with the value nosniff. Absent on the application/json variant. */
                    "X-Content-Type-Options"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                    "text/html": string;
                };
            };
            /** @description Not Implemented. Sent as an HTML page (text/html) when the first recognised media type in Accept is text/html or application/xhtml+xml; otherwise, including with no Accept or *\/*, as a VillageErrorResponse (application/json). The status is the same both ways. */
            501: {
                headers: {
                    /** @description Present only on the text/html variant: a restrictive policy that denies everything by default and allows only the page's styles and web fonts, so the page runs no script, cannot be framed and submits no form. Absent on the application/json variant. */
                    "Content-Security-Policy"?: string;
                    /** @description Present only on the text/html variant, with the value nosniff. Absent on the application/json variant. */
                    "X-Content-Type-Options"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                    "text/html": string;
                };
            };
            /** @description Service Unavailable. The account behind the session could not be read; retry after the Retry-After delay. */
            503: {
                headers: {
                    /** @description Seconds to wait before retrying the account lookup behind the session. */
                    "Retry-After": number;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
        };
    };
    startGitHubAppInstall: {
        parameters: {
            query: {
                /** @description Collective to bind to the installation. */
                group_id: components["schemas"]["SchemaVillageUUID"];
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Redirect to the GitHub App installation page. */
            302: {
                headers: {
                    /** @description Redirect destination. */
                    Location: string;
                    [name: string]: unknown;
                };
                content: {
                    "text/html": string;
                };
            };
            /** @description Bad Request. Sent as an HTML page (text/html) when the first recognised media type in Accept is text/html or application/xhtml+xml; otherwise, including with no Accept or *\/*, as a VillageErrorResponse (application/json). The status is the same both ways. */
            400: {
                headers: {
                    /** @description Present only on the text/html variant: a restrictive policy that denies everything by default and allows only the page's styles and web fonts, so the page runs no script, cannot be framed and submits no form. Absent on the application/json variant. */
                    "Content-Security-Policy"?: string;
                    /** @description Present only on the text/html variant, with the value nosniff. Absent on the application/json variant. */
                    "X-Content-Type-Options"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                    "text/html": string;
                };
            };
            /** @description Unauthorized. The request carries no valid session or API key. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Forbidden */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Internal Server Error. Sent as an HTML page (text/html) when the first recognised media type in Accept is text/html or application/xhtml+xml; otherwise, including with no Accept or *\/*, as a VillageErrorResponse (application/json). The status is the same both ways. */
            500: {
                headers: {
                    /** @description Present only on the text/html variant: a restrictive policy that denies everything by default and allows only the page's styles and web fonts, so the page runs no script, cannot be framed and submits no form. Absent on the application/json variant. */
                    "Content-Security-Policy"?: string;
                    /** @description Present only on the text/html variant, with the value nosniff. Absent on the application/json variant. */
                    "X-Content-Type-Options"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                    "text/html": string;
                };
            };
            /** @description Not Implemented. Sent as an HTML page (text/html) when the first recognised media type in Accept is text/html or application/xhtml+xml; otherwise, including with no Accept or *\/*, as a VillageErrorResponse (application/json). The status is the same both ways. */
            501: {
                headers: {
                    /** @description Present only on the text/html variant: a restrictive policy that denies everything by default and allows only the page's styles and web fonts, so the page runs no script, cannot be framed and submits no form. Absent on the application/json variant. */
                    "Content-Security-Policy"?: string;
                    /** @description Present only on the text/html variant, with the value nosniff. Absent on the application/json variant. */
                    "X-Content-Type-Options"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                    "text/html": string;
                };
            };
            /** @description Service Unavailable. The account behind the session could not be read; retry after the Retry-After delay. */
            503: {
                headers: {
                    /** @description Seconds to wait before retrying the account lookup behind the session. */
                    "Retry-After": number;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
        };
    };
    receiveGitHubWebhook: {
        parameters: {
            query?: never;
            header: {
                /** @description GitHub event name */
                "X-GitHub-Event": string;
                /** @description Unique delivery identifier; Village records it so a redelivery is idempotent */
                "X-GitHub-Delivery": string;
                /** @description HMAC SHA-256 of the raw body under the App webhook secret */
                "X-Hub-Signature-256": string;
            };
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["SchemaVillageGitHubWebhookPayload"];
            };
        };
        responses: {
            /** @description Accepted */
            202: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageStatusResponse"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Not Implemented */
            501: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
        };
    };
    getVillageAPIDocument: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description An OpenAPI 3.1 document: the frozen Village API document the server pins. Only its envelope is described here; the document itself is the contract for its members. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OpenapiVillageAPIDocument"];
                };
            };
        };
    };
    searchOrganizations: {
        parameters: {
            query?: {
                /** @description Trimmed search text; empty returns an empty list. */
                q?: string;
                /** @description Positive integer; defaults to 10 and is capped at 50. Invalid values are ignored. */
                limit?: string;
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
                    "application/json": components["schemas"]["SchemaVillageOrganizationSearchResponse"];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
        };
    };
    getVillageOrganizationCollectives: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                login: string;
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
                    "application/json": components["schemas"]["SchemaVillageOrganizationCollectivesResponse"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Not Found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
        };
    };
    listPullableTranscripts: {
        parameters: {
            query?: {
                page?: number;
                limit?: number;
                /** @description Optional comma-separated collective identifiers. Narrows the list to transcripts with an approved share into any listed collective the caller belongs to. Omission, or only empty elements, lists every pullable transcript. */
                collectives?: string;
            };
            header?: {
                /** @description Optional. The newest pull contract this client reads, as MAJOR.MINOR.PATCH digits (for example 0.3.0). Village serves the highest version it supports that is no newer than this and no older than its minimum. Omitted or malformed (0.3, v0.3.0, any other text), it is treated as absent and Village serves its default (pullContractVersion), so a client with a buggy header still pulls. Below Village's minimum, the read is refused with 406 and a VillageErrorResponse. */
                "Peasant-Pull-Contract"?: string;
            };
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    /** @description The pull contract version this response was served under. 0.2.0 bodies are the Legacy* envelope; 0.3.0 and any later 0.3.z bodies are the public owner envelope. */
                    "Peasant-Pull-Contract": string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaPullListResponse"] | components["schemas"]["SchemaLegacyPullListResponse"];
                };
            };
            /** @description Not Acceptable */
            406: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
        };
    };
    pullSkipGate: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": components["schemas"]["SchemaPullSkipGateRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaPullSkipGateResponse"];
                };
            };
        };
    };
    getPullTranscript: {
        parameters: {
            query?: never;
            header?: {
                /** @description Optional. The newest pull contract this client reads, as MAJOR.MINOR.PATCH digits (for example 0.3.0). Village serves the highest version it supports that is no newer than this and no older than its minimum. Omitted or malformed (0.3, v0.3.0, any other text), it is treated as absent and Village serves its default (pullContractVersion), so a client with a buggy header still pulls. Below Village's minimum, the read is refused with 406 and a VillageErrorResponse. */
                "Peasant-Pull-Contract"?: string;
            };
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
                    /** @description The pull contract version this response was served under. 0.2.0 bodies are the Legacy* envelope; 0.3.0 and any later 0.3.z bodies are the public owner envelope. */
                    "Peasant-Pull-Contract": string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaPullTranscriptInfo"] | components["schemas"]["SchemaLegacyPullTranscriptInfo"];
                };
            };
            /** @description Not Acceptable */
            406: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
        };
    };
    getPullTranscriptAnnotations: {
        parameters: {
            query?: never;
            header?: {
                /** @description Optional. The newest pull contract this client reads, as MAJOR.MINOR.PATCH digits (for example 0.3.0). Village serves the highest version it supports that is no newer than this and no older than its minimum. Omitted or malformed (0.3, v0.3.0, any other text), it is treated as absent and Village serves its default (pullContractVersion), so a client with a buggy header still pulls. Below Village's minimum, the read is refused with 406 and a VillageErrorResponse. */
                "Peasant-Pull-Contract"?: string;
            };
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
                    /** @description The pull contract version this response was served under. 0.2.0 bodies are the Legacy* envelope; 0.3.0 and any later 0.3.z bodies are the public owner envelope. */
                    "Peasant-Pull-Contract": string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaPullAnnotation"][] | components["schemas"]["SchemaLegacyPullAnnotation"][];
                };
            };
            /** @description Not Acceptable */
            406: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
        };
    };
    getPullTranscriptContent: {
        parameters: {
            query?: never;
            header?: {
                /** @description Optional. The newest pull contract this client reads, as MAJOR.MINOR.PATCH digits (for example 0.3.0). Village serves the highest version it supports that is no newer than this and no older than its minimum. Omitted or malformed (0.3, v0.3.0, any other text), it is treated as absent and Village serves its default (pullContractVersion), so a client with a buggy header still pulls. Below Village's minimum, the read is refused with 406 and a VillageErrorResponse. */
                "Peasant-Pull-Contract"?: string;
            };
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
                    /** @description The pull contract version this response was served under. 0.2.0 bodies are the Legacy* envelope; 0.3.0 and any later 0.3.z bodies are the public owner envelope. */
                    "Peasant-Pull-Contract": string;
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Not Acceptable */
            406: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
        };
    };
    getPullTranscriptPublishMetadata: {
        parameters: {
            query?: never;
            header?: {
                /** @description Optional. The newest pull contract this client reads, as MAJOR.MINOR.PATCH digits (for example 0.3.0). Village serves the highest version it supports that is no newer than this and no older than its minimum. Omitted or malformed (0.3, v0.3.0, any other text), it is treated as absent and Village serves its default (pullContractVersion), so a client with a buggy header still pulls. Below Village's minimum, the read is refused with 406 and a VillageErrorResponse. */
                "Peasant-Pull-Contract"?: string;
            };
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
                    /** @description The pull contract version this response was served under. 0.2.0 bodies are the Legacy* envelope; 0.3.0 and any later 0.3.z bodies are the public owner envelope. */
                    "Peasant-Pull-Contract": string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaAuthoritativePublishRequest"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Not Found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Not Acceptable */
            406: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
        };
    };
    getPullRequestAttachment: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Repository owner login */
                owner: string;
                /** @description Repository name */
                name: string;
                /** @description Pull request number */
                number: number;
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
                    "application/json": components["schemas"]["SchemaVillagePullRequestAttachmentResponse"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Forbidden */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Not Found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
        };
    };
    detachPullRequestAttachment: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Repository owner login */
                owner: string;
                /** @description Repository name */
                name: string;
                /** @description Pull request number */
                number: number;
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
                    "application/json": components["schemas"]["SchemaVillagePullRequestAttachmentResponse"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Forbidden */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Not Found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Conflict */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Bad Gateway */
            502: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
        };
    };
    confirmPullRequestAttachment: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Repository owner login */
                owner: string;
                /** @description Repository name */
                name: string;
                /** @description Pull request number */
                number: number;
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
                    "application/json": components["schemas"]["SchemaVillagePullRequestAttachmentResponse"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Forbidden */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Not Found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Conflict */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Bad Gateway */
            502: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
        };
    };
    getSchemaVersion: {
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
                    "application/json": components["schemas"]["SchemaSchemaVersionResponse"];
                };
            };
        };
    };
    listTags: {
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
                    "application/json": components["schemas"]["SchemaVillageTagUsage"][];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
        };
    };
    listPopularTags: {
        parameters: {
            query?: {
                /** @description Positive integer; defaults to 10. Invalid values are ignored. */
                limit?: string;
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
                    "application/json": components["schemas"]["SchemaVillageTagUsage"][];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
        };
    };
    listTranscriptGroupMembers: {
        parameters: {
            query: {
                /** @description Opaque scope returned by the originating grouped list */
                scope: string;
                page?: number;
                limit?: number;
            };
            header?: never;
            path: {
                /** @description Stable helper group identifier */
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
                    "application/json": components["schemas"]["SchemaVillageHelperMembersPayload"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Forbidden */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Conflict */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
        };
    };
    listTranscripts: {
        parameters: {
            query?: {
                /** @description Set to grouped to request helper-group list items; omission preserves the flat response. */
                view?: components["schemas"]["OpenapiVillageGroupedView"];
                page?: number;
                /** @description Grouped-view page size. The flat response is paged with per_page instead. */
                limit?: number;
                /** @description Flat-response page size: 25, 50, or 100. Omitted reads 25. The response echoes it as per_page and bounds next_items with it. */
                per_page?: components["schemas"]["SchemaPageSize"];
                /** @description Search text. Matches repository identity only on rows whose repository this viewer may see; the withheld repository fields of an anonymous owner's transcript are never searched. */
                q?: string;
                provider?: string;
                /** @description Username filter. Matches only owners this viewer may see as a profile; an owner shown as anonymous never matches. */
                owner?: string;
                /** @description Project filter. Matches only rows whose repository this viewer may see; a transcript whose owner is anonymous to this viewer never matches. */
                project?: string;
                /** @description Repository filter. Matches only rows whose repository this viewer may see; a transcript whose owner is anonymous to this viewer never matches. */
                repo?: string;
                /** @description Organization filter. Matches only owners this viewer may see as a profile; an owner shown as anonymous never matches. */
                org?: string;
                tags?: string;
                origin?: components["schemas"]["SchemaSessionOrigin"];
                sort?: string;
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
                    "application/json": components["schemas"]["SchemaVillageTranscriptListResponse"] | components["schemas"]["SchemaVillageSessionListPayload"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
        };
    };
    publishTranscript: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "multipart/form-data": components["schemas"]["FormDataOpenapiTranscriptPublishMultipartRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaAuthoritativePublishResponse"];
                };
            };
            /** @description Created */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaAuthoritativePublishResponse"];
                };
            };
        };
    };
    publishTranscriptBatch: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Unauthorized. The request carries no valid session or API key. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Not Implemented. Batch publish has no behaviour; the request is not read. */
            501: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Service Unavailable. The account behind the session could not be read; retry after the Retry-After delay. */
            503: {
                headers: {
                    /** @description Seconds to wait before retrying the account lookup behind the session. */
                    "Retry-After": number;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
        };
    };
    startTranscriptUpload: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["SchemaVillageTranscriptUploadRequest"];
            };
        };
        responses: {
            /** @description Created */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageTranscriptUpload"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Unauthorized. The request carries no valid session or API key. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Content Too Large. A document is over 134217728 bytes, the most Village reads in one publish document. Nothing is started. */
            413: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Too Many Requests. The account has too many open uploads, or they announce too many bytes together. Nothing is started; complete or cancel an open upload first. */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Service Unavailable. Either the account behind the session could not be read, in which case Retry-After is set, or the operation's own dependency is unavailable. */
            503: {
                headers: {
                    /** @description Seconds to wait before retrying. Present only when the account lookup behind the session failed. */
                    "Retry-After"?: number;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
        };
    };
    cancelTranscriptUpload: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Upload identifier */
                id: components["schemas"]["SchemaVillageUUID"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description The upload and its parts are gone. */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Unauthorized. The request carries no valid session or API key. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Not Found. No open upload has this id for the caller: it is unknown, it expired, it was cancelled or published, or it belongs to another account. The answer does not say which. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Service Unavailable. Either the account behind the session could not be read, in which case Retry-After is set, or the operation's own dependency is unavailable. */
            503: {
                headers: {
                    /** @description Seconds to wait before retrying. Present only when the account lookup behind the session failed. */
                    "Retry-After"?: number;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
        };
    };
    completeTranscriptUpload: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Upload identifier */
                id: components["schemas"]["SchemaVillageUUID"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description The publish replaced a transcript. The complete authoritative receipt. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaAuthoritativePublishResponse"];
                };
            };
            /** @description The publish created a transcript. The complete authoritative receipt. */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaAuthoritativePublishResponse"];
                };
            };
            /** @description Bad Request. The upload id is malformed, or the publish refused the documents. Nothing is published and the upload stays open. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Unauthorized. The request carries no valid session or API key. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Not Found. No open upload has this id for the caller: it is unknown, it expired, it was cancelled or published, or it belongs to another account. The answer does not say which. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Conflict. The publish refused the documents with its own conflict. Nothing is published and the upload stays open. */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Precondition Failed. Parts are missing. Nothing is published and the upload stays open; send the missing parts, then complete it again. */
            412: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Unprocessable Content. The publish refused the documents. Nothing is published and the upload stays open. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Service Unavailable. Either the account behind the session could not be read, in which case Retry-After is set, or the operation's own dependency is unavailable. */
            503: {
                headers: {
                    /** @description Seconds to wait before retrying. Present only when the account lookup behind the session failed. */
                    "Retry-After"?: number;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
        };
    };
    putTranscriptUploadPart: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Upload identifier */
                id: components["schemas"]["SchemaVillageUUID"];
                /** @description Part number, from 1 */
                number: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/octet-stream": string;
            };
        };
        responses: {
            /** @description The part is stored. */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Bad Request. The upload id is malformed, the upload has no part with this number, or the body is the wrong size for the part. The part is not stored. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Unauthorized. The request carries no valid session or API key. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Not Found. No open upload has this id for the caller: it is unknown, it expired, it was cancelled or published, or it belongs to another account. The answer does not say which. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Request Timeout. The body stopped arriving, so the part is not stored. Send the part again. */
            408: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Service Unavailable. Either the account behind the session could not be read, in which case Retry-After is set, or the operation's own dependency is unavailable. */
            503: {
                headers: {
                    /** @description Seconds to wait before retrying. Present only when the account lookup behind the session failed. */
                    "Retry-After"?: number;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
        };
    };
    getTranscriptMetadata: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Transcript identifier */
                id: components["schemas"]["SchemaTranscriptID"];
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
                    "application/json": components["schemas"]["SchemaVillageTranscriptMetadataResponse"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Not Found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Gone. The transcript was retracted by its publisher; its content has been deleted and cannot be shown. Only the last audience of the transcript sees this answer; every other viewer receives the same 404 as an unknown id. */
            410: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
        };
    };
    deleteTranscript: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Transcript identifier */
                id: components["schemas"]["SchemaTranscriptID"];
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
                    "application/json": components["schemas"]["SchemaVillageStatusResponse"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Unauthorized. The request carries no valid session or API key. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Forbidden */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Not Found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Service Unavailable. Either the account behind the session could not be read, in which case Retry-After is set, or the operation's own dependency is unavailable. */
            503: {
                headers: {
                    /** @description Seconds to wait before retrying. Present only when the account lookup behind the session failed. */
                    "Retry-After"?: number;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
        };
    };
    updateTranscript: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Transcript identifier */
                id: components["schemas"]["SchemaTranscriptID"];
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["SchemaOwnerTranscriptUpdateRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaOwnerTranscriptUpdateResponse"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OpenapiTranscriptUpdateErrorResponse"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OpenapiTranscriptUpdateErrorResponse"];
                };
            };
            /** @description Forbidden */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OpenapiTranscriptUpdateErrorResponse"];
                };
            };
            /** @description Not Found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OpenapiTranscriptUpdateErrorResponse"];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OpenapiTranscriptUpdateErrorResponse"];
                };
            };
        };
    };
    listTranscriptAnnotations: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Transcript identifier */
                id: components["schemas"]["SchemaTranscriptID"];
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
                    "application/json": components["schemas"]["SchemaVillageTranscriptAnnotationsResponse"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Not Found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
        };
    };
    createTranscriptAnnotation: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Transcript identifier */
                id: components["schemas"]["SchemaTranscriptID"];
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["SchemaVillageManualAnnotationRequest"];
            };
        };
        responses: {
            /** @description Created */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaAnnotationSummary"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Unauthorized. The request carries no valid session or API key. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Not Found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Service Unavailable. The account behind the session could not be read; retry after the Retry-After delay. */
            503: {
                headers: {
                    /** @description Seconds to wait before retrying the account lookup behind the session. */
                    "Retry-After": number;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
        };
    };
    listTranscriptAttestations: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Transcript identifier */
                id: components["schemas"]["SchemaTranscriptID"];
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
                    "application/json": components["schemas"]["SchemaVillageTranscriptAttestation"][];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Not Found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
        };
    };
    createTranscriptAttestation: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Transcript identifier */
                id: components["schemas"]["SchemaTranscriptID"];
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["SchemaVillageCreateAttestationRequest"];
            };
        };
        responses: {
            /** @description Created */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageTranscriptAttestation"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Unauthorized. The request carries no valid session or API key. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Forbidden. The caller is not a verified member of the organization, or the same attestation already exists; the database refusal is not told apart. */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Not Found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Service Unavailable. The account behind the session could not be read; retry after the Retry-After delay. */
            503: {
                headers: {
                    /** @description Seconds to wait before retrying the account lookup behind the session. */
                    "Retry-After": number;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
        };
    };
    deleteTranscriptAttestation: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Transcript identifier (not checked by this operation) */
                id: components["schemas"]["SchemaTranscriptID"];
                /** @description Attestation identifier */
                attestationID: components["schemas"]["SchemaVillageUUID"];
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
                    "application/json": components["schemas"]["SchemaVillageStatusResponse"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Unauthorized. The request carries no valid session or API key. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Service Unavailable. The account behind the session could not be read; retry after the Retry-After delay. */
            503: {
                headers: {
                    /** @description Seconds to wait before retrying the account lookup behind the session. */
                    "Retry-After": number;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
        };
    };
    listTranscriptCollectives: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Transcript identifier */
                id: components["schemas"]["SchemaTranscriptID"];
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
                    "application/json": components["schemas"]["SchemaVillageTranscriptCollectivesResponse"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Not Found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
        };
    };
    listTranscriptCommits: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Transcript identifier */
                id: components["schemas"]["SchemaTranscriptID"];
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
                    "application/json": components["schemas"]["SchemaVillageTranscriptCommitsResponse"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Not Found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
        };
    };
    getTranscriptContent: {
        parameters: {
            query?: {
                /** @description Set to data to get the files of the published images too. Without it a published image reads not_published, so a reader that does not know published images still opens the transcript. The paged reads always name a published image by its ref, which getTranscriptImage serves. */
                images?: "data";
            };
            header?: never;
            path: {
                /** @description Transcript identifier */
                id: components["schemas"]["SchemaTranscriptID"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    /** @description The bare content_hash, without quotes, of the stored copy this response was served from; it is not a hash of the served bytes. A rewrite on read sends the new hash, and withholding repository fields for an anonymous owner does not change it. Absent while village holds no hash for the served copy. A reader highlights flagged turns only when it equals transcript.content_hash from the metadata read. A plain header, not an ETag. */
                    "Village-Content-Hash"?: components["schemas"]["SchemaTranscriptContentHash"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaTranscriptContent"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Not Found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Gone. The transcript's stored content has been lost and cannot be loaded; an operator recorded the loss. Access is decided first, so a viewer who may not read the transcript receives 404. */
            410: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
        };
    };
    getTranscriptHeader: {
        parameters: {
            query?: {
                /** @description Optional revision to read; omission selects the current revision. */
                revision?: string;
                /** @description Optional projection identity to revalidate; a mismatch requires reload. */
                representation?: string;
            };
            header?: {
                /** @description Optional entity tag of the previously authorized header. */
                "If-None-Match"?: string;
            };
            path: {
                /** @description Transcript identifier */
                id: components["schemas"]["SchemaTranscriptID"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    /** @description private, no-cache when the revision is named; no-store when no revision is named or a migration rewrite was not installed. */
                    "Cache-Control"?: string;
                    /** @description Entity tag over the authorized header's revalidation inputs. */
                    ETag?: string;
                    /** @description Authorization, Cookie */
                    Vary?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaTranscriptContentHeader"];
                };
            };
            /** @description Not modified after authorization and revalidation. */
            304: {
                headers: {
                    /** @description private, no-cache when the revision is named; no-store when no revision is named or a migration rewrite was not installed. */
                    "Cache-Control"?: string;
                    /** @description Entity tag over the authorized header's revalidation inputs. */
                    ETag?: string;
                    /** @description Authorization, Cookie */
                    Vary?: string;
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Bad Request */
            400: {
                headers: {
                    /** @description private, no-store for a successful read; no-store for a refusal. */
                    "Cache-Control"?: string;
                    /** @description Authorization, Cookie */
                    Vary?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Not Found */
            404: {
                headers: {
                    /** @description private, no-store for a successful read; no-store for a refusal. */
                    "Cache-Control"?: string;
                    /** @description Authorization, Cookie */
                    Vary?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Conflict */
            409: {
                headers: {
                    /** @description private, no-store for a successful read; no-store for a refusal. */
                    "Cache-Control"?: string;
                    /** @description Authorization, Cookie */
                    Vary?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Gone. The transcript's stored content has been lost and cannot be loaded; an operator recorded the loss. Access is decided first, so a viewer who may not read the transcript receives 404. */
            410: {
                headers: {
                    /** @description private, no-store for a successful read; no-store for a refusal. */
                    "Cache-Control"?: string;
                    /** @description Authorization, Cookie */
                    Vary?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    /** @description private, no-store for a successful read; no-store for a refusal. */
                    "Cache-Control"?: string;
                    /** @description Authorization, Cookie */
                    Vary?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Service Unavailable */
            503: {
                headers: {
                    /** @description private, no-store for a successful read; no-store for a refusal. */
                    "Cache-Control"?: string;
                    /** @description When to retry a temporary load or admission refusal. */
                    "Retry-After"?: string;
                    /** @description Authorization, Cookie */
                    Vary?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
        };
    };
    getTranscriptImage: {
        parameters: {
            query?: never;
            header?: {
                /** @description Optional entity tag of the image as it was served before. */
                "If-None-Match"?: string;
            };
            path: {
                /** @description Transcript identifier */
                id: components["schemas"]["SchemaTranscriptID"];
                /** @description Lowercase 64-hex sha256 of the image file, from an image part of the transcript */
                ref: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description The image file, image/png or image/jpeg, exactly as it was published. */
            200: {
                headers: {
                    /** @description Only the reader's own browser may keep the image, and it asks again before each use. */
                    "Cache-Control": "private, no-cache";
                    /** @description Nothing in the file may run or load anything. */
                    "Content-Security-Policy": "default-src 'none'; sandbox";
                    /** @description The quoted ref. */
                    ETag: string;
                    /** @description The media type is the declared one. */
                    "X-Content-Type-Options": "nosniff";
                    /** @description The image is not for search engines. */
                    "X-Robots-Tag": "noindex";
                    [name: string]: unknown;
                };
                content: {
                    "image/jpeg": string;
                    "image/png": string;
                };
            };
            /** @description The reader may still read the transcript, and the image is the one named in If-None-Match. */
            304: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Not Found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Gone. The transcript's stored content has been lost and cannot be loaded; an operator recorded the loss. Access is decided first, so a viewer who may not read the transcript receives 404. */
            410: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Service Unavailable */
            503: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
        };
    };
    listTranscriptPullRequests: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Transcript identifier */
                id: components["schemas"]["SchemaTranscriptID"];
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
                    "application/json": components["schemas"]["SchemaVillageTranscriptPullRequestsResponse"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Not Found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Too Many Requests */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
        };
    };
    getTranscriptSegments: {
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
                /** @description Transcript identifier */
                id: components["schemas"]["SchemaTranscriptID"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    /** @description private, no-store for a successful read; no-store for a refusal. */
                    "Cache-Control"?: string;
                    /** @description Authorization, Cookie */
                    Vary?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaTranscriptSegmentDirectory"] | components["schemas"]["SchemaPositionedDirectory"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    /** @description private, no-store for a successful read; no-store for a refusal. */
                    "Cache-Control"?: string;
                    /** @description Authorization, Cookie */
                    Vary?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Not Found */
            404: {
                headers: {
                    /** @description private, no-store for a successful read; no-store for a refusal. */
                    "Cache-Control"?: string;
                    /** @description Authorization, Cookie */
                    Vary?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Conflict */
            409: {
                headers: {
                    /** @description private, no-store for a successful read; no-store for a refusal. */
                    "Cache-Control"?: string;
                    /** @description Authorization, Cookie */
                    Vary?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Gone. The transcript's stored content has been lost and cannot be loaded; an operator recorded the loss. Access is decided first, so a viewer who may not read the transcript receives 404. */
            410: {
                headers: {
                    /** @description private, no-store for a successful read; no-store for a refusal. */
                    "Cache-Control"?: string;
                    /** @description Authorization, Cookie */
                    Vary?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    /** @description private, no-store for a successful read; no-store for a refusal. */
                    "Cache-Control"?: string;
                    /** @description Authorization, Cookie */
                    Vary?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Service Unavailable */
            503: {
                headers: {
                    /** @description private, no-store for a successful read; no-store for a refusal. */
                    "Cache-Control"?: string;
                    /** @description When to retry a temporary load or admission refusal. */
                    "Retry-After"?: string;
                    /** @description Authorization, Cookie */
                    Vary?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
        };
    };
    locateTranscriptEntry: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Transcript identifier */
                id: components["schemas"]["SchemaTranscriptID"];
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["SchemaTranscriptEntryLocateRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    /** @description private, no-store for a successful read; no-store for a refusal. */
                    "Cache-Control"?: string;
                    /** @description Authorization, Cookie */
                    Vary?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaTranscriptEntryMatch"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    /** @description private, no-store for a successful read; no-store for a refusal. */
                    "Cache-Control"?: string;
                    /** @description Authorization, Cookie */
                    Vary?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Not Found */
            404: {
                headers: {
                    /** @description private, no-store for a successful read; no-store for a refusal. */
                    "Cache-Control"?: string;
                    /** @description Authorization, Cookie */
                    Vary?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Conflict */
            409: {
                headers: {
                    /** @description private, no-store for a successful read; no-store for a refusal. */
                    "Cache-Control"?: string;
                    /** @description Authorization, Cookie */
                    Vary?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Gone. The transcript's stored content has been lost and cannot be loaded; an operator recorded the loss. Access is decided first, so a viewer who may not read the transcript receives 404. */
            410: {
                headers: {
                    /** @description private, no-store for a successful read; no-store for a refusal. */
                    "Cache-Control"?: string;
                    /** @description Authorization, Cookie */
                    Vary?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    /** @description private, no-store for a successful read; no-store for a refusal. */
                    "Cache-Control"?: string;
                    /** @description Authorization, Cookie */
                    Vary?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Service Unavailable */
            503: {
                headers: {
                    /** @description private, no-store for a successful read; no-store for a refusal. */
                    "Cache-Control"?: string;
                    /** @description When to retry a temporary load or admission refusal. */
                    "Retry-After"?: string;
                    /** @description Authorization, Cookie */
                    Vary?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
        };
    };
    getTranscriptSegment: {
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
                /** @description Transcript identifier */
                id: components["schemas"]["SchemaTranscriptID"];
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
                    /** @description private, no-store for a successful read; no-store for a refusal. */
                    "Cache-Control"?: string;
                    /** @description Authorization, Cookie */
                    Vary?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaTranscriptSegment"] | components["schemas"]["SchemaPositionedSegment"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    /** @description private, no-store for a successful read; no-store for a refusal. */
                    "Cache-Control"?: string;
                    /** @description Authorization, Cookie */
                    Vary?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Not Found */
            404: {
                headers: {
                    /** @description private, no-store for a successful read; no-store for a refusal. */
                    "Cache-Control"?: string;
                    /** @description Authorization, Cookie */
                    Vary?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Conflict */
            409: {
                headers: {
                    /** @description private, no-store for a successful read; no-store for a refusal. */
                    "Cache-Control"?: string;
                    /** @description Authorization, Cookie */
                    Vary?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Gone. The transcript's stored content has been lost and cannot be loaded; an operator recorded the loss. Access is decided first, so a viewer who may not read the transcript receives 404. */
            410: {
                headers: {
                    /** @description private, no-store for a successful read; no-store for a refusal. */
                    "Cache-Control"?: string;
                    /** @description Authorization, Cookie */
                    Vary?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    /** @description private, no-store for a successful read; no-store for a refusal. */
                    "Cache-Control"?: string;
                    /** @description Authorization, Cookie */
                    Vary?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Service Unavailable */
            503: {
                headers: {
                    /** @description private, no-store for a successful read; no-store for a refusal. */
                    "Cache-Control"?: string;
                    /** @description When to retry a temporary load or admission refusal. */
                    "Retry-After"?: string;
                    /** @description Authorization, Cookie */
                    Vary?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
        };
    };
    shareTranscriptWithGroups: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Transcript identifier */
                id: components["schemas"]["SchemaTranscriptID"];
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["SchemaVillageShareTranscriptRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageTranscriptShare"][];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Forbidden */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Not Found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Conflict */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
        };
    };
    unshareTranscriptFromGroup: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Transcript identifier */
                id: components["schemas"]["SchemaTranscriptID"];
                /** @description Collective identifier */
                groupID: components["schemas"]["SchemaVillageUUID"];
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
                    "application/json": components["schemas"]["SchemaVillageStatusResponse"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Forbidden */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Not Found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
        };
    };
    getTranscriptWindow: {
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
                /** @description Transcript identifier */
                id: components["schemas"]["SchemaTranscriptID"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    /** @description private, no-store for a successful read; no-store for a refusal. */
                    "Cache-Control"?: string;
                    /** @description Authorization, Cookie */
                    Vary?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaTranscriptWindow"] | components["schemas"]["SchemaPositionedWindow"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    /** @description private, no-store for a successful read; no-store for a refusal. */
                    "Cache-Control"?: string;
                    /** @description Authorization, Cookie */
                    Vary?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Not Found */
            404: {
                headers: {
                    /** @description private, no-store for a successful read; no-store for a refusal. */
                    "Cache-Control"?: string;
                    /** @description Authorization, Cookie */
                    Vary?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Conflict */
            409: {
                headers: {
                    /** @description private, no-store for a successful read; no-store for a refusal. */
                    "Cache-Control"?: string;
                    /** @description Authorization, Cookie */
                    Vary?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Gone. The transcript's stored content has been lost and cannot be loaded; an operator recorded the loss. Access is decided first, so a viewer who may not read the transcript receives 404. */
            410: {
                headers: {
                    /** @description private, no-store for a successful read; no-store for a refusal. */
                    "Cache-Control"?: string;
                    /** @description Authorization, Cookie */
                    Vary?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    /** @description private, no-store for a successful read; no-store for a refusal. */
                    "Cache-Control"?: string;
                    /** @description Authorization, Cookie */
                    Vary?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Service Unavailable */
            503: {
                headers: {
                    /** @description private, no-store for a successful read; no-store for a refusal. */
                    "Cache-Control"?: string;
                    /** @description When to retry a temporary load or admission refusal. */
                    "Retry-After"?: string;
                    /** @description Authorization, Cookie */
                    Vary?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
        };
    };
    listMyCollectiveContributions: {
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
                    "application/json": components["schemas"]["SchemaVillageContributedCollectivesResponse"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
        };
    };
    listMyCollectiveSubmissions: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Collective identifier */
                groupId: components["schemas"]["SchemaVillageUUID"];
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
                    "application/json": components["schemas"]["SchemaVillageCollectiveSubmission"][];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Not Found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
        };
    };
    listShareEventHistory: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Collective identifier */
                groupId: components["schemas"]["SchemaVillageUUID"];
                /** @description Transcript identifier */
                transcriptId: components["schemas"]["SchemaTranscriptID"];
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
                    "application/json": components["schemas"]["SchemaVillageShareEvent"][];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Not Found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
        };
    };
    setMyNotificationEmail: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["SchemaVillageSetNotificationEmailRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageUserSettings"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Too Many Requests */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Not Implemented */
            501: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
        };
    };
    removeMyNotificationEmail: {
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
                    "application/json": components["schemas"]["SchemaVillageUserSettings"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
        };
    };
    verifyMyNotificationEmail: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["SchemaVillageVerifyNotificationEmailRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageUserSettings"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
        };
    };
    listMyInvitations: {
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
                    "application/json": components["schemas"]["SchemaVillageMyInvitationsResponse"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
        };
    };
    acceptMyInvitation: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Invitation identifier */
                invitationID: components["schemas"]["SchemaVillageUUID"];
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
                    "application/json": components["schemas"]["SchemaVillageCollectiveStatusRoleResponse"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Not Found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
        };
    };
    declineMyInvitation: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Invitation identifier */
                invitationID: components["schemas"]["SchemaVillageUUID"];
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
                    "application/json": components["schemas"]["SchemaVillageStatusResponse"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Not Found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
        };
    };
    setMyProjectDisplayName: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                projectHash: components["schemas"]["SchemaProjectHash"];
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["SchemaVillageProjectDisplayNameRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageResolvedProject"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Unauthorized. The request carries no valid session or API key. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Not Found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Service Unavailable. The account behind the session could not be read; retry after the Retry-After delay. */
            503: {
                headers: {
                    /** @description Seconds to wait before retrying the account lookup behind the session. */
                    "Retry-After": number;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
        };
    };
    clearMyProjectDisplayName: {
        parameters: {
            query?: never;
            header?: never;
            path: {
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
                    "application/json": components["schemas"]["SchemaVillageResolvedProject"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Unauthorized. The request carries no valid session or API key. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Not Found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Service Unavailable. The account behind the session could not be read; retry after the Retry-After delay. */
            503: {
                headers: {
                    /** @description Seconds to wait before retrying the account lookup behind the session. */
                    "Retry-After": number;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
        };
    };
    listMyPromptRequests: {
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
                    "application/json": components["schemas"]["SchemaVillagePromptRequestsResponse"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
        };
    };
    getMySettings: {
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
                    "application/json": components["schemas"]["SchemaVillageUserSettings"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
        };
    };
    updateMySettings: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["SchemaVillageUpdateUserSettingsRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageUserSettings"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
        };
    };
    getMyStats: {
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
                    "application/json": components["schemas"]["SchemaVillageUserStats"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
        };
    };
    getUserProfile: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                username: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description A person as another viewer sees them. The server resolves anonymity per viewer; consumers render what they receive and never re-derive the rule. profile carries id, username, display_name, and avatar_url; anonymous carries only its kind, with no id. Readers treat an unknown kind as anonymous. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillagePublicOwner"];
                };
            };
            /** @description Not Found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
        };
    };
    listUserOrganizations: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                username: string;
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
                    "application/json": components["schemas"]["SchemaVillageListUserOrganization"][];
                };
            };
            /** @description Not Found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
        };
    };
    getUserProject: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                username: string;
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
                    "application/json": components["schemas"]["SchemaVillageUserProjectResponse"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Not Found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageErrorResponse"];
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
            /** @description Process is alive. */
            200: {
                headers: {
                    /** @description no-store: a conforming cache does not store the response, so each probe is answered by the process. */
                    "Cache-Control": string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SchemaVillageHealthResponse"];
                };
            };
        };
    };
}
