/**
 * @summary
 * Provides the Load Portfolio Overview helpers.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import { RequireSessionUser } from "@/lib/auth/require-session"
import { IsOwnerOnlyAccess } from "@/presentation/policies/resource-access.policy"
import { LogError, LogWarn } from "@/lib/log/logger"
import { PortfolioContainer } from "@/presentation/composition/portfolio.container"

import { LoadPortfolioAddOptions } from "./load-portfolio-add-options.helper"
import { LoadPortfolioPickerOptions } from "./load-portfolio-picker-options.helper"
import { LoadPortfolioOverviewExtras } from "./load-portfolio-overview-extras.helper"
import { LoadPortfolioOwner } from "./load-portfolio-owner.helper"
import { LoadPortfolioNormRegistry } from "./load-portfolio-norm-registry.helper"

import type { PortfolioOverviewData } from "../types/portfolio-overview.types"

/**
 * @summary
 * Resolves the portfolio detail screen data.
 *
 * @remarks
 * Resolves the session through the shared auth helper, loads the
 * portfolio through the container and rejects when it belongs to
 * another user. The daily snapshots of the portfolio are listed
 * through the container too and the distinct UTC day keys are
 * derived from their dates. The add application and add
 * withdrawal option registries, the session portfolios offered
 * by the calculate and report dialogs, the holdings and the
 * activity are all loaded in parallel. A failure of the
 * registers degrades to the empty extras, so the summary and the
 * performance charts stay visible while the distributions and
 * the activity table explain the missing records through their
 * own empty copy. Returns null when there is no session, the
 * portfolio is missing, or the portfolio is not owned by the
 * session user. The owner of the portfolio joins the same
 * parallel batch, read by the id the portfolio carries, and
 * degrades to a null byline rather than failing the screen.
 *
 * @param portfolioId - The portfolio id to resolve.
 *
 * @returns The overview data, or `null`.
 *
 * @example
 * const DATA = await LoadPortfolioOverview("portfolio-1");
 */
export async function LoadPortfolioOverview(
  portfolioId: string
): Promise<PortfolioOverviewData | null> {
  try {
    const USER = await RequireSessionUser()

    if (!USER) return null

    const {
      get: GET_PORTFOLIO,
      listPerformances: LIST_PERFORMANCES,
    } = PortfolioContainer()

    const PORTFOLIO = await GET_PORTFOLIO.execute({
      portfolioId,
    })

    if (!IsOwnerOnlyAccess(PORTFOLIO.userId, USER.id)) {
      LogWarn(
        "LoadPortfolioOverview",
        `portfolio ${portfolioId} does not belong to the session user.`
      )
      return null
    }

    const PERFORMANCES = await LIST_PERFORMANCES.execute({
      portfolioId,
    })

    const AVAILABLE_DATES = [
      ...new Set(
        PERFORMANCES.map((performance) =>
          performance.date.slice(0, 10)
        )
      ),
    ].sort()

    const [
      [APPLICATION_OPTIONS, WITHDRAWAL_OPTIONS],
      PICKER_OPTIONS,
      EXTRAS,
      OWNER,
      NORM_REGISTRY,
    ] = await Promise.all([
      LoadPortfolioAddOptions(portfolioId),
      LoadPortfolioPickerOptions(),
      LoadPortfolioOverviewExtras(portfolioId),
      LoadPortfolioOwner(PORTFOLIO.userId),
      LoadPortfolioNormRegistry([portfolioId]),
    ])

    return {
      portfolioId,
      performances: PERFORMANCES,
      availableDates: AVAILABLE_DATES,
      holdings: EXTRAS.holdings,
      activity: EXTRAS.activity,
      bankAccounts: EXTRAS.bankAccounts,
      balances: EXTRAS.balances,
      applicationOptions: APPLICATION_OPTIONS,
      withdrawalOptions: WITHDRAWAL_OPTIONS,
      portfolios: PICKER_OPTIONS,
      owner: OWNER,
      normAllocations:
        NORM_REGISTRY?.allocations[portfolioId] ?? [],
    }
  } catch (cause) {
    LogError(
      "LoadPortfolioOverview",
      "failed to resolve the portfolio overview.",
      cause
    )
    return null
  }
}
