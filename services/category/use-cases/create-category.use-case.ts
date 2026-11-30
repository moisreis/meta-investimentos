/**
 * @summary
 * Executes the Create Category use case.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import { Category } from "@domain/category/entities/category.entity"
import { ICategory } from "@domain/category/interfaces/category.interface"
import type { CategoryResponseDTO } from "../dto/category-response.dto"
import {
  toCreateCategoryProps,
  toResponseDTO,
} from "../mappers/category.mapper"

export interface CreateCategoryInput {
  name: string
}

/**
 * @summary
 * Creates a new `Category` and persists it.
 *
 * @remarks
 * Builds entity props through the create mapper and saves the
 * category with the category repository.
 *
 * @example
 * const CATEGORY = await CREATE_CATEGORY_USE_CASE.execute({
 *   name: "Renda Fixa",
 * });
 */
export class CreateCategoryUseCase {
  constructor(private categoryRepository: ICategory) {}

  /**
   * @summary
   * Creates and persists a new category.
   *
   * @remarks
   * Builds entity props through the create mapper and saves the
   * category with the category repository.
   *
   * @param input - The category creation payload.
   *
   * @returns The persisted category.
   *
   * @example
   * const CATEGORY = await CREATE_CATEGORY_USE_CASE.execute({
   *   name: "Renda Fixa",
   * });
   */
  async execute(
    input: CreateCategoryInput
  ): Promise<CategoryResponseDTO> {
    const PROPS = toCreateCategoryProps(input)
    const CATEGORY = Category.create(PROPS)
    const SAVED = await this.categoryRepository.save(CATEGORY)
    return toResponseDTO(SAVED)
  }
}
