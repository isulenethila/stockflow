import { prisma } from "../db/prisma.js";

export async function listDemoProducts() {
  const company = await prisma.company.findUnique({
    where: {
      code: "NORTHSTAR",
    },
    select: {
      products: {
        where: {
          active: true,
        },
        orderBy: {
          sku: "asc",
        },
        take: 50,
        select: {
          id: true,
          sku: true,
          name: true,
        },
      },
    },
  });

  return company?.products ?? null;
}