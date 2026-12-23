package schema

import "fmt"

// VillagePublishDocumentMaxBytes is the most bytes Village reads in one publish
// document, 128 MiB. It bounds the metadata document and the transcript
// document each. The maximum tags of VillageTranscriptUploadRequest repeat it,
// because a struct tag cannot read a constant, and a test holds them equal.
const VillagePublishDocumentMaxBytes int64 = 128 << 20

// VillageTranscriptUploadRequest starts a publish that is sent in parts. It
// announces the size of the two documents a publish holds. The uploaded bytes
// are the metadata document followed directly by the transcript document, so
// MetadataBytes is also where the transcript starts.
type VillageTranscriptUploadRequest struct {
	// MetadataBytes is the size of the document publishTranscript takes as its
	// metadata part.
	MetadataBytes int64 `json:"metadataBytes" minimum:"1" maximum:"134217728"`
	// TranscriptBytes is the size of the document publishTranscript takes as
	// its transcript_file part.
	TranscriptBytes int64 `json:"transcriptBytes" minimum:"1" maximum:"134217728"`
}

// Validate checks that each document has at least one byte and at most
// VillagePublishDocumentMaxBytes.
func (r VillageTranscriptUploadRequest) Validate() error {
	for _, document := range []struct {
		name  string
		bytes int64
	}{{"metadataBytes", r.MetadataBytes}, {"transcriptBytes", r.TranscriptBytes}} {
		if document.bytes < 1 || document.bytes > VillagePublishDocumentMaxBytes {
			return fmt.Errorf("transcript upload validation failed at schema.VillageTranscriptUploadRequest.Validate: %s is %d; Village reads 1 to %d bytes per publish document, so it would refuse the upload; send the exact size of a document in that range", document.name, document.bytes, VillagePublishDocumentMaxBytes)
		}
	}
	return nil
}

// VillageTranscriptUpload names a started upload and the part size Village
// chose for it.
//
// With total = metadataBytes + transcriptBytes from the request, the upload has
// total / partBytes parts, rounded up. Part n, from 1, holds the bytes from
// offset (n - 1) * partBytes, partBytes long, and only the last part is
// shorter. The number of parts is not on the wire, because both sides hold both
// numbers. The parts Village holds are not either: the client has the answer to
// each part it sent.
type VillageTranscriptUpload struct {
	UploadID  VillageUUID `json:"uploadId"`
	PartBytes int64       `json:"partBytes" minimum:"1"`
}

// Validate checks that the answer names an upload and a usable part size.
func (u VillageTranscriptUpload) Validate() error {
	const where = "transcript upload validation failed at schema.VillageTranscriptUpload.Validate"
	if u.UploadID == "" {
		return fmt.Errorf("%s: uploadId is empty; the client could not send a part; emit the upload's identifier", where)
	}
	if u.PartBytes < 1 {
		return fmt.Errorf("%s: partBytes is %d; the client could not cut the upload into parts; emit a positive part size", where, u.PartBytes)
	}
	return nil
}
