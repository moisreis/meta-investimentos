"use server"

import { RequireSessionUser } from "@/lib/auth/require-session"
import { PositionContainer } from "@/presentation/composition/position.container"
import { ActionAudited } from "@/presentation/parts/audit/shared-log-action.helper"
import { AssertPositionAccess } from "@/presentation/parts/authz/shared-resource-access.helper"
import {
  ActionFailure,
  RejectInput,
  ToActionFailure,
  type ActionResult,
} from "@/presentation/presenters/action-result.presenter"

import { DELETE_POSITION_SCHEMA } from "../validations/position-actions.validation"

/**
 * @summary
 * Deletes a position.
 *
 * @remarks
 * Resolves the session first, then validates the payload
 * with **Zod**, and only then runs the delete use case. The
 * acting user is derived from the session, never from the
 * payload. Returns a human-readable error when anything
 * fails.
 *
 * @explanation
 * Use as the submit target of the single-row delete
 * flow of the position datatable.
 *
 * @param input - The untrusted position id payload.
 *
 * @returns Nothing on success, or a failure result.
 *
 * @example
 * const RESULT = await deletePositionAction({
 *   positionId: "position-1",
 * });
 *
 * @author Moisés Reis
 *
 * @date 2026-09-27
 */
export async function deletePositionAction(
  input: unknown
): Promise<ActionResult<undefined>> {
  const USER = await RequireSessionUser()

  if (!USER) {
    return ActionFailure("Faça login para continuar.")
  }

  const PARSED = DELETE_POSITION_SCHEMA.safeParse(input)

  if (!PARSED.success) {
    return RejectInput(PARSED.error)
  }

  try {
    await AssertPositionAccess(USER, PARSED.data.positionId)

    const { delete: DELETE_POSITION } = PositionContainer()

    await DELETE_POSITION.execute(PARSED.data)

    return ActionAudited(undefined, {
      userId: USER.id,
      action: "DELETED",
      entity: "Position",
      entityId: PARSED.data.positionId,
    })
  } catch (cause) {
    return ToActionFailure(
      cause,
      "Não foi possível excluir a posição."
    )
  }
}
