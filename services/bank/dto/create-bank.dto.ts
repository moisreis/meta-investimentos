/**
 * @summary
 * Defines the payload for creating a `Bank`.
 *
 * @remarks
 * The bank code is a unique institutional identifier.
 *
 * @example
 * const DTO: CreateBankDTO = {
 *   code: "001",
 *   name: "Banco do Brasil",
 * };
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */
export interface CreateBankDTO {
  code: string
  name: string
}
