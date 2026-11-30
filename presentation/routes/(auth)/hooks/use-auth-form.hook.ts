/**
 * @summary
 * Provides the Use Auth Form hook.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

"use client"

import type { z } from "zod"

import {
  useSharedForm,
  type SharedFieldErrorLists,
  type SharedFormStatus,
} from "@/presentation/parts/hooks/use-shared-form.hook"

type AuthFormStatus = SharedFormStatus

interface AuthError {
  code?: string
  message?: string
}

interface UseAuthFormOptions<
  TSchema extends z.ZodTypeAny,
  TValues extends Record<string, string>,
> {
  schema: TSchema
  initialValues: TValues
  errorMessages: Record<string, string>
  submit: (
    values: TValues
  ) => Promise<{ error?: AuthError | null }>
}

/**
 * @summary
 * Resolves the post-authentication redirect target.
 *
 * @remarks
 * Reads the `redirect` query parameter set by the proxy. Falls
 * back to the dashboard route (`/`) when it is missing or
 * invalid.
 *
 * @returns The redirect target.
 *
 * @example
 * const TARGET = GetRedirectTarget()
 */
function GetRedirectTarget(): string {
  const PARAMS = new URLSearchParams(window.location.search)
  const REDIRECT = PARAMS.get("redirect")

  return REDIRECT?.startsWith("/") && !REDIRECT.startsWith("//")
    ? REDIRECT
    : "/"
}

/**
 * @summary
 * Translates an authentication error into a human-readable
 * message.
 *
 * @remarks
 * Maps known **Better-Auth** error codes to human-readable
 * text.
 * Falls back to the server message or a generic hint.
 *
 * @param authError - Authentication error returned by the
 *                    client.
 * @param messages - Error-code-to-message map for the form.
 *
 * @returns A readable error message.
 *
 * @example
 * const MESSAGE = TranslateAuthError(
 *   authError,
 *   SIGN_IN_ERROR_MESSAGES
 * )
 */
function TranslateAuthError(
  authError: AuthError,
  messages: Record<string, string>
): string {
  const CODE_MESSAGE = authError.code && messages[authError.code]

  return (
    CODE_MESSAGE ?? authError.message ?? "Erro de autenticação."
  )
}

/**
 * @summary
 * Converts a Zod error into the per-field message lists used by
 * the shared form state machine.
 *
 * @param error - Error from `safeParse`.
 *
 * @returns The field message lists, if any.
 */
function ToAuthFieldErrors(
  error: unknown
): SharedFieldErrorLists | undefined {
  if (
    !error ||
    typeof error !== "object" ||
    !("flatten" in error)
  ) {
    return undefined
  }

  const FLATTEN = (error as { flatten?: unknown }).flatten

  if (typeof FLATTEN !== "function") return undefined

  return (
    FLATTEN as () => {
      fieldErrors: SharedFieldErrorLists
    }
  )().fieldErrors
}

/**
 * @summary
 * Manages shared state, validation and submission logic for
 * **Better-Auth** email/password forms.
 *
 * @remarks
 * Holds arbitrary string-keyed field values, error, pending,
 * status and per-field error state. Validates with **Zod**
 * before calling the given submit function. Re-validates a field
 * as it changes after an invalid attempt. On success, redirects
 * to the `redirect` query target or the dashboard (`/`).
 *
 * @param options - Schema, initial values, error map
 *   and submit fn.
 *
 * @returns Field values, an updater, and submit state/handlers.
 *
 * @example
 * const { values, updateField, fieldErrors, status,
 *   handleSubmit } = useAuthForm({
 *     schema: SIGN_IN_FORM_SCHEMA,
 *     initialValues: { email: "", password: "" },
 *     errorMessages: SIGN_IN_ERROR_MESSAGES,
 *     submit: (values) => authClient.signIn.email(values),
 *   })
 */
function useAuthForm<
  TSchema extends z.ZodTypeAny,
  TValues extends Record<string, string>,
>({
  schema,
  initialValues,
  errorMessages,
  submit,
}: UseAuthFormOptions<TSchema, TValues>) {
  const FORM = useSharedForm({
    schema,
    initialValues,
    submit,
    toFieldErrors: ToAuthFieldErrors,
    toInvalidFieldErrors(error, values) {
      const FIELD_ERRORS = ToAuthFieldErrors(error)
      const NEXT_FIELD_ERRORS: Partial<
        Record<keyof TValues, string>
      > = {}

      for (const key of Object.keys(
        values
      ) as (keyof TValues)[]) {
        NEXT_FIELD_ERRORS[key] = FIELD_ERRORS?.[String(key)]?.[0]
      }

      return NEXT_FIELD_ERRORS
    },
    toSubmitOutcome(result) {
      const AUTH_ERROR = result.error

      return {
        success: !AUTH_ERROR,
        error: AUTH_ERROR
          ? TranslateAuthError(AUTH_ERROR, errorMessages)
          : null,
      }
    },
    onAfterSuccess() {
      window.location.href = GetRedirectTarget()
    },
  })

  return {
    values: FORM.values,
    updateField: FORM.updateField,
    error: FORM.error,
    pending: FORM.pending,
    status: FORM.status,
    fieldErrors: FORM.fieldErrors,
    handleSubmit: FORM.handleSubmit,
  }
}

export { useAuthForm, type AuthFormStatus }
