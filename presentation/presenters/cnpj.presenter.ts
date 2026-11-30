/**
 * @summary
 * Presents CNPJ values for the UI.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import { PRESENTER_FALLBACK } from "../constants/presenter.constants"
import { MaskCNPJ } from "../masks/cnpj.mask"

/**
 * @summary
 * Formats a CNPJ for display, or nothing when it is absent.
 *
 * @remarks
 * Applies the standard Brazilian CNPJ mask:
 * **99.999.999/9999-99**. Returns `undefined` for nil, blank or
 * malformed values instead of a placeholder, so callers that
 * render an optional secondary line can drop the line entirely
 * rather than show a bare dash.
 *
 * @param value - The raw CNPJ value (numbers only or with mask).
 *
 * @returns Formatted CNPJ string, or `undefined`.
 *
 * @example
 * const CNPJ = FormatCnpjOptional("12345678000199");
 * // returns "12.345.678/0001-99"
 * // FormatCnpjOptional(null) returns undefined
 */
export function FormatCnpjOptional(
  value: string | number | null | undefined
): string | undefined {
  if (value === null || value === undefined) {
    return undefined
  }

  const DIGITS = String(value).replace(/\D/g, "")

  if (DIGITS.length !== 14) {
    return undefined
  }

  return MaskCNPJ(DIGITS)
}

/**
 * @summary
 * Formats a CNPJ for display.
 *
 * @remarks
 * Applies the standard Brazilian CNPJ mask:
 * **99.999.999/9999-99**. Returns the fallback for nil or blank
 * values.
 *
 * @param value - The raw CNPJ value (numbers only or with mask).
 *
 * @returns Formatted CNPJ string or fallback.
 *
 * @example
 * const CNPJ = FormatCnpj("12345678000199");
 * // returns "12.345.678/0001-99"
 */
export function FormatCnpj(
  value: string | number | null | undefined
): string {
  return FormatCnpjOptional(value) ?? PRESENTER_FALLBACK
}
