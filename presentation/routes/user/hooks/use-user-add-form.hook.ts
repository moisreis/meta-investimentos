/**
 * @summary
 * Provides the Use User Add Form hook.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

"use client"

import { useEntityForm } from "@/presentation/parts/hooks/use-entity-form.hook"
import { createUserAction } from "@/presentation/routes/user/actions/create-user.action"
import { USER_ADD_FORM_SCHEMA } from "@/presentation/routes/user/validations/user-form.validation"

/**
 * @summary
 * Manages the add user form state, validation and submission.
 *
 * @remarks
 * Wraps `useEntityForm` with the user schema and the create user
 * server action.
 *
 * @returns Form state and handlers.
 *
 * @example
 * const { name, updateName, email, updateEmail, role,
 *   updateRole, fieldErrors, status, handleSubmit } =
 *   useUserAddForm()
 */
function useUserAddForm() {
  const {
    values: VALUES,
    updateField,
    error: ERROR,
    pending: PENDING,
    status: STATUS,
    fieldErrors: FIELD_ERRORS,
    handleSubmit,
  } = useEntityForm({
    schema: USER_ADD_FORM_SCHEMA,
    initialValues: {
      name: "",
      email: "",
      firstName: "",
      lastName: "",
      cpf: "",
      role: "",
      image: "",
    },
    submit: (values) => createUserAction(values),
  })

  return {
    name: VALUES.name,
    updateName: (value: string) => updateField("name", value),
    email: VALUES.email,
    updateEmail: (value: string) => updateField("email", value),
    firstName: VALUES.firstName,
    updateFirstName: (value: string) =>
      updateField("firstName", value),
    lastName: VALUES.lastName,
    updateLastName: (value: string) =>
      updateField("lastName", value),
    cpf: VALUES.cpf,
    updateCpf: (value: string) => updateField("cpf", value),
    role: VALUES.role,
    updateRole: (value: string) => updateField("role", value),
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

export { useUserAddForm }
