/**
 * @summary
 * Formats the moment mark of one session notification.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

/**
 * @summary
 * Resolves the gutter mark of one notification.
 *
 * @remarks
 * The list lives for the session, so an entry is either from
 * today or from a day that rolled over while the tab stayed
 * open. The clock alone answers the first case, and the day
 * answers the second. No year is ever in play.
 *
 * @param value - When the action finished.
 *
 * @returns The clock for today, the day otherwise.
 */
export function FormatMoment(value: Date): string {
  const NOW = new Date()
  const SAME_DAY =
    value.getFullYear() === NOW.getFullYear() &&
    value.getMonth() === NOW.getMonth() &&
    value.getDate() === NOW.getDate()

  return SAME_DAY
    ? value.toLocaleTimeString("pt-BR", {
        hour: "2-digit",
        minute: "2-digit",
      })
    : value.toLocaleDateString("pt-BR", {
        day: "2-digit",
        month: "2-digit",
      })
}
