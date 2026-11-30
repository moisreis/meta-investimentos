/**
 * @summary
 * Describes CPF.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import { StripDocumentDigits } from "@/lib/validation/document.validation"
import { ApplyDocumentMask } from "./document-mask.helper"

// Maximum length for CPF digits.
const CPF_DIGITS_LENGTH = 11

// Separator positions of `000.000.000-00`.
const CPF_MASK_GROUPS = [
  { position: 3, separator: "." },
  { position: 6, separator: "." },
  { position: 9, separator: "-" },
] as const

/**
 * @summary
 * Masks a **CPF** input by formatting its digits.
 *
 * @remarks
 * Strips non-digit characters and caps the length. Applies the
 * `000.000.000-00` grouping progressively.
 *
 * @param value - Raw **CPF** input string.
 *
 * @returns The masked **CPF** string.
 *
 * @example
 * const MASKED = MaskCPF("52998224725");
 */
function MaskCPF(value: string): string {
  // Strips, caps and groups the digits as `000.000.000-00`.
  return ApplyDocumentMask(
    value,
    CPF_DIGITS_LENGTH,
    CPF_MASK_GROUPS
  )
}

/**
 * @summary
 * Removes the formatting from a **CPF** value.
 *
 * @remarks
 * Keeps only the numeric digit characters.
 *
 * @param value - Masked or raw **CPF** string.
 *
 * @returns The digits-only **CPF** string.
 *
 * @example
 * const DIGITS = UnmaskCPF("529.982.247-25");
 */
function UnmaskCPF(value: string): string {
  // Keeps only the digit characters.
  return StripDocumentDigits(value)
}

export { MaskCPF, UnmaskCPF }
