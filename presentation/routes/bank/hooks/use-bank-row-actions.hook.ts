/**
 * @summary
 * Provides the Use Bank Row Actions hook.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

"use client"

import { useEntityRowActions } from "@/presentation/parts/hooks/use-entity-row-actions.hook"
import { deleteBankAction } from "@/presentation/routes/bank/actions/delete-bank.action"
import type { BankRow } from "@/presentation/types/bank-row.types"

/**
 * @summary
 * Binds the bank row actions to the shared entity row actions
 * hook.
 *
 * @remarks
 * Maps the row id to the route delete server action only. The
 * shared hook owns the confirm dialog state and the delete
 * result toast status.
 *
 * @returns The row actions and delete dialog state.
 */
function useBankRowActions() {
  return useEntityRowActions<BankRow>({
    runDelete: (id) => deleteBankAction({ bankId: id }),
  })
}

export { useBankRowActions }
