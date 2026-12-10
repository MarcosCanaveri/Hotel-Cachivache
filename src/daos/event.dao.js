import { Event } from "../models/event.model.js";

class EventDao{

    async getAll() {
        return await Event.find();
    }

    async create(eventData) {
        const newEvent = new Event(eventData);
        return await newEvent.save();
    }

    async update(eventId, eventData) {
        return await Event.findByIdAndUpdate(eventId, eventData, { new: true });
    }

    async delete(eventId) {
        return await Event.findByIdAndDelete(eventId);
    }
}

export default EventDao;
