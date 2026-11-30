/**
 * @summary
 * Provides the Use Entity Money Input hook.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

"use client"

import * as React from "react"
import { MaskCurrency } from "@/presentation/masks/currency.mask"

interface UseEntityMoneyInputParams {
  value?: string
  onChange?: (value: string) => void
}

/**
 * @summary
 * Manages the masked **money** input state.
 *
 * @remarks
 * Supports both controlled and uncontrolled modes. Formats input
 * as a signed value with comma decimals.
 *
 * @param params - Hook arguments.
 *
 * @returns Value and change handler.
 *
 * @example
 * const { currentValue, handleChange } =
 *   useEntityMoneyInput({ value, onChange })
 */
function useEntityMoneyInput({
  value,
  onChange,
}: UseEntityMoneyInputParams) {
  const [INTERNAL_VALUE, setInternalValue] = React.useState("")
  const IS_CONTROLLED = value !== undefined

  const CURRENT_VALUE = IS_CONTROLLED ? value : INTERNAL_VALUE

  function HandleChange(
    event: React.ChangeEvent<HTMLInputElement>
  ) {
    const MASKED = MaskCurrency(
      event.target.value,
      CURRENT_VALUE
    )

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

export { useEntityMoneyInput }
