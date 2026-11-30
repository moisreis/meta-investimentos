/**
 * @summary
 * Provides the Use Entity Form hook.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

"use client"

import type { z } from "zod"

import {
  ToFieldErrors,
  type ActionResult,
} from "@/presentation/presenters/action-result.presenter"

import {
  useSharedForm,
  type SharedFieldErrorLists,
  type SharedFormStatus,
} from "./use-shared-form.hook"

import { useSharedAuditNotification } from "./use-shared-audit-notification.hook"

type EntityFormStatus = SharedFormStatus

interface UseEntityFormOptions<
  TSchema extends z.ZodTypeAny,
  TValues extends Record<string, unknown>,
> {
  schema: TSchema
  initialValues: TValues
  submit: (values: TValues) => Promise<ActionResult<unknown>>
}

/**
 * @summary
 * Keeps only the first message of each field, which is what a
 * single error slot per input can render.
 *
 * @param fieldErrors - The per-field messages.
 *
 * @returns The first message of each field.
 */
function ToFirstFieldErrors(
  fieldErrors: SharedFieldErrorLists
): Partial<Record<string, string>> {
  return Object.fromEntries(
    Object.entries(fieldErrors).map(([key, messages]) => [
      key,
      messages?.[0],
    ])
  ) as Partial<Record<string, string>>
}

/**
 * @summary
 * Manages shared state, validation and submission logic for
 * portfolio forms.
 *
 * @remarks
 * Holds arbitrary string-keyed field values, error, pending,
 * status and per-field error state. A field may hold any value
 * the schema accepts, so a form that edits a collection of rows
 * keeps it in its own state like any other field. Validates with
 * **Zod** before calling the given submit function. Re-validates
 * a field as it changes after an invalid attempt. On success,
 * sets the status to `success` so callers can react and raises
 * the header notification from the audit payload the action
 * returned, so a saved change announces itself without the
 * caller having to say anything.
 *
 * The action is the security boundary, so its field errors are
 * rendered exactly like the client ones: a server rejection
 * lands on the offending input, and its message also reaches the
 * form-level alert.
 *
 * @param options - Schema, initial values and submit fn.
 *
 * @returns Field values, an updater, submit state/handlers
 *   and the payload of the last successful submit, which
 *   routes with a follow-up toast action read to build it.
 *
 * @example
 * const { values, updateField, fieldErrors, status,
 *   handleSubmit } = useEntityForm({
 *     schema: PORTFOLIO_FORM_SCHEMA,
 *     initialValues: { acronym: "", name: "" },
 *     submit: (values) => createPortfolioAction(values),
 *   });
 */
function useEntityForm<
  TSchema extends z.ZodTypeAny,
  TValues extends Record<string, unknown>,
>({
  schema,
  initialValues,
  submit,
}: UseEntityFormOptions<TSchema, TValues>) {
  const NOTIFY = useSharedAuditNotification()

  return useSharedForm({
    schema,
    initialValues,
    submit,
    trackResult: true,
    toFieldErrors(error) {
      return ToFieldErrors(error)
    },
    toInvalidFieldErrors(error) {
      const FIELD_ERRORS = ToFieldErrors(error)

      return FIELD_ERRORS
        ? (ToFirstFieldErrors(FIELD_ERRORS) as Partial<
            Record<keyof TValues, string>
          >)
        : undefined
    },
    toSubmitOutcome(result) {
      if (result.success) {
        return {
          success: true,
          data: result.data,
          hasData: true,
        }
      }

      return {
        success: false,
        error: result.error,
        fieldErrors: result.fieldErrors
          ? (ToFirstFieldErrors(result.fieldErrors) as Partial<
              Record<keyof TValues, string>
            >)
          : undefined,
      }
    },
    onBeforeSuccess(result) {
      if (result.success) NOTIFY(result.audit)
    },
  })
}

export { useEntityForm, type EntityFormStatus }
