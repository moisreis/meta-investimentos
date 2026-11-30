/**
 * @summary
 * Renders the Entity CNPJ Input UI component.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

"use client"

import type * as React from "react"
import { Input } from "@/presentation/ui/input"
import { MaskedDocumentInput } from "@/presentation/ui/masked-document-input"
import { useEntityCnpjInput } from "../hooks/use-entity-cnpj-input.hook"

/**
 * @summary
 * Renders a **CNPJ** input with live masking.
 *
 * @remarks
 * Supports both controlled and uncontrolled modes. Formats input
 * as `00.000.000/0000-00`.
 *
 * @param props - Props forwarded to the input.
 *
 * @returns The masked **CNPJ** input.
 *
 * @example
 * <EntityCnpjInput value={cnpj} onChange={setCnpj} />
 */
function EntityCnpjInput({
  name = "cnpj",
  placeholder = "00.000.000/0000-00",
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
  const { currentValue, handleChange } = useEntityCnpjInput({
    value,
    onChange,
  })

  return (
    <MaskedDocumentInput
      {...props}
      name={name}
      maxLength={18}
      placeholder={placeholder}
      currentValue={currentValue}
      handleChange={handleChange}
      disabled={disabled}
    />
  )
}

export { EntityCnpjInput }
