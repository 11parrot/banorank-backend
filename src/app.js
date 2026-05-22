import express from "express";
import cors from "cors";

import bathroomRoutes from "./routes/bathroomRoutes.js";
import authRoutes from "./routes/auth.routes.js"; // 🔥 FALTABA ESTO

const app = express();

// Modificado para dar permisos seguros a tu producción en Vercel y local
app.use(cors({
  origin: [
    "https://banorank.vercel.app", 
    "http://localhost:5173"
  ],
  credentials: true
}));

app.use(express.json());

/* 🔥 ROUTES */
app.use("/api/bathrooms", bathroomRoutes);
app.use("/api/auth", authRoutes); // 🔐 LOGIN + REGISTER

export default app;