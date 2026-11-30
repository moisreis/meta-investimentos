/**
 * @summary
 * Provides the Use Position Row Actions hook.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

"use client"

import { useEntityRowActions } from "@/presentation/parts/hooks/use-entity-row-actions.hook"
import { deletePositionAction } from "@/presentation/routes/position/actions/delete-position.action"
import type { PositionRow } from "@/presentation/types/position-row.types"

/**
 * @summary
 * Binds the position row actions to the shared entity row
 * actions hook.
 *
 * @remarks
 * Maps the row id to the route delete server action and the view
 * action to the detail screen of the position. The shared hook
 * owns the confirm dialog state and the delete result toast
 * status.
 *
 * @returns The row actions and delete dialog state.
 */
function usePositionRowActions() {
  return useEntityRowActions<PositionRow>({
    runDelete: (id) => deletePositionAction({ positionId: id }),
    onView: (row, router) => router.push(`/position/${row.id}`),
  })
}

export { usePositionRowActions }
