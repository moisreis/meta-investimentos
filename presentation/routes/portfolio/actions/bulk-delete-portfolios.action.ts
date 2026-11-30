/**
 * @summary
 * Handles the Bulk Delete Portfolios server action.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

"use server"

import { RequireSessionUser } from "@/lib/auth/require-session"
import { PortfolioContainer } from "@/presentation/composition/portfolio.container"
import { ActionAudited } from "@/presentation/parts/audit/shared-log-action.helper"
import {
  ActionFailure,
  RejectInput,
  ToActionFailure,
  type ActionResult,
} from "@/presentation/presenters/action-result.presenter"

import { BULK_DELETE_PORTFOLIOS_SCHEMA } from "../validations/portfolio-actions.validation"

/**
 * @summary
 * Deletes multiple portfolios visible to the signed-in actor.
 *
 * @remarks
 * Resolves the session first, then validates the payload with
 * **Zod**, including a non-empty cap on the selection, and only
 * then runs the bulk delete use case with the actor taken from
 * the session, never from the payload. A manager may delete any
 * row; other users have foreign rows skipped by the use case.
 *
 * @param input - The untrusted portfolio ids payload.
 *
 * @returns Nothing on success, or a failure result.
 *
 * @example
 * const RESULT = await bulkDeletePortfoliosAction({
 *   portfolioIds: ["portfolio-1", "portfolio-2"],
 * });
 */
export async function bulkDeletePortfoliosAction(
  input: unknown
): Promise<ActionResult<undefined>> {
  const USER = await RequireSessionUser()

  if (!USER) {
    return ActionFailure("Faça login para continuar.")
  }

  const PARSED = BULK_DELETE_PORTFOLIOS_SCHEMA.safeParse(input)

  if (!PARSED.success) {
    return RejectInput(PARSED.error)
  }

  try {
    const { bulkDelete: BULK_DELETE_PORTFOLIOS } =
      PortfolioContainer()

    await BULK_DELETE_PORTFOLIOS.execute({
      ...PARSED.data,
      userId: USER.id,
      role: USER.role,
    })

    return ActionAudited(undefined, {
      userId: USER.id,
      action: "DELETED",
      entity: "Portfolio",
      entityId: PARSED.data.portfolioIds[0] ?? "",
      changes: {
        ids: PARSED.data.portfolioIds,
        count: PARSED.data.portfolioIds.length,
      },
    })
  } catch (cause) {
    return ToActionFailure(
      cause,
      "Não foi possível excluir as carteiras."
    )
  }
}
