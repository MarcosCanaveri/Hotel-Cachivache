import { Schema, model } from "mongoose";

const eventSchema = new Schema({
    title: { type: String, required: true },
    date: { type: Date, required: true },
    place: { type: String, required: true },
    price: { type: Number, required: true }
});

export const Event = model("Event", eventSchema);