/**
 * @summary
 * Describes CNPJ.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import { StripDocumentDigits } from "@/lib/validation/document.validation"
import { ApplyDocumentMask } from "./document-mask.helper"

// Maximum length for CNPJ digits.
const CNPJ_DIGITS_LENGTH = 14

// Separator positions of `00.000.000/0000-00`.
const CNPJ_MASK_GROUPS = [
  { position: 2, separator: "." },
  { position: 5, separator: "." },
  { position: 8, separator: "/" },
  { position: 12, separator: "-" },
] as const

/**
 * @summary
 * Masks a **CNPJ** input by formatting its digits.
 *
 * @remarks
 * Strips non-digit characters and caps the length. Applies the
 * `00.000.000/0000-00` grouping progressively.
 *
 * @param value - Raw **CNPJ** input string.
 *
 * @returns The masked **CNPJ** string.
 *
 * @example
 * const MASKED = MaskCNPJ("11222333000181");
 */
function MaskCNPJ(value: string): string {
  // Strips, caps and groups the digits as `00.000.000/0000-00`.
  return ApplyDocumentMask(
    value,
    CNPJ_DIGITS_LENGTH,
    CNPJ_MASK_GROUPS
  )
}

/**
 * @summary
 * Removes the formatting from a **CNPJ** value.
 *
 * @remarks
 * Keeps only the numeric digit characters.
 *
 * @param value - Masked or raw **CNPJ** string.
 *
 * @returns The digits-only **CNPJ** string.
 *
 * @example
 * const DIGITS = UnmaskCNPJ("11.222.333/0001-81");
 */
function UnmaskCNPJ(value: string): string {
  // Keeps only the digit characters.
  return StripDocumentDigits(value)
}

export { MaskCNPJ, UnmaskCNPJ }
