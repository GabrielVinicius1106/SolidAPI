import { Prisma, User } from "@prisma/client";

// Contrato: Define QUAIS MÉTODOS EXISTEM no REPOSITÓRIO.

// O REPOSITÓRIO IMPLEMENTA estes MÉTODOS.

// ORDEM DE IMPLEMENTAÇÃO:
// Interface => Repositório => Caso de Uso

export interface UsersRepository {
    findByEmail(email: string): Promise<User | null>
    create(data: Prisma.UserCreateInput): Promise<User>
}