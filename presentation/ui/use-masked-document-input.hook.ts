/**
 * @summary
 * Manages state for a live-masked document input.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-28
 */

"use client"

import * as React from "react"

interface UseMaskedDocumentInputParams {
  value?: string
  onChange?: (value: string) => void
  mask: (value: string) => string
}

/**
 * @summary
 * Manages a document input's controlled or uncontrolled value.
 *
 * @remarks
 * Formats every change with the supplied mask. Controlled inputs
 * report the masked value through `onChange` without keeping an
 * internal copy; uncontrolled inputs keep the masked value in
 * local state.
 *
 * @param params - Value, change handler and mask function.
 *
 * @returns Current value and change handler.
 *
 * @example
 * const { currentValue, handleChange } =
 *   useMaskedDocumentInput({ value, onChange, mask: MaskCPF });
 */
function useMaskedDocumentInput({
  value,
  onChange,
  mask,
}: UseMaskedDocumentInputParams) {
  const [INTERNAL_VALUE, setInternalValue] = React.useState("")
  const IS_CONTROLLED = value !== undefined

  const CURRENT_VALUE = IS_CONTROLLED ? value : INTERNAL_VALUE

  function HandleChange(
    event: React.ChangeEvent<HTMLInputElement>
  ) {
    const MASKED = mask(event.target.value)

    if (!IS_CONTROLLED) {
      setInternalValue(MASKED)
    }

    onChange?.(MASKED)
  }

  return {
    currentValue: CURRENT_VALUE,
    handleChange: HandleChange,
  }
}

export { useMaskedDocumentInput }
