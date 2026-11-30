/**
 * @summary
 * Renders the Page UI component.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import type { Metadata } from "next"

import { LoadPortfolioPerformancePageProps } from "@/presentation/routes/portfolio-performance/helpers/load-portfolio-performance-page-props.helper"
import { PortfolioPerformanceList } from "@/presentation/routes/portfolio-performance/pages/list"

export const metadata: Metadata = {
  title: "Desempenho",
}

/**
 * @summary
 * Route page of the portfolio performance list screen.
 *
 * @remarks
 * Loads the props of the screen on the server, so the first
 * paint already carries the data, and hands them to the route
 * page that composes the screen. The page itself only decides
 * the title and the entry point, so the same route page can be
 * rendered from anywhere.
 *
 * @returns The route page of the screen.
 */
export default async function PortfolioPerformanceRoutePage() {
  const PROPS = await LoadPortfolioPerformancePageProps()

  return <PortfolioPerformanceList {...PROPS} />
}
