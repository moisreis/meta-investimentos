/**
 * @summary
 * Defines the Portfolio Performance database schema.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import {
  index,
  numeric,
  pgSchema,
  timestamp,
  uniqueIndex,
  uuid,
} from "drizzle-orm/pg-core"
import { portfolio } from "@db-schemas/portfolio.schema"

// Stores the daily performance snapshot of a portfolio.
// Holds quotas, returns, and spread metrics for the day.
export const portfolioPerformance = pgSchema(
  "performance"
).table(
  "portfolio_performance",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    portfolioId: uuid("portfolio_id")
      .notNull()
      .references(() => portfolio.id, { onDelete: "cascade" }),
    date: timestamp("date", { withTimezone: true }).notNull(),
    quotasHeld: numeric("quotas_held", {
      precision: 18,
      scale: 6,
    }).notNull(),
    patrimony: numeric("patrimony", {
      precision: 18,
      scale: 6,
    }).notNull(),
    applicationTotal: numeric("application_total", {
      precision: 18,
      scale: 6,
    }).notNull(),
    redemptionTotal: numeric("redemption_total", {
      precision: 18,
      scale: 6,
    }).notNull(),
    cashFlowNet: numeric("cash_flow_net", {
      precision: 18,
      scale: 6,
    }).notNull(),
    earnings: numeric("earnings", {
      precision: 18,
      scale: 6,
    }).notNull(),
    returnDaily: numeric("return_daily").notNull(),
    returnMonthly: numeric("return_monthly"),
    returnYearly: numeric("return_yearly"),
    returnLast12m: numeric("return_last_12m"),
    target: numeric("target"),
    cumulativeTarget: numeric("cumulative_target"),
    inflationSpread: numeric("inflation_spread"),
    riskFreeSpread: numeric("risk_free_spread"),
    marketSpread: numeric("market_spread"),
    createdAt: timestamp("created_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
  },
  (table) => [
    // Enforces that a portfolio holds one performance record
    // per date.
    uniqueIndex("portfolio_performance_portfolio_date_uidx").on(
      table.portfolioId,
      table.date
    ),

    // Speeds up lookups of performance records by the full key.
    index("portfolio_performance_portfolio_date_idx").on(
      table.portfolioId,
      table.date
    ),
  ]
)
