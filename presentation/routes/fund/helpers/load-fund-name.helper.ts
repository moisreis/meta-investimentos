/**
 * @summary
 * Provides the Load Fund Name helpers.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import { RequireSessionUser } from "@/lib/auth/require-session"
import { FundContainer } from "@/presentation/composition/fund.container"

/**
 * @summary
 * Resolves the display name of a fund by its id.
 *
 * @remarks
 * Resolves the session user through the shared auth helper and
 * fetches the fund through the container, so the name reads as
 * the registry label the screen shows. Returns null when there
 * is no session or the fund cannot be found.
 *
 * @param fundId - The fund id to resolve.
 *
 * @returns The fund name or `null`.
 *
 * @example
 * const NAME = await LoadFundName("fund-1");
 */
export async function LoadFundName(
  fundId: string
): Promise<string | null> {
  try {
    const USER = await RequireSessionUser()

    if (!USER) return null

    const { get: GET_FUND } = FundContainer()
    const FUND = await GET_FUND.execute({ fundId })

    return FUND.name ?? null
  } catch {
    return null
  }
}
