import { SessionsService } from "../services/sessions.service.js";

export class SessionsController {
    constructor(sessionsService) {
        this.sessionsService = sessionsService;
    }

    register = async (req, res, next) => {
        try {
            const newUser = await this.sessionsService.register(req.body);
            res.status(201).json({
                status: "success",
                message: "Usuario registrado correctamente",
                payload: newUser
            });
        } catch (error) {
            next(error);
        }
    };

    login = async (req, res, next) => {
        try {
            const result = await this.sessionsService.login(req.body);
            res.status(200).json({
                status: "success",
                message: "Inicio de sesión exitoso",
                payload: result
            });
        } catch (error) {
            next(error);
        }
    };

    current = async (req, res, next) => {
        try {
            res.status(200).json({
                status: "success",
                payload: req.user || null
            });
        } catch (error) {
            next(error);
        }
    };
}
