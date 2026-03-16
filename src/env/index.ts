import "dotenv/config"
import z from "zod"

const envSchema = z.object({
    NODE_ENV: z.enum(["development", "test", "production"]).default("development"),
    HOST: z.string().default('0.0.0.0'),
    PORT: z.coerce.number()
})

const _env = envSchema.safeParse(process.env)

if(_env.success === false){
    console.error("\n ⚠️  Invalid Environment Variables: \n\n", _env.error.issues)

    throw new Error("Invalid Environment Variables.\n")
} 

const env = _env.data

export { env }