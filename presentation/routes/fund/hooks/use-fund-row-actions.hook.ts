/**
 * @summary
 * Provides the Use Fund Row Actions hook.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

"use client"

import { useEntityRowActions } from "@/presentation/parts/hooks/use-entity-row-actions.hook"
import type { EntityRowActionsModel } from "@/presentation/parts/hooks/use-entity-row-actions.hook"
import { deleteFundAction } from "@/presentation/routes/fund/actions/delete-fund.action"
import type { FundRow } from "@/presentation/types/fund-row.types"

/**
 * @summary
 * Binds the fund row actions to the shared entity row actions
 * hook.
 *
 * @remarks
 * Maps the row id to the route delete server action and wires
 * the detail screen navigation of the row. The shared hook owns
 * the confirm dialog state and the delete result toast status.
 *
 * @returns The row actions and delete dialog state.
 */
function useFundRowActions(): EntityRowActionsModel<FundRow> {
  return useEntityRowActions<FundRow>({
    runDelete: (id) => deleteFundAction({ fundId: id }),
    onView: (row, router) => router.push(`/fund/${row.id}`),
  })
}

export { useFundRowActions }
