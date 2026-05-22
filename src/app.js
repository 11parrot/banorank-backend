import express from "express";
import cors from "cors";

import bathroomRoutes from "./routes/bathroomRoutes.js";
import authRoutes from "./routes/auth.routes.js"; // 🔥 FALTABA ESTO

const app = express();

app.use(cors());
app.use(express.json());

/* 🔥 ROUTES */
app.use("/api/bathrooms", bathroomRoutes);
app.use("/api/auth", authRoutes); // 🔐 LOGIN + REGISTER

export default app;