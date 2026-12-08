# Criando um BFF

Este repositório faz parte de um tutorial prático que ensina, passo a passo, como criar um Backend For Frontend (BFF) utilizando Node.js e Express. O objetivo é demonstrar, de forma didática, como estruturar, configurar e evoluir uma aplicação BFF moderna, integrando boas práticas e recursos essenciais para APIs.

## O que será visto?

- Criar um projeto utilizando NodeJS com Express
- Configurar rotas
- Integrar com OpenAI
- Utilizar DotEnv, CORS e Rate limit
- Configurar New Relic
- Realizar deploy utilizando Github Actions

## Como usar este repositório

Clique com o botão direito em **Copiar Exercício** e abra o link em uma nova aba.

   <a id="copy-exercise" target="_blank" href="https://github.com/new?template_name=fiap-bff&template_owner=jaisonschmidt&name=fiap-bff-projectname&owner=%40me&visibility=public">
      <img src="https://img.shields.io/badge/📠_Copiar_Exercício-008000" height="25pt"/>
   </a>

## Após realizar o clone..

Faça checkout para a branch 01-configure-basic-project

[➜ Acesse a branch 01-configure-basic-project](../../tree/01-configure-basic-project)

## Executando a API

### Pré-requisitos

- [Node.js](https://nodejs.org/) 18 ou superior (o projeto foi testado com a v22)
- [Yarn](https://yarnpkg.com/) (há um `yarn.lock` no repositório) ou npm

### Passo a passo

1. Clone o repositório e entre na pasta:

   ```bash
   git clone https://github.com/RaioneNascimento/fiap-english-bff.git
   cd fiap-english-bff
   ```

2. Instale as dependências:

   ```bash
   yarn install
   # ou
   npm install
   ```

3. Inicie o servidor:

   ```bash
   yarn start
   # ou
   npm start
   ```

   Para desenvolvimento, com reinício automático a cada alteração:

   ```bash
   yarn dev
   # ou
   npm run dev
   ```

4. Se tudo deu certo, você verá no terminal:

   ```
   🤖 Server is running on port 3333
   ```

### Variáveis de ambiente

| Variável | Padrão | Descrição                  |
| -------- | ------ | -------------------------- |
| `PORT`   | `3333` | Porta em que a API escuta. |

Exemplo usando outra porta:

```bash
PORT=4000 yarn start
```

### Rotas disponíveis

| Método | Rota               | Descrição                                  |
| ------ | ------------------ | ------------------------------------------ |
| GET    | `/`                | Status da API e lista de rotas             |
| GET    | `/health`          | Health check                               |
| GET    | `/api/vocabulary`  | Lista de palavras em inglês com descrição e exemplo de uso |

### CORS

O CORS está liberado para qualquer origem (`Access-Control-Allow-Origin: *`), então qualquer frontend pode consumir a API. Para restringir a um domínio, troque `cors()` em `server.js` por `cors({ origin: "https://seu-dominio.com" })`.

### Testando

Com o servidor rodando, em outro terminal:

```bash
curl http://localhost:3333/health
curl http://localhost:3333/api/vocabulary
```

Ou abra `http://localhost:3333` no navegador. Arquivos estáticos colocados na pasta `public/` também são servidos pela API.

### Problemas comuns

- **`EADDRINUSE`**: a porta já está em uso. Encerre o processo que a ocupa ou rode com outra `PORT`.
- **`Cannot find module 'express'`**: execute `yarn install` (ou `npm install`) antes de iniciar.
