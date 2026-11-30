/**
 * @summary
 * Provides the Use Category Datatable hook.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

"use client"

import { useCallback, useMemo } from "react"
import {
  ColumnHelper,
  createColumnHelper,
  useTable,
} from "@tanstack/react-table"

import { ENTITY_TABLE_FEATURES } from "@/presentation/parts/datatable/settings/entity-table-features.settings"
import type { EntityTableFeatures } from "@/presentation/parts/datatable/settings/entity-table-features.settings"
import { ENTITY_TABLE_DEFAULT_PAGE_SIZE } from "@/presentation/parts/datatable/settings/entity-table-labels.settings"
import { useEntityAddDialog } from "@/presentation/parts/hooks/use-entity-add-dialog.hook"
import { useEntityEditDialog } from "@/presentation/parts/hooks/use-entity-edit-dialog.hook"
import type { CategoryRow } from "@/presentation/types/category-row.types"

import { CreateCategoryTableColumns } from "../datatable/table-columns"
import type { CategoryRowSummary } from "../types/category-list.types"
import { useCategoryBulkDelete } from "./use-category-bulk-delete.hook"
import { useCategoryRowActions } from "./use-category-row-actions.hook"

// Column helper bound to the entity table features.
const COLUMN_HELPER: ColumnHelper<
  EntityTableFeatures,
  CategoryRow
> = createColumnHelper<EntityTableFeatures, CategoryRow>()

/**
 * @summary
 * Coordinates the category datatable instance.
 *
 * @remarks
 * Creates the shared table instance used by the toolbar, the
 * datatable and the pagination, wiring the row actions, the
 * add/edit dialogs and the bulk delete flow into the column
 * definitions. The pagination starts at twenty rows per page;
 * it
 * is seeded through `initialState` so the slice stays mutable —
 * the `state` option would treat it as controlled and ignore
 * every page and page-size change.
 *
 * @param categories - The rows rendered by the datatable.
 * @param summaries - The derived per-row fund counts.
 *
 * @returns The shared table and the dialog flows.
 */
function useCategoryDatatable(
  categories: CategoryRow[],
  summaries: Record<string, CategoryRowSummary> | null = null
) {
  const addDialog = useEntityAddDialog()
  const editDialog = useEntityEditDialog<CategoryRow>()
  const rowActions = useCategoryRowActions()
  const bulkDelete = useCategoryBulkDelete()

  const summaryFor = useCallback(
    (categoryId: string) => summaries?.[categoryId] ?? null,
    [summaries]
  )

  const COLUMNS = useMemo(
    () =>
      CreateCategoryTableColumns(COLUMN_HELPER, {
        onEdit: editDialog.handleOpen,
        onDelete: rowActions.handleDelete,
        summaryFor,
      }),
    [editDialog.handleOpen, rowActions.handleDelete, summaryFor]
  )

  const TABLE = useTable({
    features: ENTITY_TABLE_FEATURES,
    columns: COLUMNS,
    data: categories,
    getRowId: (row) => row.id,
    initialState: {
      pagination: {
        pageIndex: 0,
        pageSize: ENTITY_TABLE_DEFAULT_PAGE_SIZE,
      },
    },
  })

  return {
    table: TABLE,
    rowActions,
    bulkDelete,
    addDialog,
    editDialog,
  }
}

export { useCategoryDatatable }
