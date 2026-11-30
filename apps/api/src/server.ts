import express from "express";
import cors from "cors";
import { productsRouter } from "./routes/products.routes.js";

const app = express();4
app.use(
  cors({
    origin: [
      "http://localhost:3000",
      "http://localhost:3001",
    ],
  })
);
const port = 4100;

app.get("/api/v1/health", (_request, response) => {
  response.json({
    status: "ok",
    service: "stockflow-api",
  });
});


app.use("/api/v1/products", productsRouter);

const server = app.listen(port, "127.0.0.1", () => {
  console.log(`StockFlow API: http://127.0.0.1:${port}`);
});

server.on("error", (error) => {
  console.error("StockFlow API failed to start:", error.message);
  process.exitCode = 1;
});