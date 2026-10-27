import type { SessionUser } from "@/lib/auth/require-session"
import { AssertOwnerOrManager } from "@/lib/authz/scope"
import { ApplicationContainer } from "@/presentation/composition/application.container"
import { BankAccountContainer } from "@/presentation/composition/bank-account.container"
import { CheckingAccountContainer } from "@/presentation/composition/checking-account.container"
import { PortfolioContainer } from "@/presentation/composition/portfolio.container"
import { PortfolioPerformanceContainer } from "@/presentation/composition/portfolio-performance.container"
import { PositionContainer } from "@/presentation/composition/position.container"
import { PositionPerformanceContainer } from "@/presentation/composition/position-performance.container"
import { StatementContainer } from "@/presentation/composition/statement.container"
import { WithdrawalContainer } from "@/presentation/composition/withdrawal.container"

/**
 * @summary
 * Asserts that the acting user may reach a portfolio.
 *
 * @remarks
 * A manager reaches every portfolio. Any other role only
 * reaches the portfolio it owns; a foreign id resolves to
 * **NotFoundError**, so the response never leaks existence.
 * The lookup is skipped for managers, which is safe because
 * the use case that follows still rejects a missing row.
 *
 * @param actor - The authenticated user of the request.
 * @param portfolioId - The target portfolio id.
 *
 * @returns Resolves when access is allowed.
 *
 * @throws NotFoundError when the portfolio is not owned.
 *
 * @author Moisés Reis
 *
 * @date 2026-10-26
 */
async function AssertPortfolioAccess(
  actor: SessionUser,
  portfolioId: string
): Promise<void> {
  if (actor.role === "MANAGER") return

  const { get: GET_PORTFOLIO } = PortfolioContainer()
  const PORTFOLIO = await GET_PORTFOLIO.execute({
    portfolioId,
  })

  AssertOwnerOrManager({
    ownerId: PORTFOLIO.userId,
    userId: actor.id,
    role: actor.role,
  })
}

/**
 * @summary
 * Asserts that the acting user may reach a position.
 *
 * @remarks
 * Resolves the portfolio of the position and delegates the
 * ownership decision to `AssertPortfolioAccess`.
 *
 * @param actor - The authenticated user of the request.
 * @param positionId - The target position id.
 *
 * @returns Resolves when access is allowed.
 *
 * @throws NotFoundError when the position is not owned.
 *
 * @author Moisés Reis
 *
 * @date 2026-10-26
 */
async function AssertPositionAccess(
  actor: SessionUser,
  positionId: string
): Promise<void> {
  if (actor.role === "MANAGER") return

  const { get: GET_POSITION } = PositionContainer()
  const POSITION = await GET_POSITION.execute({
    positionId,
  })

  await AssertPortfolioAccess(actor, POSITION.portfolioId)
}

/**
 * @summary
 * Asserts that the acting user may reach an application.
 *
 * @remarks
 * An application belongs to the portfolio of its position,
 * so the position chain decides the ownership.
 *
 * @param actor - The authenticated user of the request.
 * @param applicationId - The target application id.
 *
 * @returns Resolves when access is allowed.
 *
 * @throws NotFoundError when the application is not owned.
 *
 * @author Moisés Reis
 *
 * @date 2026-10-26
 */
async function AssertApplicationAccess(
  actor: SessionUser,
  applicationId: string
): Promise<void> {
  if (actor.role === "MANAGER") return

  const { get: GET_APPLICATION } = ApplicationContainer()
  const APPLICATION = await GET_APPLICATION.execute({
    applicationId,
  })

  await AssertPositionAccess(actor, APPLICATION.positionId)
}

/**
 * @summary
 * Asserts that the acting user may reach a withdrawal.
 *
 * @remarks
 * A withdrawal belongs to the portfolio of its position, so
 * the position chain decides the ownership.
 *
 * @param actor - The authenticated user of the request.
 * @param withdrawalId - The target withdrawal id.
 *
 * @returns Resolves when access is allowed.
 *
 * @throws NotFoundError when the withdrawal is not owned.
 *
 * @author Moisés Reis
 *
 * @date 2026-10-26
 */
async function AssertWithdrawalAccess(
  actor: SessionUser,
  withdrawalId: string
): Promise<void> {
  if (actor.role === "MANAGER") return

  const { get: GET_WITHDRAWAL } = WithdrawalContainer()
  const WITHDRAWAL = await GET_WITHDRAWAL.execute({
    withdrawalId,
  })

  await AssertPositionAccess(actor, WITHDRAWAL.positionId)
}

/**
 * @summary
 * Asserts that the acting user may reach a bank account.
 *
 * @remarks
 * A bank account belongs to a portfolio, so the portfolio
 * decides the ownership.
 *
 * @param actor - The authenticated user of the request.
 * @param bankAccountId - The target bank account id.
 *
 * @returns Resolves when access is allowed.
 *
 * @throws NotFoundError when the bank account is not owned.
 *
 * @author Moisés Reis
 *
 * @date 2026-10-26
 */
