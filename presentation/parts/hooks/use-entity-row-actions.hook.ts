/**
 * @summary
 * Provides the Use Entity Row Actions hook.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

"use client"

import { useCallback, useState } from "react"
import { useRouter } from "next/navigation"

import type { EntityDeleteToastStatus } from "@/presentation/parts/toasts/entity-delete-toast"
import type { EntityReverseToastStatus } from "@/presentation/parts/toasts/entity-reverse-toast"
import type { ActionResult } from "@/presentation/presenters/action-result.presenter"

import { useSharedAuditNotification } from "@/presentation/parts/hooks/use-shared-audit-notification.hook"

// Router instance returned by the navigation use router hook.
type EntityRouter = ReturnType<typeof useRouter>

export interface EntityRowActionsConfig<
  TData extends { id: string },
> {
  runDelete?: (id: string) => Promise<ActionResult<undefined>>
  /** Marks the row as reversed instead of deleting it. */
  runReverse?: (
    id: string,
    row?: TData
  ) => Promise<ActionResult<undefined>>
  onView?: (row: TData, router: EntityRouter) => void
}

export interface EntityRowActionsModel<TData> {
  handleView: (row: TData) => void
  handleDelete: (row: TData) => void
  handleConfirmDelete: () => Promise<void>
  deleteTarget: TData | null
  deleteOpen: boolean
  deletePending: boolean
  deleteStatus: EntityDeleteToastStatus
  deleteError: string | null
  setDeleteOpen: (open: boolean) => void
  handleReverse: (row: TData) => void
  handleConfirmReverse: () => Promise<void>
  reverseTarget: TData | null
  reverseOpen: boolean
  reversePending: boolean
  reverseStatus: EntityReverseToastStatus
  reverseError: string | null
  setReverseOpen: (open: boolean) => void
}

/**
 * @summary
 * Manages the row actions of an entity datatable.
 *
 * @remarks
 * Exposes the optional view navigation callback, the delete
 * target selection with the confirmed delete flow and the
 * reverse target selection with the confirmed reverse flow. Each
 * confirm handler runs its server action, reports the result
 * status for the matching toast, announces the recorded act in
 * the header notification and refreshes the server data after a
 * success.
 *
 * @param config - Action runner and optional view
 *   navigation.
 *
 * @returns The row actions and the single-delete and
 *   single-reverse dialog state.
 *
 * @example
 * const ROW_ACTIONS = useEntityRowActions<BankResponseDTO>({
 *   runDelete: (id) => deleteBankAction({ bankId: id }),
 * })
 */
function useEntityRowActions<TData extends { id: string }>({
  runDelete,
  runReverse,
  onView,
}: EntityRowActionsConfig<TData>): EntityRowActionsModel<TData> {
  const ROUTER = useRouter()
  const NOTIFY = useSharedAuditNotification()
  const [DELETE_TARGET, setDeleteTarget] =
    useState<TData | null>(null)
  const [DELETE_PENDING, setDeletePending] = useState(false)
  const [DELETE_STATUS, setDeleteStatus] =
    useState<EntityDeleteToastStatus>("idle")
  const [DELETE_ERROR, setDeleteError] = useState<string | null>(
    null
  )
  const [REVERSE_TARGET, setReverseTarget] =
    useState<TData | null>(null)
  const [REVERSE_PENDING, setReversePending] = useState(false)
  const [REVERSE_STATUS, setReverseStatus] =
    useState<EntityReverseToastStatus>("idle")
  const [REVERSE_ERROR, setReverseError] = useState<
    string | null
  >(null)

  const HandleView = useCallback(
    (row: TData) => {
      onView?.(row, ROUTER)
    },
    [onView, ROUTER]
  )

  const HandleDelete = useCallback((row: TData) => {
    setDeleteTarget(row)
    setDeleteStatus("idle")
    setDeleteError(null)
  }, [])

  const HandleConfirmDelete = useCallback(async () => {
    if (!DELETE_TARGET || !runDelete) return

    setDeletePending(true)
    const RESULT = await runDelete(DELETE_TARGET.id)
    setDeletePending(false)

    if (!RESULT.success) {
      setDeleteError(RESULT.error)
      setDeleteStatus("error")
      setDeleteTarget(null)
      return
    }

    setDeleteStatus("success")
    NOTIFY(RESULT.audit)
    setDeleteTarget(null)
    ROUTER.refresh()
  }, [DELETE_TARGET, runDelete, ROUTER, NOTIFY])

  const UpdateDeleteOpen = useCallback((open: boolean) => {
    if (!open) {
      setDeleteTarget(null)
      setDeleteStatus("idle")
      setDeleteError(null)
    }
  }, [])

  const HandleReverse = useCallback((row: TData) => {
    setReverseTarget(row)
    setReverseStatus("idle")
    setReverseError(null)
  }, [])

  const HandleConfirmReverse = useCallback(async () => {
    if (!REVERSE_TARGET || !runReverse) return

    setReversePending(true)
    const RESULT = await runReverse(
      REVERSE_TARGET.id,
      REVERSE_TARGET
    )
    setReversePending(false)

    if (!RESULT.success) {
      setReverseError(RESULT.error)
      setReverseStatus("error")
      setReverseTarget(null)
      return
    }

    setReverseStatus("success")
    NOTIFY(RESULT.audit)
    setReverseTarget(null)
    ROUTER.refresh()
  }, [REVERSE_TARGET, runReverse, ROUTER, NOTIFY])

  const UpdateReverseOpen = useCallback((open: boolean) => {
    if (!open) {
      setReverseTarget(null)
      setReverseStatus("idle")
      setReverseError(null)
    }
  }, [])

  return {
    handleView: HandleView,
    handleDelete: HandleDelete,
    handleConfirmDelete: HandleConfirmDelete,
    deleteTarget: DELETE_TARGET,
    deleteOpen: DELETE_TARGET !== null,
    deletePending: DELETE_PENDING,
    deleteStatus: DELETE_STATUS,
    deleteError: DELETE_ERROR,
    setDeleteOpen: UpdateDeleteOpen,
    handleReverse: HandleReverse,
    handleConfirmReverse: HandleConfirmReverse,
    reverseTarget: REVERSE_TARGET,
    reverseOpen: REVERSE_TARGET !== null,
    reversePending: REVERSE_PENDING,
    reverseStatus: REVERSE_STATUS,
    reverseError: REVERSE_ERROR,
    setReverseOpen: UpdateReverseOpen,
  }
}

export { useEntityRowActions }
