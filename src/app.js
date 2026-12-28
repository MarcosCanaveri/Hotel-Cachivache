import express from "express";
import eventsRouter from "./routes/events.router.js";
import sessionsRouter from "./routes/sessions.router.js";

export const app = express();

app.disable("x-powered-by");

app.use(express.json());

app.get("/api/health", async (req, res, next) => {
    res.status(200).json({ status: "ok", message: "Servidor activo" });
});

app.use("/api/events", eventsRouter);

app.use("/api/sessions", sessionsRouter);

// Middleware para rutas no encontradas (404)
app.use((req, res) => {
    res.status(404).json({
        status: "error",
        message: `Ruta no encontrada: ${req.method} ${req.originalUrl}`
    });
});

app.use((err, req, res, next) => {
    console.error(err);
    const statusCode = err.status || 500;
    res.status(statusCode).json({
        status: "error",
        message: err.message || "Error interno del servidor"
    });
});