/**
 * @summary
 * Executes the List Portfolios use case.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import { IPortfolio } from "@domain/portfolio/interfaces/portfolio.interface"
import { EntityId } from "@/value-objects"
import { HasManagerScope } from "@/lib/authz/scope"
import type { UserRole } from "@/lib/auth/user-role"
import type { PortfolioResponseDTO } from "../dto/portfolio-response.dto"
import { toResponseDTO } from "../mappers/portfolio.mapper"

export interface ListPortfoliosInput {
  userId: string
  role?: UserRole
}

/**
 * @summary
 * Lists all `Portfolio` entries of a user.
 *
 * @remarks
 * Uses the user id to scope the portfolio query. A MANAGER actor
 * bypasses that scope and lists every portfolio; callers without
 * an actor role, such as background jobs, stay user-scoped.
 *
 * @example
 * const PORTFOLIOS = await LIST_PORTFOLIOS_USE_CASE.execute({
 *   userId: "user-1",
 *   role: "USER",
 * });
 */
export class ListPortfoliosUseCase {
  constructor(private portfolioRepository: IPortfolio) {}

  /**
   * @summary
   * Fetches all portfolios of the provided user.
   *
   * @remarks
   * Uses the user id to scope the portfolio query unless the
   * acting role is MANAGER, in which case every portfolio is
   * returned. The role is optional so explicit per-user job
   * lookups keep their narrower contract.
   *
   * @param input - Payload with the target user id and role.
   *
   * @returns The matching portfolios.
   *
   * @example
   * const PORTFOLIOS = await LIST_PORTFOLIOS_USE_CASE.execute({
   *   userId: "user-1",
   *   role: "MANAGER",
   * });
   */
  async execute(
    input: ListPortfoliosInput
  ): Promise<PortfolioResponseDTO[]> {
    const USER_ID = EntityId.create(input.userId)
    const PORTFOLIOS = HasManagerScope(input.role)
      ? await this.portfolioRepository.findAll()
      : await this.portfolioRepository.findAllByUserId(USER_ID)
    return PORTFOLIOS.map((entity) => toResponseDTO(entity))
  }
}
