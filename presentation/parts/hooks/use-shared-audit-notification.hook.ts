/**
 * @summary
 * Provides the Use Shared Audit Notification hook.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

"use client"

import { useCallback } from "react"

import { useOptionalNotifications } from "@/presentation/parts/layout/main/main-notifications-context"

import type { AuditNotification } from "@/presentation/parts/audit/shared-audit-notification.types"

/**
 * @summary
 * Returns the callback that raises a notification for a
 * completed action.
 *
 * @remarks
 * Every mutation already reports what it recorded in its success
 * result, so this is the one place that turns that report into
 * something the user sees. The shared form, row action and bulk
 * delete hooks call it after a successful submit, which is what
 * puts the notification on screen the instant the action lands
 * rather than on a later refresh.
 *
 * Outside the main shell the provider is absent, and the
 * callback is inert: announcing an action must not decide
 * whether an action runs.
 *
 * @returns A callback taking the audit payload of the action,
 *   which does nothing when there is none.
 *
 * @example
 * const NOTIFY = useSharedAuditNotification();
 * const RESULT = await SUBMIT(VALUES);
 * if (RESULT.success) NOTIFY(RESULT.audit);
 */
function useSharedAuditNotification() {
  const { notify } = useOptionalNotifications()

  return useCallback(
    (audit: AuditNotification | undefined) => {
      if (audit) notify(audit)
    },
    [notify]
  )
}

export { useSharedAuditNotification }
