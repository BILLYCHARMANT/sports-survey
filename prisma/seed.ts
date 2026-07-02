import "dotenv/config";
import { prisma } from "../src/lib/prisma";
import { seedDatabase } from "../src/lib/seed";

async function main() {
  console.log("Seeding database...");
  await seedDatabase();
  console.log("Seed completed successfully.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
