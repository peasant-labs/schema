package openapi

import (
	"fmt"
	"net/http"

	schema "github.com/peasant-labs/schema"
	"github.com/swaggest/openapi-go/openapi31"
)

var privacyReviewStatusSummaries = map[int]string{
	http.StatusNotFound:            "No stored session has this id, or nobody started a review of it.",
	http.StatusConflict:            "What the request is about is not what the person was shown. Nothing was changed.",
	http.StatusUnprocessableEntity: "The session cannot be published as it is.",
}

// addLocalPrivacyReviewOperations declares the review a person does before they
// publish a session.
func addLocalPrivacyReviewOperations(r *openapi31.Reflector) error {
	refusals := func(op localOperationSpec, codes ...schema.PrivacyReviewErrorCode) localOperationSpec {
		return withErrorCodes(op, new(LocalErrorResponse), privacyReviewStatusSummaries, codes...)
	}
	reviewed := new(struct {
		SessionID string `path:"sessionId" minLength:"1" description:"Local session that is reviewed"`
	})
	operations := []localOperationSpec{
		refusals(localOperationSpec{
			method: http.MethodPost, path: "/api/v1/reviews/{sessionId}", id: "startPrivacyReview", tag: "reviews", // unstring-allow: go-endpoint-literal — this declaration defines the route, and the route members are generated from it
			description: "Start a review of a session and of its subagent sessions as they are stored now, in place of an earlier one, and return it. The server keeps this copy while the session goes on, so what is published later is what was reviewed. Saved choices from an earlier review still hold. Everything stays on this computer.",
			requests:    []interface{}{reviewed},
			response:    new(schema.PrivacyReview),
		}, schema.PrivacyReviewErrorNotFound, schema.PrivacyReviewErrorNotPublishable),
		refusals(localOperationSpec{
			method: http.MethodGet, path: "/api/v1/reviews/{sessionId}", id: "getPrivacyReview", tag: "reviews", // unstring-allow: go-endpoint-literal — this declaration defines the route, and the route members are generated from it
			description: "Read the review of a session as it stands, with the choices so far, the suggestions of an agent that came in, and how many messages are newer than the reviewed copy. A client that waits for an agent polls this route.",
			requests:    []interface{}{reviewed},
			response:    new(schema.PrivacyReview),
		}, schema.PrivacyReviewErrorNotFound, schema.PrivacyReviewErrorNotPublishable),
		refusals(localOperationSpec{
			method: http.MethodPut, path: "/api/v1/reviews/{sessionId}/choices", id: "setPrivacyReviewChoices", tag: "reviews", // unstring-allow: go-endpoint-literal — this declaration defines the route, and the route members are generated from it
			description:  "Save answers of the person and return the review with them. An answer replaces the earlier one about the same thing, and a null choice takes it back. All answers of a request are saved, or none is. A choice holds for later versions of the session too, and for automatic publishing. Only the person's own page may call this: an agent hands in suggestions with the peasant command and never decides.",
			requests:     []interface{}{reviewed, new(schema.PrivacyReviewChoicesRequest)},
			response:     new(schema.PrivacyReview),
			requiredBody: true,
		}, schema.PrivacyReviewErrorNotFound, schema.PrivacyReviewErrorItemGone, schema.PrivacyReviewErrorNotPublishable),
		refusals(localOperationSpec{
			method: http.MethodPost, path: "/api/v1/reviews/{sessionId}/result", id: "preparePrivacyReview", tag: "reviews", // unstring-allow: go-endpoint-literal — this declaration defines the route, and the route members are generated from it
			description: "Build what publishing the reviewed copy would send, with the choices so far, and return the approval that names it. Nothing is sent and no redacted copy is kept. A later choice, another redaction setting or a changed message makes the approval useless, and new messages do not. review_too_large says that the result is over the size limit; the person can redact images and try again.",
			requests:    []interface{}{reviewed},
			response:    new(schema.PrivacyReviewResult),
		}, schema.PrivacyReviewErrorNotFound, schema.PrivacyReviewErrorLookAgain, schema.PrivacyReviewErrorNotPublishable, schema.PrivacyReviewErrorTooLarge),
		refusals(localOperationSpec{
			method: http.MethodGet, path: "/api/v1/reviews/{sessionId}/images/{imageId}", id: "getPrivacyReviewImage", tag: "reviews", // unstring-allow: go-endpoint-literal — this declaration defines the route, and the route members are generated from it
			description: "Read one image of the reviewed copy, so the person can see what they decide about. The answer may not be cached.",
			requests: []interface{}{new(struct {
				SessionID string `path:"sessionId" minLength:"1" description:"Session or subagent session that holds the image"`
				ImageID   string `path:"imageId" pattern:"^[0-9a-f]{64}$" description:"PrivacyReviewImage.id"`
			})},
			response: new(struct{}),
		}, schema.PrivacyReviewErrorNotFound),
		refusals(localOperationSpec{
			method: http.MethodGet, path: "/api/v1/reviews/{sessionId}/files", id: "getPrivacyReviewFiles", tag: "reviews", // unstring-allow: go-endpoint-literal — this declaration defines the route, and the route members are generated from it
			description: "Read the instruction and memory files that the agent loaded by itself in one session of the review, so the person can see what they decide about. They are here whatever was chosen. The answer may not be cached.",
			requests: []interface{}{new(struct {
				SessionID string `path:"sessionId" minLength:"1" description:"Session or subagent session that loaded the files"`
			})},
			response: new(schema.PrivacyReviewFiles),
		}, schema.PrivacyReviewErrorNotFound),
		refusals(localOperationSpec{
			method: http.MethodPut, path: "/api/v1/reviews/{sessionId}/agent", id: "setPrivacyReviewAgent", tag: "reviews", // unstring-allow: go-endpoint-literal — this declaration defines the route, and the route members are generated from it
			description:   "Wait for the suggestions of the person's agent, or stop waiting. Suggestions that come after the person stopped waiting are still kept. Publishing never depends on this.",
			requests:      []interface{}{reviewed, new(schema.PrivacyReviewAgentRequest)},
			requiredBody:  true,
			successStatus: http.StatusNoContent, successSummary: "The state was saved.",
		}, schema.PrivacyReviewErrorNotFound),
	}
	operations = append(operations, localOperationSpec{
		method: http.MethodGet, path: "/api/v1/publications/automatic", id: "listAutoPublishedSessions", tag: "publications", // unstring-allow: go-endpoint-literal — this declaration defines the route, and the route members are generated from it
		description:   "List the sessions that automatic publishing sent from this computer, the newest first and each once, with what the check found in it afterwards. The check never holds an automatic publish back. Who can read a session now is in listPublications with include=audience.",
		response:      new(schema.AutoPublishedSessionsResponse),
		errorStatuses: []int{http.StatusInternalServerError},
		errorResponse: new(LocalErrorResponse),
	})
	if err := addLocalOperations(r, operations); err != nil {
		return err
	}
	return declareReviewImageResponse(r.Spec)
}

