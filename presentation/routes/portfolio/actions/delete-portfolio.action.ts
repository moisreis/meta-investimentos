/**
 * @summary
 * Handles the Delete Portfolio server action.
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

import { DELETE_PORTFOLIO_SCHEMA } from "../validations/portfolio-actions.validation"

/**
 * @summary
 * Deletes a portfolio visible to the signed-in actor.
 *
 * @remarks
 * Resolves the session first, then validates the payload with
 * **Zod**, and only then runs the delete use case with the actor
 * taken from the session, never from the payload. A manager may
 * delete any portfolio; otherwise ownership is enforced by the
 * use case, so another user's portfolio is reported as missing.
 *
 * @param input - The untrusted portfolio id payload.
 *
 * @returns Nothing on success, or a failure result.
 *
 * @example
 * const RESULT = await deletePortfolioAction({
 *   portfolioId: "portfolio-1",
 * });
 */
export async function deletePortfolioAction(
  input: unknown
): Promise<ActionResult<undefined>> {
  const USER = await RequireSessionUser()

  if (!USER) {
    return ActionFailure("Faça login para continuar.")
  }

  const PARSED = DELETE_PORTFOLIO_SCHEMA.safeParse(input)

  if (!PARSED.success) {
    return RejectInput(PARSED.error)
  }

  try {
    const { remove: REMOVE_PORTFOLIO } = PortfolioContainer()

    await REMOVE_PORTFOLIO.execute({
      ...PARSED.data,
      userId: USER.id,
      role: USER.role,
    })

    return ActionAudited(undefined, {
      userId: USER.id,
      action: "DELETED",
      entity: "Portfolio",
      entityId: PARSED.data.portfolioId,
    })
  } catch (cause) {
    return ToActionFailure(
      cause,
      "Não foi possível excluir a carteira."
    )
  }
}
