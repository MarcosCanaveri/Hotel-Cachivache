import { connect } from "mongoose";
import { env } from "./env.js";
export async function dbConnect (){

    return await connect(env.MONGO_URI)
}