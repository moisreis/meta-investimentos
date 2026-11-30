/**
 * @summary
 * Provides the Use Category Add Form hook.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

"use client"

import { useEntityForm } from "@/presentation/parts/hooks/use-entity-form.hook"
import { createCategoryAction } from "@/presentation/routes/category/actions/create-category.action"
import { CATEGORY_FORM_SCHEMA } from "@/presentation/routes/category/validations/category-form.validation"

/**
 * @summary
 * Manages the add category form state, validation and
 * submission.
 *
 * @remarks
 * Wraps `useEntityForm` with the category schema and the create
 * category server action.
 *
 * @returns Form state and handlers.
 *
 * @example
 * const { name, updateName, fieldErrors, status,
 *   handleSubmit } = useCategoryAddForm()
 */
function useCategoryAddForm() {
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
      name: "",
    },
    submit: (values) =>
      createCategoryAction({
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

export { useCategoryAddForm }
