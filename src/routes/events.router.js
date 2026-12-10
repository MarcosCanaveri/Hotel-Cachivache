import { Router } from "express";
import { eventErrorHandler } from "../middlewares/event.middleware.js";
import eventController from "../controllers/events.controller.js";

const router = Router();

router.get("/", eventController.getAll.bind(eventController));
router.post("/", eventController.create.bind(eventController));
router.put("/:id", eventController.update.bind(eventController));
router.delete("/:id", eventController.delete.bind(eventController));

router.use(eventErrorHandler);
export default router;