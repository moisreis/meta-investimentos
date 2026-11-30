/**
 * @summary
 * Renders the Entity Edit Toast UI component.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

"use client"

import * as React from "react"

import { useEntityFormToast } from "@/presentation/parts/hooks/use-entity-form-toast.hook"
import type { EntityToastAction } from "@/presentation/parts/hooks/use-entity-form-toast.hook"
import type { EntityFormStatus } from "@/presentation/parts/hooks/use-entity-form.hook"

export interface EntityEditToastProps {
  status: EntityFormStatus
  errorMessage?: string | null
  successTitle: string
  successDescription: string
  errorTitle: string
  /** Action button attached to the success toast, when the outcome offers a next step. */
  successAction?: EntityToastAction | null
}

// Human-readable fallback shown when the fields fail validation.
const VALIDATION_ERROR =
  "Revise os campos destacados no formulário."

/**
 * @summary
 * Shows an entity edit result toast for success or error.
 *
 * @remarks
 * Fires a toast when the status becomes `success` or `error`
 * after the edit form submits. Uses the shared entity form toast
 * callbacks with the given copy.
 *
 * @param props - Props of the entity edit toast.
 *
 * @returns Toast trigger, no output.
 *
 * @example
 * <EntityEditToast status={status} errorMessage={error}
 *   successTitle="Carteira atualizada!"
 *   successDescription="As informações foram salvas."
 *   errorTitle="Não foi possível salvar" />
 */
function EntityEditToast({
  status,
  errorMessage,
  successTitle,
  successDescription,
  errorTitle,
  successAction,
}: EntityEditToastProps) {
  const { showSuccess, showError } = useEntityFormToast({
    successTitle,
    successDescription,
    errorTitle,
    successAction,
  })

  React.useEffect(() => {
    if (status === "success") {
      showSuccess()
      return
    }

    if (status === "error") {
      showError(errorMessage ?? VALIDATION_ERROR)
    }
  }, [
    status,
    errorMessage,
    successTitle,
    successDescription,
    errorTitle,
    successAction,
    showSuccess,
    showError,
  ])

  return null
}

export { EntityEditToast }
