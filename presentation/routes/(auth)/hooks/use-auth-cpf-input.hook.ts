/**
 * @summary
 * Provides the Use Auth CPF Input hook.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

"use client"

import { MaskCPF } from "@/presentation/masks/cpf.mask"
import { useMaskedDocumentInput } from "@/presentation/ui/use-masked-document-input.hook"

interface UseCpfInputParams {
  value?: string
  onChange?: (value: string) => void
}

/**
 * @summary
 * Manages the masked **CPF** input state.
 *
 * @remarks
 * Supports both controlled and uncontrolled modes. Formats input
 * as `000.000.000-00`.
 *
 * @param params - Hook arguments.
 *
 * @returns Value and change handler.
 *
 * @example
 * const { currentValue, handleChange } =
 *   useAuthCpfInput({ value, onChange })
 */
function useAuthCpfInput({
  value,
  onChange,
}: UseCpfInputParams) {
  return useMaskedDocumentInput({
    value,
    onChange,
    mask: MaskCPF,
  })
}

export { useAuthCpfInput }
