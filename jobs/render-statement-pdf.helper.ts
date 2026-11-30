/**
 * @summary
 * Renders the statement report PDF for the generation job.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import { renderToBuffer } from "@react-pdf/renderer"

import type { StatementReportData } from "@/services/statement/report/statement-report.types"

import { BuildStatementReportDocument } from "@/presentation/parts/statement-report/shared-statement-report-document"

/**
 * @summary
 * Renders the statement report into PDF bytes.
 *
 * @remarks
 * Renders the document through `renderToBuffer` and copies the
 * Node buffer into a plain `Uint8Array`, which stays safe to
 * pass to a `Response` body or to upload to object storage.
 *
 * @param data - The report model to render.
 *
 * @returns The PDF file bytes.
 *
 * @example
 * const BYTES = await RenderStatementPdf(DATA);
 */
export async function RenderStatementPdf(
  data: StatementReportData
): Promise<Uint8Array<ArrayBuffer>> {
  const BUFFER = await renderToBuffer(
    BuildStatementReportDocument(data)
  )
  return new Uint8Array(BUFFER)
}
