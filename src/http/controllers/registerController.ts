import { registerUser } from "@/services/registerUser.js"
import { FastifyReply, FastifyRequest } from "fastify"
import z from "zod"

async function registerController(req: FastifyRequest, res: FastifyReply){    
    
    const registerBodySchema = z.object({
        name: z.string(),
        email: z.email(),
        password: z.string().min(6)
    })

    const { name, email, password  } = registerBodySchema.parse(req.body)

    try {
        await registerUser({
            name, 
            email, 
            password})
    } catch(e){
        return res.status(409).send()
    }

    return res.status(201).send("Usuário criado com sucesso.")
}

export { registerController }