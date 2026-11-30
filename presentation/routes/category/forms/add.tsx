/**
 * @summary
 * Renders the Add UI component.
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
import { useCategoryAddForm } from "@/presentation/routes/category/hooks/use-category-add-form.hook"

import { CATEGORY_FORM } from "@/presentation/routes/category/settings/labels.settings"

export interface AddCategoryFormProps {
  onStatusChange?: (
    status: EntityFormStatus,
    error: string | null
  ) => void
}

/**
 * @summary
 * Renders the add category form.
 *
 * @remarks
 * Validates fields with **Zod** and shows human-readable error
 * messages. Submits the category to the create server action.
 * Shows loading state while submitting and reports the submit
 * status through `onStatusChange` so the parent dialog can react
 * to the outcome.
 *
 * @param props - Props of the add category form.
 *
 * @returns The add category form.
 */
function AddCategoryForm({
  onStatusChange,
}: AddCategoryFormProps) {
  const {
    name,
    updateName,
    error,
    pending,
    status,
    fieldErrors,
    handleSubmit,
  } = useCategoryAddForm()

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
        label={CATEGORY_FORM.ADD_BUTTON}
        pendingLabel={CATEGORY_FORM.ADD_PENDING_BUTTON}
      />
    </SharedFormWrapper>
  )
}

export { AddCategoryForm }
