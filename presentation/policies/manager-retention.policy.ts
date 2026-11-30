/**
 * @summary
 * Defines the manager retention policy.
 *
 * @remarks
 * Every user mutation that can remove a manager asks this one
 * question first, so the answer cannot drift between the single
 * and bulk flows.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import type { UserRole } from "@/lib/auth/user-role"

/**
 * @summary
 * Reports whether the changes would leave no manager.
 *
 * @param users - The users currently registered.
 * @param removedManagerIds - The managers the mutation removes.
 *
 * @returns Whether the last manager would be gone.
 */
export function WouldRemoveLastManager(
  users: readonly { id: string; role: UserRole }[],
  removedManagerIds: readonly string[]
): boolean {
  const MANAGER_COUNT = users.filter(
    (user) => user.role === "MANAGER"
  ).length

  return MANAGER_COUNT - removedManagerIds.length < 1
}
