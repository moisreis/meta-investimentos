/**
 * @summary
 * Executes the Delete Portfolio use case.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import { IPortfolio } from "@domain/portfolio/interfaces/portfolio.interface"
import { NotFoundError } from "@errors/not-found.error"
import { HasManagerScope } from "@/lib/authz/scope"
import type { UserRole } from "@/lib/auth/user-role"
import { EntityId } from "@/value-objects"

export interface DeletePortfolioInput {
  portfolioId: string
  /** Owning user id; checked for non-manager actors. */
  userId?: string
  role?: UserRole
}

/**
 * @summary
 * Deletes an existing `Portfolio`.
 *
 * @remarks
 * Fetches the portfolio and removes it when it exists. Ownership
 * is checked for non-manager actors; a manager may remove any
 * portfolio. Throws **NotFoundError** when no portfolio matches
 * the provided id or the actor cannot access it.
 *
 * @example
 * await DELETE_PORTFOLIO_USE_CASE.execute({
 *   portfolioId: "portfolio-1",
 *   role: "MANAGER",
 * });
 */
export class DeletePortfolioUseCase {
  constructor(private portfolioRepository: IPortfolio) {}

  /**
   * @summary
   * Deletes the portfolio with the provided id.
   *
   * @remarks
   * Fetches the portfolio and removes it when it exists. A manager
   * bypasses ownership; other callers may only remove their own.
   *
   * @param input - Payload with the target portfolio id, acting
   *                user id and role.
   *
   * @returns Resolves when removed.
   *
   * @example
   * await DELETE_PORTFOLIO_USE_CASE.execute({
   *   portfolioId: "portfolio-1",
   * });
   */
  async execute(input: DeletePortfolioInput): Promise<void> {
    const ID = EntityId.create(input.portfolioId)
    const PORTFOLIO = await this.portfolioRepository.findById(ID)
    if (!PORTFOLIO) {
      throw new NotFoundError("`Portfolio` not found.")
    }
    const FOREIGN =
      !!input.userId &&
      !HasManagerScope(input.role) &&
      PORTFOLIO.userId !== input.userId

    if (FOREIGN) {
      throw new NotFoundError("`Portfolio` not found.")
    }
    await this.portfolioRepository.delete(ID)
  }
}
