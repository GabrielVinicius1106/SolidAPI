import { app } from "./app.js";

app.listen({
    port: 3000,
    host: '0.0.0.0'
}).then(() => {
    console.log(`🚀 HTTP Server Running.`);
    console.log("")
    console.log(`✅ PORT: 3000`)
    console.log("")
    console.log("================================")
    console.log("")
})