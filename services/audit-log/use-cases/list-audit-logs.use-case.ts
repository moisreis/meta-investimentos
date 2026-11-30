/**
 * @summary
 * Executes the List Audit Logs use case.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import { IAuditLog } from "@domain/audit-log/interfaces/audit-log.interface"
import type { AuditLogResponseDTO } from "../dto/audit-log-response.dto"
import { toResponseDTO } from "../mappers/audit-log.mapper"

/**
 * @summary
 * Lists every audit log of the system.
 *
 * @remarks
 * Delegates to the repository `findAll` which orders the entries
 * by creation timestamp, most recent first.
 *
 * @example
 * const LOGS = await LIST_AUDIT_LOGS_USE_CASE.execute();
 */
export class ListAuditLogsUseCase {
  constructor(private auditLogRepository: IAuditLog) {}

  /**
   * @summary
   * Fetches all audit log entries.
   *
   * @remarks
   * The repository returns the newest entries first.
   *
   * @returns The audit log entries.
   *
   * @example
   * const LOGS = await LIST_AUDIT_LOGS_USE_CASE.execute();
   */
  async execute(): Promise<AuditLogResponseDTO[]> {
    const LOGS = await this.auditLogRepository.findAll()

    return LOGS.map(toResponseDTO)
  }
}
