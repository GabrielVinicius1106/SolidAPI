import { app } from "./app.js";
import { env } from "./env/index.js";

const PORT = env.PORT
const HOST = env.HOST

app.listen({
    port: PORT,
    host: HOST
}).then(() => {
    console.log(`🚀 HTTP Server Running.`);
    console.log("")
    console.log(`✅ http://localhost:${PORT}`)
    console.log("")
    console.log("================================")
    console.log("")
})