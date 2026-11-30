/**
 * @summary
 * Tests Audit Log Row Mapper.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-28
 */

import { describe, it, expect } from "vitest"

import {
  ToAuditLogRow,
  ToAuditLogRows,
} from "@/presentation/mappers/audit-log-row.mapper"

const DTO = {
  id: "audit-1",
  entity: "Portfolio",
  entityId: "portfolio-7",
  action: "UPDATED",
  changes: { name: { from: "Old name", to: "New name" } },
  userId: "user-3",
  createdAt: "2026-03-10T08:15:00.000Z",
}

const SYSTEM_DTO = {
  ...DTO,
  id: "audit-2",
  action: "CREATED",
  changes: null,
  userId: null,
}

describe("presentation/mappers/audit-log-row.mapper", () => {
  describe("ToAuditLogRow", () => {
    it("should copy the rendered fields onto the audit log row", () => {
      const row = ToAuditLogRow(DTO)

      expect(row).toEqual({
        id: "audit-1",
        entity: "Portfolio",
        entityId: "portfolio-7",
        action: "UPDATED",
        changes: { name: { from: "Old name", to: "New name" } },
        userId: "user-3",
        createdAt: "2026-03-10T08:15:00.000Z",
      })
    })

    it("should preserve null changes and null user id for a system log", () => {
      const row = ToAuditLogRow(SYSTEM_DTO)

      expect(row.changes).toBeNull()
      expect(row.userId).toBeNull()
    })
  })

  describe("ToAuditLogRows", () => {
    it("should map every audit log read model preserving the input order", () => {
      const rows = ToAuditLogRows([DTO, SYSTEM_DTO])

      expect(rows).toEqual([
        {
          id: "audit-1",
          entity: "Portfolio",
          entityId: "portfolio-7",
          action: "UPDATED",
          changes: {
            name: { from: "Old name", to: "New name" },
          },
          userId: "user-3",
          createdAt: "2026-03-10T08:15:00.000Z",
        },
        {
          id: "audit-2",
          entity: "Portfolio",
          entityId: "portfolio-7",
          action: "CREATED",
          changes: null,
          userId: null,
          createdAt: "2026-03-10T08:15:00.000Z",
        },
      ])
    })

    it("should return an empty list when there are no audit logs", () => {
      expect(ToAuditLogRows([])).toEqual([])
    })
  })
})
