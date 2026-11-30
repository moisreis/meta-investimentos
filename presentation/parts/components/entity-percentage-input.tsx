/**
 * @summary
 * Renders the Entity Percentage Input UI component.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

"use client"

import type * as React from "react"
import { Input } from "@/presentation/ui/input"
import { useEntityPercentageInput } from "../hooks/use-entity-percentage-input.hook"

/**
 * @summary
 * Renders a **percentage** input with live masking.
 *
 * @remarks
 * Supports both controlled and uncontrolled modes. Formats input
 * as `0` to `999,99`, or as `-999,99` to `999,99` when `signed`
 * is set.
 *
 * @param props - Props forwarded to the underlying input.
 *
 * @returns The masked **percentage** input.
 *
 * @example
 * <EntityPercentageInput value={rate} onChange={setRate} signed />
 */
function EntityPercentageInput({
  name = "percentage",
  placeholder = "0,00",
  value,
  onChange,
  disabled,
  signed = false,
  ...props
}: Omit<
  React.ComponentProps<typeof Input>,
  "defaultValue" | "onChange"
> & {
  value?: string
  onChange?: (value: string) => void
  disabled?: boolean
  signed?: boolean
}) {
  const { currentValue, handleChange } =
    useEntityPercentageInput({ value, onChange, signed })

  return (
    <Input
      {...props}
      name={name}
      inputMode="decimal"
      autoComplete="off"
      maxLength={6}
      placeholder={placeholder}
      value={currentValue}
      onChange={handleChange}
      disabled={disabled}
    />
  )
}

export { EntityPercentageInput }
