/**
 * @summary
 * Handles the Delete Bank Account server action.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

"use server"

import { RequireSessionUser } from "@/lib/auth/require-session"
import { BankAccountContainer } from "@/presentation/composition/bank-account.container"
import { ActionAudited } from "@/presentation/parts/audit/shared-log-action.helper"
import { AssertBankAccountAccess } from "@/presentation/policies/resource-access.policy"
import {
  ActionFailure,
  RejectInput,
  ToActionFailure,
  type ActionResult,
} from "@/presentation/presenters/action-result.presenter"

import { DELETE_BANK_ACCOUNT_SCHEMA } from "../validations/bank-account-actions.validation"

/**
 * @summary
 * Deletes a bank account.
 *
 * @remarks
 * Resolves the session first, then validates the payload with
 * **Zod**, and only then runs the delete use case. The acting
 * user is derived from the session, never from the payload.
 * Returns a human-readable error when anything fails.
 *
 * @param input - The untrusted bank account id payload.
 *
 * @returns Nothing on success, or a failure result.
 *
 * @example
 * const RESULT = await deleteBankAccountAction({
 *   bankAccountId: "bank-account-1",
 * });
 */
export async function deleteBankAccountAction(
  input: unknown
): Promise<ActionResult<undefined>> {
  const USER = await RequireSessionUser()

  if (!USER) {
    return ActionFailure("Faça login para continuar.")
  }

  const PARSED = DELETE_BANK_ACCOUNT_SCHEMA.safeParse(input)

  if (!PARSED.success) {
    return RejectInput(PARSED.error)
  }

  try {
    await AssertBankAccountAccess(
      USER,
      PARSED.data.bankAccountId
    )

    const { remove: REMOVE_BANK_ACCOUNT } =
      BankAccountContainer()

    await REMOVE_BANK_ACCOUNT.execute(PARSED.data)

    return ActionAudited(undefined, {
      userId: USER.id,
      action: "DELETED",
      entity: "BankAccount",
      entityId: PARSED.data.bankAccountId,
    })
  } catch (cause) {
    return ToActionFailure(
      cause,
      "Não foi possível excluir a conta."
    )
  }
}
