/**
 * @summary
 * Renders the Entity Money Input UI component.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

"use client"

import type * as React from "react"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  InputGroupText,
} from "@/presentation/ui/input-group"
import { useEntityMoneyInput } from "../hooks/use-entity-money-input.hook"

// Shows the currency on the input group addon.
const BRL_CURRENCY_SYMBOL = "R$"

/**
 * @summary
 * Renders a **money** input with live masking.
 *
 * @remarks
 * Supports both controlled and uncontrolled modes. Formats input
 * in real time as a signed **BRL** value with dot thousand
 * separators and comma decimals. Prefixes the input with the
 * **BRL** symbol as an addon.
 *
 * @param props - Props forwarded to the underlying input.
 *
 * @returns The masked **money** input.
 *
 * @example
 * <EntityMoneyInput value={amount} onChange={setAmount} />
 */
function EntityMoneyInput({
  name = "money",
  placeholder = "0,00",
  value,
  onChange,
  disabled,
  ...props
}: Omit<
  React.ComponentProps<typeof InputGroupInput>,
  "defaultValue" | "onChange"
> & {
  value?: string
  onChange?: (value: string) => void
  disabled?: boolean
}) {
  const { currentValue, handleChange } = useEntityMoneyInput({
    value,
    onChange,
  })

  return (
    <InputGroup>
      <InputGroupAddon align="inline-start">
        <InputGroupText aria-hidden="true">
          {BRL_CURRENCY_SYMBOL}
        </InputGroupText>
      </InputGroupAddon>
      <InputGroupInput
        {...props}
        name={name}
        inputMode="decimal"
        autoComplete="off"
        maxLength={24}
        placeholder={placeholder}
        value={currentValue}
        onChange={handleChange}
        disabled={disabled}
      />
    </InputGroup>
  )
}

export { EntityMoneyInput }
