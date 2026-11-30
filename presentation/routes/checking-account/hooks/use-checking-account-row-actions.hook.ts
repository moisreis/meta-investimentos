/**
 * @summary
 * Provides the Use Checking Account Row Actions hook.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

"use client"

import { useEntityRowActions } from "@/presentation/parts/hooks/use-entity-row-actions.hook"
import { deleteCheckingAccountAction } from "@/presentation/routes/checking-account/actions/delete-checking-account.action"
import type { CheckingAccountRow } from "@/presentation/types/checking-account-row.types"

/**
 * @summary
 * Binds the checking account row actions to the shared entity
 * row actions hook.
 *
 * @remarks
 * Maps the row id to the route delete server action only. The
 * shared hook owns the confirm dialog state and the delete
 * result toast status.
 *
 * @returns The row actions and delete dialog state.
 */
function useCheckingAccountRowActions() {
  return useEntityRowActions<CheckingAccountRow>({
    runDelete: (id) =>
      deleteCheckingAccountAction({ checkingAccountId: id }),
  })
}

export { useCheckingAccountRowActions }
