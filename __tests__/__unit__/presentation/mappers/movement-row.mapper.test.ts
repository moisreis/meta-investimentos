/**
 * @summary
 * Tests Movement Row Mapper.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-28
 */

import { describe, it, expect } from "vitest"

import {
  ToMovementRow,
  ToMovementRows,
  type MovementRowSource,
} from "@/presentation/mappers/movement-row.mapper"

const MOVEMENT: MovementRowSource = {
  id: "application-1",
  positionId: "position-1",
  date: "2026-03-10",
  amount: "1000.00",
  quotas: "25.000000",
  quotaValue: "40.0000",
  reversedAt: null,
}

describe("presentation/mappers/movement-row.mapper", () => {
  describe("ToMovementRow", () => {
    it("should project every rendered movement field", () => {
      expect(ToMovementRow(MOVEMENT)).toEqual({
        id: "application-1",
        positionId: "position-1",
        date: "2026-03-10",
        amount: "1000.00",
        quotas: "25.000000",
        quotaValue: "40.0000",
        reversedAt: null,
      })
    })

    it("should derive the quota value from amount and quotas when it is missing", () => {
      const row = ToMovementRow({
        ...MOVEMENT,
        amount: "10",
        quotas: "3",
        quotaValue: null,
      })

      expect(row.quotaValue).toBe("3.3333")
    })

    it("should derive a zero quota value when there are no quotas", () => {
      const row = ToMovementRow({
        ...MOVEMENT,
        quotas: "0",
        quotaValue: null,
      })

      expect(row.quotaValue).toBe("0")
    })

    it("should preserve the reversal timestamp of a reversed movement", () => {
      const reversedAt = "2026-04-01T12:30:00.000Z"

      expect(
        ToMovementRow({ ...MOVEMENT, reversedAt }).reversedAt
      ).toBe(reversedAt)
    })

    it("should not mutate the movement read model", () => {
      ToMovementRow({
        ...MOVEMENT,
        quotas: "3",
        quotaValue: null,
      })

      expect(MOVEMENT.quotaValue).toBe("40.0000")
    })
  })

  describe("ToMovementRows", () => {
    it("should project the movement read models in order", () => {
      const movements: readonly MovementRowSource[] = [
        MOVEMENT,
        {
          ...MOVEMENT,
          id: "withdrawal-1",
          amount: "500.00",
          quotas: "12.500000",
          quotaValue: null,
        },
      ]

      expect(ToMovementRows(movements)).toEqual([
        {
          id: "application-1",
          positionId: "position-1",
          date: "2026-03-10",
          amount: "1000.00",
          quotas: "25.000000",
          quotaValue: "40.0000",
          reversedAt: null,
        },
        {
          id: "withdrawal-1",
          positionId: "position-1",
          date: "2026-03-10",
          amount: "500.00",
          quotas: "12.500000",
          quotaValue: "40.0000",
          reversedAt: null,
        },
      ])
    })

    it("should return an empty list when there are no movements", () => {
      expect(ToMovementRows([])).toEqual([])
    })
  })
})
