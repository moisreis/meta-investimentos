/**
 * @summary
 * Renders the Edit UI component.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

"use client"

import { FieldGroup } from "@/presentation/ui/field"
import { Input } from "@/presentation/ui/input"

import { SharedFormField } from "@/presentation/parts/components/shared-form-field"
import { useEntityFormStatus } from "@/presentation/parts/hooks/use-entity-form-status.hook"
import { SharedFormWrapper } from "@/presentation/parts/components/shared-form-wrapper"
import { SharedSubmitButton } from "@/presentation/parts/components/shared-submit-button"
import type { EntityFormStatus } from "@/presentation/parts/hooks/use-entity-form.hook"
import { useBankEditForm } from "../hooks/use-bank-edit-form.hook"

import { BANK_FORM } from "@/presentation/routes/bank/settings/labels.settings"

import type { BankRow } from "@/presentation/types/bank-row.types"

export interface EditBankFormProps {
  bank: BankRow
  onStatusChange?: (
    status: EntityFormStatus,
    error: string | null
  ) => void
}

/**
 * @summary
 * Renders the edit bank form.
 *
 * @remarks
 * Seeds the fields from the provided bank. Validates fields with
 * **Zod** and shows human-readable error messages. Submits the
 * bank to the update server action. Shows loading state while
 * submitting and reports the submit status through
 * `onStatusChange` so the parent dialog can react to the
 * outcome.
 *
 * @param props - Props of the edit bank form.
 *
 * @returns The edit bank form.
 */
function EditBankForm({
  bank,
  onStatusChange,
}: EditBankFormProps) {
  const {
    code,
    updateCode,
    name,
    updateName,
    error,
    pending,
    status,
    fieldErrors,
    handleSubmit,
  } = useBankEditForm(bank)

  useEntityFormStatus({ status, error, onStatusChange })

  return (
    <SharedFormWrapper onSubmit={handleSubmit}>
      <FieldGroup>
        <SharedFormField
          label={BANK_FORM.LABEL_CODE}
          error={fieldErrors.code}
          htmlFor="code"
        >
          <Input
            id="code"
            type="text"
            name="code"
            autoComplete="off"
            placeholder={BANK_FORM.PLACEHOLDER_CODE}
            required
            value={code}
            onChange={(e) => updateCode(e.target.value)}
            disabled={pending}
            aria-invalid={fieldErrors.code ? "true" : undefined}
          />
        </SharedFormField>
        <SharedFormField
          label={BANK_FORM.LABEL_NAME}
          error={fieldErrors.name}
          htmlFor="name"
        >
          <Input
            id="name"
            type="text"
            name="name"
            autoComplete="off"
            placeholder={BANK_FORM.PLACEHOLDER_NAME}
            required
            value={name}
            onChange={(e) => updateName(e.target.value)}
            disabled={pending}
            aria-invalid={fieldErrors.name ? "true" : undefined}
          />
        </SharedFormField>
      </FieldGroup>

      <SharedSubmitButton
        pending={pending}
        label={BANK_FORM.EDIT_BUTTON}
        pendingLabel={BANK_FORM.EDIT_PENDING_BUTTON}
      />
    </SharedFormWrapper>
  )
}

export { EditBankForm }
