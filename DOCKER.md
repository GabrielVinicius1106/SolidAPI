## DOCKER

- **Beeem MAIS FÁCIL para Subir um Banco de Dados**

- Ferramenta para *Conteinerização* de *Aplicações* 
    > Aa mas funciona na minha máquina!

- Permite *CRIAR, IMPLANTAR e EXECUTAR Aplicativos* em *Contêineres Virtuais*.
    > PostgreSQL, Redis, Mongo, etc.

- Qualquer *Máquina com Docker Instalado*, poderá *EXECUTAR estes Contêineres*.

- *Remove a Necessidade* de *INSTALAR LOCALMENTE* um *MONTE de APLICAÇÕES*

- Imagem: **bitnami/postgresql** 
-   >Fornece MAIS SEGURANÇA do que a Imagem OFICIAL DO POSTGRESQL 

### How to EXECUTE a CONTAINER with DOCKER :

```

- Sobe o CONTÊINER DO POSTGRESQL sem CONFIGURAÇÕES
 *docker run --name api-solid-pg bitnami/postgresql*


- Sobe o CONTÊINER DO POSTGRESQL com CONFIGURAÇÕES (username, password, database_name e port)
 docker run --name api-solid-pg -e POSTGRESQL_USERNAME=docker -e POSTGRESQL_PASSWORD=docker -e POSTGRESQL_DATABASE=apisolid -p 5432:5432 bitnami/postgresql 

```

- OBS: 5432 NÃO ESTÁ DISPONÍVEL PARA ACESSAR VIA HTTTP. APENAS PARA O BANCO DE DADOS**

- Mapeia da Porta da Máquina, para a Porta do Contêiner 
- **Mapeamento de Portas:** 
-   >*-p 5432:5432*


### Docker Commands:

```bash
- docker ps => Lista Contêineres em Execução
- docker ps -a => Lista Contêineres em Execução / Inativos
- docker run => Executar um Contêiner a partir de uma Imagem

- docker start <container_name/container_id> => Executa um Contêiner pelo Nome/ID
- docker stop <container_name/container_id> => Encerra um Contêiner pelo Nome/ID 

- docker rm <container_name/container_id> => Remove um Contêiner pelo Nome/ID

```
### Docker Compose File

- Criado na **RAIZ** do **PROJETO**

- Arquivo Docker Compose: **docker-compose.yml**

- Forma *MAIS FÁCIL* de *SUBIR e EXECUTAR* um *CONTÊINER*

<!-- docker-compose.yml -->

version: '3.8' <!-- Versão do Docker Compose. Não Obrigatória -->

services: 
  api-solid-pg: <!-- Nome do Serviço -->
    image: bitnami/postgresql <!-- Imagem do Docker Hub -->
    container_name: api-solid-pg <!-- Nome do Contêiner -->
    ports: <!-- Mapeamento de Portas -->
      - "5432:5432"
    environment: <!-- Variáveis de Ambiente -->
      - POSTGRESQL_USERNAME=docker
      - POSTGRESQL_PASSWORD=docker
      - POSTGRESQL_DATABASE=apisolid

- **Execução:** *docker compose up -d*
    > -d = *detached mode* <!-- Libera o Terminal. Executa o Contêiner em Background -->

- **Encerramento:** *docker compose down* <!-- REMOVE TODOS os Contêineres CRIADOS/EXECUTADOS PELO DOCKER COMPOSE -->
