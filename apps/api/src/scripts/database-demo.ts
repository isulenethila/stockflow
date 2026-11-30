import { prisma } from "../db/prisma.js";

async function main() {
  const company = await prisma.company.upsert({
    where: {
      code: "NORTHSTAR",
    },
    update: {},
    create: {
      code: "NORTHSTAR",
      name: "Northstar Electronics",
    },
  });

  const product = await prisma.product.upsert({
    where: {
      companyId_skuNormalized: {
        companyId: company.id,
        skuNormalized: "LAP-001",
      },
    },
    update: {},
    create: {
      companyId: company.id,
      sku: "LAP-001",
      skuNormalized: "LAP-001",
      name: "Dell Latitude",
    },
  });

  const products = await prisma.product.findMany({
    where: {
      companyId: company.id,
    },
    select: {
      id: true,
      sku: true,
      name: true,
    },
  });

  console.log("Company:", company.name);
  console.log("Product:", product.name);
  console.table(products);
}

main()
  .catch((error) => {
    console.error("Database demo failed:", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });