/**
 * @summary
 * Provides the Use User Bulk Delete hook.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

"use client"

import { useEntityBulkDeleteAction } from "@/presentation/parts/hooks/use-entity-bulk-delete-action.hook"
import { bulkDeleteUsersAction } from "@/presentation/routes/user/actions/bulk-delete-users.action"
import { USER_DATATABLE } from "@/presentation/routes/user/settings/labels.settings"
import type { UserRow } from "@/presentation/types/user-row.types"

/**
 * @summary
 * Binds the user bulk delete flow to the shared entity bulk
 * delete action.
 *
 * @remarks
 * Maps the selected row ids to the route bulk delete server
 * action and reuses the route datatable copy for the outcome
 * toast.
 *
 * @returns The bulk delete callback for the datatable.
 */
function useUserBulkDelete() {
  return useEntityBulkDeleteAction<UserRow>({
    run: (ids) => bulkDeleteUsersAction({ userIds: ids }),
    labels: USER_DATATABLE,
  })
}

export { useUserBulkDelete }
