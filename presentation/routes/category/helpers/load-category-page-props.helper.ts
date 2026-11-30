/**
 * @summary
 * Provides the Load Category Page Props helpers.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import { LoadCategories } from "../helpers/load-categories.helper"
import { BuildCategoryRowSummaries } from "../helpers/build-category-row-summaries.helper"
import type { CategoryListProps } from "../pages/list"
import { CategoryContainer } from "@/presentation/composition/category.container"

/**
 * @summary
 * Resolves the props for the category list page.
 *
 * @remarks
 * Loads the session categories and their row summaries.
 *
 * @returns The category list props, or empty props when
 * there is no active session.
 *
 * @example
 * const PROPS = await LoadCategoryPageProps();
 */
export async function LoadCategoryPageProps(): Promise<CategoryListProps> {
  const LOADED = await LoadCategories()

  if (LOADED) {
    const CATEGORIES = LOADED
    const CATEGORY_IDS = CATEGORIES.map(
      (category) => category.id
    )
    const { listRowSummaries: LIST_ROW_SUMMARIES } =
      CategoryContainer()
    const ROW_SUMMARIES = await LIST_ROW_SUMMARIES.execute({
      categoryIds: CATEGORY_IDS,
    })

    return {
      data: CATEGORIES,
      summaries: BuildCategoryRowSummaries(
        CATEGORIES,
        ROW_SUMMARIES
      ),
    }
  }

  return { data: null, summaries: null }
}
