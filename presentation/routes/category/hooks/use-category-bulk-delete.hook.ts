/**
 * @summary
 * Provides the Use Category Bulk Delete hook.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

"use client"

import { useEntityBulkDeleteAction } from "@/presentation/parts/hooks/use-entity-bulk-delete-action.hook"
import { bulkDeleteCategoriesAction } from "@/presentation/routes/category/actions/bulk-delete-categories.action"
import { CATEGORY_DATATABLE } from "@/presentation/routes/category/settings/labels.settings"
import type { CategoryRow } from "@/presentation/types/category-row.types"

/**
 * @summary
 * Binds the category bulk delete flow to the shared entity bulk
 * delete action.
 *
 * @remarks
 * Maps the selected row ids to the route bulk delete server
 * action and reuses the route datatable copy for the outcome
 * toast.
 *
 * @returns The bulk delete callback for the datatable.
 */
function useCategoryBulkDelete() {
  return useEntityBulkDeleteAction<CategoryRow>({
    run: (ids) =>
      bulkDeleteCategoriesAction({ categoryIds: ids }),
    labels: CATEGORY_DATATABLE,
  })
}

export { useCategoryBulkDelete }
