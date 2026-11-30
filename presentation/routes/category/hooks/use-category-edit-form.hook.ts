/**
 * @summary
 * Provides the Use Category Edit Form hook.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

"use client"

import { useEntityForm } from "@/presentation/parts/hooks/use-entity-form.hook"
import { updateCategoryAction } from "@/presentation/routes/category/actions/update-category.action"
import { CATEGORY_FORM_SCHEMA } from "@/presentation/routes/category/validations/category-form.validation"
import type { CategoryRow } from "@/presentation/types/category-row.types"

/**
 * @summary
 * Manages the edit category form state, validation and
 * submission.
 *
 * @remarks
 * Wraps `useEntityForm` with the category schema and the update
 * category server action. Seeds the initial values from the
 * provided category.
 *
 * @param category - Category being edited.
 *
 * @returns Form state and handlers.
 *
 * @example
 * const { name, updateName, fieldErrors, status,
 *   handleSubmit } = useCategoryEditForm(category)
 */
function useCategoryEditForm(category: CategoryRow) {
  const {
    values: VALUES,
    updateField,
    error: ERROR,
    pending: PENDING,
    status: STATUS,
    fieldErrors: FIELD_ERRORS,
    handleSubmit,
  } = useEntityForm({
    schema: CATEGORY_FORM_SCHEMA,
    initialValues: {
      name: category.name,
    },
    submit: (values) =>
      updateCategoryAction({
        categoryId: category.id,
        name: values.name,
      }),
  })

  return {
    name: VALUES.name,
    updateName: (value: string) => updateField("name", value),
    error: ERROR,
    pending: PENDING,
    status: STATUS,
    fieldErrors: FIELD_ERRORS,
    handleSubmit,
  }
}

export { useCategoryEditForm }
