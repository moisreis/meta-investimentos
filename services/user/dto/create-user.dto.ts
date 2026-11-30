/**
 * @summary
 * Defines the Create User data transfer shapes.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import type { UserRole } from "@/lib/auth/user-role"

/**
 * @summary
 * Defines the payload for creating a `User`.
 *
 * @remarks
 * The role defaults to `"USER"` when omitted.
 *
 * @example
 * const DTO: CreateUserDTO = {
 *   name: "Maria Silva",
 *   email: "maria@example.com",
 *   firstName: "Maria",
 *   lastName: "Silva",
 *   cpf: "123.456.789-09",
 *   role: "MANAGER",
 * };
 */
export interface CreateUserDTO {
  name: string
  email: string
  firstName: string
  lastName: string
  cpf: string
  role?: UserRole
  // Clears the profile picture when set to null.
  image?: string | null
}
