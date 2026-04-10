import fastify, { FastifyReply, FastifyRequest } from "fastify";
import { registerController } from "./http/controllers/registerController.js";
import { appRoutes } from "./http/routes.js";
import z, { ZodError } from "zod";
import { env } from "./env/index.js";

const app = fastify()

// Registrar Rotas
app.register(appRoutes)

// Implementar Error Handler Global

// '_' => Parâmetro NÃO UTILIZADO.

app.setErrorHandler((error, _, res: FastifyReply) => {
    if(error instanceof ZodError){
        return res.status(400).send({ 
            message: "Validation Error.",
            issues: z.treeifyError(error)  
        })
    } 

    if(env.NODE_ENV != "production"){
        console.log(error);
    } else {
        // Utilizar ALGUMA FERRAMENTA para OBSERVAR OS ERROS.
    }

    return res.status(500).send({
        message: "Internal Server Error."
    })

})


export { app }