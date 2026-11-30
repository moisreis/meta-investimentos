/**
 * @summary
 * Maps Withdrawal values between layers.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import {
  Withdrawal,
  type WithdrawalProps,
} from "@domain/withdrawal/entities/withdrawal.entity"
import {
  EntityId,
  PositiveMoney,
  QuotaQuantity,
} from "@/value-objects"
import type { CreateWithdrawalDTO } from "../dto/create-withdrawal.dto"
import type { WithdrawalResponseDTO } from "../dto/withdrawal-response.dto"

function parseDateAsUtc(dateStr: string): Date {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) {
    return new Date(dateStr)
  }
  const [y, m, d] = dateStr.split("-").map(Number)
  return new Date(Date.UTC(y, m - 1, d))
}

/**
 * @summary
 * Maps a create `Withdrawal` DTO into entity props.
 *
 * @remarks
 * Parses the primitive DTO values into domain value objects
 * required by the entity factory.
 *
 * @param dto - Transport payload from the service layer.
 *
 * @returns Entity creation props.
 *
 * @example
 * const PROPS = toCreateWithdrawalProps(DTO);
 */
export function toCreateWithdrawalProps(
  dto: CreateWithdrawalDTO
): WithdrawalProps {
  return {
    positionId: EntityId.create(dto.positionId),
    date: parseDateAsUtc(dto.date),
    amount: PositiveMoney.create(dto.amount),
    quotas: QuotaQuantity.create(dto.quotas),
  }
}

/**
 * @summary
 * Maps a `Withdrawal` entity into a response DTO.
 *
 * @remarks
 * Serializes value objects to decimal strings and dates to ISO
 * 8601 strings.
 *
 * @param entity - The withdrawal domain entity.
 *
 * @returns The response payload.
 *
 * @example
 * const RESPONSE = toResponseDTO(ENTITY);
 */
export function toResponseDTO(
  entity: Withdrawal
): WithdrawalResponseDTO {
  const quotaValue = !entity.quotas.value.equals(0)
    ? entity.amount.value.div(entity.quotas.value).toFixed(4)
    : "0"
  return {
    id: entity.id as string,
    positionId: entity.positionId,
    date: entity.date.toISOString(),
    amount: entity.amount.value.toFixed(),
    quotas: entity.quotas.value.toFixed(),
    quotaValue,
    reversedAt: entity.reversedAt
      ? entity.reversedAt.toISOString()
      : null,
    reversedByUserId: entity.reversedByUserId,
    createdAt: entity.createdAt.toISOString(),
    updatedAt: entity.updatedAt.toISOString(),
  }
}
