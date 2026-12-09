
import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import authRoutes from "./routes/authRoutes.js";
import {
  pool,
  testDatabaseConnection,
} from "./config/database.js";
import { createUserTable } from "./services/userService.js";

dotenv.config();

const app = express();
const PORT = Number(process.env.PORT) || 7001;

app.use(cors());
app.use(express.json());

app.get("/", (_req, res) => {
  res.json({
    message: "Welcome to Grilla & Co. API",
    status: "Running",
  });
});

app.use("/api/auth", authRoutes);

const startServer = async () => {
  try {

    await testDatabaseConnection();

    //Create tables if not exists
    await createUserTable();


    app.listen(PORT, "0.0.0.0", () => {
      console.log(`Grilla & Co. API running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Server startup failed:", error);
    await pool.end();
    process.exit(1);
  }
};

startServer();
