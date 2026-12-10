import eventRepository from "../repositories/events.repository.js";

class EventService {

    constructor(repository = eventRepository) {
        this.repository = repository;
    }
    async getAll() {
        return await this.repository.getAll();
    }

    async create(eventData) {
        
        return await this.repository.create(eventData);
    }

    async update(eventId, eventData) {
        
        return await this.repository.update(eventId, eventData);
    }

    async delete(eventId) {
        
        return await this.repository.delete(eventId);
    }
}

export default new EventService();