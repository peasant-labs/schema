package schema

import (
	"bytes"
	"crypto/sha256"
	"encoding/base64"
	"encoding/hex"
	"fmt"
	"image"
	_ "image/jpeg" // reads the size of a jpeg
	_ "image/png"  // reads the size of a png

	"github.com/peasant-labs/schema/imageclean"
)

// NewPublishedImagePart returns the published part for an image file. The file
// loses its descriptive data first, such as the place, the camera and the
// author. An error means that the file is not a png or jpeg, is damaged, or is
// too large; the publisher then leaves the image out as not_published.
func NewPublishedImagePart(file []byte) (ImagePart, error) {
	cleaned, err := imageclean.Image(file)
	if err != nil {
		return ImagePart{}, fmt.Errorf("publish an image at schema.NewPublishedImagePart: its descriptive data could not be removed, so the file must not leave the computer: %w; publish the image as not_published", err)
	}
	config, format, err := image.DecodeConfig(bytes.NewReader(cleaned))
	if err != nil {
		return ImagePart{}, fmt.Errorf("publish an image at schema.NewPublishedImagePart: the file cannot be read as an image: %w; publish the image as not_published", err)
	}
	digest := sha256.Sum256(cleaned)
	part := ImagePart{
		Ref: hex.EncodeToString(digest[:]), MediaType: ImageMediaType("image/" + format), ByteSize: len(cleaned),
		Width: config.Width, Height: config.Height, Data: base64.StdEncoding.EncodeToString(cleaned),
	}
	if err := ValidateImagePart(ImagePartModePublished, part); err != nil {
		return ImagePart{}, err
	}
	return part, nil
}

// PublishedImageFile returns the file of a published image, after checking that
// it is exactly the file the part describes and that it holds no descriptive
// data. The receiver of a publication runs it before it stores anything.
func PublishedImageFile(part ImagePart) ([]byte, error) {
	if err := ValidateImagePart(ImagePartModePublished, part); err != nil {
		return nil, err
	}
	if part.OmittedReason != "" {
		return nil, fmt.Errorf("read a published image at schema.PublishedImageFile: the image was not published, so there is no file; read only parts without an omittedReason")
	}
	file, err := base64.StdEncoding.Strict().DecodeString(part.Data)
	if err != nil {
		return nil, fmt.Errorf("read a published image at schema.PublishedImageFile: data is not padded standard base64: %w; encode the file again", err)
	}
	want, err := NewPublishedImagePart(file)
	if err != nil {
		return nil, err
	}
	if want.Data != part.Data {
		return nil, fmt.Errorf("read a published image at schema.PublishedImageFile: the file still holds descriptive data, such as a place, a camera or an author, so it must not be stored; build the part with schema.NewPublishedImagePart")
	}
	if want.Ref != part.Ref || want.MediaType != part.MediaType || want.ByteSize != part.ByteSize || part.Width != 0 && part.Width != want.Width || part.Height != 0 && part.Height != want.Height {
		return nil, fmt.Errorf("read a published image at schema.PublishedImageFile: ref, mediaType, byteSize, width or height is not that of the file, so a reader would ask for or draw something else; build the part with schema.NewPublishedImagePart")
	}
	return file, nil
}

// ValidatePublishedImages runs PublishedImageFile on every published image of a
// detail, earlier history included. It reads every file, so a publisher runs it
// once before the upload and a receiver once before it stores the transcript.
// Reads of a stored transcript need only ValidatePublishedSessionDetailPayload.
func ValidatePublishedImages(detail SessionDetailPayload) error {
	check := func(turns []TurnDetail, path string) error {
		for i, turn := range turns {
			for j, part := range turn.ContentParts {
				if part.Image == nil || part.Image.OmittedReason != "" {
					continue
				}
				if _, err := PublishedImageFile(*part.Image); err != nil {
					return fmt.Errorf("published images validation failed for %s[%d].contentParts[%d]: %w", path, i, j, err)
				}
			}
		}
		return nil
	}
	if err := check(detail.Turns, "turns"); err != nil {
		return err
	}
	for i, section := range detail.EarlierHistory {
		if err := check(section.Turns, fmt.Sprintf("earlierHistory[%d].turns", i)); err != nil {
			return err
		}
	}
	return nil
}

// ServedImagePart returns an image part as a paged read of a published
// transcript carries it: without the file, which the image route serves by its
// ref. A published image then has the local shape.
func ServedImagePart(part ImagePart) ImagePart {
	part.Data = ""
	return part
}
