/**
 * @summary
 * Configures the Next.js build and runtime for the application.
 *
 * @remarks
 * Keeps the PDF renderer external to the Node bundle and traces
 * the static assets loaded by the statement PDF route.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import type { NextConfig } from "next"

// Stores the application configuration.
const nextConfig: NextConfig = {
  devIndicators: false,
  // Keeps the PDF engine un-bundled on the Node runtime.
  serverExternalPackages: ["@react-pdf/renderer"],
  // Ships the report assets with the PDF route: the fonts are
  // registered by string path and are not traced automatically.
  outputFileTracingIncludes: {
    "/api/statement-pdf": [
      "./public/fonts/**/*",
      "./public/logo.svg",
      "./public/flat-8.png",
    ],
  },
}

/**
 * @summary
 * Exports the application configuration consumed by Next.js.
 */
export default nextConfig
