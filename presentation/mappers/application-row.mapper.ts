/**
 * @summary
 * Maps Application Row values between layers.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import {
  ToMovementRow,
  ToMovementRows,
} from "@/presentation/mappers/movement-row.mapper"
import type { ApplicationRow } from "@/presentation/types/application-row.types"
import type { ApplicationResponseDTO } from "@/services/application/dto/application-response.dto"

/**
 * @summary
 * Projects an application read model onto the application row.
 *
 * @param dto - The application read model.
 *
 * @returns The application row.
 */
export function ToApplicationRow(
  dto: ApplicationResponseDTO
): ApplicationRow {
  return ToMovementRow(dto)
}

/**
 * @summary
 * Projects application read models onto application rows.
 *
 * @param dtos - The application read models.
 *
 * @returns The application rows.
 */
export function ToApplicationRows(
  dtos: ApplicationResponseDTO[]
): ApplicationRow[] {
  return ToMovementRows(dtos)
}
