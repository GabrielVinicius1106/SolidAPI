import fastify, { FastifyReply, FastifyRequest } from "fastify";
import { registerController } from "./http/controllers/registerController.js";
import { appRoutes } from "./http/routes.js";

const app = fastify()

// Registrar Rotas
app.register(appRoutes)


export { app }