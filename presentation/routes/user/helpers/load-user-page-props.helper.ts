/**
 * @summary
 * Provides the Load User Page Props helpers.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import { LoadUsers } from "../helpers/load-users.helper"
import type { UserListProps } from "../pages/list"

/**
 * @summary
 * Resolves the props for the user list page.
 *
 * @remarks
 * Loads the session users.
 *
 * @returns The user list props, or empty props when
 * there is no active session.
 *
 * @example
 * const PROPS = await LoadUserPageProps();
 */
export async function LoadUserPageProps(): Promise<UserListProps> {
  const LOADED = await LoadUsers()

  if (LOADED) {
    return { data: LOADED }
  }

  return { data: null }
}
