/**
 * @summary
 * Provides the Use User Edit Form hook.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

"use client"

import { useEntityForm } from "@/presentation/parts/hooks/use-entity-form.hook"
import { updateUserAction } from "@/presentation/routes/user/actions/update-user.action"
import { USER_EDIT_FORM_SCHEMA } from "@/presentation/routes/user/validations/user-form.validation"
import type { UserRow } from "@/presentation/types/user-row.types"

/**
 * @summary
 * Manages the edit user form state, validation and submission.
 *
 * @remarks
 * Wraps `useEntityForm` with the user schema and the update user
 * server action. Seeds the initial values from the provided
 * user.
 *
 * @param user - User being edited.
 *
 * @returns Form state and handlers.
 *
 * @example
 * const { name, updateName, firstName, updateFirstName,
 *   lastName, updateLastName, fieldErrors, status,
 *   handleSubmit } = useUserEditForm(user)
 */
function useUserEditForm(user: UserRow) {
  const {
    values: VALUES,
    updateField,
    error: ERROR,
    pending: PENDING,
    status: STATUS,
    fieldErrors: FIELD_ERRORS,
    handleSubmit,
  } = useEntityForm({
    schema: USER_EDIT_FORM_SCHEMA,
    initialValues: {
      name: user.name,
      firstName: user.firstName,
      lastName: user.lastName,
      image: user.image ?? "",
    },
    submit: (values) =>
      updateUserAction({
        userId: user.id,
        name: values.name,
        firstName: values.firstName,
        lastName: values.lastName,
        image: values.image,
      }),
  })

  return {
    name: VALUES.name,
    updateName: (value: string) => updateField("name", value),
    firstName: VALUES.firstName,
    updateFirstName: (value: string) =>
      updateField("firstName", value),
    lastName: VALUES.lastName,
    updateLastName: (value: string) =>
      updateField("lastName", value),
    image: VALUES.image ?? "",
    updateImage: (value: string | null) =>
      updateField("image", value ?? ""),
    error: ERROR,
    pending: PENDING,
    status: STATUS,
    fieldErrors: FIELD_ERRORS,
    handleSubmit,
  }
}

export { useUserEditForm }
