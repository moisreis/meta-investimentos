/**
 * @summary
 * Renders the Add UI component.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

"use client"

import { FieldGroup } from "@/presentation/ui/field"

import { EntityCnpjInput } from "@/presentation/parts/components/entity-cnpj-input"
import { useEntityFormStatus } from "@/presentation/parts/hooks/use-entity-form-status.hook"
import { SharedFormField } from "@/presentation/parts/components/shared-form-field"
import { SharedFormWrapper } from "@/presentation/parts/components/shared-form-wrapper"
import { SharedSubmitButton } from "@/presentation/parts/components/shared-submit-button"
import type { EntityFormStatus } from "@/presentation/parts/hooks/use-entity-form.hook"
import { useFundAddForm } from "@/presentation/routes/fund/hooks/use-fund-add-form.hook"

import { FUND_FORM } from "@/presentation/routes/fund/settings/labels.settings"

import { FundFormFeeFields } from "../components/fund-form-fee-fields"
import { FundFormNameField } from "../components/fund-form-name-field"
import { FundFormRegistryFields } from "../components/fund-form-registry-fields"

import { FundRegistryCombobox } from "./registry-combobox"

import type { FundFormSelectOptions } from "../types/fund-list.types"

export interface AddFundFormProps {
  options: FundFormSelectOptions
  onStatusChange?: (
    status: EntityFormStatus,
    error: string | null
  ) => void
}

/**
 * @summary
 * Renders the add fund form.
 *
 * @remarks
 * Validates fields with **Zod** and shows human-readable error
 * messages. Submits the fund to the create server action. Shows
 * loading state while submitting and reports the submit status
 * through `onStatusChange` so the parent dialog can react to the
 * outcome.
 *
 * @param props - Props of the add fund form.
 *
 * @returns The add fund form.
 */
function AddFundForm({
  options,
  onStatusChange,
}: AddFundFormProps) {
  const {
    cnpj,
    updateCnpj,
    name,
    updateName,
    bankId,
    updateBankId,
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
  } = useFundAddForm()

  useEntityFormStatus({ status, error, onStatusChange })

  return (
    <SharedFormWrapper onSubmit={handleSubmit}>
      <FieldGroup>
        <SharedFormField
          label={FUND_FORM.FIELD_CNPJ}
          error={fieldErrors.cnpj}
          htmlFor="cnpj"
        >
          <EntityCnpjInput
            id="cnpj"
            name="cnpj"
            required
            value={cnpj}
            onChange={updateCnpj}
            disabled={pending}
            aria-invalid={fieldErrors.cnpj ? "true" : undefined}
          />
        </SharedFormField>
        <FundFormNameField
          value={name}
          onChange={updateName}
          error={fieldErrors.name}
          disabled={pending}
        />
        <SharedFormField
          label={FUND_FORM.FIELD_BANK}
          error={fieldErrors.bankId}
          htmlFor="bankId"
        >
          <FundRegistryCombobox
            id="bankId"
            name="bankId"
            required
            value={bankId}
            onValueChange={updateBankId}
            placeholder={FUND_FORM.PLACEHOLDER_BANK}
            items={options.banks.map((bank) => ({
              id: bank.id,
              name: bank.name,
              description: bank.code,
            }))}
            disabled={pending}
            aria-invalid={
              fieldErrors.bankId ? "true" : undefined
            }
          />
        </SharedFormField>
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
        label={FUND_FORM.ADD_BUTTON}
        pendingLabel={FUND_FORM.ADD_PENDING_BUTTON}
      />
    </SharedFormWrapper>
  )
}

export { AddFundForm }
