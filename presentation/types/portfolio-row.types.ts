/**
 * @summary
 * Portfolio row rendered by the presentation layer.
 *
 * @remarks
 * Projects the portfolio read model onto the fields the screens
 * actually render. Every money and quota value stays a decimal
 * string so the presenters are the only place that formats it.
 *
 * The `userId`, `createdAt`, `updatedAt` fields stay in the
 * service layer.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */
export interface PortfolioRow {
  id: string
  acronym: string
  name: string
  // Owner user id for cross-user lists.
  userId: string
  annualInterestRate: string
}
