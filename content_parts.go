package schema

import (
	"encoding/base64"
	"fmt"
	"slices"
	"unicode/utf8"

	jsonschema "github.com/swaggest/jsonschema-go"
)

// ImagePartMode selects which image-part shape a caller is validating. Local is
// the durable/local-detail shape: an accepted image names its content reference
// and byte size. Published is the publication shape: an image the publisher left
// out says only that it was not published, and an image the publisher chose to
// publish carries its file. A reader of a published transcript gets the second
// one without the file, as ServedImagePart returns it; that is the local shape,
// so every reader that draws local images can draw it. The same ImagePart struct
// carries both shapes so one type describes the ordered content list end to end.
// A payload's mode is selected by the caller; it is never inferred from the
// parts themselves.
type ImagePartMode string

const (
	// ImagePartModeLocal validates the durable local-detail image shape.
	ImagePartModeLocal ImagePartMode = "local"
	// ImagePartModePublished validates the publication image shape.
	ImagePartModePublished ImagePartMode = "published"
)

// PublishedImageMaxBytes is the largest image file a published transcript may
// carry. Every image of a transcript also counts toward the size of its document,
// as base64, which is a third larger than the file.
const PublishedImageMaxBytes = 16777216

// ImageMediaType is the closed set of recorded image media types. A source
// image whose declared type is outside this set is recorded as an unsupported
// omission instead of carrying an arbitrary media string.
type ImageMediaType string

const (
	ImageMediaTypePNG  ImageMediaType = "image/png"
	ImageMediaTypeJPEG ImageMediaType = "image/jpeg"
)

// AllImageMediaTypes is the canonical closed list of recorded image media
// types.
var AllImageMediaTypes = []ImageMediaType{ImageMediaTypePNG, ImageMediaTypeJPEG}

// IsValid reports whether the media type belongs to the closed recorded set.
func (m ImageMediaType) IsValid() bool { return slices.Contains(AllImageMediaTypes, m) }

func (m ImageMediaType) String() string { return string(m) }

// JSONSchema implements jsonschema.Exposer.
func (ImageMediaType) JSONSchema() (jsonschema.Schema, error) {
	return closedStringEnumSchema(
		"Image Media Type",
		"Recorded image media type: image/png or image/jpeg",
		AllImageMediaTypes,
	), nil
}

// OmittedReason says why an image part carries no bytes. The empty value means
// the image is present, locally or in the published transcript. not_published means the image was
// deliberately omitted from a published transcript.
//
// unsupported takes precedence over too_large: a source media type outside the
// recorded image/png|image/jpeg set is recorded as unsupported even when it also
// exceeds the size limit, because no recorded media type can describe it.
// too_large therefore always carries a recorded png or jpeg media type.
type OmittedReason string

const (
	// OmittedReasonUnsupported records a source media type this contract does
	// not record (for example webp or gif). It wins over too_large for the same
	// image, and the part carries no reference, bytes, or media type because the
	// unsupported spelling is outside the closed set.
	OmittedReasonUnsupported OmittedReason = "unsupported"
	// OmittedReasonTooLarge records a recorded png or jpeg image above the
	// accepted size limit. The part keeps its recorded media type and known
	// dimensions but carries no reference or bytes.
	OmittedReasonTooLarge OmittedReason = "too_large"
	// OmittedReasonMissing records a recorded image whose referenced file is
	// absent. The reference may still be known; the size is always zero.
	OmittedReasonMissing OmittedReason = "missing"
	// OmittedReasonNotPublished records an image the publisher deliberately
	// left out. It is the only reason a published transcript may carry.
	OmittedReasonNotPublished OmittedReason = "not_published"
)

// AllOmittedReasons is the canonical closed list of image omission reasons.
var AllOmittedReasons = []OmittedReason{
	OmittedReasonTooLarge, OmittedReasonUnsupported, OmittedReasonMissing, OmittedReasonNotPublished,
}

// IsValid reports whether the reason is a published omission reason.
func (r OmittedReason) IsValid() bool { return slices.Contains(AllOmittedReasons, r) }

func (r OmittedReason) String() string { return string(r) }

// JSONSchema implements jsonschema.Exposer.
func (OmittedReason) JSONSchema() (jsonschema.Schema, error) {
	return closedStringEnumSchema(
		"Omitted Reason",
		"Why an image part carries no bytes: unsupported (wins for a non-recorded media type), too_large, missing, or not_published",
		AllOmittedReasons,
	), nil
}

