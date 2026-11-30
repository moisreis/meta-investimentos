/**
 * @summary
 * Defines the Category Form validation schema.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import { z } from "zod"

/**
 * @summary
 * Validates the category add/edit form fields with **Zod**.
 */
const CATEGORY_FORM_SCHEMA = z.object({
  name: z.string().trim().min(1, "Informe o nome."),
})

export { CATEGORY_FORM_SCHEMA }
