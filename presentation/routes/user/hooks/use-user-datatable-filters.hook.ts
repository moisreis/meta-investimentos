/**
 * @summary
 * Provides the Use User Datatable Filters hook.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

"use client"

import { useMemo, useState } from "react"

import type { UserRow } from "@/presentation/types/user-row.types"

interface UseUserDatatableFiltersOutput {
  query: string
  onQueryChange: (query: string) => void
  filteredUsers: UserRow[]
}

/**
 * @summary
 * Coordinates the user datatable filters.
 *
 * @remarks
 * Owns the search query and narrows the rows by the user name or
 * email before the table receives them.
 *
 * @param users - The rows rendered by the datatable.
 *
 * @returns The filter state and the filtered rows.
 */
function useUserDatatableFilters(
  users: UserRow[]
): UseUserDatatableFiltersOutput {
  const [QUERY, setQuery] = useState("")

  const FILTERED_USERS = useMemo(() => {
    const NORMALIZED = QUERY.trim().toLowerCase()

    if (!NORMALIZED) return users

    return users.filter(
      (user) =>
        user.name.toLowerCase().includes(NORMALIZED) ||
        user.email.toLowerCase().includes(NORMALIZED)
    )
  }, [users, QUERY])

  return {
    query: QUERY,
    onQueryChange: setQuery,
    filteredUsers: FILTERED_USERS,
  }
}

export { useUserDatatableFilters }
