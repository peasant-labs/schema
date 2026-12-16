# Content capability negotiation

This document is the authoritative specification and contributor policy for
optional transcript content whose loss would change meaning, provenance, or
safety. The protocol prevents a server from accepting a payload while silently
discarding data the user was told would be preserved. The same discovery list
also carries server behaviour tokens, a second closed set that says what a
server does and nothing about transcript content (see
[Server behaviour tokens](#server-behaviour-tokens)).

## Normative wire behavior

### Discovery

`GET /api/v1/schema/version` may return `contentCapabilities`, a flat array of
opaque revision-token strings. It carries tokens of two closed sets that share
no token: content tokens, listed by `AllContentCapabilities`, and server
behaviour tokens, listed by `AllServerBehaviourCapabilities`. A content reader
takes its tokens with `KnownContentCapabilities`; a behaviour reader takes its
tokens with `KnownServerBehaviourCapabilities`. Each drops the other set's
tokens as unknown.

```json
{
  "contentCapabilities": ["observed_model_v1"]
}
```

OpenAPI array items are intentionally open `type: string`, not an `enum`. A
newer server may advertise a future token and an older generated client must
still parse the response and ignore that token. Go and TypeScript usage APIs
separately expose a strongly typed, closed inventory of tokens known to their
pinned schema release.

Matching is exact set membership. The `_v1` suffix is opaque revision identity,
not Semantic Versioning. Clients MUST NOT parse suffixes, compare revisions, or
infer version ranges.

- Omission and `[]` both mean no capabilities. JSON `null` is invalid.
- Clients ignore unknown tokens.
- Servers emit only tokens of the two sets in their pinned schema release, and
  build the list with `CapabilityAdvertisement`, which sorts and deduplicates it.
  A server must not pass that merged list to
  `ValidateContentCapabilityAdvertisements`, which refuses every token outside
  the content set; it checks the list it serves with
  `ValidateCapabilityAdvertisements`, which accepts tokens of both sets, sorted
  and unique.
- Duplicate server emission is invalid. Clients tolerate and deduplicate it.
- Ordering has no meaning. Canonical server serialization deduplicates and sorts
  tokens lexicographically.
- Advertisement is deployment-specific. It describes behavior proven by the
  currently deployed code and migrations, not behavior implied merely by an API
  version.

### `observed_model_v1`

A publication requires `observed_model_v1` if any emitted turn has
`observedModel`. This includes nested or subagent assistant turns. The
session-level seed `model` alone does not require the capability.

A client MUST negotiate immediately before remote publication. If the remote
deployment does not advertise every required token, the client MUST refuse
before upload and MUST NOT silently strip or downgrade evidence. A dry-run does
local payload validation and requirement derivation without network negotiation
or upload. Explicit, user-invoked stripping is a possible future feature and is
outside this protocol.

A server advertising `observed_model_v1` guarantees that it:

1. validates that every `observedModel` is valid and belongs only to an
   assistant-role turn before persistence;
2. creates no database, blob, or other persistence side effects for invalid
   evidence; and
3. preserves every accepted `observedModel` string byte-exactly through storage,
   typed migration, rewrite, serving, and pull.

Nested and subagent assistant turns use the assistant role and receive the same
validation. Byte-exact preservation applies to string values, not JSON envelope
whitespace or object-key order.

### `session_graph_provenance_v1`

A publication requires `session_graph_provenance_v1` when its durable session
detail contains a measured `inputSubmissionCount` (including zero), a root
session ID, any nonempty purpose (including `unknown`), a relationship, retained
earlier history, or provenance on a turn or folded tool call/result. A source
entry reference by itself does not require this token.

Requirement derivation uses the durable `SessionDetailPayload`, never read-only
navigation metadata or a caller flag. It traverses every main turn at every
depth, every earlier-history partition, and every folded call and result. The
same traversal continues to derive `content_parts_v1`, `detailed_usage_v1`,
`native_metadata_v1`, `observed_model_v1`, and `tool_namespace_v1`; required
tokens are returned once in lexicographic order.

An offline scan validates and derives requirements without contacting a
receiver. It does not establish remote support. Before an actual publication,
the client must fetch the receiver's current advertisement and refuse before
upload if this exact token is absent. Clients must not remove optional graph
evidence to bypass refusal. Plain local export needs no receiver and preserves
the evidence. Navigation-only read metadata does not change the requirement.

A server advertises this token only after its deployed validation, storage,
migration, rewrite, serving, and pull paths preserve the accepted graph evidence.

### `tool_namespace_v1`

A publication requires `tool_namespace_v1` whenever any tool call has a
`namespace` member, including the empty string and pending tool calls. Namespace
is independent of `name`: omission means not recorded, while a present string
is exact source evidence after normal producer redaction. Producers MUST NOT
trim, lowercase, split, concatenate it into `name`, or infer an extension identity.
Null, non-string values, invalid Unicode, and duplicate JSON members (including
escaped-equivalent keys) are invalid at the public raw boundaries. Typed value
validators also reject invalid Unicode. No namespace-specific size or vocabulary
limit applies; existing whole-document safety limits still apply, not the
native-metadata-only budgets.

A deployment advertising this token guarantees validation before persistence and
exact namespace presence and string-value preservation, independently of name,
through storage, typed migration, rewrite, serving, and pull. Invalid evidence
creates no database, blob, or other persistence effects. Losing this field changes
tool identity: a deployment MUST withhold the token until its production-path
preservation proof passes, including a field-loss mutation. An API or package
version alone does not establish support. Missing advertisement requires refusal
before upload, never stripping or name qualification as a downgrade.

Requirements accumulate across every main and earlier-history turn and tool:
`tool_namespace_v1` does not replace `observed_model_v1`, `detailed_usage_v1`,
`native_metadata_v1`, or `session_graph_provenance_v1`. Discovery
remains forward-open with exact set matching and sorted, unique producer output.
Dry-run derives these requirements locally without negotiation or upload.

### `retained_unknown_v1`

A publication requires `retained_unknown_v1` when durable session detail has
nonempty `retainedUnknown` or present `diagnostics` (including `partial: false`).
Missing fields remain backwards compatible. Nonempty retained evidence requires
`diagnostics.partial: true`; outcome and quality are not interpretation state.
The same fields survive a standalone `SessionDetailPayload` export and its
`TranscriptContent` envelope. Publication metadata `diagnostics.partial` must
mirror present durable diagnostics; `BuildAuthoritativePublicationProjections`
checks that mirror before creating authoritative projections.

Each `RetainedUnknownRecord` contains:

- `sourceRef`: nonempty stable opaque source-stream identity, not a raw path;
- `recordIndex`: zero-based position among all source records, including known
  records, assigned by traversal even if native records have no ID or ordinal;
- `position`: zero-based record/block traversal position within the source,
  greater than or equal to `recordIndex`;
- `pointer`: RFC 6901 pointer within the containing record, empty for a whole
  record;
- `namespace`: nonempty native discriminator namespace, such as `record` or
  `message.block`, preventing same-spelled nested kinds from being conflated;
- `kind`: nonempty native discriminator string, deliberately forward-open;
- `payload`: complete redacted JSON **text**, encoded as a string so arbitrary
  native number literals survive JavaScript without rounding, overflow or
  underflow. Receivers do not parse and re-encode it as a JavaScript value.

For each source, positions strictly increase and record indices never decrease.
Within one record, pointers cannot duplicate or overlap (ancestor/descendant).
Indices and positions are safe nonnegative integers through 9007199254740991.
Producers retain the array's original order; receivers never sort or deduplicate
away source occurrences. Harness attribution comes from the containing detail.
The channel is harness-neutral, not Pi native metadata, not conversational turns,
not tool results, and not payload text hidden in warning strings. Unknown-record
display is intentionally deferred.

`payload` must contain exactly one valid JSON value with valid Unicode and no
duplicate object members, including escaped-equivalent keys. Large numeric
literals remain legal because no number conversion occurs. Ordinary producer
redaction applies before durable storage or publication, including unknown
nested data. Additional fields on recognized native records do not by themselves
make a record unknown; malformed known fields remain invalid.

Invalid retained payloads are untrusted even when a producer claims redaction.
Public rejection diagnostics identify only the retained array index, canonical
`payload` field and safe validation guidance. Native keys, paths, source
references, pointers, snippets and original scanner messages or cause chains
must never be copied into those diagnostics. This error boundary does not change
JSON acceptance or mutate the rejected payload.

Raw detail and envelope decoders reject noncanonical case-fold aliases of known
wire keys before typed decoding can overwrite validated evidence. This includes
nested diagnostics and source evidence as well as existing model, usage, native
metadata and provenance fields. Truly unrelated additive keys remain compatible.
This key rule does not reinterpret the native JSON text inside `payload`, where
JSON member names are case-sensitive and both `kind` and `Kind` may coexist.

Existing whole-document 8 MiB and depth-64 boundaries remain in force. The decoded
payload text is also checked at those bounds; native-metadata-only limits do not
apply. JSON-string encoding overhead counts toward the actual outer document.
Inbound limits measure the actual raw input, never an alternate reserialization
with optional HTML escaping. Semantic typed-value validators do not reserialize
the detail to impose another outer budget. Before upload, producers must check
the actual chosen final serialized bytes with the public raw envelope boundary;
an HTML-escaped encoding can exceed the transport limit even when an equivalent
unescaped encoding fits. Neither encoding may silently truncate evidence.
There is no truncation, size-exception bypass, or implicit stripping downgrade.
When a complete document does not fit the current transport, refuse it and retain
the prior good generation; splitting or raising transport limits requires a
separate product decision.

A receiver advertises this token only after its deployed validation, storage,
typed migration, rewrite, serve and pull paths preserve every accepted record,
location, order, payload string byte and partial flag. JSON envelope formatting
may change, but payload string bytes may not. `ComputeTranscriptContentHash`
binds the exact envelope bytes; canonical publication fingerprints already bind
that content hash and metadata diagnostics. No hash-domain change or lossy
canonicalization is introduced. Validation precedes all persistence side effects.
Clients derive requirements from durable detail, negotiate immediately before
upload, and refuse unsupported receivers. Offline scan derives requirements
without negotiation; standalone local export preserves evidence without a
receiver. Requirements accumulate with the other content capabilities.

### `thinking_level_v1`

A publication requires `thinking_level_v1` when its durable session detail
carries `thinkingLevel`, `thinkingLevelRaw`, or a non-empty
`thinkingLevelHistory`, or carries `thinkingLevel` or `thinkingLevelRaw` on any
main or earlier-history turn at any depth. The seed alone requires the token:
unlike the legacy `model` seed, the level is new evidence an older server could
drop during canonical rewrite.

`thinkingLevel` is a closed canonical set (`off`, `minimal`, `low`, `medium`,
`high`, `xhigh`, `max`, `ultra`, `ultracode`); absence means unknown and is distinct from
`off`. `thinkingLevelRaw` is the exact native spelling when it differs from the
emitted canonical value, including when no canonical value could be mapped: it
is non-empty, valid UTF-8, at most 128 encoded bytes, and has no Unicode
White_Space at either edge. Per-turn values belong only to assistant-role turns,
including nested subagent turns.

`thinkingLevelHistory` records the in-session changes observed after the seed, in
source order, with consecutive duplicates collapsed. The session's first value
stays in `thinkingLevel`/`thinkingLevelRaw`; each entry carries the later
canonical `level` and/or its exact `raw` spelling. A history entry must carry at
least one of the two, and `level` may be empty only when `raw` is present; `raw`
follows the same bound and edge rule as the seed.

A server advertising `thinking_level_v1` guarantees that it:

1. validates canonical membership, the raw bound, the history-entry rule, and
   the assistant-only turn rule before persistence;
2. creates no database, blob, or other persistence side effects for invalid
   evidence; and
3. preserves every accepted `thinkingLevel`, `thinkingLevelRaw`, and
   `thinkingLevelHistory` value, including entry order, and their absence,
   byte-exactly on the session detail and on every turn through storage, typed
   migration, rewrite, serving, and pull.

A deployment MUST withhold the token until its production-path preservation
proof passes, including a field-loss mutation. Missing advertisement requires
refusal before upload, never stripping or downgrading the level. Requirements
accumulate with every other token.

### `content_parts_v1`

A publication requires `content_parts_v1` when any main or earlier-history turn
carries a non-empty `contentParts` list. The list is ordered source evidence,
not a copy of the text: `content` remains the concatenated text fallback and
`toolCalls` remains tool evidence. A text-only list requires the token too,
because an older server would drop the ordered block structure.

Each part is `{type, text?, image?}`. `type` is `text` or `image`. A text part
carries `text` and no image object. An image part carries an image object and
no text. An image part is one of two shapes:

- **local:** `{ref?, mediaType?, byteSize?, width?, height?, omittedReason?}`.
  `ref` is the lowercase 64-hex content address of the stored bytes, required
  when `omittedReason` is absent, optional for `missing`, and forbidden for
  `too_large` and `unsupported`. `mediaType` is `image/png` or `image/jpeg`,
  required unless the reason is `unsupported` (the unsupported source type is
  outside the recorded set). `byteSize` is the exact stored size and is
  positive only when bytes are carried; every omitted reason carries zero, and
  zero means unset, so an explicit zero carries no information. `width` and
  `height` are optional pixel dimensions, with zero meaning unset or unknown,
  and an explicit zero is accepted as unset. `not_published` is not a local
  reason. `unsupported` takes
  precedence over `too_large`: a source media type outside the recorded set is
  unsupported even when it also exceeds the size limit, and `too_large`
  therefore always carries a recorded png or jpeg media type.
- **published:** exactly `{type: "image", omittedReason: "not_published"}`.
  `ref`, `mediaType`, `byteSize`, `width`, and `height` are forbidden. The
  ordered text parts survive publication unchanged; the reader says how many
  images were omitted and issues no attachment request.

A server advertising `content_parts_v1` guarantees that it:

1. validates part kinds, the single-renderer rule, the local image rules, and
   the published shape before persistence;
2. creates no database, blob, or other persistence side effects for invalid
   parts; and
3. preserves every accepted part, its order, and its absence through storage,
   typed migration, rewrite, serving, and publication, including the
   `not_published` image shape as a count only.

A deployment MUST withhold the token until that production-path preservation
proof passes, including a field-loss mutation. Missing advertisement requires
refusal before upload, never stripping or downgrading parts. A standalone local
export is a bare `SessionDetailPayload` and keeps local image evidence; it needs
no receiver. `TranscriptContent`, `ValidateTranscriptContent`, and
`DecodeTranscriptContentRaw` are publication-only: they accept only the
published `{type: "image", omittedReason: "not_published"}` image shape and
reject every local field. Requirements accumulate with every other token.

### Server behaviour tokens

A server behaviour token says only that the server has a behaviour. It says
nothing about transcript content: no payload requires it, and
`RequiredContentCapabilities` never returns it. A Go client tests membership
with `KnownServerBehaviourCapabilities` and decides what to send. A TypeScript
client filters the served list with the generated guard
`isServerBehaviourCapability`; this release has no TypeScript reader function
for the behaviour set. An older reader
drops the token as unknown. Like a content token, its meaning never changes; a
changed behaviour mints a new token.

#### `public_read_confirmed_v1`

A server that advertises `public_read_confirmed_v1` guarantees three things:

1. It accepts the public-read consent statement on the three share operations:
   `public_read_confirmed_group_ids` on `POST /api/v1/transcripts/{id}/share`,
   and `public_read_confirmed` on `POST /api/v1/collectives/{id}/shares` and
   `POST /api/v1/collectives/{id}/shares/selection`.
2. It records the contributor's consent to public read only when the request
   states it for that collective and the collective is public when the
   submission arrives. A request with no statement records none.
3. It reports the record to the transcript's owner in `public_read_recorded`
   on `VillageTranscriptShare`.

The Local API push (`POST /api/v1/sync/push`) carries the same statement in
`collectives.publicReadConfirmed`. The client states only that the notice was
shown and accepted, for each named collective. The local server sends the
statement to the Village server only when that server advertises
`public_read_confirmed_v1`; the Local API does not show that list to the
client, and adds no token of its own. A local server older than this contract
can refuse (400) a request that carries the member.

A Village server without the token can refuse (400) a request that carries a
statement member, also when the value is `false` or an empty set, so a client
sends the member only to a Village server that advertises the token.

It is a token and not a version because an advertisement describes behavior
proven by the currently deployed code and migrations, and this rule depends on
a migration.

### Native metadata byte budgets

Selected `nativeMetadata[*].data` subtrees permit decoded strings of at most
65,536 UTF-8 bytes. This is not a transcript-wide string limit. The independent
data budgets remain 65,536 raw JSON bytes per record and 1,048,576 bytes in
aggregate per session, both enforced before lossy decoding and again for typed
values. Object syntax, JSON quotes, escaping and raw whitespace consume record
bytes. Thus even a scalar string of exactly 65,536 decoded bytes cannot fit a
record: its two JSON quotes exceed that record budget. A scalar ASCII string of
65,534 bytes fits exactly; nested strings leave less room for other data.

All other metadata bounds remain unchanged: depth 32, array length 4096, object
members 256, keys 512 UTF-8 bytes, 256 records, and `customType` 128 UTF-8 bytes.
The existing numeric, Unicode, attribution and redaction rules still apply.
The Go metadata-string constant is the source for the generated internal
TypeScript limit; both raw scanning and typed validation use that same limit.

### Token evolution

A token's meaning is immutable. Incompatible behavior mints a new token, such
as `observed_model_v2`; a transitional deployment may advertise both revisions.
The inventory is append-only and tokens may be deprecated, but an existing
token is never silently redefined.

Each new token MUST extend the fixture coverage for accumulated requirements,
exact discovery matching, and canonical server output. Unsorted, unique
multi-token server advertisements must be rejected (or canonicalized by sorting
and deduplication) exactly as designed; duplicate and unknown producer tokens
must also remain covered.

### Worked examples

Compatible discovery and payload:

```json
{"contentCapabilities":["future_feature_v1","observed_model_v1"]}
```

```json
{"model":"anthropic/claude-opus","turns":[{"role":"assistant","observedModel":"anthropic/claude-fable-5"}]}
```

The client ignores `future_feature_v1`, finds the exact required token, and may
upload after local validation.

Incompatible discovery and payload:

```json
{"contentCapabilities":[]}
```

```json
{"turns":[{"role":"assistant","observedModel":"anthropic/claude-fable-5"}]}
```

The client refuses before upload. It does not remove `observedModel`. By
contrast, `{"model":"anthropic/claude-opus","turns":[]}` requires no content
capability because `model` is only the session seed.

## Contributor design policy

Use this decision policy when changing a field:

| Field behavior | Compatibility mechanism |
|---|---|
| Required | New API or contract version. |
| Optional and safely ignorable | Additive API bump only. |
| Optional, but loss changes meaning, provenance, or safety | Capability token, or a specifically justified minimum compatible API version. |
| Optional with an explicit, tested downgrade | A capability may be avoided only when conversion is deliberate and user-visible. |
| Inside a truly opaque, byte-preserved payload | No field-level capability when end-to-end preservation is guaranteed. |

Litmus test: **If an old server accepts this payload, does the user lose
something they were told was preserved?** If yes, acceptance needs negotiation
or an explicit, tested downgrade.

### Schema-first delivery

Land the schema PR first, then create the module tag and TypeScript package.
Village and Peasant re-pin only that published artifact. Cross-repo verification
then proves that the advertised deployment behavior matches validation,
persistence, rewrite, serving, pull, and pre-upload client refusal.

### Test ownership

- **Schema** owns fixture-backed wire shape, open-string OpenAPI and Zod parsing,
  closed known-token APIs, requirement derivation, and producer validation.
- **Village** owns fixture-backed pre-persistence validation, no-side-effect
  rejection, canonical advertisement, and storage/migration/rewrite/serve/pull
  preservation.
- **Peasant** owns fixture-backed requirement derivation and refusal before
  upload, including dry-run behavior and nested assistant evidence.

Combinatorial cases live in `testdata/*.yaml`, never inline test tables. Each
repository verifies its mounted production boundary rather than replacing the
system under test with a mock.
