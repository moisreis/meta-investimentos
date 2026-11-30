/**
 * @summary
 * Tests the user presentation row mapper.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-28
 */

import { describe, it, expect } from "vitest"

import {
  ToUserRow,
  ToUserRows,
} from "@/presentation/mappers/user-row.mapper"
import type { UserResponseDTO } from "@/services/user/dto/user-response.dto"

const DTO: UserResponseDTO = {
  id: "user-1",
  name: "Ana Pereira",
  email: "ana.pereira@example.test",
  firstName: "Ana",
  lastName: "Pereira",
  cpf: "123.456.789-00",
  maskedCpf: "***.456.789-**",
  role: "MANAGER",
  emailVerified: true,
  image: "https://cdn.test/avatars/ana.png",
  createdAt: "2026-01-01T00:00:00.000Z",
  updatedAt: "2026-02-01T00:00:00.000Z",
}

describe("presentation/mappers/user-row.mapper", () => {
  describe("ToUserRow", () => {
    it("should project the ten rendered fields onto the user row", () => {
      expect(ToUserRow(DTO)).toEqual({
        id: "user-1",
        name: "Ana Pereira",
        email: "ana.pereira@example.test",
        firstName: "Ana",
        lastName: "Pereira",
        maskedCpf: "***.456.789-**",
        role: "MANAGER",
        emailVerified: true,
        image: "https://cdn.test/avatars/ana.png",
        createdAt: "2026-01-01T00:00:00.000Z",
      })
    })

    it("should drop the raw CPF and the update timestamp", () => {
      const row = ToUserRow(DTO)

      expect(row).not.toHaveProperty("cpf")
      expect(row).not.toHaveProperty("updatedAt")
    })

    it("should preserve a null image when the user has no avatar", () => {
      expect(ToUserRow({ ...DTO, image: null }).image).toBeNull()
    })
  })

  describe("ToUserRows", () => {
    it("should project every read model in order", () => {
      const second: UserResponseDTO = {
        ...DTO,
        id: "user-2",
        name: "Bruno Lima",
        email: "bruno.lima@example.test",
        firstName: "Bruno",
        lastName: "Lima",
        maskedCpf: "***.987.654-**",
        role: "USER",
        emailVerified: false,
        image: null,
      }

      expect(ToUserRows([DTO, second])).toEqual([
        {
          id: "user-1",
          name: "Ana Pereira",
          email: "ana.pereira@example.test",
          firstName: "Ana",
          lastName: "Pereira",
          maskedCpf: "***.456.789-**",
          role: "MANAGER",
          emailVerified: true,
          image: "https://cdn.test/avatars/ana.png",
          createdAt: "2026-01-01T00:00:00.000Z",
        },
        {
          id: "user-2",
          name: "Bruno Lima",
          email: "bruno.lima@example.test",
          firstName: "Bruno",
          lastName: "Lima",
          maskedCpf: "***.987.654-**",
          role: "USER",
          emailVerified: false,
          image: null,
          createdAt: "2026-01-01T00:00:00.000Z",
        },
      ])
    })

    it("should return an empty array when there are no read models", () => {
      expect(ToUserRows([])).toEqual([])
    })
  })
})
