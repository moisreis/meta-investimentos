/**
 * @summary
 * Defines the payload for creating a `Category`.
 *
 * @remarks
 * The name must be unique.
 *
 * @example
 * const DTO: CreateCategoryDTO = {
 *   name: "Renda Fixa",
 * };
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */
export interface CreateCategoryDTO {
  name: string
}
