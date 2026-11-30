/**
 * @summary
 * Formats the dynamic labels of the feedback surfaces.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

// Formats the label of the address that was not found.
export function FormatRequestedPath(path: string): string {
  return `Endereço pedido: ${path}`
}

// Formats the reference a support call would quote, shown
// under the sentence of a failed screen.
export function FormatErrorReference(
  digest: string | undefined
): string {
  return digest
    ? `Código do erro: ${digest}`
    : "Código do erro: não informado"
}
