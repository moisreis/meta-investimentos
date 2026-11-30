/**
 * @summary
 * Provides the Use Bank Account Add Form hook.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

"use client"

import { useEntityForm } from "@/presentation/parts/hooks/use-entity-form.hook"
import { createBankAccountAction } from "@/presentation/routes/bank-account/actions/create-bank-account.action"
import { BANK_ACCOUNT_FORM_SCHEMA } from "@/presentation/routes/bank-account/validations/bank-account-form.validation"

/**
 * @summary
 * Manages the add bank account form state, validation and
 * submission.
 *
 * @remarks
 * Wraps `useEntityForm` with the bank account schema and the
 * create server action.
 *
 * @returns Form state and handlers.
 *
 * @example
 * const { portfolioId, updatePortfolioId, bankId,
 *   updateBankId, agency, updateAgency,
 *   accountNumber, updateAccountNumber, fieldErrors,
 *   status, handleSubmit } = useBankAccountAddForm()
 */
function useBankAccountAddForm() {
  const {
    values: VALUES,
    updateField,
    error: ERROR,
    pending: PENDING,
    status: STATUS,
    fieldErrors: FIELD_ERRORS,
    handleSubmit,
  } = useEntityForm({
    schema: BANK_ACCOUNT_FORM_SCHEMA,
    initialValues: {
      portfolioId: "",
      bankId: "",
      agency: "",
      accountNumber: "",
    },
    submit: (values) =>
      createBankAccountAction({
        portfolioId: values.portfolioId,
        bankId: values.bankId,
        agency: values.agency,
        accountNumber: values.accountNumber,
      }),
  })

  return {
    portfolioId: VALUES.portfolioId,
    updatePortfolioId: (value: string) =>
      updateField("portfolioId", value),
    bankId: VALUES.bankId,
    updateBankId: (value: string) =>
      updateField("bankId", value),
    agency: VALUES.agency,
    updateAgency: (value: string) =>
      updateField("agency", value),
    accountNumber: VALUES.accountNumber,
    updateAccountNumber: (value: string) =>
      updateField("accountNumber", value),
    error: ERROR,
    pending: PENDING,
    status: STATUS,
    fieldErrors: FIELD_ERRORS,
    handleSubmit,
  }
}

export { useBankAccountAddForm }
