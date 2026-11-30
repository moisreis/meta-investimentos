/**
 * @summary
 * Renders the Entity Reverse Toast UI component.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

"use client"

import * as React from "react"

import { useEntityFormToast } from "@/presentation/parts/hooks/use-entity-form-toast.hook"

export type EntityReverseToastStatus =
  "idle" | "pending" | "success" | "error"

export interface EntityReverseToastProps {
  status: EntityReverseToastStatus
  errorMessage?: string | null
  successTitle: string
  successDescription: string
  errorTitle: string
}

// Human-readable fallback shown without a server message.
const REVERSE_ERROR_FALLBACK =
  "Não foi possível concluir a operação."

/**
 * @summary
 * Shows an entity reverse result toast for success or error.
 *
 * @remarks
 * Fires a toast when the status becomes `success` or `error`
 * after the reversal runs. Uses the shared auth form toast
 * callbacks with the given copy.
 *
 * @param props - Props of the entity reverse toast.
 *
 * @returns Toast trigger, no output.
 *
 * @example
 * <EntityReverseToast status={status} errorMessage={error}
 *   successTitle="Aplicação revertida!"
 *   successDescription="A aplicação foi marcada como estornada."
 *   errorTitle="Não foi possível reverter" />
 */
function EntityReverseToast({
  status,
  errorMessage,
  successTitle,
  successDescription,
  errorTitle,
}: EntityReverseToastProps) {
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
      showError(errorMessage ?? REVERSE_ERROR_FALLBACK)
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

export { EntityReverseToast }
