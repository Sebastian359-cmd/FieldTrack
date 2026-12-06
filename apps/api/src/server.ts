import express from "express";
import cors from "cors";
import helmet from "helmet";
import "dotenv/config";

const app = express();

const PORT = process.env.PORT || 3000;

// Middlewares
app.use(helmet());
app.use(cors());
app.use(express.json());

// Ruta de prueba
app.get("/api/health", (_req, res) => {
    res.status(200).json({
        status: "success",
        message: "FIELDTRACK API funcionando correctamente",
        timestamp: new Date().toISOString()
    });
});

// Iniciar servidor
app.listen(PORT, () => {
    console.log(`FIELDTRACK API ejecutándose en http://localhost:${PORT}`);
});
