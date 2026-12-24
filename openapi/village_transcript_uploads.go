package openapi

import (
	"fmt"
	"net/http"

	schema "github.com/peasant-labs/schema"
	"github.com/swaggest/openapi-go/openapi31"
)

const villageMediaOctetStream = "application/octet-stream"

// transcriptUploadNotFound is the 404 every operation on one upload shares. It
// is one answer for three causes, so it never tells a caller that somebody
// else's upload exists.
const transcriptUploadNotFound = "Not Found. No open upload has this id for the caller: it is unknown, it expired, it was cancelled or published, or it belongs to another account. The answer does not say which."

// addVillageTranscriptUploadOperations declares a publish sent in parts, so a
// dropped connection costs one part instead of the whole publish. The parts are
// transport only: completing an upload runs the publish itself, under the rules
// of publishTranscript, and nothing is a transcript before that.
func addVillageTranscriptUploadOperations(r *openapi31.Reflector) error {
	uploadPath := new(struct {
		ID schema.VillageUUID `path:"id" description:"Upload identifier"`
	})
	partPath := new(struct {
		ID     schema.VillageUUID `path:"id" description:"Upload identifier"`
		Number int                `path:"number" minimum:"1" description:"Part number, from 1"`
	})
	put := villageOperationSpec{
		// unstring-allow: go-endpoint-literal — this declaration defines the route, and the route members are generated from it
		method: http.MethodPut, path: "/api/v1/transcripts/uploads/{id}/parts/{number}", id: "putTranscriptUploadPart", tag: "transcripts",
		description: "Send one part of an upload as raw bytes. Part number holds the upload's bytes from offset (number - 1) * partBytes, partBytes long, and only the last part is shorter. Parts can arrive in any order. Sending a part again replaces it, so a client repeats a part whose answer it did not get.",
		requests:    []interface{}{partPath}, session: villageSessionRequired,
		responses:     []villageResponse{{status: http.StatusNoContent, description: "The part is stored."}},
		errorStatuses: []int{http.StatusBadRequest, http.StatusNotFound, http.StatusRequestTimeout, http.StatusInternalServerError, http.StatusServiceUnavailable},
		errorSummaries: map[int]string{
			http.StatusBadRequest:     "Bad Request. The upload id is malformed, the upload has no part with this number, or the body is the wrong size for the part. The part is not stored.",
			http.StatusNotFound:       transcriptUploadNotFound,
			http.StatusRequestTimeout: "Request Timeout. The body stopped arriving, so the part is not stored. Send the part again.",
		},
	}
	operations := []villageOperationSpec{
		{
			// unstring-allow: go-endpoint-literal — this declaration defines the route, and the route members are generated from it
			method: http.MethodPost, path: "/api/v1/transcripts/uploads", id: "startTranscriptUpload", tag: "transcripts",
			description: "Start a publish that is sent in parts. The request announces the sizes of the two documents publishTranscript takes, metadata and transcript_file. The upload is the metadata document followed directly by the transcript document, and the answer gives the part size Village chose; send each part with putTranscriptUploadPart, then publish with completeTranscriptUpload. " +
				"Capability negotiation is the same as for publishTranscript: a client with required capabilities missing from the destination MUST refuse before it starts the upload and MUST NOT strip evidence. " +
				"An unfinished upload is not a transcript: no list, page, count or pull shows it. It expires 24 hours after it starts. " +
				"A Village that has this operation never answers it with 404, 405 or 501, so a client that gets one of those is talking to an older Village and publishes with publishTranscript instead.",
			requests: []interface{}{new(schema.VillageTranscriptUploadRequest)}, session: villageSessionRequired,
			response: new(schema.VillageTranscriptUpload), successStatus: http.StatusCreated, requiredBody: true,
			errorStatuses: []int{http.StatusBadRequest, http.StatusRequestEntityTooLarge, http.StatusTooManyRequests, http.StatusInternalServerError, http.StatusServiceUnavailable},
			errorSummaries: map[int]string{
				http.StatusRequestEntityTooLarge: fmt.Sprintf("Content Too Large. A document is over %d bytes, the most Village reads in one publish document. Nothing is started.", schema.VillagePublishDocumentMaxBytes),
				http.StatusTooManyRequests:       "Too Many Requests. The account has too many open uploads, or they announce too many bytes together. Nothing is started; complete or cancel an open upload first.",
			},
		},
		put,
		{
			// unstring-allow: go-endpoint-literal — this declaration defines the route, and the route members are generated from it
			method: http.MethodPost, path: "/api/v1/transcripts/uploads/{id}/complete", id: "completeTranscriptUpload", tag: "transcripts",
			description: "Publish the two documents of an upload whose parts all arrived. Village runs the publish over them with the same validation, receipt and refusals as publishTranscript; the way the bytes arrived changes nothing. The operation takes no request body. " +
				"When the publish refuses the documents with 400, 409 or 422, nothing is published and the upload stays open: the client can send corrected parts of the same sizes and complete it again, or cancel the upload. " +
				"An upload is gone once it is published, so a client that did not get the answer and repeats the call gets 404 and cannot tell from it whether the publish landed. It then sends the publish again from the start, which is safe: publishing the same session again replaces the same transcript and never makes a second one, keeps its visibility, and keeps its license when the request names none.",
			requests: []interface{}{uploadPath}, session: villageSessionRequired,
			responses: []villageResponse{
				{status: http.StatusOK, description: "The publish replaced a transcript. The complete authoritative receipt.", media: []villageMedia{{mediaType: villageMediaJSON, body: new(schema.AuthoritativePublishResponse)}}},
				{status: http.StatusCreated, description: "The publish created a transcript. The complete authoritative receipt.", media: []villageMedia{{mediaType: villageMediaJSON, body: new(schema.AuthoritativePublishResponse)}}},
			},
			errorStatuses: []int{http.StatusBadRequest, http.StatusNotFound, http.StatusConflict, http.StatusPreconditionFailed, http.StatusUnprocessableEntity, http.StatusInternalServerError, http.StatusServiceUnavailable},
			errorSummaries: map[int]string{
				http.StatusBadRequest:          "Bad Request. The upload id is malformed, or the publish refused the documents. Nothing is published and the upload stays open.",
				http.StatusNotFound:            transcriptUploadNotFound,
				http.StatusConflict:            "Conflict. The publish refused the documents with its own conflict. Nothing is published and the upload stays open.",
				http.StatusPreconditionFailed:  "Precondition Failed. Parts are missing. Nothing is published and the upload stays open; send the missing parts, then complete it again.",
				http.StatusUnprocessableEntity: "Unprocessable Content. The publish refused the documents. Nothing is published and the upload stays open.",
			},
		},
		{
			// unstring-allow: go-endpoint-literal — this declaration defines the route, and the route members are generated from it
			method: http.MethodDelete, path: "/api/v1/transcripts/uploads/{id}", id: "cancelTranscriptUpload", tag: "transcripts",
			description: "Drop an unfinished upload and the parts Village holds for it. Nothing is published, and a transcript that is already published does not change.",
			requests:    []interface{}{uploadPath}, session: villageSessionRequired,
			responses:     []villageResponse{{status: http.StatusNoContent, description: "The upload and its parts are gone."}},
			errorStatuses: []int{http.StatusBadRequest, http.StatusNotFound, http.StatusInternalServerError, http.StatusServiceUnavailable},
			errorSummaries: map[int]string{
				http.StatusNotFound: transcriptUploadNotFound,
			},
		},
	}
	if err := addVillageOperations(r, operations); err != nil {
		return err
	}
	return setBinaryRequestBody(r.Spec, put.method, put.path)
}

// setBinaryRequestBody declares a required application/octet-stream request
// body. The reflector builds a request body from a Go struct only, and raw
// bytes have none.
func setBinaryRequestBody(spec *openapi31.Spec, method, path string) error {
	where := fmt.Sprintf("Village operation %s %s at openapi.setBinaryRequestBody", method, path)
	item, ok := declaredPathItem(spec, path)
	if !ok {
		return fmt.Errorf("%s: the path is not in the document, so its body cannot be declared; add the operation first", where)
	}
	operation := pathOperation(item, method)
	if operation == nil {
		return fmt.Errorf("%s: the path has no such operation, so its body cannot be declared", where)
	}
	if operation.RequestBody != nil {
		return fmt.Errorf("%s: the operation already declares a request body; declare the raw bytes or the reflected body, not both", where)
	}
	body := openapi31.RequestBody{}
	body.WithRequired(true)
	body.WithContentItem(villageMediaOctetStream, openapi31.MediaType{Schema: attachmentBinarySchema(villageMediaOctetStream)})
	operation.RequestBody = &openapi31.RequestBodyOrReference{RequestBody: &body}
	return nil
}
