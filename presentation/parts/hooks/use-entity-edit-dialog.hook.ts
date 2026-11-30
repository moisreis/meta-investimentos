/**
 * @summary
 * Provides the Use Entity Edit Dialog hook.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

"use client"

import * as React from "react"
import { useRouter } from "next/navigation"

import type { EntityFormStatus } from "@/presentation/parts/hooks/use-entity-form.hook"

export interface EntityEditDialogModel<TData> {
  target: TData | null
  open: boolean
  setOpen: (open: boolean) => void
  status: EntityFormStatus
  errorMessage: string | null
  /** Payload of the last successful update, when the form reported one. */
  result: unknown | null
  handleOpen: (row: TData) => void
  handleStatusChange: (
    status: EntityFormStatus,
    error: string | null,
    result?: unknown
  ) => void
}

/**
 * @summary
 * Coordinates the edit dialog flow of an entity route.
 *
 * @remarks
 * Tracks the row being edited, the dialog open state and the
 * form submit status. The row-actions menu triggers `handleOpen`
 * with the target row. On a successful submit it closes the
 * dialog and refreshes the server data. A ref guards against
 * closing the dialog after the user dismissed it mid-submit.
 *
 * @returns The edit dialog flow state and handlers.
 *
 * @example
 * const DIALOG = useEntityEditDialog<BankResponseDTO>()
 */
function useEntityEditDialog<
  TData,
>(): EntityEditDialogModel<TData> {
  const ROUTER = useRouter()
  const [TARGET, setTarget] = React.useState<TData | null>(null)
  const [STATUS, setStatus] =
    React.useState<EntityFormStatus>("idle")
  const [ERROR, setError] = React.useState<string | null>(null)
  const [RESULT, setResult] = React.useState<unknown | null>(
    null
  )
  const OPEN_REF = React.useRef(false)

  const HandleOpen = React.useCallback((row: TData) => {
    OPEN_REF.current = true
    setTarget(row)
    setStatus("idle")
    setError(null)
    setResult(null)
  }, [])

  const UpdateOpen = React.useCallback((open: boolean) => {
    OPEN_REF.current = open

    if (!open) {
      setTarget(null)
      setStatus("idle")
      setError(null)
      setResult(null)
    }
  }, [])

  const HandleStatusChange = React.useCallback(
    (
      status: EntityFormStatus,
      error: string | null,
      result?: unknown
    ) => {
      setStatus(status)
      setError(error)
      setResult(result ?? null)

      if (status === "success" && OPEN_REF.current) {
        OPEN_REF.current = false
        setTarget(null)
        ROUTER.refresh()
      }
    },
    [ROUTER]
  )

  return {
    target: TARGET,
    open: TARGET !== null,
    setOpen: UpdateOpen,
    handleOpen: HandleOpen,
    status: STATUS,
    errorMessage: ERROR,
    result: RESULT,
    handleStatusChange: HandleStatusChange,
  }
}

export { useEntityEditDialog }
