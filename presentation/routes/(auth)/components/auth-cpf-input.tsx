/**
 * @summary
 * Renders the Auth CPF Input UI component.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

"use client"

import type * as React from "react"
import { Input } from "@/presentation/ui/input"
import { MaskedDocumentInput } from "@/presentation/ui/masked-document-input"
import { useAuthCpfInput } from "../hooks/use-auth-cpf-input.hook"
/**
 * @summary
 * Renders a **CPF** input with live masking.
 *
 * @remarks
 * Supports both controlled and uncontrolled modes. Formats input
 * as `000.000.000-00`.
 *
 * @param props - Props forwarded to the underlying input.
 *
 * @returns The masked **CPF** input.
 *
 * @example
 * <AuthCpfInput value={cpf} onChange={setCpf} />
 */
function AuthCpfInput({
  name = "cpf",
  placeholder = "000.000.000-00",
  value,
  onChange,
  disabled,
  ...props
}: Omit<
  React.ComponentProps<typeof Input>,
  "defaultValue" | "onChange"
> & {
  value?: string
  onChange?: (value: string) => void
  disabled?: boolean
}) {
  const { currentValue, handleChange } = useAuthCpfInput({
    value,
    onChange,
  })

  return (
    <MaskedDocumentInput
      {...props}
      name={name}
      maxLength={14}
      placeholder={placeholder}
      currentValue={currentValue}
      handleChange={handleChange}
      disabled={disabled}
    />
  )
}

export { AuthCpfInput }
