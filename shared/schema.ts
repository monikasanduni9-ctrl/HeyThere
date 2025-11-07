import { sql } from "drizzle-orm";
import { pgTable, text, varchar, timestamp, boolean } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const bugs = pgTable("bugs", {
  id: varchar("id").primaryKey(),
  title: text("title").notNull(),
  description: text("description").notNull().default(''),
  status: text("status").notNull().default('open'),
  responsiblePerson: text("responsible_person").notNull().default(''),
  date: timestamp("date").notNull().defaultNow(),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const insertBugSchema = createInsertSchema(bugs).omit({
  id: true,
  createdAt: true,
}).extend({
  title: z.string().min(1, "Title is required"),
  description: z.string().default(''),
  status: z.string().default('open'),
  responsiblePerson: z.string().default(''),
  date: z.coerce.date().optional(),
});

export type InsertBug = z.infer<typeof insertBugSchema>;
export type Bug = typeof bugs.$inferSelect;

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;
