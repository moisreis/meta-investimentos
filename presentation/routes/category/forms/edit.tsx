/**
 * @summary
 * Renders the Edit UI component.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

"use client"

import { FieldGroup } from "@/presentation/ui/field"
import { Input } from "@/presentation/ui/input"

import { SharedFormField } from "@/presentation/parts/components/shared-form-field"
import { useEntityFormStatus } from "@/presentation/parts/hooks/use-entity-form-status.hook"
import { SharedFormWrapper } from "@/presentation/parts/components/shared-form-wrapper"
import { SharedSubmitButton } from "@/presentation/parts/components/shared-submit-button"
import type { EntityFormStatus } from "@/presentation/parts/hooks/use-entity-form.hook"
import { useCategoryEditForm } from "../hooks/use-category-edit-form.hook"

import { CATEGORY_FORM } from "@/presentation/routes/category/settings/labels.settings"

import type { CategoryRow } from "@/presentation/types/category-row.types"

export interface EditCategoryFormProps {
  category: CategoryRow
  onStatusChange?: (
    status: EntityFormStatus,
    error: string | null
  ) => void
}

/**
 * @summary
 * Renders the edit category form.
 *
 * @remarks
 * Seeds the fields from the provided category. Validates fields
 * with **Zod** and shows human-readable error messages. Submits
 * the category to the update server action. Shows loading state
 * while submitting and reports the submit status through
 * `onStatusChange` so the parent dialog can react to the
 * outcome.
 *
 * @param props - Props of the edit category form.
 *
 * @returns The edit category form.
 */
function EditCategoryForm({
  category,
  onStatusChange,
}: EditCategoryFormProps) {
  const {
    name,
    updateName,
    error,
    pending,
    status,
    fieldErrors,
    handleSubmit,
  } = useCategoryEditForm(category)

  useEntityFormStatus({ status, error, onStatusChange })

  return (
    <SharedFormWrapper onSubmit={handleSubmit}>
      <FieldGroup>
        <SharedFormField
          label={CATEGORY_FORM.FIELD_NAME}
          error={fieldErrors.name}
          htmlFor="name"
        >
          <Input
            id="name"
            type="text"
            name="name"
            autoComplete="off"
            placeholder={CATEGORY_FORM.PLACEHOLDER_NAME}
            required
            value={name}
            onChange={(e) => updateName(e.target.value)}
            disabled={pending}
            aria-invalid={fieldErrors.name ? "true" : undefined}
          />
        </SharedFormField>
      </FieldGroup>

      <SharedSubmitButton
        pending={pending}
        label={CATEGORY_FORM.EDIT_BUTTON}
        pendingLabel={CATEGORY_FORM.EDIT_PENDING_BUTTON}
      />
    </SharedFormWrapper>
  )
}

export { EditCategoryForm }
