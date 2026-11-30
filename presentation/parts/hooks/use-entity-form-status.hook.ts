/**
 * @summary
 * Provides the Use Entity Form Status hook.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

"use client"

import * as React from "react"

import type { EntityFormStatus } from "@/presentation/parts/hooks/use-entity-form.hook"

interface UseEntityFormStatusOptions {
  status: EntityFormStatus
  error: string | null
  /** Payload of the last successful submit, when the form hook exposed one. */
  result?: unknown
  onStatusChange?: (
    status: EntityFormStatus,
    error: string | null,
    result?: unknown
  ) => void
}

/**
 * @summary
 * Reports a form's submit status to the parent that owns the
 * outcome.
 *
 * @remarks
 * A form is a child of a dialog, and the dialog is what shows
 * the result toast and the follow-up prompt. The status lives in
 * the form hook because that is where the submit happens, so the
 * two halves need one seam.
 *
 * The effect is deliberately the only place the status leaves
 * the form. Putting it here means every form reports the same
 * way, and a form component stays a render of parts instead of
 * carrying an effect of its own.
 *
 * @param options - The form status and error to report.
 */
function useEntityFormStatus({
  status,
  error,
  result,
  onStatusChange,
}: UseEntityFormStatusOptions) {
  React.useEffect(() => {
    onStatusChange?.(status, error, result)
  }, [status, error, result, onStatusChange])

  return { status, error }
}

export { useEntityFormStatus }
