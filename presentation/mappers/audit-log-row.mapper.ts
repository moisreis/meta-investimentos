/**
 * @summary
 * Maps Audit Log Row values between layers.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import type { AuditLogRow } from "@/presentation/types/audit-log-row.types"
import type { AuditLogResponseDTO } from "@/services/audit-log/dto/audit-log-response.dto"

/**
 * @summary
 * Projects a audit log read model onto the audit log row.
 *
 * @remarks
 * Copies the 7 fields the screens render. The shapes match
 * today, so the copy only exists to keep the boundary explicit
 * and uniform.
 *
 * @param dto - The audit log read model.
 *
 * @returns The audit log row.
 *
 * @example
 * const ROW = ToAuditLogRow(DTO);
 */
export function ToAuditLogRow(
  dto: AuditLogResponseDTO
): AuditLogRow {
  return {
    id: dto.id,
    entity: dto.entity,
    entityId: dto.entityId,
    action: dto.action,
    changes: dto.changes,
    userId: dto.userId,
    createdAt: dto.createdAt,
  }
}

/**
 * @summary
 * Projects the audit log read models onto the audit log rows.
 *
 * @remarks
 * Copies the 7 fields the screens render. The shapes match
 * today, so the copy only exists to keep the boundary explicit
 * and uniform.
 *
 * @param dtos - The audit log read models.
 *
 * @returns The audit log rows.
 *
 * @example
 * const ROWS = ToAuditLogRows(DTO);
 */
export function ToAuditLogRows(
  dtos: AuditLogResponseDTO[]
): AuditLogRow[] {
  return dtos.map(ToAuditLogRow)
}
