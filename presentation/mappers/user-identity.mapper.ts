/**
 * @summary
 * Maps User Identity values between layers.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import type { UserIdentity } from "@/presentation/types/user-identity.types"
import type { UserResponseDTO } from "@/services/user/dto/user-response.dto"

/**
 * @summary
 * Projects a user read model onto the fields that name them.
 *
 * @remarks
 * Keeps the three fields the chrome renders and drops every
 * other: `id`, `name`, `cpf`, `email`, `role`, `emailVerified`
 * and `createdAt`. A name reaching the sidebar or a detail
 * summary should not take the account behind it along.
 *
 * @param dto - The user read model.
 *
 * @returns The identity of the user.
 *
 * @example
 * const IDENTITY = ToUserIdentity(DTO);
 */
export function ToUserIdentity(
  dto: UserResponseDTO
): UserIdentity {
  return {
    firstName: dto.firstName,
    lastName: dto.lastName,
    image: dto.image,
  }
}
