/**
 * @summary
 * Executes the Bulk Delete Portfolios use case.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import { IPortfolio } from "@domain/portfolio/interfaces/portfolio.interface"
import { HasManagerScope } from "@/lib/authz/scope"
import type { UserRole } from "@/lib/auth/user-role"
import { EntityId } from "@/value-objects"

export interface BulkDeletePortfoliosInput {
  portfolioIds: string[]
  /** Owning user id; checked for non-manager actors. */
  userId?: string
  role?: UserRole
}

/**
 * @summary
 * Deletes multiple `Portfolio` records.
 *
 * @remarks
 * Hydrates the portfolios by their ids and removes the rows the
 * actor may access. A manager may remove any row; other callers
 * only remove their own. Missing rows are silently skipped.
 *
 * @example
 * await BULK_DELETE_PORTFOLIOS_USE_CASE.execute({
 *   portfolioIds: ["portfolio-1", "portfolio-2"],
 *   userId: "user-1",
 *   role: "MANAGER",
 * });
 */
export class BulkDeletePortfoliosUseCase {
  constructor(private portfolioRepository: IPortfolio) {}

  /**
   * @summary
   * Removes the accessible portfolios with the provided ids.
   *
   * @remarks
   * Hydrates the portfolios by their ids and removes the rows the
   * actor may access. A manager bypasses ownership; other callers
   * only remove their own.
   *
   * @param input - Payload with the target ids, acting user id
   *                and role.
   *
   * @returns Resolves when the owned rows are removed.
   *
   * @example
   * await BULK_DELETE_PORTFOLIOS_USE_CASE.execute({
   *   portfolioIds: ["portfolio-1", "portfolio-2"],
   *   userId: "user-1",
   * });
   */
  async execute(
    input: BulkDeletePortfoliosInput
  ): Promise<void> {
    if (input.portfolioIds.length === 0) {
      return
    }

    const IDS = input.portfolioIds.map((id) =>
      EntityId.create(id)
    )
    const PORTFOLIOS =
      await this.portfolioRepository.findAllByIds(IDS)

    const ACCESSIBLE_IDS = PORTFOLIOS.filter(
      (portfolio) =>
        !input.userId ||
        HasManagerScope(input.role) ||
        portfolio.userId === input.userId
    )
      .map((portfolio) => portfolio.id)
      .filter((id): id is EntityId => Boolean(id))

    if (ACCESSIBLE_IDS.length === 0) {
      return
    }

    await this.portfolioRepository.deleteByIds(ACCESSIBLE_IDS)
  }
}