async function AssertBankAccountAccess(
  actor: SessionUser,
  bankAccountId: string
): Promise<void> {
  if (actor.role === "MANAGER") return

  const { get: GET_BANK_ACCOUNT } = BankAccountContainer()
  const ACCOUNT = await GET_BANK_ACCOUNT.execute({
    bankAccountId,
  })

  await AssertPortfolioAccess(actor, ACCOUNT.portfolioId)
}

/**
 * @summary
 * Asserts that the acting user may reach a checking account.
 *
 * @remarks
 * A checking account entry belongs to a bank account, so the
 * bank account chain decides the ownership.
 *
 * @param actor - The authenticated user of the request.
 * @param checkingAccountId - The target entry id.
 *
 * @returns Resolves when access is allowed.
 *
 * @throws NotFoundError when the entry is not owned.
 *
 * @author Moisés Reis
 *
 * @date 2026-10-26
 */
async function AssertCheckingAccountAccess(
  actor: SessionUser,
  checkingAccountId: string
): Promise<void> {
  if (actor.role === "MANAGER") return

  const { get: GET_CHECKING_ACCOUNT } =
    CheckingAccountContainer()
  const ENTRY = await GET_CHECKING_ACCOUNT.execute({
    checkingAccountId,
  })

  await AssertBankAccountAccess(actor, ENTRY.bankAccountId)
}

/**
 * @summary
 * Asserts that the acting user may reach a statement.
 *
 * @remarks
 * A portfolio statement follows the portfolio owner. A
 * statement without a portfolio follows the user that
 * generated it.
 *
 * @param actor - The authenticated user of the request.
 * @param statementId - The target statement id.
 *
 * @returns Resolves when access is allowed.
 *
 * @throws NotFoundError when the statement is not owned.
 *
 * @author Moisés Reis
 *
 * @date 2026-10-26
 */
async function AssertStatementAccess(
  actor: SessionUser,
  statementId: string
): Promise<void> {
  if (actor.role === "MANAGER") return

  const { get: GET_STATEMENT } = StatementContainer()
  const STATEMENT = await GET_STATEMENT.execute({
    statementId,
  })

  if (STATEMENT.portfolioId !== null) {
    await AssertPortfolioAccess(actor, STATEMENT.portfolioId)
    return
  }

  AssertOwnerOrManager({
    ownerId: STATEMENT.generatedByUserId ?? "",
    userId: actor.id,
    role: actor.role,
  })
}

/**
 * @summary
 * Asserts that the acting user may reach a portfolio
 * performance snapshot.
 *
 * @remarks
 * A snapshot belongs to a portfolio, so the portfolio
 * decides the ownership.
 *
 * @param actor - The authenticated user of the request.
 * @param performanceId - The target snapshot id.
 *
 * @returns Resolves when access is allowed.
 *
 * @throws NotFoundError when the snapshot is not owned.
 *
 * @author Moisés Reis
 *
 * @date 2026-10-26
 */
async function AssertPortfolioPerformanceAccess(
  actor: SessionUser,
  performanceId: string
): Promise<void> {
  if (actor.role === "MANAGER") return

  const { get: GET_PERFORMANCE } =
    PortfolioPerformanceContainer()
  const PERFORMANCE = await GET_PERFORMANCE.execute({
    id: performanceId,
  })

  await AssertPortfolioAccess(actor, PERFORMANCE.portfolioId)
}

/**
 * @summary
 * Asserts that the acting user may reach a position
 * performance snapshot.
 *
 * @remarks
 * A snapshot belongs to a position, so the position chain
 * decides the ownership.
 *
 * @param actor - The authenticated user of the request.
 * @param performanceId - The target snapshot id.
 *
 * @returns Resolves when access is allowed.
 *
 * @throws NotFoundError when the snapshot is not owned.
 *
 * @author Moisés Reis
 *
 * @date 2026-10-26
 */
async function AssertPositionPerformanceAccess(
  actor: SessionUser,
  performanceId: string
): Promise<void> {
  if (actor.role === "MANAGER") return

  const { get: GET_PERFORMANCE } = PositionPerformanceContainer()
  const PERFORMANCE = await GET_PERFORMANCE.execute({
    id: performanceId,
  })

  await AssertPositionAccess(actor, PERFORMANCE.positionId)
}

export {
  AssertApplicationAccess,
  AssertBankAccountAccess,
  AssertCheckingAccountAccess,
  AssertPortfolioAccess,
  AssertPortfolioPerformanceAccess,
  AssertPositionAccess,
  AssertPositionPerformanceAccess,
  AssertStatementAccess,
  AssertWithdrawalAccess,
}
