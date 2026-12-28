import { Router } from "express";
import { sessionsController } from "../controllers/sessions.controller.js";


const router = Router();


// Rutas preparadas para futuras entregas (register, login, current)
router.get("/", sessionsController.getStatus);
const sessionsController = new SessionsController();


export default router;
