import { db } from "@/clients/database.client"
import { FundRepository } from "@/infrastructure/fund/repositories/fund.repository"
import { PortfolioRepository } from "@/infrastructure/portfolio/repositories/portfolio.repository"
import { PositionRepository } from "@/infrastructure/position/repositories/position.repository"
import { PositionPerformanceRepository } from "@/infrastructure/position-performance/repositories/position-performance.repository"
import { ListFundsUseCase } from "@/services/fund/use-cases/list-funds.use-case"
import { ListPortfoliosUseCase } from "@/services/portfolio/use-cases/list-portfolios.use-case"
import { ListAllPositionsUseCase } from "@/services/position/use-cases/list-all-positions.use-case"
import { BulkDeletePositionPerformancesUseCase } from "@/services/position-performance/use-cases/bulk-delete-position-performances.use-case"
import { DeletePositionPerformanceUseCase } from "@/services/position-performance/use-cases/delete-position-performance.use-case"
import { GetPositionPerformanceUseCase } from "@/services/position-performance/use-cases/get-position-performance.use-case"
import { ListAllPositionPerformancesUseCase } from "@/services/position-performance/use-cases/list-all-position-performances.use-case"

// The position performance use cases, already wired to the
// repositories.
interface PositionPerformanceUseCases {
  bulkDelete: BulkDeletePositionPerformancesUseCase
  delete: DeletePositionPerformanceUseCase
  get: GetPositionPerformanceUseCase
  list: ListPortfoliosUseCase
  listAll: ListAllPositionPerformancesUseCase
  listFunds: ListFundsUseCase
  listPositions: ListAllPositionsUseCase
}

/**
 * @summary
 * Wires the position performance use cases to their
 * repositories.
 *
 * @remarks
 * This is the only place allowed to know that a use case
 * is built on a Drizzle repository. Actions and loaders ask
 * the container for the use case they need, so the delivery
 * layer never reaches into the infrastructure layer and the
 * wiring lives in a single spot.
 *
 * @explanation
 * Use this container from any server module that needs a
 * position performance use case.
 *
 * @returns The wired position performance use cases.
 *
 * @example
 * const { list: LIST_PORTFOLIOS } =
 *   PositionPerformanceContainer();
 *
 * @author Moisés Reis
 *
 * @date 2026-09-26
 */
function PositionPerformanceContainer(): PositionPerformanceUseCases {
  const PORTFOLIO_REPOSITORY = new PortfolioRepository(db)
  const POSITION_REPOSITORY = new PositionRepository(db)
  const FUND_REPOSITORY = new FundRepository(db)
  const POSITION_PERFORMANCE_REPOSITORY =
    new PositionPerformanceRepository(db)

  return {
    bulkDelete: new BulkDeletePositionPerformancesUseCase(
      POSITION_PERFORMANCE_REPOSITORY
    ),
    delete: new DeletePositionPerformanceUseCase(
      POSITION_PERFORMANCE_REPOSITORY
    ),
    get: new GetPositionPerformanceUseCase(
      POSITION_PERFORMANCE_REPOSITORY
    ),
    list: new ListPortfoliosUseCase(PORTFOLIO_REPOSITORY),
    listAll: new ListAllPositionPerformancesUseCase(
      POSITION_PERFORMANCE_REPOSITORY
    ),
    listFunds: new ListFundsUseCase(FUND_REPOSITORY),
    listPositions: new ListAllPositionsUseCase(
      POSITION_REPOSITORY
    ),
  }
}

export {
  PositionPerformanceContainer,
  type PositionPerformanceUseCases,
}
