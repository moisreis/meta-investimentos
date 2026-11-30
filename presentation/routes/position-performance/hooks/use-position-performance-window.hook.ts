/**
 * @summary
 * Provides the Use Position Performance Window hook.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

"use client"

import { useSharedPerformanceWindow } from "@/presentation/parts/hooks/use-shared-performance-window.hook"
import type { EntityComboboxItem } from "@/presentation/parts/components/entity-combobox"

import { POSITION_PERFORMANCE_ALL_POSITIONS_VALUE } from "../settings/labels.settings"
import type { PositionPerformanceCalculationOption } from "../types/position-performance-list.types"

interface UsePositionPerformanceWindowOptions {
  positionOptions: PositionPerformanceCalculationOption[]
  positionId: string
  onPositionChange: (positionId: string) => void
}

/**
 * @summary
 * Owns the position picker of the calculate confirm dialog.
 *
 * @remarks
 * Translates calculation options into picker items and delegates
 * the clear-to-all fallback to the shared window hook.
 *
 * @param options - The position options, the selection and the
 *   change callback.
 *
 * @returns The picker options and the change handler.
 */
function usePositionPerformanceWindow({
  positionOptions,
  positionId,
  onPositionChange,
}: UsePositionPerformanceWindowOptions) {
  const items: EntityComboboxItem[] = positionOptions.map(
    (option) => ({
      id: option.value,
      name: option.label,
      description: option.description,
    })
  )

  const { handleChange } = useSharedPerformanceWindow({
    items,
    selectedId: positionId,
    fallbackValue: POSITION_PERFORMANCE_ALL_POSITIONS_VALUE,
    onChange: onPositionChange,
  })

  return {
    positionId,
    items,
    handlePositionChange: handleChange,
  }
}

export { usePositionPerformanceWindow }
