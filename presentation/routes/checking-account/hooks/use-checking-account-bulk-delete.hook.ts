/**
 * @summary
 * Provides the Use Checking Account Bulk Delete hook.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

"use client"

import { useEntityBulkDeleteAction } from "@/presentation/parts/hooks/use-entity-bulk-delete-action.hook"
import { bulkDeleteCheckingAccountsAction } from "@/presentation/routes/checking-account/actions/bulk-delete-checking-accounts.action"
import { CHECKING_ACCOUNT_DATATABLE } from "@/presentation/routes/checking-account/settings/labels.settings"
import type { CheckingAccountRow } from "@/presentation/types/checking-account-row.types"

/**
 * @summary
 * Binds the checking account bulk delete flow to the shared
 * entity bulk delete action.
 *
 * @remarks
 * Maps the selected row ids to the route bulk delete server
 * action and reuses the route datatable copy for the outcome
 * toast.
 *
 * @returns The bulk delete callback for the datatable.
 */
function useCheckingAccountBulkDelete() {
  return useEntityBulkDeleteAction<CheckingAccountRow>({
    run: (ids) =>
      bulkDeleteCheckingAccountsAction({
        checkingAccountIds: ids,
      }),
    labels: CHECKING_ACCOUNT_DATATABLE,
  })
}

export { useCheckingAccountBulkDelete }
