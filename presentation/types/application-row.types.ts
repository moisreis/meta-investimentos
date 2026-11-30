/**
 * @summary
 * Application row rendered by the presentation layer.
 *
 * @remarks
 * Projects the application read model onto the fields the
 * screens actually render. Every money and quota value stays a
 * decimal string so the presenters are the only place that
 * formats it.
 *
 * The `reversedByUserId`, `createdAt`, `updatedAt` fields stay
 * in the service layer.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */
export interface ApplicationRow {
  id: string
  positionId: string
  date: string
  amount: string
  quotas: string
  // Quota value used to create the application.
  quotaValue: string
  // Null while the application has not been reversed.
  reversedAt: string | null
}
