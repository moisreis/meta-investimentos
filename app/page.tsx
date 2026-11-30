/**
 * @summary
 * Renders the Page UI component.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import { redirect } from "next/navigation"

/**
 * @summary
 * Redirects the root page to the portfolio list.
 *
 * @remarks
 * The application landing is the portfolio list.
 *
 * @returns A redirect to /portfolio.
 */
export default function RootPage() {
  redirect("/portfolio")
}
