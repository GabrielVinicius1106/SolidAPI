import { prisma } from "@/lib/prisma.js"
import { hash } from "bcryptjs"

interface RegisterUserRequest {
    name: string
    email: string
    password: string
}

export async function registerUser({ name, email, password }: RegisterUserRequest){
    
    const password_hash = await hash(password, 6) 

    const userWithSameEmail = await prisma.user.findUnique({
        where: {
            email
        }
    })

    if(userWithSameEmail){
        throw new Error("Email already exists.")
    }

    const user = await prisma.user.create({
        data: {
            name,
            email,
            password_hash
        }
    })
}