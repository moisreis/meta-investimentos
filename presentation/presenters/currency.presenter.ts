/**
 * @summary
 * Presents Currency values for the UI.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import { PRESENTER_FALLBACK } from "../constants/presenter.constants"

/**
 * @summary
 * Formats a currency value for display in **BRL**.
 *
 * @remarks
 * Uses `Intl.NumberFormat` with the `pt-BR` locale and two
 * decimal places. Returns the fallback for nil or non-finite
 * values. Renders zero as "R$ 0,00" instead of the fallback.
 *
 * @param value - The raw currency value to format.
 *
 * @returns Formatted currency string or fallback.
 *
 * @example
 * const CURRENCY = FormatCurrency(1234.5);
 * // returns "R$ 1.234,50"
 */
export function FormatCurrency(
  value: string | number | null | undefined
): string {
  const PARSED =
    typeof value === "string" ? Number.parseFloat(value) : value

  if (
    PARSED === null ||
    PARSED === undefined ||
    !Number.isFinite(PARSED)
  ) {
    return PRESENTER_FALLBACK
  }

  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(PARSED)
}

/**
 * @summary
 * Formats a currency value in short form for an axis.
 *
 * @remarks
 * Uses `Intl.NumberFormat` with the `pt-BR` locale, the
 * `compact` notation and a single decimal place, so a value in
 * the hundreds of thousands reads as "R$ 240 mil" instead of
 * pushing the plot out of its card. Zero is rendered as "R$ 0"
 * rather than the fallback, because a flat day is a real value
 * on a chart.
 *
 * @param value - The raw currency value to format.
 *
 * @returns The compact currency string or the fallback.
 *
 * @example
 * const TICK = FormatCompactCurrency(240444.25);
 * // returns "R$ 240 mil"
 */
export function FormatCompactCurrency(
  value: string | number | null | undefined
): string {
  const PARSED =
    typeof value === "string" ? Number.parseFloat(value) : value

  if (
    PARSED === null ||
    PARSED === undefined ||
    !Number.isFinite(PARSED)
  ) {
    return PRESENTER_FALLBACK
  }

  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
    notation: "compact",
    maximumFractionDigits: 1,
  }).format(PARSED)
}

/**
 * @summary
 * Formats a signed currency value in **BRL**.
 *
 * @remarks
 * Behaves like `FormatCurrency` and prefixes a positive value
 * with `+`, so a figure that gained money reads its direction
 * from the text itself and never only from its color. Zero is
 * rendered as "R$ 0,00" instead of the fallback, because a flat
 * day and a missing amount are different facts. Nil and
 * non-finite values still return the fallback.
 *
 * @param value - The raw currency value to format.
 *
 * @returns The signed currency string or the fallback.
 *
 * @example
 * const RESULT = FormatSignedCurrency(3260.28);
 * // returns "+ R$ 3.260,28"
 */
export function FormatSignedCurrency(
  value: string | number | null | undefined
): string {
  const PARSED =
    typeof value === "string" ? Number.parseFloat(value) : value

  if (
    PARSED === null ||
    PARSED === undefined ||
    !Number.isFinite(PARSED)
  ) {
    return PRESENTER_FALLBACK
  }

  const FORMATTED = new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(PARSED)

  return PARSED > 0 ? `+ ${FORMATTED}` : FORMATTED
}
