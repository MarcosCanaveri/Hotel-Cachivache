import { dbConnect } from "./config/database.js";
import { app } from "./app.js";
import { env } from "./config/env.js";

app.listen(env.PORT, () => {
    console.log(`Server is running on port ${env.PORT}`);
    dbConnect().then(data=> console.log("Database connected")).catch(err=> console.log(err.message));
});
