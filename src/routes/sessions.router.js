import { Router } from "express";
import { SessionsController } from "../controllers/sessions.controller.js";


const router = Router();


const sessionsController = new SessionsController();
router.get("/", sessionsController.getStatus);



export default router;
