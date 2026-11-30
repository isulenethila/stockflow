import { Router } from "express";
import { listDemoProducts } from "../services/products.service.js";

export const productsRouter = Router();

productsRouter.get("/", async (_request, response) => {
  try {
    const products = await listDemoProducts();

    if (products === null) {
      response.status(404).json({
        error: "Demo company not found.",
      });
      return;
    }

    response.json({
      data: products,
    });
  } catch {
    response.status(500).json({
      error: "Could not load products.",
    });
  }
});