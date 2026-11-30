/**
 * @summary
 * Applies a grouped document mask to raw digits.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-28
 */

import { StripDocumentDigits } from "@/lib/validation/document.validation"

// A separator is inserted once the digit string grows past a
// position, so partially typed documents keep their grouping.
interface DocumentMaskGroup {
  readonly position: number
  readonly separator: string
}

/**
 * @summary
 * Masks a document by grouping its digits at fixed positions.
 *
 * @remarks
 * Strips non-digit characters and caps the length before
 * inserting the separators. Groups are applied from right to
 * left so earlier positions still refer to digit indexes.
 *
 * @param value - Raw document input string.
 * @param maxDigits - Maximum number of digits to keep.
 * @param groups - Separator positions in ascending order.
 *
 * @returns The masked document string.
 *
 * @example
 * const MASKED = ApplyDocumentMask(
 *   "11222333000181",
 *   14,
 *   [
 *     { position: 2, separator: "." },
 *     { position: 5, separator: "." },
 *     { position: 8, separator: "/" },
 *     { position: 12, separator: "-" },
 *   ]
 * );
 */
function ApplyDocumentMask(
  value: string,
  maxDigits: number,
  groups: readonly DocumentMaskGroup[]
): string {
  const DIGITS = StripDocumentDigits(value).slice(0, maxDigits)

  let masked = DIGITS

  for (let index = groups.length - 1; index >= 0; index -= 1) {
    const GROUP = groups[index]

    if (!GROUP || masked.length <= GROUP.position) continue

    masked =
      masked.slice(0, GROUP.position) +
      GROUP.separator +
      masked.slice(GROUP.position)
  }

  return masked
}

export { ApplyDocumentMask, type DocumentMaskGroup }
