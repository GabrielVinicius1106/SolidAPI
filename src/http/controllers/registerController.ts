import { DatabaseUsersRepository } from "@/repositories/database/DatabaseUsersRepository.js"
import { UserAlreadyExistsError } from "@/services/errors/UserAlreadyExists.js"
import { RegisterUserService } from "@/services/registerUserService.js"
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

        const usersRepository = new DatabaseUsersRepository()
        const registerUserService = new RegisterUserService(usersRepository)

        await registerUserService.execute({
            name, 
            email, 
            password
        })

    } catch(error){
        
        if(error instanceof UserAlreadyExistsError) return res.status(409).send({
            message: error.message
        })

        throw error
    }

    return res.status(201).send("Usuário criado com sucesso.")
}

export { registerController }