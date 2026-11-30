/**
 * @summary
 * Defines the User Response data transfer shapes.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import type { UserRole } from "@/lib/auth/user-role"

/**
 * @summary
 * Represents the shape of the user response.
 *
 * @remarks
 * This DTO is the format of the response for user queries and
 * mutations.
 *
 * @example
 * const RESPONSE = TO_RESPONSE_DTO(USER_ENTITY);
 */
export interface UserResponseDTO {
  id: string
  name: string
  email: string
  firstName: string
  lastName: string
  cpf: string
  // Partially masked `CPF` for safe display.
  maskedCpf: string
  role: UserRole
  emailVerified: boolean
  image: string | null
  createdAt: string
  updatedAt: string
}
