import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertSaleSchema } from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  app.get("/api/sales", async (req, res) => {
    try {
      const { region, startDate, endDate } = req.query;
      
      const filters = {
        region: typeof region === 'string' ? region : undefined,
        startDate: typeof startDate === 'string' ? startDate : undefined,
        endDate: typeof endDate === 'string' ? endDate : undefined,
      };

      const sales = await storage.getSales(filters);
      res.json(sales);
    } catch (error: any) {
      console.error("Error fetching sales:", error);
      res.status(500).json({ error: "Failed to fetch sales data" });
    }
  });

  app.post("/api/sales", async (req, res) => {
    try {
      const validatedData = insertSaleSchema.parse(req.body);
      const sale = await storage.createSale(validatedData);
      res.status(201).json(sale);
    } catch (error: any) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ error: "Invalid data", details: error.errors });
      } else {
        console.error("Error creating sale:", error);
        res.status(500).json({ error: "Failed to create sale" });
      }
    }
  });

  app.post("/api/sales/bulk", async (req, res) => {
    try {
      const salesArray = z.array(insertSaleSchema).parse(req.body);
      const createdSales = await storage.createSales(salesArray);
      res.status(201).json(createdSales);
    } catch (error: any) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ error: "Invalid data", details: error.errors });
      } else {
        console.error("Error creating sales:", error);
        res.status(500).json({ error: "Failed to create sales" });
      }
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
