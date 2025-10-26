import { faker } from "@faker-js/faker";
import { storage } from "./storage";
import type { InsertSale } from "@shared/schema";

const REGIONS = ["North", "South", "East", "West"];
const PRODUCTS = [
  "Premium Widget",
  "Standard Package",
  "Deluxe Bundle",
  "Starter Kit",
  "Professional Suite"
];

async function seedDatabase() {
  console.log("Starting database seeding...");

  const sales: InsertSale[] = [];
  const endDate = new Date();
  const startDate = new Date();
  startDate.setDate(startDate.getDate() - 30);

  for (let d = new Date(startDate); d <= endDate; d.setDate(d.getDate() + 1)) {
    const dateString = d.toISOString().split('T')[0];
    
    const salesPerDay = faker.number.int({ min: 8, max: 15 });
    
    for (let i = 0; i < salesPerDay; i++) {
      const region = faker.helpers.arrayElement(REGIONS);
      const product = faker.helpers.arrayElement(PRODUCTS);
      const revenue = faker.number.float({ min: 500, max: 5000, fractionDigits: 2 });

      sales.push({
        date: dateString,
        region,
        product,
        revenue,
      });
    }
  }

  console.log(`Generated ${sales.length} sales records`);

  await storage.createSales(sales);

  console.log("Database seeding completed successfully!");
  console.log(`Total sales: ${sales.length}`);
  console.log(`Date range: ${startDate.toISOString().split('T')[0]} to ${endDate.toISOString().split('T')[0]}`);
  console.log(`Regions: ${REGIONS.join(", ")}`);
  console.log(`Products: ${PRODUCTS.join(", ")}`);
}

seedDatabase()
  .then(() => {
    console.log("Seed script finished");
    process.exit(0);
  })
  .catch((error) => {
    console.error("Error seeding database:", error);
    process.exit(1);
  });
