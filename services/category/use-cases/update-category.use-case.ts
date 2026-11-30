/**
 * @summary
 * Executes the Update Category use case.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import { ICategory } from "@domain/category/interfaces/category.interface"
import { NotFoundError } from "@errors/not-found.error"
import { EntityId } from "@/value-objects"
import type { CategoryResponseDTO } from "../dto/category-response.dto"
import { toResponseDTO } from "../mappers/category.mapper"

export interface UpdateCategoryInput {
  categoryId: string
  name: string
}

/**
 * @summary
 * Updates an existing `Category`.
 *
 * @remarks
 * Fetches the category, applies `rename` with the new name, and
 * persists the updated entity.
 *
 * @example
 * const CATEGORY = await UPDATE_CATEGORY_USE_CASE.execute({
 *   categoryId: "category-1",
 *   name: "Renda Variável",
 * });
 */
export class UpdateCategoryUseCase {
  constructor(private categoryRepository: ICategory) {}

  /**
   * @summary
   * Updates and persists a category.
   *
   * @remarks
   * Fetches the category, applies `rename` with the new name, and
   * persists the updated entity.
   *
   * @param input - Payload with the target category id
   *                and the new name.
   *
   * @returns The updated category.
   *
   * @example
   * const CATEGORY = await UPDATE_CATEGORY_USE_CASE.execute({
   *   categoryId: "category-1",
   *   name: "Renda Variável",
   * });
   */
  async execute(
    input: UpdateCategoryInput
  ): Promise<CategoryResponseDTO> {
    const ID = EntityId.create(input.categoryId)
    const CATEGORY = await this.categoryRepository.findById(ID)
    if (!CATEGORY) {
      throw new NotFoundError("`Category` not found.")
    }
    const UPDATED = CATEGORY.rename(input.name)
    const SAVED = await this.categoryRepository.save(UPDATED)
    return toResponseDTO(SAVED)
  }
}
