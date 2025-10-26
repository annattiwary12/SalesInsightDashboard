import { users, sales, type User, type InsertUser, type Sale, type InsertSale } from "@shared/schema";
import { db } from "./db";
import { eq, and, gte, lte } from "drizzle-orm";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  getSales(filters?: { region?: string; startDate?: string; endDate?: string }): Promise<Sale[]>;
  createSale(sale: InsertSale): Promise<Sale>;
  createSales(sales: InsertSale[]): Promise<Sale[]>;
}

export class DatabaseStorage implements IStorage {
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user || undefined;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user || undefined;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(insertUser)
      .returning();
    return user;
  }

  async getSales(filters?: { region?: string; startDate?: string; endDate?: string }): Promise<Sale[]> {
    const conditions = [];

    if (filters?.region && filters.region !== 'all') {
      conditions.push(eq(sales.region, filters.region));
    }

    if (filters?.startDate) {
      conditions.push(gte(sales.date, filters.startDate));
    }

    if (filters?.endDate) {
      conditions.push(lte(sales.date, filters.endDate));
    }

    const query = conditions.length > 0
      ? db.select().from(sales).where(and(...conditions))
      : db.select().from(sales);

    const results = await query;
    return results.sort((a, b) => a.date.localeCompare(b.date));
  }

  async createSale(insertSale: InsertSale): Promise<Sale> {
    const [sale] = await db
      .insert(sales)
      .values({
        ...insertSale,
        revenue: insertSale.revenue.toString(),
      })
      .returning();
    return sale;
  }

  async createSales(insertSales: InsertSale[]): Promise<Sale[]> {
    if (insertSales.length === 0) return [];
    
    const salesData = insertSales.map(s => ({
      ...s,
      revenue: s.revenue.toString(),
    }));

    const createdSales = await db
      .insert(sales)
      .values(salesData)
      .returning();
    
    return createdSales;
  }
}

export const storage = new DatabaseStorage();
