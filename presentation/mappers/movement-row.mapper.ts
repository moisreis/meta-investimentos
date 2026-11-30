/**
 * @summary
 * Maps application and withdrawal read models onto rows.
 *
 * @remarks
 * Both movements keep the six fields the screens render and drop
 * the three that stay in the service layer: `reversedByUserId`,
 * `createdAt` and `updatedAt`. The shared projection keeps the
 * fallback quota value identical in both tables.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

export interface MovementRowSource {
  id: string
  positionId: string
  date: string
  amount: string
  quotas: string
  quotaValue: string | null
  reversedAt: string | null
}

export interface MovementRow {
  id: string
  positionId: string
  date: string
  amount: string
  quotas: string
  quotaValue: string
  reversedAt: string | null
}

/**
 * @summary
 * Projects one movement read model onto a row.
 *
 * @param dto - The movement read model.
 *
 * @returns The movement row.
 */
export function ToMovementRow(
  dto: MovementRowSource
): MovementRow {
  return {
    id: dto.id,
    positionId: dto.positionId,
    date: dto.date,
    amount: dto.amount,
    quotas: dto.quotas,
    quotaValue:
      dto.quotaValue ??
      (dto.quotas !== "0"
        ? (Number(dto.amount) / Number(dto.quotas)).toFixed(4)
        : "0"),
    reversedAt: dto.reversedAt,
  }
}

/**
 * @summary
 * Projects movement read models onto rows.
 *
 * @param dtos - The movement read models.
 *
 * @returns The movement rows.
 */
export function ToMovementRows(
  dtos: readonly MovementRowSource[]
): MovementRow[] {
  return dtos.map(ToMovementRow)
}
