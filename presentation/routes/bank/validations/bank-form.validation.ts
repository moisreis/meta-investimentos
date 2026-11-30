/**
 * @summary
 * Defines the Bank Form validation schema.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import { z } from "zod"

/**
 * @summary
 * Validates the bank add/edit form fields with **Zod**.
 */
const BANK_FORM_SCHEMA = z.object({
  code: z.string().trim().min(1, "Informe o código."),
  name: z.string().trim().min(1, "Informe o nome."),
})

export { BANK_FORM_SCHEMA }
