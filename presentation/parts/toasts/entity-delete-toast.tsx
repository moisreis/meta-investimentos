/**
 * @summary
 * Renders the Entity Delete Toast UI component.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

"use client"

import * as React from "react"

import { useEntityFormToast } from "@/presentation/parts/hooks/use-entity-form-toast.hook"

export type EntityDeleteToastStatus =
  "idle" | "pending" | "success" | "error"

export interface EntityDeleteToastProps {
  status: EntityDeleteToastStatus
  errorMessage?: string | null
  successTitle: string
  successDescription: string
  errorTitle: string
}

// Human-readable fallback shown without a server message.
const DELETE_ERROR_FALLBACK =
  "Não foi possível concluir a operação."

/**
 * @summary
 * Shows an entity delete result toast for success or error.
 *
 * @remarks
 * Fires a toast when the status becomes `success` or `error`
 * after the delete runs. Uses the shared auth form toast
 * callbacks with the given copy.
 *
 * @param props - Props of the entity delete toast.
 *
 * @returns Toast trigger, no output.
 *
 * @example
 * <EntityDeleteToast status={status} errorMessage={error}
 *   successTitle="Carteira excluída!"
 *   successDescription="A carteira foi excluída."
 *   errorTitle="Não foi possível excluir" />
 */
function EntityDeleteToast({
  status,
  errorMessage,
  successTitle,
  successDescription,
  errorTitle,
}: EntityDeleteToastProps) {
  const { showSuccess, showError } = useEntityFormToast({
    successTitle,
    successDescription,
    errorTitle,
  })

  React.useEffect(() => {
    if (status === "success") {
      showSuccess()
      return
    }

    if (status === "error") {
      showError(errorMessage ?? DELETE_ERROR_FALLBACK)
    }
  }, [
    status,
    errorMessage,
    successTitle,
    successDescription,
    errorTitle,
    showSuccess,
    showError,
  ])

  return null
}

export { EntityDeleteToast }
