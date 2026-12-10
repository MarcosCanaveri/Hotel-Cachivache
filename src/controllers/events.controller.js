import eventService from "../services/events.service.js";

class EventController {
    async getAll(req, res, next) {
        try {
            const events = await eventService.getAll();
            res.status(200).json({ status: "success", payload: events });
        } catch (error) {
            next(error);
        }
    }

    async create(req, res, next) {
        try {
            const eventData = req.body;
            const newEvent = await eventService.create(eventData);
            res.status(201).json({ message: "Event created successfully", payload: newEvent });
        } catch (error) {
            next(error);
        }
    }

    async update(req, res, next) {
        try {
            const eventId = req.params.id;
            const eventData = req.body;
            const updatedEvent = await eventService.update(eventId, eventData);
            res.status(200).json({ message: "Event updated successfully", payload: updatedEvent });
        } catch (error) {
            next(error);
        }
    }

    async delete(req, res, next) {
        try {
            const eventId = req.params.id;
            await eventService.delete(eventId);
            res.status(200).json({ message: "Event deleted successfully" });
        } catch (error) {
            next(error);
        }
    }
}

export default new EventController();