import "dotenv/config";
import express from "express";
import cors from "cors";
import helmet from "helmet";

import { connectDatabase, disconnectDatabase } from "./config/database.js";
import { prisma } from "./config/prisma.js";
import usuarioRoutes from "./routes/usuarios/usuarios.routes.js";
import authRoutes from "./routes/auth/auth.routes.js";
import inspeccionRoutes from "./routes/inspecciones/inspecciones.routes.js";
import asignacionRoutes from "./routes/asignaciones/asignacion.routes.js";
import registroRoutes from "./routes/registros/registro.routes.js";
import dispositivoRoutes from "./routes/dispositivos/dispositivo.routes.js";

const app = express();
const PORT = Number(process.env.PORT) || 3000;

// Middlewares globales
app.use(helmet());
app.use(cors());
app.use(express.json());
app.use("/api/usuarios", usuarioRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/inspecciones", inspeccionRoutes);
app.use("/api/registros", registroRoutes);
app.use("/api/asignaciones", asignacionRoutes);
app.use("/api/usuarios", usuarioRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/inspecciones", inspeccionRoutes);
app.use("/api/asignaciones", asignacionRoutes);
app.use("/api/dispositivos", dispositivoRoutes);

// Ruta de salud de la API
app.get("/api/health", (_req, res) => {
  res.status(200).json({
    status: "success",
    message: "FIELDTRACK API funcionando correctamente",
    timestamp: new Date().toISOString()
  });
});

// Ruta para comprobar PostgreSQL
app.get("/api/health/db", async (_req, res) => {
  try {
    await prisma.$queryRaw`SELECT 1`;

    res.status(200).json({
      status: "success",
      message: "Conexión con PostgreSQL establecida correctamente"
    });
  } catch (error) {
    console.error("Error al consultar PostgreSQL:", error);

    res.status(500).json({
      status: "error",
      message: "Error al consultar la base de datos"
    });
  }
});

// Iniciar servidor
const startServer = async (): Promise<void> => {
  await connectDatabase();

  app.listen(PORT, () => {
    console.log(`FIELDTRACK API ejecutándose en http://localhost:${PORT}`);
  });
};

// Cierre controlado
const shutdown = async (): Promise<void> => {
  console.log("\nCerrando FIELDTRACK API...");

  await disconnectDatabase();
  process.exit(0);
};

process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);

startServer();
