# SolidAPI (Gympass Style App)

Esta é uma API RESTful desenvolvida em NodeJS com foco em boas práticas de Engenharia de Software, Arquitetura Sustentável e aplicabilidade de princípios **SOLID**. A aplicação visa servir como o backend de um sistema (inspirado no modelo Gympass).

## 🚀 Tecnologias e Ferramentas

O desenvolvimento da aplicação se baseia nas seguintes tecnologias:

- **[NodeJS](https://nodejs.org/)** com **[TypeScript](https://www.typescriptlang.org/)**: Plataforma de execução e tipagem estática para maior segurança e produtividade.
- **[Fastify](https://fastify.dev/)**: Framework web extremamente rápido e modular.
- **[Prisma ORM](https://www.prisma.io/)**: Mapeamento objeto-relacional robusto com excelente inteligência de tipos.
- **[PostgreSQL](https://www.postgresql.org/)**: Banco de dados relacional.
- **[Zod](https://zod.dev/)**: Validação e definição de esquemas (*schemas*) altamente integrados ao TypeScript.
- **[Docker](https://www.docker.com/) & Docker Compose**: Containerização de dependências (banco de dados) para unificar o ambiente de desenvolvimento.
- **[bcryptjs](https://www.npmjs.com/package/bcryptjs)**: Utilizado para processar *hash* de dados sensíveis, como senhas de usuário.

## 🧠 Padrões de Projeto (Design Patterns)

A estrutura do projeto foi idealizada para ser testável e modular:

- **Repository Pattern**: A lógica de acesso e manipulação de dados é totalmente abstraída em classes especializadas (os `repositories`). Dessa forma, a camada de negócio da aplicação não interage diretamente com o ORM, permitindo trocar a fonte de dados (ex: Prisma, PostgreSQL, Memória) sem quebrar o sistema.
- **Injeção de Dependências (Dependency Injection)**: Os "Casos de Uso" (*Services*) nunca instanciam diretamente a classe concreta do banco de dados. Em vez disso, o construtor desses serviços recebe a instância do repositório como dependência. Isso não apenas desacopla os componentes, como também torna a criação de testes unitários com "Mocks" incrivelmente fácil.

## 📐 Princípios e Arquitetura

- **Princípios SOLID**:
  - **Single Responsibility Principle (SRP)**: Tanto *Controllers* quanto *Services* foram desenhados para ter uma única razão para mudar. Um serviço de `registerUserService` faz exclusivamente o registro.
  - **Dependency Inversion Principle (DIP)**: O core da aplicação (regras de negócio) depende apenas de interfaces/contratos dos repositórios e não das suas implementações de baixo nível.
- **Tratamento de Erros Global (Global Error Handling)**: Todo erro ou exceção não tratada na aplicação é retido no nível superior da aplicação através do `app.setErrorHandler` do Fastify. Além de ocultar implementações complexas do servidor, garante um padrão de reposta uniforme e evita repetições excessivas de `try-catch`.
- **Validação de Fronteira (Fail-Fast)**: Utilizando o poder do **Zod**, cada requisição recebida passa por uma peneira rigorosa logo no momento que atinge os *Controllers*. Dados mal formatados não entram nos Casos de Uso; geram imediatamente um erro amigável de validação (HTTP 400).