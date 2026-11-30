/**
 * @summary
 * Provides the Use Shared Performance Window hook.
 *
 * @remarks
 * A calculate dialog translates its target records into picker
 * items and falls back to the aggregate sentinel when the field
 * is cleared. Both performance routes do the same work, so only
 * the records, labels and callback differ.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

"use client"

import type { EntityComboboxItem } from "@/presentation/parts/components/entity-combobox"

interface UseSharedPerformanceWindowOptions {
  items: EntityComboboxItem[]
  selectedId: string
  fallbackValue: string
  onChange: (value: string) => void
}

function useSharedPerformanceWindow({
  items,
  selectedId,
  fallbackValue,
  onChange,
}: UseSharedPerformanceWindowOptions) {
  const handleChange = (value: string) =>
    onChange(value || fallbackValue)

  return { items, selectedId, handleChange }
}

export { useSharedPerformanceWindow }