// TurnPartType is the closed kind set of one ordered turn content part.
type TurnPartType string

const (
	// TurnPartTypeText is an ordered text block of a turn.
	TurnPartTypeText TurnPartType = "text"
	// TurnPartTypeImage is an ordered image block of a turn.
	TurnPartTypeImage TurnPartType = "image"
)

// AllTurnPartTypes is the canonical closed list of turn content part kinds.
var AllTurnPartTypes = []TurnPartType{TurnPartTypeText, TurnPartTypeImage}

// IsValid reports whether the part type is a published kind.
func (t TurnPartType) IsValid() bool { return slices.Contains(AllTurnPartTypes, t) }

func (t TurnPartType) String() string { return string(t) }

// JSONSchema implements jsonschema.Exposer.
func (TurnPartType) JSONSchema() (jsonschema.Schema, error) {
	return closedStringEnumSchema(
		"Turn Part Type",
		"Kind of one ordered turn content part: text or image",
		AllTurnPartTypes,
	), nil
}

// ImagePart is one ordered image block of a turn. The local shape names the
// content-addressed reference and the recorded metadata. In a published
// transcript an image is left out, with only the omission reason, or it is
// published, with the reference, the recorded metadata and the file itself.
type ImagePart struct {
	// Ref is the lowercase 64-hex content address of the image. It is present
	// for an inline local image and for a published one, and may be present for a
	// missing local image. The two differ for the same picture: a published file
	// has lost its descriptive data.
	Ref string `json:"ref,omitempty" pattern:"^[0-9a-f]{64}$" minLength:"64" maxLength:"64" description:"Lowercase 64-hex sha256 of the image file. Absent when the image is left out."`
	// MediaType is the recorded image/png or image/jpeg type. It is absent for
	// an unsupported source type, which cannot be represented in this closed
	// set, and for an image that was not published.
	MediaType ImageMediaType `json:"mediaType,omitempty" description:"Recorded image/png or image/jpeg media type. Absent for an unsupported source type and for an image that was not published."`
	// ByteSize is the exact size of the image file. Zero means unset or no
	// bytes, and an explicit zero is accepted as unset.
	ByteSize int `json:"byteSize,omitempty" minimum:"0" description:"Exact size of the image file in bytes. Zero means unset or no bytes, and an explicit zero is accepted as unset."`
	// Width and Height are the optional recorded pixel dimensions, before any
	// rotation the file asks for. Zero means unset or unknown.
	Width  int `json:"width,omitempty" minimum:"0" description:"Optional recorded pixel width; zero means unset or unknown, and an explicit zero is accepted as unset."`
	Height int `json:"height,omitempty" minimum:"0" description:"Optional recorded pixel height; zero means unset or unknown, and an explicit zero is accepted as unset."`
	// OmittedReason says why no bytes are carried. The empty value means the
	// image is present. unsupported wins over too_large for a non-recorded
	// media type.
	OmittedReason OmittedReason `json:"omittedReason,omitempty" description:"Why the image is absent: unsupported (wins for a non-recorded media type), too_large, missing, or not_published. Omit when the image is present."`
	// Data is the image file in a published transcript. The local detail and the
	// answers a reader gets carry the reference instead.
	Data string `json:"data,omitempty" contentEncoding:"base64" description:"The image file as padded standard base64. Only in a published transcript as it is uploaded, stored and pulled, and only for an image the publisher chose to publish. A paged or browser read carries ref without it."`
}

// TurnContentPart is one ordered content block of a turn. Parts preserve source
// order and replace no existing field: Content remains the concatenated text
// fallback and ToolCalls remains tool evidence.
type TurnContentPart struct {
	Type TurnPartType `json:"type"`
	// Text is the ordered text block. It is set only for a text part.
	Text string `json:"text,omitempty"`
	// Image is the ordered image block. It is set only for an image part.
	Image *ImagePart `json:"image,omitempty" nullable:"false"`
}

