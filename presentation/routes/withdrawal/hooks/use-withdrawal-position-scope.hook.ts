/**
 * @summary
 * Provides the Use Withdrawal Position Scope hook.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

"use client"

import type { PositionAddOption } from "../types/withdrawal-add.types"

interface UseWithdrawalPositionScopeOptions {
  // Every position the user could withdraw from.
  positions: PositionAddOption[]
  // The portfolio the withdrawal is drawn against.
  portfolioId: string
  // The position currently chosen.
  positionId: string
}

/**
 * @summary
 * Narrows the withdrawal position picker to the selected
 * portfolio.
 *
 * @remarks
 * A withdrawal can only target a position of the selected
 * portfolio, so the picker offers nothing else. With no
 * portfolio chosen the list stays empty, which the empty copy
 * explains instead of leaving the user guessing.
 *
 * The date field validates against the quota of a specific fund,
 * and only the selected position says which fund that is.
 * Resolving it here means the form reads `fundId` off one call
 * rather than reaching into the position list itself.
 *
 * @param options - The position list and the two selections.
 *
 * @returns The narrowed position list and the selected fund id.
 */
function useWithdrawalPositionScope({
  positions,
  portfolioId,
  positionId,
}: UseWithdrawalPositionScopeOptions) {
  const portfolioPositions = positions.filter(
    (position) => position.portfolioId === portfolioId
  )

  const fundId = portfolioPositions.find(
    (position) => position.id === positionId
  )?.fundId

  return { portfolioPositions, fundId }
}

export { useWithdrawalPositionScope }
