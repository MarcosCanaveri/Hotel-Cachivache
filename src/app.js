import express from "express";
import eventsRouter from "./routes/events.router.js";
import sessionsRouter from "./routes/sessions.router.js";

export const app = express();

app.disable("x-powered-by");

app.get("/api/health", async (req, res, next) => {
    res.status(200).json({ status: "ok", message: "Servidor activo" });
});

app.use(express.json());
app.use("/api/events", eventsRouter);

app.use("/api/sessions", sessionsRouter);

// Middleware para rutas no encontradas (404)
app.use((req, res) => {
    res.status(404).json({
        status: "error",
        message: `Ruta no encontrada: ${req.method} ${req.originalUrl}`
    });
});