// ValidateTurnContentPart validates one ordered part for the given mode. A text
// part is accepted in both modes. An image part delegates to
// ValidateImagePart.
func ValidateTurnContentPart(mode ImagePartMode, part TurnContentPart) error {
	if mode != ImagePartModeLocal && mode != ImagePartModePublished {
		return fmt.Errorf(
			"turn content part validation failed at schema.ValidateTurnContentPart while selecting mode %q: the mode is not local or published, so the accepted shape is undefined; pass ImagePartModeLocal for durable detail or ImagePartModePublished for a published transcript",
			mode,
		)
	}
	if !part.Type.IsValid() {
		return fmt.Errorf(
			"turn content part validation failed at schema.ValidateTurnContentPart while reading part type %q: the type is outside the closed text|image set, so a consumer cannot choose a renderer; emit type text or type image from AllTurnPartTypes",
			part.Type,
		)
	}
	if part.Type == TurnPartTypeText {
		if part.Image != nil {
			return fmt.Errorf(
				"turn content part validation failed at schema.ValidateTurnContentPart while reading a text part: a text part carries an image object, so the part has two renderers; emit text without image",
			)
		}
		if !utf8.ValidString(part.Text) {
			return fmt.Errorf(
				"turn content part validation failed at schema.ValidateTurnContentPart while reading a text part: text is not valid UTF-8, so the ordered block would be replaced during encoding; emit a valid Unicode string",
			)
		}
		return nil
	}
	if part.Image == nil {
		return fmt.Errorf(
			"turn content part validation failed at schema.ValidateTurnContentPart while reading an image part: type image has no image object, so the part has no evidence to render; emit image with a ref or an omission reason",
		)
	}
	if part.Text != "" {
		return fmt.Errorf(
			"turn content part validation failed at schema.ValidateTurnContentPart while reading an image part: type image also carries text, so the part has two renderers; emit the text as its own text part in source order",
		)
	}
	return ValidateImagePart(mode, *part.Image)
}

// ValidateImagePart validates one image part for the given mode. Local requires
// a recorded media type except for an unsupported source type, a lowercase
// 64-hex reference whenever the reason is not exempt, a zero size whenever the
// bytes are omitted, and the exact zero-or-present size rule. Published requires
// either the not_published reason alone or the whole image with its file. Width and height are
// always optional and nonnegative. For a published image the check is of the
// shape only; ValidatePublishedImages reads the file.
func ValidateImagePart(mode ImagePartMode, part ImagePart) error {
	if part.OmittedReason != "" && !part.OmittedReason.IsValid() {
		return fmt.Errorf(
			"image part validation failed at schema.ValidateImagePart while reading omittedReason %q: the reason is outside the closed too_large|unsupported|missing|not_published set, so a consumer cannot explain the missing bytes; use a member of AllOmittedReasons",
			part.OmittedReason,
		)
	}
	if part.ByteSize < 0 || part.Width < 0 || part.Height < 0 {
		return fmt.Errorf(
			"image part validation failed at schema.ValidateImagePart while reading byteSize=%d width=%d height=%d: a size or dimension is negative, so the metadata is not a measurement; emit nonnegative integers with zero meaning unknown",
			part.ByteSize, part.Width, part.Height,
		)
	}
	switch mode {
	case ImagePartModePublished:
		return validatePublishedImagePart(part)
	case ImagePartModeLocal:
		return validateLocalImagePart(part)
	default:
		return fmt.Errorf(
			"image part validation failed at schema.ValidateImagePart while selecting mode %q: the mode is not local or published, so the accepted shape is undefined; pass ImagePartModeLocal for durable detail or ImagePartModePublished for a published transcript",
			mode,
		)
	}
}

func validatePublishedImagePart(part ImagePart) error {
	if part.OmittedReason == OmittedReasonNotPublished {
		if part.Ref != "" || part.MediaType != "" || part.ByteSize != 0 || part.Width != 0 || part.Height != 0 || part.Data != "" {
			return fmt.Errorf(
				"published image part validation failed at schema.ValidateImagePart while reading a not_published image: ref, mediaType, byteSize, width, or height is present, or data is, so the published wire would leak local image evidence or a byte count; publish only {type: image, omittedReason: not_published}",
			)
		}
		return nil
	}
	if part.OmittedReason != "" {
		return fmt.Errorf(
			"published image part validation failed at schema.ValidateImagePart while reading omittedReason %q: a published transcript says not_published for every image it leaves out, whatever the local reason is; set omittedReason to not_published",
			part.OmittedReason,
		)
	}
	if !validImageRef(part.Ref) || !part.MediaType.IsValid() || part.ByteSize < 1 || part.ByteSize > PublishedImageMaxBytes {
		return fmt.Errorf(
			"published image part validation failed at schema.ValidateImagePart while reading a published image: ref is not a lowercase 64-hex sha256, mediaType is not image/png or image/jpeg, or byteSize is not between 1 and %d, so a reader cannot ask for the image or draw it; describe the published file exactly, or set omittedReason to not_published",
			PublishedImageMaxBytes,
		)
	}
	if len(part.Data) != base64.StdEncoding.EncodedLen(part.ByteSize) {
		return fmt.Errorf(
			"published image part validation failed at schema.ValidateImagePart while reading a published image: data has %d characters and byteSize %d needs %d, so the file is absent or not the one described; send the whole file as padded standard base64, or set omittedReason to not_published",
			len(part.Data), part.ByteSize, base64.StdEncoding.EncodedLen(part.ByteSize),
		)
	}
	return nil
}

