/**
 * @summary
 * Norm row rendered by the presentation layer.
 *
 * @remarks
 * Projects the norm read model onto the fields the screens
 * actually render. Every allocation stays a decimal string so
 * the presenters are the only place that formats it. The
 * `createdAt` and `updatedAt` fields stay in the service layer.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */
export interface NormRow {
  id: string
  articleNumber: string
  name: string
  categoryId: string
  minAllocation: string
  maxAllocation: string
  targetAllocation: string
}