// declareReviewImageResponse gives the image read the image itself as its
// answer instead of a JSON document.
func declareReviewImageResponse(spec *openapi31.Spec) error {
	const image = "/api/v1/reviews/{sessionId}/images/{imageId}" // unstring-allow: go-endpoint-literal — this looks up the route the declaration above defines
	item, ok := spec.Paths.MapOfPathItemValues[image]
	if !ok || item.Get == nil {
		return fmt.Errorf("local API review image route missing at openapi.declareReviewImageResponse: GET %s was not added; add the operation before shaping its 200 response", image)
	}
	success := item.Get.Responses.MapOfResponseOrReferenceValues[statusText(http.StatusOK)]
	if success.Response == nil {
		return fmt.Errorf("local API review image route missing at openapi.declareReviewImageResponse: GET %s has no 200 response; add the success response before replacing its content", image)
	}
	success.Response.Description = "The image bytes, with the media type PrivacyReviewImage names."
	success.Response.Content = map[string]openapi31.MediaType{}
	const anyImage = "image/*"
	success.Response.WithContentItem(anyImage, openapi31.MediaType{Schema: attachmentBinarySchema(anyImage)})
	item.Get.Responses.MapOfResponseOrReferenceValues[statusText(http.StatusOK)] = success
	spec.Paths.MapOfPathItemValues[image] = item
	return nil
}
