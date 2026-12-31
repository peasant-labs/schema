package schema

// VillageTranscriptImagesQuery asks getTranscriptContent for the files of the
// published images. Without it such an image reads not_published, as every image
// did before images could be published: a reader that does not know them still
// opens the transcript and says that an image is not there, and nobody downloads
// files they did not ask for.
const VillageTranscriptImagesQuery = "images"

// VillageTranscriptImagesData is the one value of VillageTranscriptImagesQuery.
const VillageTranscriptImagesData = "data"

// Headers of a served image. The answer depends on who asks, so no shared cache
// may keep it, and the browser asks again before it draws it from its own: a
// transcript can be taken back at any time. The other two keep the answer an
// image, also when a person opens its address.
const (
	VillageTranscriptImageCacheControl          = "private, no-cache"
	VillageTranscriptImageContentTypeOptions    = "nosniff"
	VillageTranscriptImageContentSecurityPolicy = "default-src 'none'; sandbox"
	VillageTranscriptImageRobots                = "noindex"
)
