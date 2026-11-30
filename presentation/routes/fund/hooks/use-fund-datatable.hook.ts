/**
 * @summary
 * Provides the Use Fund Datatable hook.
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
import type { FundRow } from "@/presentation/types/fund-row.types"

import { CreateFundTableColumns } from "../datatable/table-columns"
import type {
  FundNameLookups,
  FundRowSummary,
} from "../types/fund-list.types"
import { useFundBulkDelete } from "./use-fund-bulk-delete.hook"
import { useFundRowActions } from "./use-fund-row-actions.hook"

// Column helper bound to the entity table features.
const COLUMN_HELPER: ColumnHelper<EntityTableFeatures, FundRow> =
  createColumnHelper<EntityTableFeatures, FundRow>()

/**
 * @summary
 * Coordinates the fund datatable instance.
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
 * @param funds - The rows rendered by the datatable.
 * @param summaries - The per-row position counts.
 * @param names - The registry name lookups.
 *
 * @returns The shared table and the dialog flows.
 */
function useFundDatatable(
  funds: FundRow[],
  summaries: Record<string, FundRowSummary> | null = null,
  names: FundNameLookups = {
    banks: {},
    benchmarks: {},
    norms: {},
    categories: {},
  }
) {
  const addDialog = useEntityAddDialog()
  const editDialog = useEntityEditDialog<FundRow>()
  const rowActions = useFundRowActions()
  const bulkDelete = useFundBulkDelete()

  const summaryFor = useCallback(
    (fundId: string) => summaries?.[fundId] ?? null,
    [summaries]
  )

  const bankNameFor = useCallback(
    (bankId: string) => names.banks[bankId] ?? null,
    [names]
  )

  const benchmarkNameFor = useCallback(
    (benchmarkId: string) =>
      names.benchmarks[benchmarkId] ?? null,
    [names]
  )

  const normNameFor = useCallback(
    (normId: string) => names.norms[normId] ?? null,
    [names]
  )

  const categoryNameFor = useCallback(
    (categoryId: string) => names.categories[categoryId] ?? null,
    [names]
  )

  const COLUMNS = useMemo(
    () =>
      CreateFundTableColumns(COLUMN_HELPER, {
        onView: rowActions.handleView,
        onEdit: editDialog.handleOpen,
        onDelete: rowActions.handleDelete,
        summaryFor,
        bankNameFor,
        benchmarkNameFor,
        normNameFor,
        categoryNameFor,
      }),
    [
      rowActions.handleView,
      editDialog.handleOpen,
      rowActions.handleDelete,
      summaryFor,
      bankNameFor,
      benchmarkNameFor,
      normNameFor,
      categoryNameFor,
    ]
  )

  const TABLE = useTable({
    features: ENTITY_TABLE_FEATURES,
    columns: COLUMNS,
    data: funds,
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

export { useFundDatatable }
