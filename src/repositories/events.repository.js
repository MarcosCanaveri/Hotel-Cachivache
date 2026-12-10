import mongoDao from "../daos/event.dao.js";

class EventRepository {

    constructor(eventDao = new mongoDao()) {
        this.eventDao = eventDao;
    }

    async getAll() {

        return this.eventDao.getAll();

    }

    async create(eventData) {
        return this.eventDao.create(eventData);
    }

    async update(eventId, eventData) {
        return this.eventDao.update(eventId, eventData);
    }

    async delete(eventId) {
        return this.eventDao.delete(eventId);
    }
}

export default new EventRepository();