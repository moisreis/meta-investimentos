/**
 * @summary
 * Renders the Main Notifications Toggle UI component.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import { NotificationsDropdown } from "./main-notifications-dropdown"

/**
 * @summary
 * Mounts the notifications bell in the header.
 *
 * @remarks
 * A thin wrapper so the header names the slot rather than the
 * dropdown it happens to render today.
 */
function MainNotificationsToggle() {
  return <NotificationsDropdown />
}

export { MainNotificationsToggle }
