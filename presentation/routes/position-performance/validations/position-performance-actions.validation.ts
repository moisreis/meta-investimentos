import { z } from "zod"

import { ID_SCHEMA } from "@/lib/validation/common.validation"

/**
 * @summary
 * The payload accepted by the delete position performance
 * action.
 *
 * @author Moisés Reis
 *
 * @date 2026-09-26
 */
const DELETE_POSITION_PERFORMANCE_SCHEMA = z.object({
  performanceId: ID_SCHEMA,
})

// Values of the delete position performance action payload.
type DeletePositionPerformanceValues = z.infer<
  typeof DELETE_POSITION_PERFORMANCE_SCHEMA
>

// The payload accepted by the bulk delete position
// performances action.
const BULK_DELETE_POSITION_PERFORMANCES_SCHEMA = z.object({
  performanceIds: z
    .array(ID_SCHEMA)
    .min(1, "Selecione ao menos uma performance.")
    .max(500, "Selecione menos de 500 performances."),
})

// Values of the bulk delete position performances action
// payload.
type BulkDeletePositionPerformancesValues = z.infer<
  typeof BULK_DELETE_POSITION_PERFORMANCES_SCHEMA
>

export {
  BULK_DELETE_POSITION_PERFORMANCES_SCHEMA,
  DELETE_POSITION_PERFORMANCE_SCHEMA,
  type BulkDeletePositionPerformancesValues,
  type DeletePositionPerformanceValues,
}
