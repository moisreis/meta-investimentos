/**
 * @summary
 * Renders the Fund Form Fee Fields UI component.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

"use client"

import { EntityPercentageInput } from "@/presentation/parts/components/entity-percentage-input"
import { SharedFormField } from "@/presentation/parts/components/shared-form-field"

import { FUND_FORM } from "../settings/labels.settings"

interface FundFormFeeFieldsProps {
  administrationFee: string
  updateAdministrationFee: (value: string) => void
  administrationFeeError?: string
  performanceFee: string
  updatePerformanceFee: (value: string) => void
  performanceFeeError?: string
  disabled: boolean
}

/**
 * @summary
 * Renders the fee fields shared by the fund forms.
 *
 * @remarks
 * Composes the administration and performance percentage fields
 * in reading order, keeping the route's labels, descriptions and
 * the pending state of both inputs.
 *
 * @param props - Props of the fund fee fields.
 *
 * @returns The administration and performance fee fields.
 *
 * @example
 * <FundFormFeeFields administrationFee={fee} ... />
 */
function FundFormFeeFields({
  administrationFee,
  updateAdministrationFee,
  administrationFeeError,
  performanceFee,
  updatePerformanceFee,
  performanceFeeError,
  disabled,
}: FundFormFeeFieldsProps) {
  return (
    <>
      <SharedFormField
        label={FUND_FORM.FIELD_ADMINISTRATION_FEE}
        description={FUND_FORM.DESCRIPTION_ADMINISTRATION_FEE}
        error={administrationFeeError}
        htmlFor="administrationFee"
      >
        <EntityPercentageInput
          id="administrationFee"
          value={administrationFee}
          onChange={(value: string) =>
            updateAdministrationFee(value)
          }
          disabled={disabled}
          aria-invalid={
            administrationFeeError ? "true" : undefined
          }
        />
      </SharedFormField>
      <SharedFormField
        label={FUND_FORM.FIELD_PERFORMANCE_FEE}
        description={FUND_FORM.DESCRIPTION_PERFORMANCE_FEE}
        error={performanceFeeError}
        htmlFor="performanceFee"
      >
        <EntityPercentageInput
          id="performanceFee"
          value={performanceFee}
          onChange={(value: string) =>
            updatePerformanceFee(value)
          }
          disabled={disabled}
          aria-invalid={performanceFeeError ? "true" : undefined}
        />
      </SharedFormField>
    </>
  )
}

export { FundFormFeeFields }
