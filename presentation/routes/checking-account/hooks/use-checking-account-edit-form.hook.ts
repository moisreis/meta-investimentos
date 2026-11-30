/**
 * @summary
 * Provides the Use Checking Account Edit Form hook.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

"use client"

import {
  MaskCurrency,
  UnmaskCurrency,
} from "@/presentation/masks/currency.mask"
import { useEntityForm } from "@/presentation/parts/hooks/use-entity-form.hook"
import { updateCheckingAccountAction } from "@/presentation/routes/checking-account/actions/update-checking-account.action"
import { CHECKING_ACCOUNT_EDIT_FORM_SCHEMA } from "@/presentation/routes/checking-account/validations/checking-account-form.validation"
import type { CheckingAccountRow } from "@/presentation/types/checking-account-row.types"

/**
 * @summary
 * Manages the edit checking account form state, validation and
 * submission.
 *
 * @remarks
 * Wraps `useEntityForm` with the checking account edit schema
 * and the update server action. Seeds the initial value from the
 * provided balance.
 *
 * @param entry - Balance being edited.
 *
 * @returns Form state and handlers.
 *
 * @example
 * const { value, updateValue, fieldErrors, status,
 *   handleSubmit } = useCheckingAccountEditForm(entry)
 */
function useCheckingAccountEditForm(entry: CheckingAccountRow) {
  const {
    values: VALUES,
    updateField,
    error: ERROR,
    pending: PENDING,
    status: STATUS,
    fieldErrors: FIELD_ERRORS,
    handleSubmit,
  } = useEntityForm({
    schema: CHECKING_ACCOUNT_EDIT_FORM_SCHEMA,
    initialValues: {
      value: MaskCurrency(entry.value),
    },
    submit: (values) =>
      updateCheckingAccountAction({
        checkingAccountId: entry.id,
        value: UnmaskCurrency(values.value),
      }),
  })

  return {
    value: VALUES.value,
    updateValue: (value: string) => updateField("value", value),
    error: ERROR,
    pending: PENDING,
    status: STATUS,
    fieldErrors: FIELD_ERRORS,
    handleSubmit,
  }
}

export { useCheckingAccountEditForm }
