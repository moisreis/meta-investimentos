/**
 * @summary
 * Renders the Table Columns UI component.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

"use client"

import type { ColumnHelper } from "@tanstack/react-table"
import {
  IconMail,
  IconMailOff,
  IconUser,
  IconUsers,
} from "@tabler/icons-react"

import { EntityLookupCell } from "@/presentation/parts/datatable/columns/entity-lookup-cell"
import { EntityStateBadge } from "@/presentation/parts/datatable/columns/entity-state-badge"
import type { EntityColumnDef } from "@/presentation/parts/datatable/settings/entity-table-features.settings"
import { CreateEntitySelectColumn } from "@/presentation/parts/datatable/pinned-columns/entity-table-selectable-column"
import { EntityTableRowMenuDropdown } from "@/presentation/parts/datatable/row-menus/entity-table-row-menu-dropdown"
import type { EntityTableFeatures } from "@/presentation/parts/datatable/settings/entity-table-features.settings"
import { FormatDate } from "@/presentation/presenters/date.presenter"
import {
  USER_DATATABLE,
  USER_EMAIL_VERIFIED_LABELS,
  USER_ROLE_LABELS,
} from "@/presentation/routes/user/settings/labels.settings"
import type { UserRow } from "@/presentation/types/user-row.types"

export interface UserTableColumnOptions {
  onEdit: (user: UserRow) => void
  onDelete: (user: UserRow) => void
}

/**
 * @summary
 * Builds the column definitions of the user datatable.
 *
 * @remarks
 * Pins the selection and actions columns to the start and the
 * end. The user column renders the name with the email as a
 * subtitle while the CPF, role and verification columns render
 * their display labels. Dates render through the date presenter
 * aligned to the end.
 *
 * @param columnHelper - The entity column helper.
 * @param options - The row action callbacks.
 *
 * @returns The user column definitions.
 */
export function CreateUserTableColumns(
  columnHelper: ColumnHelper<EntityTableFeatures, UserRow>,
  options: UserTableColumnOptions
): EntityColumnDef<UserRow>[] {
  return [
    CreateEntitySelectColumn(columnHelper),

    columnHelper.accessor("name", {
      header: USER_DATATABLE.COLUMN_NAME,
      size: 240,
      meta: { fluid: true },
      cell: (info) => (
        <EntityLookupCell
          title={info.row.original.name}
          subtitle={info.row.original.email}
          showAvatar
          image={info.row.original.image}
        />
      ),
    }),

    columnHelper.accessor("maskedCpf", {
      id: "maskedCpf",
      header: USER_DATATABLE.COLUMN_CPF,
      size: 160,
      meta: { fluid: true },
      cell: (info) => String(info.getValue()),
    }),

    columnHelper.accessor("role", {
      id: "role",
      header: USER_DATATABLE.COLUMN_ROLE,
      size: 120,
      meta: { fluid: true },
      cell: ({ getValue }) => (
        <EntityStateBadge
          matched={getValue() === "MANAGER"}
          matchedLabel={USER_ROLE_LABELS.MANAGER}
          unmatchedLabel={USER_ROLE_LABELS.USER}
          matchedIcon={<IconUsers aria-hidden="true" />}
          unmatchedIcon={<IconUser aria-hidden="true" />}
        />
      ),
    }),

    columnHelper.accessor("emailVerified", {
      id: "emailVerified",
      header: USER_DATATABLE.COLUMN_EMAIL_VERIFIED,
      size: 150,
      meta: { fluid: true },
      cell: ({ getValue }) => (
        <EntityStateBadge
          matched={getValue()}
          matchedLabel={USER_EMAIL_VERIFIED_LABELS.YES}
          unmatchedLabel={USER_EMAIL_VERIFIED_LABELS.NO}
          matchedIcon={<IconMail aria-hidden="true" />}
          unmatchedIcon={<IconMailOff aria-hidden="true" />}
        />
      ),
    }),

    columnHelper.accessor("createdAt", {
      id: "createdAt",
      header: USER_DATATABLE.COLUMN_CREATED_AT,
      size: 130,
      meta: { align: "end", fluid: true },
      cell: (info) => FormatDate(info.getValue()),
    }),

    columnHelper.display({
      id: "actions",
      enableSorting: false,
      enableHiding: false,
      size: 50,
      minSize: 50,
      maxSize: 50,
      meta: { pinned: "end", align: "center" },
      cell: ({ row }) => (
        <EntityTableRowMenuDropdown
          label={USER_DATATABLE.ROW_ACTIONS_LABEL}
          actions={[
            {
              key: "edit",
              label: USER_DATATABLE.ROW_EDIT_LABEL,
              onSelect: () => options.onEdit(row.original),
            },
            {
              key: "delete",
              label: USER_DATATABLE.ROW_DELETE_LABEL,
              variant: "destructive",
              separatorBefore: true,
              onSelect: () => options.onDelete(row.original),
            },
          ]}
        />
      ),
    }),
  ]
}
