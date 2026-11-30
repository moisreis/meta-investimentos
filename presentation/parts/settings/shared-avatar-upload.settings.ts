/**
 * @summary
 * Defines Shared Avatar Upload settings.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

// Largest avatar accepted, in bytes. The picked image travels
// as a data URL inside the record itself, so this ceiling is
// what keeps a row from carrying a photo-sized blob.
const AVATAR_UPLOAD_MAX_BYTES = 2 * 1024 * 1024

// Longest data URL the picker can produce: the base64 of the
// ceiling plus room for the data URL prefix. The action
// refuses anything longer, so a hand-crafted request cannot
// stuff a photo into a text column either.
const AVATAR_UPLOAD_MAX_DATA_URL_LENGTH =
  Math.ceil((AVATAR_UPLOAD_MAX_BYTES * 4) / 3) + 128

// Image types an avatar may be. A data URL keeps the MIME type
// it was read with, so this one list is both the picker's
// filter and the check a file has to pass, which is what keeps
// the dialog from offering a choice the form then refuses.
export const AVATAR_UPLOAD_MIME_TYPES = [
  "image/png",
  "image/jpeg",
  "image/webp",
] as const

// Short labels the attachment shows next to the file size,
// keyed by the MIME type each one stands for.
export const AVATAR_UPLOAD_TYPE_LABELS = {
  "image/png": "PNG",
  "image/jpeg": "JPG",
  "image/webp": "WEBP",
} as const

// The `accept` value of the file input, derived from the
// allowed types so the two cannot drift apart.
const AVATAR_UPLOAD_ACCEPT = AVATAR_UPLOAD_MIME_TYPES.join(",")

export {
  AVATAR_UPLOAD_ACCEPT,
  AVATAR_UPLOAD_MAX_BYTES,
  AVATAR_UPLOAD_MAX_DATA_URL_LENGTH,
}
