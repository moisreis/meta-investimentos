import { db } from "@/clients/database.client"
import { PortfolioRepository } from "@/infrastructure/portfolio/repositories/portfolio.repository"
import { PortfolioPerformanceRepository } from "@/infrastructure/portfolio-performance/repositories/portfolio-performance.repository"
import { BulkDeletePortfolioPerformancesUseCase } from "@/services/portfolio-performance/use-cases/bulk-delete-portfolio-performances.use-case"
import { DeletePortfolioPerformanceUseCase } from "@/services/portfolio-performance/use-cases/delete-portfolio-performance.use-case"
import { GetPortfolioPerformanceUseCase } from "@/services/portfolio-performance/use-cases/get-portfolio-performance.use-case"
import { ListAllPortfolioPerformancesUseCase } from "@/services/portfolio-performance/use-cases/list-all-portfolio-performances.use-case"
import { ListPortfoliosUseCase } from "@/services/portfolio/use-cases/list-portfolios.use-case"

// The portfolio performance use cases, already wired to
// the repositories.
interface PortfolioPerformanceUseCases {
  bulkDelete: BulkDeletePortfolioPerformancesUseCase
  delete: DeletePortfolioPerformanceUseCase
  get: GetPortfolioPerformanceUseCase
  list: ListPortfoliosUseCase
  listAll: ListAllPortfolioPerformancesUseCase
}

/**
 * @summary
 * Wires the portfolio performance use cases to their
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
 * portfolio performance use case.
 *
 * @returns The wired portfolio performance use cases.
 *
 * @example
 * const { listAll: LIST_PERFORMANCES } =
 *   PortfolioPerformanceContainer();
 *
 * @author Moisés Reis
 *
 * @date 2026-09-26
 */
function PortfolioPerformanceContainer(): PortfolioPerformanceUseCases {
  const PORTFOLIO_REPOSITORY = new PortfolioRepository(db)
  const PORTFOLIO_PERFORMANCE_REPOSITORY =
    new PortfolioPerformanceRepository(db)

  return {
    bulkDelete: new BulkDeletePortfolioPerformancesUseCase(
      PORTFOLIO_PERFORMANCE_REPOSITORY
    ),
    delete: new DeletePortfolioPerformanceUseCase(
      PORTFOLIO_PERFORMANCE_REPOSITORY
    ),
    get: new GetPortfolioPerformanceUseCase(
      PORTFOLIO_PERFORMANCE_REPOSITORY
    ),
    list: new ListPortfoliosUseCase(PORTFOLIO_REPOSITORY),
    listAll: new ListAllPortfolioPerformancesUseCase(
      PORTFOLIO_PERFORMANCE_REPOSITORY
    ),
  }
}

export {
  PortfolioPerformanceContainer,
  type PortfolioPerformanceUseCases,
}
