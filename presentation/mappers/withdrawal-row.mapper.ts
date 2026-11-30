/**
 * @summary
 * Maps Withdrawal Row values between layers.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import {
  ToMovementRow,
  ToMovementRows,
} from "@/presentation/mappers/movement-row.mapper"
import type { WithdrawalRow } from "@/presentation/types/withdrawal-row.types"
import type { WithdrawalResponseDTO } from "@/services/withdrawal/dto/withdrawal-response.dto"

/**
 * @summary
 * Projects a withdrawal read model onto the withdrawal row.
 *
 * @param dto - The withdrawal read model.
 *
 * @returns The withdrawal row.
 */
export function ToWithdrawalRow(
  dto: WithdrawalResponseDTO
): WithdrawalRow {
  return ToMovementRow(dto)
}

/**
 * @summary
 * Projects withdrawal read models onto withdrawal rows.
 *
 * @param dtos - The withdrawal read models.
 *
 * @returns The withdrawal rows.
 */
export function ToWithdrawalRows(
  dtos: WithdrawalResponseDTO[]
): WithdrawalRow[] {
  return ToMovementRows(dtos)
}
