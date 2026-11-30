/**
 * @summary
 * Renders the Fund Form Name Field UI component.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

"use client"

import { Input } from "@/presentation/ui/input"

import { SharedFormField } from "@/presentation/parts/components/shared-form-field"

import { FUND_FORM } from "../settings/labels.settings"

interface FundFormNameFieldProps {
  value: string
  onChange: (value: string) => void
  error?: string
  disabled: boolean
}

/**
 * @summary
 * Renders the name field shared by the fund forms.
 *
 * @remarks
 * Forwards the controlled value and the update callback to the
 * text input, under the route's name label and placeholder.
 *
 * @param props - Props of the fund name field.
 *
 * @returns The fund name field.
 *
 * @example
 * <FundFormNameField value={name} onChange={updateName} />
 */
function FundFormNameField({
  value,
  onChange,
  error,
  disabled,
}: FundFormNameFieldProps) {
  return (
    <SharedFormField
      label={FUND_FORM.FIELD_NAME}
      error={error}
      htmlFor="fund-name"
    >
      <Input
        id="fund-name"
        type="text"
        name="name"
        autoComplete="off"
        placeholder={FUND_FORM.PLACEHOLDER_NAME}
        required
        value={value}
        onChange={(event) => onChange(event.target.value)}
        disabled={disabled}
        aria-invalid={error ? "true" : undefined}
      />
    </SharedFormField>
  )
}

export { FundFormNameField }
