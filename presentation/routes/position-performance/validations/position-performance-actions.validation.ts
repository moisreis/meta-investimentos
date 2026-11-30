/**
 * @summary
 * Defines the Position Performance Actions validation schema.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import { z } from "zod"

import { ID_SCHEMA } from "@/lib/validation/common.validation"
import { BuildStartPerformanceCalculationSchema } from "@/lib/validation/performance-calculation.validation"

// The payload accepted by the start position performance
// calculation action. A null position id means every
// position of the session user, which is never read from
// here: the acting user comes from the resolved session.
const START_POSITION_PERFORMANCE_CALCULATION_SCHEMA =
  BuildStartPerformanceCalculationSchema({
    positionId: ID_SCHEMA.nullable(),
  })

// Values of the start position performance calculation
// action payload.
type StartPositionPerformanceCalculationValues = z.infer<
  typeof START_POSITION_PERFORMANCE_CALCULATION_SCHEMA
>

// The payload accepted by the get position performance
// calculation progress action.
const GET_POSITION_PERFORMANCE_CALCULATION_PROGRESS_SCHEMA =
  z.object({
    jobId: ID_SCHEMA,
  })

// Values of the get position performance calculation
// progress action payload.
type GetPositionPerformanceCalculationProgressValues = z.infer<
  typeof GET_POSITION_PERFORMANCE_CALCULATION_PROGRESS_SCHEMA
>

// The payload accepted by the delete position performance
// action.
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
  GET_POSITION_PERFORMANCE_CALCULATION_PROGRESS_SCHEMA,
  START_POSITION_PERFORMANCE_CALCULATION_SCHEMA,
  type BulkDeletePositionPerformancesValues,
  type DeletePositionPerformanceValues,
  type GetPositionPerformanceCalculationProgressValues,
  type StartPositionPerformanceCalculationValues,
}
