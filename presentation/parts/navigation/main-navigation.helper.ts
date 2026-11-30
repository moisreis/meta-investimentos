/**
 * @summary
 * Resolves navigation items from the main navigation registry.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import {
  MAIN_NAVIGATION,
  type MainNavigationItem,
} from "./main-navigation.settings"

/**
 * @summary
 * Finds the navigation item matching a pathname.
 *
 * @remarks
 * Prefers an exact href match and falls back to a segment-prefix
 * match so dynamic detail routes such as `/portfolio/[id]`
 * resolve to their registry item.
 *
 * @param pathname - The current application path.
 *
 * @returns The matching item or `null`.
 */
export function FindMainNavigationItem(
  pathname: string
): MainNavigationItem | null {
  for (const GROUP of MAIN_NAVIGATION) {
    for (const ITEM of GROUP.items) {
      if (ITEM.href === pathname) return ITEM
      if (pathname.startsWith(`${ITEM.href}/`)) return ITEM
    }
  }

  return null
}
