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

 ```
 import { PrismaClient } from "@prisma/client";  

 const prisma = new PrismaClient() 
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

  