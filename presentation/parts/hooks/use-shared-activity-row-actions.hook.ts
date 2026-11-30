/**
 * @summary
 * Provides the Use Shared Activity Row Actions hook.
 *
 * @remarks
 * Reversing an activity dispatches to the application or the
 * withdrawal action according to the row kind. Both routes use
 * the same confirmation state, so the actions arrive as props
 * and the shared hook never imports a route.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

"use client"

import { useCallback, useState } from "react"
import { useRouter } from "next/navigation"

import { useSharedAuditNotification } from "@/presentation/parts/hooks/use-shared-audit-notification.hook"
import type { EntityReverseToastStatus } from "@/presentation/parts/toasts/entity-reverse-toast"
import type { ActionResult } from "@/presentation/presenters/action-result.presenter"
import type { PortfolioActivityRow } from "@/presentation/types/portfolio-activity-row.types"

type ReverseAction = (
  input: unknown
) => Promise<ActionResult<undefined>>

interface UseSharedActivityRowActionsOptions {
  reverseApplication: ReverseAction
  reverseWithdrawal: ReverseAction
}

interface SharedActivityRowActionsModel {
  handleReverse: (row: PortfolioActivityRow) => void
  handleConfirmReverse: () => Promise<void>
  reverseTarget: PortfolioActivityRow | null
  reverseOpen: boolean
  reversePending: boolean
  reverseStatus: EntityReverseToastStatus
  reverseError: string | null
  setReverseOpen: (open: boolean) => void
}

function useSharedActivityRowActions({
  reverseApplication,
  reverseWithdrawal,
}: UseSharedActivityRowActionsOptions): SharedActivityRowActionsModel {
  const ROUTER = useRouter()
  const NOTIFY = useSharedAuditNotification()
  const [REVERSE_TARGET, setReverseTarget] =
    useState<PortfolioActivityRow | null>(null)
  const [REVERSE_PENDING, setReversePending] = useState(false)
  const [REVERSE_STATUS, setReverseStatus] =
    useState<EntityReverseToastStatus>("idle")
  const [REVERSE_ERROR, setReverseError] = useState<
    string | null
  >(null)

  const HandleReverse = useCallback(
    (row: PortfolioActivityRow) => {
      setReverseTarget(row)
      setReverseStatus("idle")
      setReverseError(null)
    },
    []
  )

  const HandleConfirmReverse = useCallback(async () => {
    if (!REVERSE_TARGET) return

    setReversePending(true)
    const RESULT: ActionResult<undefined> =
      REVERSE_TARGET.kind === "application"
        ? await reverseApplication({
            applicationId: REVERSE_TARGET.id,
          })
        : await reverseWithdrawal({
            withdrawalId: REVERSE_TARGET.id,
          })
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
  }, [
    REVERSE_TARGET,
    ROUTER,
    NOTIFY,
    reverseApplication,
    reverseWithdrawal,
  ])

  const UpdateReverseOpen = useCallback((open: boolean) => {
    if (!open) {
      setReverseTarget(null)
      setReverseStatus("idle")
      setReverseError(null)
    }
  }, [])

  return {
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

export {
  useSharedActivityRowActions,
  type SharedActivityRowActionsModel,
}
