/**
 * @summary
 * Provides the Use Portfolio Add Form hook.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

"use client"

import { UnmaskPercentage } from "@/presentation/masks/percentage.mask"
import { useEntityForm } from "@/presentation/parts/hooks/use-entity-form.hook"
import { createPortfolioAction } from "@/presentation/routes/portfolio/actions/create-portfolio.action"
import { PORTFOLIO_FORM_SCHEMA } from "@/presentation/routes/portfolio/validations/portfolio-form.validation"
import { ToNormAllocationInput } from "@/presentation/mappers/norm-portfolio-allocation.mapper"
import type { NormPortfolioAllocation } from "@/presentation/types/norms-portfolio.types"

/**
 * @summary
 * Manages the add portfolio form state, validation and
 * submission.
 *
 * @remarks
 * Wraps `useEntityForm` with the portfolio schema and the create
 * portfolio server action, unmasking the percentage fields
 * before they are sent. The norm bounds are unmasked the same
 * way, because a masked comma would otherwise reach
 * `SignedPercentage.create` as NaN.
 *
 * @returns Form state and handlers.
 *
 * @example
 * const { acronym, updateAcronym, name, updateName,
 *   fieldErrors, status, handleSubmit } = usePortfolioAddForm()
 */
function usePortfolioAddForm() {
  const {
    values: VALUES,
    updateField,
    error: ERROR,
    pending: PENDING,
    status: STATUS,
    result: RESULT,
    fieldErrors: FIELD_ERRORS,
    handleSubmit,
  } = useEntityForm({
    schema: PORTFOLIO_FORM_SCHEMA,
    initialValues: {
      acronym: "",
      name: "",
      annualInterestRate: "",
      norms: [] as NormPortfolioAllocation[],
    },
    submit: (values) =>
      createPortfolioAction({
        acronym: values.acronym,
        name: values.name,
        annualInterestRate: UnmaskPercentage(
          values.annualInterestRate
        ),
        norms: values.norms.map(ToNormAllocationInput),
      }),
  })

  return {
    acronym: VALUES.acronym,
    updateAcronym: (value: string) =>
      updateField("acronym", value),
    name: VALUES.name,
    updateName: (value: string) => updateField("name", value),
    annualInterestRate: VALUES.annualInterestRate,
    updateAnnualInterestRate: (value: string) =>
      updateField("annualInterestRate", value),
    norms: VALUES.norms,
    updateNorms: (value: NormPortfolioAllocation[]) =>
      updateField("norms", value),
    error: ERROR,
    pending: PENDING,
    status: STATUS,
    result: RESULT,
    fieldErrors: FIELD_ERRORS,
    handleSubmit,
  }
}

export { usePortfolioAddForm }
