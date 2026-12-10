import { pgTable, text, timestamp, uuid, boolean, varchar } from "drizzle-orm/pg-core";

/**
 * Business inquiries captured by the request-a-project form.
 * This is the real backend for lead generation — submissions are persisted,
 * never faked, and viewable by the owner through the token-gated lead inbox.
 */
export const inquiries = pgTable("inquiries", {
  id: uuid("id").defaultRandom().primaryKey(),
  name: varchar("name", { length: 120 }).notNull(),
  email: varchar("email", { length: 180 }).notNull(),
  company: varchar("company", { length: 160 }),
  phone: varchar("phone", { length: 48 }),
  service: varchar("service", { length: 120 }).notNull(),
  budget: varchar("budget", { length: 80 }),
  timeline: varchar("timeline", { length: 80 }),
  message: text("message").notNull(),
  consent: boolean("consent").notNull().default(false),
  /** Route the inquiry was submitted from, plus any contextual project/service. */
  source: varchar("source", { length: 200 }),
  context: varchar("context", { length: 200 }),
  status: varchar("status", { length: 32 }).notNull().default("new"),
  note: text("note"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export type Inquiry = typeof inquiries.$inferSelect;
export type NewInquiry = typeof inquiries.$inferInsert;
