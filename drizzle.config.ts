/**
 * @summary
 * Configures Drizzle.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import "dotenv/config"
import { defineConfig } from "drizzle-kit"

// Use a dummy URL during build when DATABASE_URL is not set,
// for example on Vercel. Drizzle Kit validates the URL format;
// the database connection happens at runtime.
const databaseUrl =
  process.env.DATABASE_URL ??
  "postgresql://dummy:dummy@localhost:5432/dummy"

export default defineConfig({
  out: "./drizzle",
  schema: "./database/schemas/index.ts",
  dialect: "postgresql",
  dbCredentials: {
    url: databaseUrl,
  },
})
