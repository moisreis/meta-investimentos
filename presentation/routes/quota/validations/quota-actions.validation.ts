import { z } from "zod"

import { ID_SCHEMA } from "@/lib/validation/common.validation"

/**
 * @summary
 * The payload accepted by the get quota dates action.
 *
 * @author Moisés Reis
 *
 * @date 2026-09-27
 */
const GET_QUOTA_DATES_SCHEMA = z.object({
  fundId: ID_SCHEMA,
})

// Values of the get quota dates action payload.
type GetQuotaDatesValues = z.infer<typeof GET_QUOTA_DATES_SCHEMA>

export { GET_QUOTA_DATES_SCHEMA, type GetQuotaDatesValues }
