/**
 * @summary
 * Renders the Entity Add Toast UI component.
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

export interface EntityAddToastProps {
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
 * Shows an entity add result toast for success or error.
 *
 * @remarks
 * Fires a toast when the status becomes `success` or `error`
 * after the add form submits. Uses the shared entity form toast
 * callbacks with the given copy.
 *
 * @param props - Props of the entity add toast.
 *
 * @returns Toast trigger, no output.
 *
 * @example
 * <EntityAddToast status={status} errorMessage={error}
 *   successTitle="Carteira criada!" successDescription="..."
 *   errorTitle="Não foi possível salvar" />
 */
function EntityAddToast({
  status,
  errorMessage,
  successTitle,
  successDescription,
  errorTitle,
  successAction,
}: EntityAddToastProps) {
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

export { EntityAddToast }
