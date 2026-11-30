/**
 * @summary
 * Defines the Transaction Allocation database schema.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import { sql } from "drizzle-orm"
import {
  check,
  index,
  integer,
  numeric,
  pgSchema,
  timestamp,
  uniqueIndex,
  uuid,
} from "drizzle-orm/pg-core"
import { application } from "@db-schemas/application.schema"
import { withdrawal } from "@db-schemas/withdrawal.schema"

// Stores the quota consumption of withdrawals.
// Tracks the quotas taken from each application.
export const transactionAllocation = pgSchema("portfolio").table(
  "transaction_allocation",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    applicationId: uuid("application_id")
      .notNull()
      .references(() => application.id),
    withdrawId: uuid("withdraw_id")
      .notNull()
      .references(() => withdrawal.id),
    quotasConsumed: numeric("quotas_consumed", {
      precision: 18,
      scale: 6,
    }).notNull(),
    version: integer("version").default(0).notNull(),
    createdAt: timestamp("created_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
  },
  (table) => [
    // Enforces that the consumed quotas are non-negative.
    check(
      "transaction_allocation_quotas_consumed_nonneg",
      sql`${table.quotasConsumed} >= 0`
    ),

    // Enforces that an application/withdrawal pair is allocated
    // at most once.
    uniqueIndex(
      "transaction_allocation_application_withdraw_uidx"
    ).on(table.applicationId, table.withdrawId),

    // Speeds up lookups of allocations by their application.
    index("transaction_allocation_application_id_idx").on(
      table.applicationId
    ),

    // Speeds up lookups of allocations by their withdrawal.
    index("transaction_allocation_withdraw_id_idx").on(
      table.withdrawId
    ),
  ]
)
