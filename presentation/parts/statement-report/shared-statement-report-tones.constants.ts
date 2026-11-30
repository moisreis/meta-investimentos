/**
 * @summary
 * The text tone of a figure of the statement PDF.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */
export type StatementReportTone =
  "neutral" | "positive" | "negative"

export const STATEMENT_REPORT_TONE: Record<
  StatementReportTone,
  string
> = {
  neutral: "text-foreground",
  positive: "text-positive",
  negative: "text-negative",
}

export function ResultTone(value: string): StatementReportTone {
  const AMOUNT = Number.parseFloat(value)
  if (AMOUNT > 0) return "positive"
  if (AMOUNT < 0) return "negative"
  return "neutral"
}

export function ReturnTone(value: string): string {
  return Number.parseFloat(value) < 0
    ? "text-negative"
    : "text-positive"
}
