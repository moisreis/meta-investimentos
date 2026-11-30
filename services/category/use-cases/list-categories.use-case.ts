/**
 * @summary
 * Executes the List Categories use case.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import { ICategory } from "@domain/category/interfaces/category.interface"
import type { CategoryResponseDTO } from "../dto/category-response.dto"
import { toResponseDTO } from "../mappers/category.mapper"

export interface ListCategoriesInput {
  limit?: number
  offset?: number
}

/**
 * @summary
 * Lists all registered `Category` entries.
 *
 * @remarks
 * Supports optional pagination through limit and offset.
 *
 * @example
 * const CATEGORIES = await LIST_CATEGORIES_USE_CASE.execute({});
 */
export class ListCategoriesUseCase {
  constructor(private categoryRepository: ICategory) {}

  /**
   * @summary
   * Fetches all categories, optionally paginated.
   *
   * @remarks
   * Supports optional pagination through limit and offset.
   *
   * @param input - Pagination options.
   *
   * @returns The matching categories.
   *
   * @example
   * const CATEGORIES = await LIST_CATEGORIES_USE_CASE
   *   .execute();
   */
  async execute(
    input: ListCategoriesInput
  ): Promise<CategoryResponseDTO[]> {
    const CATEGORIES = await this.categoryRepository.findAll({
      limit: input.limit,
      offset: input.offset,
    })
    return CATEGORIES.map(toResponseDTO)
  }
}
