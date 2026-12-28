export class SessionsController {
    getStatus = (req, res, next) => {
        try {
            res.status(200).json({
                status: "success",
                message: "Módulo de sesiones inicializado"
            });
        } catch (error) {
            next(error);
        }
    };
}
