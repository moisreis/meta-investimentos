/**
 * @summary
 * Tests the user identity presentation mapper.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-28
 */

import { describe, it, expect } from "vitest"

import { ToUserIdentity } from "@/presentation/mappers/user-identity.mapper"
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

describe("presentation/mappers/user-identity.mapper", () => {
  describe("ToUserIdentity", () => {
    it("should keep only the first name, last name and image", () => {
      expect(ToUserIdentity(DTO)).toEqual({
        firstName: "Ana",
        lastName: "Pereira",
        image: "https://cdn.test/avatars/ana.png",
      })
    })

    it("should not carry the account fields into the identity", () => {
      const identity = ToUserIdentity(DTO)

      expect(identity).not.toHaveProperty("id")
      expect(identity).not.toHaveProperty("name")
      expect(identity).not.toHaveProperty("email")
      expect(identity).not.toHaveProperty("cpf")
      expect(identity).not.toHaveProperty("maskedCpf")
      expect(identity).not.toHaveProperty("role")
      expect(identity).not.toHaveProperty("emailVerified")
      expect(identity).not.toHaveProperty("createdAt")
      expect(identity).not.toHaveProperty("updatedAt")
    })

    it("should preserve a null image when the user has no avatar", () => {
      const identity = ToUserIdentity({ ...DTO, image: null })

      expect(identity.image).toBeNull()
    })
  })
})
