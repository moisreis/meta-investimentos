/**
 * @summary
 * Defines the Sign In validation schema.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import { z } from "zod"

/**
 * @summary
 * Validates the sign-in form fields.
 */
const SIGN_IN_FORM_SCHEMA = z.object({
  email: z
    .string()
    .trim()
    .min(1, "Informe seu e-mail.")
    .email("Informe um e-mail válido."),
  password: z.string().min(1, "Informe sua senha."),
})

export { SIGN_IN_FORM_SCHEMA }
