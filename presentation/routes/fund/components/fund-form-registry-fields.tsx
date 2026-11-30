/**
 * @summary
 * Renders the Fund Form Registry Fields UI component.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

"use client"

import { SharedFormField } from "@/presentation/parts/components/shared-form-field"

import { FUND_FORM } from "../settings/labels.settings"

import { FundRegistryCombobox } from "../forms/registry-combobox"

import type { FundFormSelectOptions } from "../types/fund-list.types"

interface FundFormRegistryFieldsProps {
  options: FundFormSelectOptions
  benchmarkId: string
  updateBenchmarkId: (value: string) => void
  benchmarkError?: string
  normId: string
  updateNormId: (value: string) => void
  normError?: string
  categoryId: string
  updateCategoryId: (value: string) => void
  categoryError?: string
  disabled: boolean
}

/**
 * @summary
 * Renders the registry pickers shared by the fund forms.
 *
 * @remarks
 * Composes the benchmark, norm and category fields in reading
 * order, deriving each combobox item list from the same route
 * options the forms receive and keeping the pending state and
 * the per-field errors unchanged.
 *
 * @param props - Props of the fund registry fields.
 *
 * @returns The benchmark, norm and category fields.
 *
 * @example
 * <FundFormRegistryFields options={options} ... />
 */
function FundFormRegistryFields({
  options,
  benchmarkId,
  updateBenchmarkId,
  benchmarkError,
  normId,
  updateNormId,
  normError,
  categoryId,
  updateCategoryId,
  categoryError,
  disabled,
}: FundFormRegistryFieldsProps) {
  return (
    <>
      <SharedFormField
        label={FUND_FORM.FIELD_BENCHMARK}
        error={benchmarkError}
        htmlFor="benchmarkId"
      >
        <FundRegistryCombobox
          id="benchmarkId"
          name="benchmarkId"
          value={benchmarkId}
          onValueChange={updateBenchmarkId}
          placeholder={FUND_FORM.PLACEHOLDER_BENCHMARK}
          items={options.benchmarks.map((benchmark) => ({
            id: benchmark.id,
            name: benchmark.name,
          }))}
          clearable
          disabled={disabled}
          aria-invalid={benchmarkError ? "true" : undefined}
        />
      </SharedFormField>
      <SharedFormField
        label={FUND_FORM.FIELD_NORM}
        error={normError}
        htmlFor="normId"
      >
        <FundRegistryCombobox
          id="normId"
          name="normId"
          value={normId}
          onValueChange={updateNormId}
          placeholder={FUND_FORM.PLACEHOLDER_NORM}
          items={options.norms.map((norm) => ({
            id: norm.id,
            name: norm.name,
            description: norm.articleNumber,
          }))}
          clearable
          disabled={disabled}
          aria-invalid={normError ? "true" : undefined}
        />
      </SharedFormField>
      <SharedFormField
        label={FUND_FORM.FIELD_CATEGORY}
        error={categoryError}
        htmlFor="categoryId"
      >
        <FundRegistryCombobox
          id="categoryId"
          name="categoryId"
          value={categoryId}
          onValueChange={updateCategoryId}
          placeholder={FUND_FORM.PLACEHOLDER_CATEGORY}
          items={options.categories.map((category) => ({
            id: category.id,
            name: category.name,
          }))}
          clearable
          disabled={disabled}
          aria-invalid={categoryError ? "true" : undefined}
        />
      </SharedFormField>
    </>
  )
}

export { FundFormRegistryFields }
