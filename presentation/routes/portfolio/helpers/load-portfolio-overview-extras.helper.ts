/**
 * @summary
 * Provides the Load Portfolio Overview Extras helpers.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import { LogError } from "@/lib/log/logger"

import { ApplicationContainer } from "@/presentation/composition/application.container"
import { BankAccountContainer } from "@/presentation/composition/bank-account.container"
import { BankContainer } from "@/presentation/composition/bank.container"
import { BenchmarkContainer } from "@/presentation/composition/benchmark.container"
import { CheckingAccountContainer } from "@/presentation/composition/checking-account.container"
import { FundContainer } from "@/presentation/composition/fund.container"
import { PortfolioContainer } from "@/presentation/composition/portfolio.container"
import { PositionContainer } from "@/presentation/composition/position.container"
import { WithdrawalContainer } from "@/presentation/composition/withdrawal.container"

import { BuildPortfolioBankAccountViews } from "@/presentation/mappers/portfolio-bank-account.mapper"

import { BuildPortfolioActivityRows } from "./build-portfolio-activity-rows.helper"

import type { CheckingAccountResponseDTO } from "@/services/checking-account/dto/checking-account-response.dto"
import type { PortfolioActivityRow } from "@/presentation/types/portfolio-activity-row.types"
import type { PortfolioBankAccountView } from "@/presentation/types/portfolio-bank-account.types"
import type { PortfolioHolding } from "@/services/portfolio/dto/portfolio-holding.dto"

// Data resolved by the portfolio detail loader beyond the
// daily snapshots and the add flow options.
export interface LoadedPortfolioOverviewExtras {
  // Holdings of the portfolio, resolved down to the
  // custodian bank of each fund.
  holdings: PortfolioHolding[]
  // Applications and withdrawals of the portfolio, newest
  // first, still unfiltered by the selected window.
  activity: PortfolioActivityRow[]
  // Bank accounts of the portfolio, resolved down to the
  // bank that hosts each one.
  bankAccounts: PortfolioBankAccountView[]
  // Daily balance snapshots of the portfolio bank accounts.
  balances: CheckingAccountResponseDTO[]
}

// Neutral extras rendered while the registries cannot be
// resolved.
const EMPTY_PORTFOLIO_OVERVIEW_EXTRAS: LoadedPortfolioOverviewExtras =
  {
    holdings: [],
    activity: [],
    bankAccounts: [],
    balances: [],
  }

/**
 * @summary
 * Resolves the holdings, the activity, the bank accounts and the
 * checking balances of the portfolio detail screen.
 *
 * @remarks
 * Lists the position weights of the portfolio and the fund, bank
 * and bank account registries in parallel, resolves the holdings
 * and the bank account views from them, and then lists the
 * applications, the withdrawals and the checking balances of the
 * resolved positions and accounts in parallel too. The activity
 * rows are built from the same holdings that drive the
 * distribution charts, so a fund name can never differ between
 * the ring and the table. A failure here degrades to the empty
 * extras, so a registry outage does not take the KPIs and the
 * performance charts down with it.
 *
 * @param portfolioId - The portfolio whose holdings and
 * movements are resolved.
 *
 * @returns The holdings, the activity, the bank accounts and
 *   the checking balances.
 */
export async function LoadPortfolioOverviewExtras(
  portfolioId: string
): Promise<LoadedPortfolioOverviewExtras> {
  try {
    const { buildHoldings: BUILD_HOLDINGS } =
      PortfolioContainer()
    const { listWeights: LIST_WEIGHTS } = PositionContainer()
    const { list: LIST_FUNDS } = FundContainer()
    const { list: LIST_BANKS } = BankContainer()
    const { list: LIST_BENCHMARKS } = BenchmarkContainer()
    const { list: LIST_BANK_ACCOUNTS } = BankAccountContainer()
    const { listAllApplications: LIST_APPLICATIONS } =
      ApplicationContainer()
    const { listAllWithdrawals: LIST_WITHDRAWALS } =
      WithdrawalContainer()
    const { listByBankAccounts: LIST_CHECKING_BY_ACCOUNTS } =
      CheckingAccountContainer()

    const [WEIGHTS, FUNDS, BANKS, BENCHMARKS, BANK_ACCOUNTS] =
      await Promise.all([
        LIST_WEIGHTS.execute({ portfolioIds: [portfolioId] }),
        LIST_FUNDS.execute({}),
        LIST_BANKS.execute({}),
        LIST_BENCHMARKS.execute({}),
        LIST_BANK_ACCOUNTS.execute({}),
      ])

    const HOLDINGS = BUILD_HOLDINGS(
      WEIGHTS,
      FUNDS,
      BANKS,
      BENCHMARKS
    )
    const BANK_ACCOUNT_VIEWS = BuildPortfolioBankAccountViews(
      BANK_ACCOUNTS,
      BANKS,
      portfolioId
    )

    const POSITION_IDS = HOLDINGS.map(
      (holding) => holding.positionId
    )
    const BANK_ACCOUNT_IDS = BANK_ACCOUNT_VIEWS.map(
      (account) => account.id
    )

    const [APPLICATIONS, WITHDRAWALS, BALANCES] =
      await Promise.all([
        LIST_APPLICATIONS.execute({ positionIds: POSITION_IDS }),
        LIST_WITHDRAWALS.execute({ positionIds: POSITION_IDS }),
        LIST_CHECKING_BY_ACCOUNTS.execute({
          bankAccountIds: BANK_ACCOUNT_IDS,
        }),
      ])

    return {
      holdings: HOLDINGS,
      activity: BuildPortfolioActivityRows(
        HOLDINGS,
        APPLICATIONS,
        WITHDRAWALS
      ),
      bankAccounts: BANK_ACCOUNT_VIEWS,
      balances: BALANCES,
    }
  } catch (cause) {
    LogError(
      "LoadPortfolioOverviewExtras",
      "failed to resolve the holdings, the activity, the bank accounts and the balances.",
      cause
    )
    return EMPTY_PORTFOLIO_OVERVIEW_EXTRAS
  }
}
