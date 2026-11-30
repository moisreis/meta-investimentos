/**
 * @summary
 * Renders the Edit UI component.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

"use client"

import { FieldGroup } from "@/presentation/ui/field"

import { useEntityFormStatus } from "@/presentation/parts/hooks/use-entity-form-status.hook"
import { SharedFormWrapper } from "@/presentation/parts/components/shared-form-wrapper"
import { SharedSubmitButton } from "@/presentation/parts/components/shared-submit-button"
import type { EntityFormStatus } from "@/presentation/parts/hooks/use-entity-form.hook"
import { useFundEditForm } from "../hooks/use-fund-edit-form.hook"

import { FUND_FORM } from "@/presentation/routes/fund/settings/labels.settings"

import { FundFormFeeFields } from "../components/fund-form-fee-fields"
import { FundFormNameField } from "../components/fund-form-name-field"
import { FundFormRegistryFields } from "../components/fund-form-registry-fields"

import type { FundRow } from "@/presentation/types/fund-row.types"

import type { FundFormSelectOptions } from "../types/fund-list.types"

export interface EditFundFormProps {
  fund: FundRow
  options: FundFormSelectOptions
  onStatusChange?: (
    status: EntityFormStatus,
    error: string | null
  ) => void
}

/**
 * @summary
 * Renders the edit fund form.
 *
 * @remarks
 * Seeds the fields from the provided fund. Validates fields with
 * **Zod** and shows human-readable error messages. Submits the
 * fund to the update server action. Shows loading state while
 * submitting and reports the submit status through
 * `onStatusChange` so the parent dialog can react to the
 * outcome.
 *
 * @param props - Props of the edit fund form.
 *
 * @returns The edit fund form.
 */
function EditFundForm({
  fund,
  options,
  onStatusChange,
}: EditFundFormProps) {
  const {
    name,
    updateName,
    benchmarkId,
    updateBenchmarkId,
    normId,
    updateNormId,
    categoryId,
    updateCategoryId,
    administrationFee,
    updateAdministrationFee,
    performanceFee,
    updatePerformanceFee,
    error,
    pending,
    status,
    fieldErrors,
    handleSubmit,
  } = useFundEditForm(fund)

  useEntityFormStatus({ status, error, onStatusChange })

  return (
    <SharedFormWrapper onSubmit={handleSubmit}>
      <FieldGroup>
        <FundFormNameField
          value={name}
          onChange={updateName}
          error={fieldErrors.name}
          disabled={pending}
        />
        <FundFormRegistryFields
          options={options}
          benchmarkId={benchmarkId}
          updateBenchmarkId={updateBenchmarkId}
          benchmarkError={fieldErrors.benchmarkId}
          normId={normId}
          updateNormId={updateNormId}
          normError={fieldErrors.normId}
          categoryId={categoryId}
          updateCategoryId={updateCategoryId}
          categoryError={fieldErrors.categoryId}
          disabled={pending}
        />
        <FundFormFeeFields
          administrationFee={administrationFee}
          updateAdministrationFee={updateAdministrationFee}
          administrationFeeError={fieldErrors.administrationFee}
          performanceFee={performanceFee}
          updatePerformanceFee={updatePerformanceFee}
          performanceFeeError={fieldErrors.performanceFee}
          disabled={pending}
        />
      </FieldGroup>

      <SharedSubmitButton
        pending={pending}
        label={FUND_FORM.EDIT_BUTTON}
        pendingLabel={FUND_FORM.EDIT_PENDING_BUTTON}
      />
    </SharedFormWrapper>
  )
}

export { EditFundForm }
