/**
 * @summary
 * Defines the shared state of a reverse confirmation dialog.
 *
 * @remarks
 * Routes own the row action that produces this state and pass it
 * to the shared dialog, so the dialog never imports a route.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import type { EntityReverseToastStatus } from "@/presentation/parts/toasts/entity-reverse-toast"

export interface ReverseDialogState {
  reverseOpen: boolean
  reversePending: boolean
  reverseStatus: EntityReverseToastStatus
  reverseError: string | null
  setReverseOpen: (open: boolean) => void
  handleConfirmReverse: () => Promise<void>
}
