/**
 * @summary
 * Defines the Quota database schema.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import { sql } from "drizzle-orm"
import {
  check,
  index,
  numeric,
  pgSchema,
  timestamp,
  uniqueIndex,
  uuid,
} from "drizzle-orm/pg-core"
import { fund } from "@db-schemas/fund.schema"

// Stores the daily quota price of a fund.
// Holds one price per fund and date.
export const quota = pgSchema("fund").table(
  "quota",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    fundId: uuid("fund_id")
      .notNull()
      .references(() => fund.id),
    date: timestamp("date", { withTimezone: true }).notNull(),
    price: numeric("price", {
      precision: 18,
      scale: 9,
    }).notNull(),
    createdAt: timestamp("created_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
  },
  (table) => [
    // Enforces that the quota price is non-negative.
    check("quota_price_nonneg", sql`${table.price} >= 0`),

    // Enforces that a fund holds a single quota price per date.
    uniqueIndex("quota_fund_date_uidx").on(
      table.fundId,
      table.date
    ),

    // Speeds up lookups of quota records by their full key.
    index("quota_fund_date_idx").on(table.fundId, table.date),
  ]
)
