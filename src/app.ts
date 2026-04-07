import fastify, { FastifyReply, FastifyRequest } from "fastify";
import { PrismaClient } from "@prisma/client";  
import { randomUUID } from "node:crypto";

const app = fastify()

app.get("/", async (req: FastifyRequest, res: FastifyReply) => {
    return res.status(200).send("Hello World :)")
})


export { app }