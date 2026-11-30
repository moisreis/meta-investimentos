/**
 * @summary
 * Provides the shared form state machine.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-28
 */

"use client"

import * as React from "react"
import type { z } from "zod"

type SharedFormStatus =
  "idle" | "attempting" | "success" | "error"

type SharedFieldErrors<TValues> = Partial<
  Record<keyof TValues, string>
>

interface SharedFieldErrorLists {
  readonly [field: string]: readonly string[] | undefined
}

interface SharedSubmitOutcome<TValues> {
  success: boolean
  error?: string | null
  fieldErrors?: SharedFieldErrors<TValues>
  data?: unknown
  hasData?: boolean
}

interface UseSharedFormOptions<
  TSchema extends z.ZodTypeAny,
  TValues extends Record<string, unknown>,
  TSubmitResult,
> {
  schema: TSchema
  initialValues: TValues
  submit: (values: TValues) => Promise<TSubmitResult>
  toFieldErrors: (
    error: unknown
  ) => SharedFieldErrorLists | undefined
  toInvalidFieldErrors: (
    error: unknown,
    values: TValues
  ) => SharedFieldErrors<TValues> | undefined
  toSubmitOutcome: (
    result: TSubmitResult
  ) => SharedSubmitOutcome<TValues>
  trackResult?: boolean
  onBeforeSuccess?: (result: TSubmitResult) => void
  onAfterSuccess?: (result: TSubmitResult) => void
}

/**
 * @summary
 * Drives validation, submission and status for a form.
 *
 * @remarks
 * Holds field values, form-level error, pending and status state.
 * The caller supplies the schema, the submit function and the
 * adapters that translate Zod and submit errors into field
 * messages and a form outcome, so flows with different success
 * behaviour can share the same state machine.
 *
 * @param options - Schema, initial values, submit and adapters.
 *
 * @returns Field values, status, errors and submit handlers.
 *
 * @example
 * const form = useSharedForm({
 *   schema: FORM_SCHEMA,
 *   initialValues: { name: "" },
 *   submit: (values) => createAction(values),
 *   toFieldErrors: ToFieldErrors,
 *   toInvalidFieldErrors: ToFirstFieldErrors,
 *   toSubmitOutcome: ToOutcome,
 * });
 */
function useSharedForm<
  TSchema extends z.ZodTypeAny,
  TValues extends Record<string, unknown>,
  TSubmitResult,
>({
  schema,
  initialValues,
  submit,
  toFieldErrors,
  toInvalidFieldErrors,
  toSubmitOutcome,
  trackResult = false,
  onBeforeSuccess,
  onAfterSuccess,
}: UseSharedFormOptions<TSchema, TValues, TSubmitResult>) {
  const [VALUES, setValues] =
    React.useState<TValues>(initialValues)
  const [ERROR, setError] = React.useState<string | null>(null)
  const [PENDING, setPending] = React.useState(false)
  const [STATUS, setStatus] =
    React.useState<SharedFormStatus>("idle")
  const [RESULT, setResult] = React.useState<unknown | null>(
    null
  )
  const [FIELD_ERRORS, setFieldErrors] = React.useState<
    SharedFieldErrors<TValues>
  >({})

  /**
   * @summary
   * Re-validates one field against the current values.
   *
   * @param key - Field whose error is updated.
   * @param nextValues - Values used to validate the field.
   */
  function ValidateField(
    key: keyof TValues,
    nextValues: TValues
  ) {
    const PARSED = schema.safeParse(nextValues)
    const FIELD_ERROR_LIST = PARSED.success
      ? undefined
      : toFieldErrors(PARSED.error)

    setFieldErrors((previous) => ({
      ...previous,
      [key]: FIELD_ERROR_LIST?.[String(key)]?.[0],
    }))
  }

  /**
   * @summary
   * Updates a field's value and re-validates it.
   *
   * @param key - Field being updated.
   * @param value - New value typed by the user.
   */
  function UpdateField(
    key: keyof TValues,
    value: TValues[keyof TValues]
  ) {
    const NEXT_VALUES = { ...VALUES, [key]: value }

    setValues(NEXT_VALUES)
    ValidateField(key, NEXT_VALUES)
  }

  /**
   * @summary
   * Validates and submits the form.
   *
   * @param event - Submit event of the form.
   *
   * @returns A promise on submit.
   */
  async function HandleSubmit(
    event: React.FormEvent<HTMLFormElement>
  ) {
    event.preventDefault()
    setError(null)
    if (trackResult) setResult(null)
    setStatus("attempting")
    setPending(true)

    const PARSED = schema.safeParse(VALUES)

    if (!PARSED.success) {
      const NEXT_FIELD_ERRORS = toInvalidFieldErrors(
        PARSED.error,
        VALUES
      )

      if (NEXT_FIELD_ERRORS !== undefined) {
        setFieldErrors(NEXT_FIELD_ERRORS)
      }

      setStatus("error")
      setPending(false)

      return
    }

    setFieldErrors({})

    try {
      const SUBMIT_RESULT = await submit(PARSED.data as TValues)
      const OUTCOME = toSubmitOutcome(SUBMIT_RESULT)

      if (OUTCOME.success) {
        onBeforeSuccess?.(SUBMIT_RESULT)

        if (OUTCOME.hasData) {
          setResult(OUTCOME.data)
        }

        setStatus("success")
        onAfterSuccess?.(SUBMIT_RESULT)

        return
      }

      setError(OUTCOME.error ?? null)
      setStatus("error")

      if (OUTCOME.fieldErrors !== undefined) {
        setFieldErrors(OUTCOME.fieldErrors)
      }
    } catch {
      setError("Erro inesperado. Tente novamente.")
      setStatus("error")
    } finally {
      setPending(false)
    }
  }

  return {
    values: VALUES,
    updateField: UpdateField,
    error: ERROR,
    pending: PENDING,
    status: STATUS,
    result: RESULT,
    fieldErrors: FIELD_ERRORS,
    handleSubmit: HandleSubmit,
  }
}

export {
  useSharedForm,
  type SharedFieldErrorLists,
  type SharedFieldErrors,
  type SharedFormStatus,
}
