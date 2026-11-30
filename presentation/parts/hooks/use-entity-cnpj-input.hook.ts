/**
 * @summary
 * Provides the Use Entity CNPJ Input hook.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

"use client"

import { MaskCNPJ } from "@/presentation/masks/cnpj.mask"
import { useMaskedDocumentInput } from "@/presentation/ui/use-masked-document-input.hook"

interface UseEntityCnpjInputParams {
  value?: string
  onChange?: (value: string) => void
}

/**
 * @summary
 * Manages the masked **CNPJ** input state.
 *
 * @remarks
 * Supports both controlled and uncontrolled modes. Formats input
 * as `00.000.000/0000-00`.
 *
 * @param params - Hook arguments.
 *
 * @returns Value and change handler.
 *
 * @example
 * const { currentValue, handleChange } =
 *   useEntityCnpjInput({ value, onChange })
 */
function useEntityCnpjInput({
  value,
  onChange,
}: UseEntityCnpjInputParams) {
  return useMaskedDocumentInput({
    value,
    onChange,
    mask: MaskCNPJ,
  })
}

export { useEntityCnpjInput }
