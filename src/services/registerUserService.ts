import { hash } from "bcryptjs"
import { UsersRepository } from "@/repositories/UsersRepository.js"
import { UserAlreadyExistsError } from "./errors/UserAlreadyExists.js"

interface RegisterUserServiceRequest {
    name: string
    email: string
    password: string
}

export class RegisterUserService {
    
    // RECEBEMOS as DEPENDÊNCIAS 
    constructor(private usersRepository: UsersRepository){}

    public async execute({ name, email, password }: RegisterUserServiceRequest){
        
        const password_hash = await hash(password, 6) 
        
        const userWithSameEmail = await this.usersRepository.findByEmail(email)
        
        if(userWithSameEmail){
            throw new UserAlreadyExistsError()
        }
    
        await this.usersRepository.create({ 
            name, 
            email, 
            password_hash 
        })
    
    }
} 
