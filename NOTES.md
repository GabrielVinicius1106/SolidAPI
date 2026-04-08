# NOTES

### CONFIG

#### .npmrc

- Salvar Dependências em Versões Exatas 
    >*save-exact=true*

#### Git

- Renomear Último Commit
    > *git commit --amend -m <commit_message>*

#### Import Aliases

- Atalho para Importações

<!-- tsconfig.json -->

"baseUrl": "./", <!-- Define o Diretório Raiz -->
 "paths": {
   "@/*": ["./src/*"] <!-- Cria o Alias -->
  }

### Project 

#### Prisma ORM <!-- Object Relational Mapping / Mapeamento Relacional de Objetos -->

- Maior Abstração. Suporte a Diversos Bancos de Dados.

- **Instalação v4:**
    > *npm install prisma@4.10.1 -D* <!-- CLI do Prisma -->
    > *npm install @prisma/client@4.10.1* <!-- Prisma Client -->

- Instalar *Extensão do Prisma*
    > Prisma

- Utilizar o **Prisma com Node 25 dá BUG**
    > *nvm install 22.12* <!-- Instala o Node 22.12 com o Node Version Manager -->
    > *nvm use 22* <!-- Utilizar Node 22.12 Recém Instalada -->

- **Criação de Schemas:**

- O prefixo *@@* se refere a *TABELA*
    > *@@map(<name>)* <!-- Renomear uma Tabela -->

- O prefixo *@* se refere ao *CAMPO*

```
- model User {
   id    String @id @default(uuid())
   name  String
   email String @unique
 }
```

- **Geração:**
    Cria uma TIPAGEM para que o Typescript RECONHEÇA esta ENTIDADE.
    > *npx prisma generate* 

- **Desabilitar Erros do Prisma v7:**
    > Settings > *Extensions* > *Prisma* > *Enable Diagnostics* = *FALSE*

- **Instanciando:**

- Com o **Client** podemos fazer QUERIES no nosso **Database**

- *log: ['query']* <!-- Assim o Prisma exibe LOGS de QUERYS realizadas no DATABASE -->

 ```
    import { PrismaClient } from "@prisma/client";

    export const prisma = new PrismaClient()
```

#### Migrations

- Para executar uma migration, executamos:
    > *npx prisma migrate dev*

- Em produção:
    > *npx prisma migrate deploy*

- Em seguida atribuimos uma **descrição para a migration**

#### Hash x  Encryption

- *HASH* => Via Única. Não é Possível REVERTER <!-- MD5, SHA256, etc. -->
    > Salvar Senhas no Banco de Dados
- *ENCRYPT* => Via Dupla. Utiliza CHAVES (pública e privada) para DESENCRIPTAR

#### Relationships

- O *PRISMA* cria *AUTOMATICAMENTE os RELACIONAMENTOS*, digitando:
    > *user User* => Enter
    > *user Gym*  => Enter

<!-- Table CheckIns -->

  user    User   @relation(fields: [user_id], references: [id]) <!-- Cria a Relação com User -->
  user_id String

  gym    Gym    @relation(fields: [gym_id], references: [id]) <!-- Cria a Relação com Gym -->
  gym_id String

#### BCryptJS

- **Biblioteca de Hashing** utilizada em aplicações **NodeJS**

- *import { hash } from "bcryptjs"*

- const password_hash = await hash(password, <num_rounds>/<salt>)




### Design Patterns

- Organizar a *Aplicação com Princípios SOLID*

#### Controllers

- **Requisições** e **Responses**

- Lidam com a *Entrada e Saída* de *Dados* de uma **Chamada HTTP**
    > Geralmente associado a um FRAMEWORK: *Express*, *Fastify*, *NestJS*

<!-- Estrutura de Pastas -->

    SolidAPI/
    ├── env/
    │   ├─ index.ts
    ├── http/
    │   ├─ controllers/
    │   │   ├── registerController.ts
    │   ├── routes.ts
    │   
    ├── src/
    │   ├── app.ts

- Separar **Aplicação em Camadas**

#### Services / UseCases

- **Arquivos e Métodos** que lidam com a **LÓGICA DA APLICAÇÃO** e com as **REGRAS DE NEGÓCIO**