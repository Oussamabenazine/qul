import { pgTable, serial, text, boolean, timestamp, index } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const practiceSessionsTable = pgTable("practice_sessions", {
  sessionId: text("session_id").primaryKey(),
  lessonCompleted: boolean("lesson_completed").notNull().default(false),
  lessonCompletedAt: timestamp("lesson_completed_at", { withTimezone: true }),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
});

export const practiceAttemptsTable = pgTable(
  "practice_attempts",
  {
    id: serial("id").primaryKey(),
    sessionId: text("session_id")
      .notNull()
      .references(() => practiceSessionsTable.sessionId, { onDelete: "cascade" }),
    drillType: text("drill_type").notNull(),
    itemKey: text("item_key").notNull(),
    arabicText: text("arabic_text").notNull(),
    rating: text("rating").notNull(),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [index("practice_attempts_session_idx").on(table.sessionId)],
);

export const insertPracticeAttemptSchema = createInsertSchema(practiceAttemptsTable).omit({
  id: true,
  createdAt: true,
});

export type PracticeSession = typeof practiceSessionsTable.$inferSelect;
export type PracticeAttemptRow = typeof practiceAttemptsTable.$inferSelect;
export type InsertPracticeAttempt = z.infer<typeof insertPracticeAttemptSchema>;
