/**
 * @summary
 * Bank account row rendered by the presentation layer.
 *
 * @remarks
 * Projects the bank account read model onto the fields the
 * screens actually render. Every money and quota value stays a
 * decimal string so the presenters are the only place that
 * formats it.
 *
 * The `createdAt`, `updatedAt` fields stay in the service layer.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */
export interface BankAccountRow {
  id: string
  portfolioId: string
  bankId: string
  agency: string
  accountNumber: string
}
