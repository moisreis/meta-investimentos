/**
 * @summary
 * Quota row rendered by the presentation layer.
 *
 * @remarks
 * Projects the quota read model onto the fields the screens
 * actually render. Every money and quota value stays a decimal
 * string so the presenters are the only place that formats it.
 *
 * The `createdAt` field stays in the service layer.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */
export interface QuotaRow {
  id: string
  fundId: string
  date: string
  price: string
}
