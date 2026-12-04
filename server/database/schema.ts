import { bigserial, index, pgTable, timestamp, varchar } from "drizzle-orm/pg-core";

export const analyticsVisits = pgTable(
  "analytics_visits",
  {
    id: bigserial("id", { mode: "number" }).primaryKey(),
    path: varchar("path", { length: 512 }).notNull(),
    referrer: varchar("referrer", { length: 512 }),
    device: varchar("device", { length: 16 }).notNull().default("desktop"),
    browser: varchar("browser", { length: 32 }),
    visitorHash: varchar("visitor_hash", { length: 64 }).notNull(),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [
    index("analytics_visits_created_at_idx").on(table.createdAt),
    index("analytics_visits_path_idx").on(table.path),
    index("analytics_visits_visitor_idx").on(table.visitorHash),
  ],
);
