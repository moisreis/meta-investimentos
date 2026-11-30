/**
 * @summary
 * Executes the List Statements By Portfolios use case.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import { IStatement } from "@domain/statement/interfaces/statement.interface"
import { EntityId } from "@/value-objects"
import type { StatementResponseDTO } from "../dto/statement-response.dto"
import { toResponseDTO } from "../mappers/statement.mapper"

export interface ListStatementsByPortfoliosInput {
  portfolioIds: string[]
}

/**
 * @summary
 * Lists the `Statement` entries of many portfolios.
 *
 * @remarks
 * Batches the lookup through the portfolio ids so the statement
 * registry renders every report of the signed-in user without an
 * N+1 query pattern.
 *
 * @example
 * const STATEMENTS = await LIST_STATEMENTS_BY_PORTFOLIOS_USE_CASE
 *   .execute({
 *     portfolioIds: ["portfolio-1", "portfolio-2"],
 *   });
 */
export class ListStatementsByPortfoliosUseCase {
  constructor(private statementRepository: IStatement) {}

  /**
   * @summary
   * Fetches the statements of the provided portfolios.
   *
   * @remarks
   * Returns an empty array when the list of ids is empty.
   *
   * @param input - Payload with the target portfolio ids.
   *
   * @returns The matching statements.
   *
   * @example
   * const STATEMENTS = await LIST_STATEMENTS_BY_PORTFOLIOS_USE_CASE
   *   .execute({
   *     portfolioIds: ["portfolio-1", "portfolio-2"],
   *   });
   */
  async execute(
    input: ListStatementsByPortfoliosInput
  ): Promise<StatementResponseDTO[]> {
    const IDS = input.portfolioIds.map((id) =>
      EntityId.create(id)
    )
    const STATEMENTS =
      await this.statementRepository.findAllByPortfolioIds(IDS)

    return STATEMENTS.map((statement) =>
      toResponseDTO(statement)
    )
  }
}
