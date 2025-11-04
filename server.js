import express from "express";
import dotenv from "dotenv";
import { db } from "./config/db.js";
import authRoutes from "./routes/auth.js";
import productRoutes from "./routes/product.js";

dotenv.config();

const app = express();
app.use(express.json());


app.use("/api/auth", authRoutes);
app.use("/api/products", productRoutes); 
app.listen(5000, () => console.log("Server running on port 5000"));