func validateLocalImagePart(part ImagePart) error {
	if part.Data != "" {
		return fmt.Errorf(
			"local image part validation failed at schema.ValidateImagePart while reading data: a durable local image is stored beside the detail and named by its ref; omit data",
		)
	}
	if part.OmittedReason == OmittedReasonNotPublished {
		return fmt.Errorf(
			"local image part validation failed at schema.ValidateImagePart while reading omittedReason not_published: a durable local image was never published, so the reason cannot describe this shape; use unsupported, too_large, missing, or omit the reason",
		)
	}
	if part.Ref != "" && !validImageRef(part.Ref) {
		return fmt.Errorf(
			"local image part validation failed at schema.ValidateImagePart while reading ref %q: the reference is not a lowercase 64-hex content address, so the attachment cannot be resolved; send the sha256 hex digest of the stored bytes or omit the reference",
			part.Ref,
		)
	}
	if part.OmittedReason == OmittedReasonUnsupported {
		if part.MediaType != "" {
			return fmt.Errorf(
				"local image part validation failed at schema.ValidateImagePart while reading an unsupported image: mediaType %q is present, but an unsupported source type is outside the recorded image/png|image/jpeg set; omit mediaType and keep the unsupported reason",
				part.MediaType,
			)
		}
	} else if !part.MediaType.IsValid() {
		return fmt.Errorf(
			"local image part validation failed at schema.ValidateImagePart while reading mediaType %q: the media type is not image/png or image/jpeg, so a renderer cannot choose a decoder; record an accepted type or mark the image unsupported",
			part.MediaType,
		)
	}
	switch part.OmittedReason {
	case "":
		if part.Ref == "" {
			return fmt.Errorf(
				"local image part validation failed at schema.ValidateImagePart while reading an inline image: ref is absent with no omission reason, so the accepted bytes cannot be found; emit the 64-hex content address or set an omission reason",
			)
		}
		if part.ByteSize == 0 {
			return fmt.Errorf(
				"local image part validation failed at schema.ValidateImagePart while reading an inline image: byteSize is zero with no omission reason, so a stored image claims no bytes; record the exact stored size or set an omission reason",
			)
		}
	case OmittedReasonTooLarge:
		if part.Ref != "" {
			return fmt.Errorf(
				"local image part validation failed at schema.ValidateImagePart while reading a too_large image: ref %q is present, but a too-large image keeps no bytes; omit ref and keep only the media type and known dimensions",
				part.Ref,
			)
		}
		if part.ByteSize != 0 {
			return fmt.Errorf(
				"local image part validation failed at schema.ValidateImagePart while reading a too_large image: byteSize=%d is present, but a too-large image keeps no bytes; set byteSize to zero",
				part.ByteSize,
			)
		}
	case OmittedReasonUnsupported:
		if part.Ref != "" || part.ByteSize != 0 {
			return fmt.Errorf(
				"local image part validation failed at schema.ValidateImagePart while reading an unsupported image: ref or byteSize is present, but an unsupported source type is never stored; omit ref and byteSize",
			)
		}
	case OmittedReasonMissing:
		if part.ByteSize != 0 {
			return fmt.Errorf(
				"local image part validation failed at schema.ValidateImagePart while reading a missing image: byteSize=%d is present, but the file is absent so no size can be measured; set byteSize to zero",
				part.ByteSize,
			)
		}
	}
	return nil
}

func validImageRef(ref string) bool {
	return ValidateAttachmentRef(ref) == nil
}

// validateTurnContentPartsAt validates ordered parts for one turn, naming the
// actual exported validator that selected the mode.
func validateTurnContentPartsAt(parts []TurnContentPart, mode ImagePartMode, validatorName, path string, turnIndex int) error {
	for i, part := range parts {
		if err := ValidateTurnContentPart(mode, part); err != nil {
			return fmt.Errorf("session detail validation failed at %s for %s[%d].contentParts[%d]: %w", validatorName, path, turnIndex, i, err)
		}
	}
	return nil
}
