import express from "express";
import dotenv from "dotenv";
import productRoutes from "./routes/ProductRoutes";

dotenv.config();

const app = express();

app.use(express.json());

app.use("/api/products", productRoutes);

export default app;
