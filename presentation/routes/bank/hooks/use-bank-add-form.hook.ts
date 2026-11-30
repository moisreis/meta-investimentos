/**
 * @summary
 * Provides the Use Bank Add Form hook.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

"use client"

import { useEntityForm } from "@/presentation/parts/hooks/use-entity-form.hook"
import { createBankAction } from "@/presentation/routes/bank/actions/create-bank.action"
import { BANK_FORM_SCHEMA } from "@/presentation/routes/bank/validations/bank-form.validation"

/**
 * @summary
 * Manages the add bank form state, validation and submission.
 *
 * @remarks
 * Wraps `useEntityForm` with the bank schema and the create bank
 * server action.
 *
 * @returns Form state and handlers.
 *
 * @example
 * const { code, updateCode, name, updateName,
 *   fieldErrors, status, handleSubmit } =
 *   useBankAddForm()
 */
function useBankAddForm() {
  const {
    values: VALUES,
    updateField,
    error: ERROR,
    pending: PENDING,
    status: STATUS,
    fieldErrors: FIELD_ERRORS,
    handleSubmit,
  } = useEntityForm({
    schema: BANK_FORM_SCHEMA,
    initialValues: {
      code: "",
      name: "",
    },
    submit: (values) =>
      createBankAction({
        code: values.code,
        name: values.name,
      }),
  })

  return {
    code: VALUES.code,
    updateCode: (value: string) => updateField("code", value),
    name: VALUES.name,
    updateName: (value: string) => updateField("name", value),
    error: ERROR,
    pending: PENDING,
    status: STATUS,
    fieldErrors: FIELD_ERRORS,
    handleSubmit,
  }
}

export { useBankAddForm }
