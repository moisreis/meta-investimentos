/**
 * @summary
 * Formats the labels of the shared avatar upload flow.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import {
  AVATAR_UPLOAD_MAX_BYTES,
  AVATAR_UPLOAD_MIME_TYPES,
  AVATAR_UPLOAD_TYPE_LABELS,
} from "./shared-avatar-upload.settings"

/**
 * @summary
 * Tells whether a picked file is one of the accepted images.
 *
 * @remarks
 * The browser is free to hand over any file it likes, so the
 * dialog's `accept` filter is a convenience rather than a
 * guarantee. This is the check that actually decides.
 *
 * @param mimeType - MIME type reported by the picked file.
 *
 * @returns Whether the file is an accepted image.
 */
export function IsAllowedAvatarMimeType(
  mimeType: string
): boolean {
  return AVATAR_UPLOAD_MIME_TYPES.some(
    (allowed) => allowed === mimeType
  )
}

/**
 * @summary
 * Reads the short label of a MIME type.
 *
 * @remarks
 * Falls back to the raw MIME type, so a file the accepted list
 * does not know yet still reads as something rather than as
 * nothing.
 *
 * @param mimeType - MIME type reported by the picked file.
 *
 * @returns The short label, or the raw MIME type.
 */
export function ReadAvatarUploadTypeLabel(
  mimeType: string
): string {
  const LABELS: Record<string, string> =
    AVATAR_UPLOAD_TYPE_LABELS

  return LABELS[mimeType] ?? mimeType
}

/**
 * @summary
 * Formats a byte count the way the attachment shows it.
 *
 * @remarks
 * Switches to megabytes at the kilobyte boundary rather than at
 * a round number, because an attachment whose label reads `2048
 * KB` is a number nobody can act on.
 *
 * @param bytes - The size to format.
 *
 * @returns The size as a short label.
 */
export function FormatAvatarUploadSizeLabel(
  bytes: number
): string {
  const KILOBYTES = bytes / 1024

  if (KILOBYTES < 1024) {
    return `${Math.round(KILOBYTES)} KB`
  }

  return `${(KILOBYTES / 1024).toFixed(1)} MB`
}

/**
 * @summary
 * Formats the meta line of an attachment for a picked file.
 *
 * @remarks
 * Reads as `<TYPE> · <SIZE>`, the same shape a file of any other
 * kind would show, so the avatar reads as an attachment rather
 * than as a special case.
 *
 * @param file - The picked file.
 *
 * @returns The formatted meta line.
 */
export function FormatAvatarUploadFileMeta(file: File): string {
  const TYPE_LABEL = ReadAvatarUploadTypeLabel(file.type)

  return `${TYPE_LABEL} · ${FormatAvatarUploadSizeLabel(file.size)}`
}

/**
 * @summary
 * Formats the size ceiling as the hint the user reads.
 *
 * @returns The ceiling as a short label.
 */
export function FormatAvatarUploadMaxBytesLabel(): string {
  const MEGABYTES = AVATAR_UPLOAD_MAX_BYTES / (1024 * 1024)

  return `${MEGABYTES} MB`
}
