import { Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma.js";
import { UsersRepository } from "../UsersRepository.js";

// A classe DatabaseUsersRepository IMPLEMENTA A INTERFACE UsersRepository. 
// Ou seja, os MÉTODOS definidos na INTERFACE UsersRepository DEVEM SER IMPLEMENTADOS em DatabaseUsersRepository

export class DatabaseUsersRepository implements UsersRepository {

    async findByEmail(email: string){
        
        const user = await prisma.user.findUnique({
            where: {
                email
            }
        })

        return user
    }

    async create(data: Prisma.UserCreateInput){
        
        const user = await prisma.user.create({
            data
        })

        return user
    }

}

