import { sql } from "drizzle-orm";
import { pgTable, text, varchar, decimal, date } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const sales = pgTable("sales", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  date: date("date").notNull(),
  region: varchar("region", { length: 50 }).notNull(),
  product: varchar("product", { length: 100 }).notNull(),
  revenue: decimal("revenue", { precision: 10, scale: 2 }).notNull(),
});

export const insertSaleSchema = createInsertSchema(sales).omit({
  id: true,
}).extend({
  date: z.string(),
  revenue: z.number().positive(),
});

export type InsertSale = z.infer<typeof insertSaleSchema>;
export type Sale = typeof sales.$inferSelect;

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
