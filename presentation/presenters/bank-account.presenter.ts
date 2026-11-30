/**
 * @summary
 * Presents bank account labels for the UI.
 *
 * @remarks
 * The bank account and checking account screens render the same
 * agency and account number label. Keeping the two formats here
 * means a correction cannot reach one datatable and miss the
 * other.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

/**
 * @summary
 * Formats a bank agency and account number as a label.
 *
 * @param agency - The bank agency.
 * @param accountNumber - The bank account number.
 *
 * @returns The formatted account label.
 */
export function FormatBankAccountLabel(
  agency: string,
  accountNumber: string
): string {
  return `Ag. ${agency} · Conta ${accountNumber}`
}

/**
 * @summary
 * Formats a bank account label with its bank name.
 *
 * @param bankName - The bank name.
 * @param agency - The bank agency.
 * @param accountNumber - The bank account number.
 *
 * @returns The full formatted account label.
 */
export function FormatBankAccountFullLabel(
  bankName: string,
  agency: string,
  accountNumber: string
): string {
  return `${bankName} · ${FormatBankAccountLabel(agency, accountNumber)}`
}
