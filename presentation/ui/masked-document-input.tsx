/**
 * @summary
 * Renders an input with live document masking.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-28
 */

import type * as React from "react"
import { Input } from "./input"

interface MaskedDocumentInputProps extends Omit<
  React.ComponentProps<typeof Input>,
  "defaultValue" | "onChange" | "value"
> {
  currentValue: string
  handleChange: React.ChangeEventHandler<HTMLInputElement>
}

/**
 * @summary
 * Renders a document input from a masked-input hook's state.
 *
 * @remarks
 * Keeps the numeric input settings in one place; the caller
 * supplies the current value and change handler from its hook.
 *
 * @param props - Hook state plus props forwarded to the input.
 *
 * @returns The masked document input.
 *
 * @example
 * <MaskedDocumentInput
 *   currentValue={currentValue}
 *   handleChange={handleChange}
 * />
 */
function MaskedDocumentInput({
  name,
  maxLength,
  placeholder,
  disabled,
  currentValue,
  handleChange,
  ...props
}: MaskedDocumentInputProps) {
  return (
    <Input
      {...props}
      name={name}
      inputMode="numeric"
      autoComplete="off"
      maxLength={maxLength}
      placeholder={placeholder}
      value={currentValue}
      onChange={handleChange}
      disabled={disabled}
    />
  )
}

export { MaskedDocumentInput }
