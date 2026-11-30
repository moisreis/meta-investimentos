/**
 * @summary
 * Provides the Use Position Datatable hook.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

"use client"

import { useCallback, useMemo } from "react"
import {
  createColumnHelper,
  useTable,
} from "@tanstack/react-table"

import { ENTITY_TABLE_FEATURES } from "@/presentation/parts/datatable/settings/entity-table-features.settings"
import type { EntityTableFeatures } from "@/presentation/parts/datatable/settings/entity-table-features.settings"
import { ENTITY_TABLE_DEFAULT_PAGE_SIZE } from "@/presentation/parts/datatable/settings/entity-table-labels.settings"
import type { PositionRow } from "@/presentation/types/position-row.types"

import { CreatePositionTableColumns } from "../datatable/table-columns"
import { EMPTY_POSITION_LOOKUPS } from "../helpers/build-position-lookups.helper"
import type { PositionLookups } from "../types/position-list.types"
import { usePositionBulkDelete } from "./use-position-bulk-delete.hook"
import { usePositionRowActions } from "./use-position-row-actions.hook"

// Column helper bound to the entity table features.
const COLUMN_HELPER = createColumnHelper<
  EntityTableFeatures,
  PositionRow
>()

/**
 * @summary
 * Coordinates the position datatable instance.
 *
 * @remarks
 * Creates the shared table instance used by the datatable and
 * the pagination, wiring the portfolio and fund name resolution
 * into the column definitions. The pagination starts at twenty
 * rows per page; it is seeded through `initialState` so the
 * slice stays mutable.
 *
 * @param positions - The rows rendered by the table.
 * @param lookups - The position lookups.
 *
 * @returns The shared table instance and row actions.
 */
function usePositionDatatable(
  positions: PositionRow[],
  lookups: PositionLookups = EMPTY_POSITION_LOOKUPS
) {
  const rowActions = usePositionRowActions()
  const bulkDelete = usePositionBulkDelete()

  const rowFor = useCallback(
    (positionId: string) => lookups.rows[positionId] ?? null,
    [lookups]
  )

  const COLUMNS = useMemo(
    () =>
      CreatePositionTableColumns(COLUMN_HELPER, {
        rowFor,
        onDelete: rowActions.handleDelete,
        onView: rowActions.handleView,
      }),
    [rowFor, rowActions.handleDelete, rowActions.handleView]
  )

  const TABLE = useTable({
    features: ENTITY_TABLE_FEATURES,
    columns: COLUMNS,
    data: positions,
    getRowId: (row) => row.id,
    initialState: {
      pagination: {
        pageIndex: 0,
        pageSize: ENTITY_TABLE_DEFAULT_PAGE_SIZE,
      },
    },
  })

  return { table: TABLE, rowActions, bulkDelete }
}

export { usePositionDatatable }
