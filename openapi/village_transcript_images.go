package openapi

import (
	"fmt"

	"github.com/peasant-labs/schema"
	"github.com/peasant-labs/schema/route"
	"github.com/swaggest/openapi-go/openapi31"
)

// setTranscriptImageResponse declares the bytes and the headers of a served
// image, and the 304 of a request that names the entity tag it already holds.
func setTranscriptImageResponse(spec *openapi31.Spec) error {
	path := route.VillageGetTranscriptImage.Pattern()
	item, ok := spec.Paths.MapOfPathItemValues[path]
	if !ok || item.Get == nil || item.Get.Responses == nil {
		return fmt.Errorf("declare the image response: GET %s is not registered; register the operation first", path)
	}
	success := item.Get.Responses.MapOfResponseOrReferenceValues["200"]
	if success.Response == nil {
		return fmt.Errorf("declare the image response: GET %s has no 200 response", path)
	}
	header := func(description, value string) openapi31.HeaderOrReference {
		required := true
		// unstring-allow: go-json-body-map — OpenAPI schema nodes are dynamic
		shape := map[string]interface{}{"type": "string"}
		if value != "" {
			shape["const"] = value
		}
		return openapi31.HeaderOrReference{Header: &openapi31.Header{Description: &description, Required: &required, Schema: shape}}
	}
	success.Response.Description = "The image file, image/png or image/jpeg, exactly as it was published."
	success.Response.Content = map[string]openapi31.MediaType{}
	for _, media := range schema.AllImageMediaTypes {
		success.Response.WithContentItem(string(media), openapi31.MediaType{Schema: attachmentBinarySchema(string(media))})
	}
	success.Response.Headers = map[string]openapi31.HeaderOrReference{
		"Cache-Control":           header("Only the reader's own browser may keep the image, and it asks again before each use.", schema.VillageTranscriptImageCacheControl),
		"Content-Security-Policy": header("Nothing in the file may run or load anything.", schema.VillageTranscriptImageContentSecurityPolicy),
		"ETag":                    header("The quoted ref.", ""),
		"X-Content-Type-Options":  header("The media type is the declared one.", schema.VillageTranscriptImageContentTypeOptions),
		"X-Robots-Tag":            header("The image is not for search engines.", schema.VillageTranscriptImageRobots),
	}
	item.Get.Responses.MapOfResponseOrReferenceValues["200"] = success
	item.Get.Responses.MapOfResponseOrReferenceValues["304"] = openapi31.ResponseOrReference{Response: &openapi31.Response{
		Description: "The reader may still read the transcript, and the image is the one named in If-None-Match.",
	}}
	spec.Paths.MapOfPathItemValues[path] = item
	return nil
}
