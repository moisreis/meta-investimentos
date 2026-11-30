/**
 * @summary
 * Describes Has Role.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import type { UserRole } from "@/lib/auth/user-role"

export function HasRole(
  userRole: UserRole,
  allowed: readonly UserRole[]
): boolean {
  return allowed.includes(userRole)
}
