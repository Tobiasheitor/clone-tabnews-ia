# clone-tabnews-ia

Projeto de aprendizado em Next.js (App Router) e React, com JavaScript. Roda no GitHub Codespaces.

## Dependências

As versões das dependências estão em @package.json.

## Comandos

- `npm install`: instala as dependências do Node.
- `pip install -r requirements.txt`: instala as dependências do Python usadas pelo `server.py` (o driver `psycopg` do Postgres).
- `npm run dev`: servidor de desenvolvimento. Usa a rota `/api/total` do `npm start`, que precisa estar ligado.
- `npm run build`: gera o site estático em `out/`.
- `npm run lint`: verifica o código com o ESLint. Nos testes (`tests/**/*.test.js`), aplica também as regras recomendadas do `@vitest/eslint-plugin`.
- `npm run format`: formata os arquivos com o Prettier. `npm run format:check` só verifica.
- `npm test`: sobe o Postgres, espera ele aceitar conexões, faz o build e roda os testes do Vitest (`tests/`), que sobem o `server.py` numa porta livre e fazem requisições ao site.
- `npm run services:up`: sobe o Postgres 19.0 local no Docker (`infra/compose.yaml`), na porta 5432 de `127.0.0.1`. `npm run services:wait` espera o banco aceitar conexões. `npm run services:stop` para o container e `npm run services:down` o remove (os dados se perdem).
- `npm start`: serve a pasta `out/` e as rotas de API na porta 8080 (ou na da variável `PORT`), com `server.py`. Exige `npm run build` antes.

## Hook de pre-commit

- O Husky roda o lint-staged a cada commit (`.husky/pre-commit`). O `npm install` ativa o hook pelo script `prepare`.
- O lint-staged (`.lintstagedrc.js`) roda só nos arquivos em stage: `eslint --fix` e depois `prettier --write` nos arquivos de código, e `prettier --write` nos demais. As correções entram no commit. Se o ESLint encontrar um erro que não corrige sozinho, o commit é cancelado.

## Arquitetura

- O site é exportado como arquivos estáticos (`output: 'export'`). Recursos que exigem o servidor do Next.js em execução, como Server Actions e login no servidor, não funcionam.
- `next start` não funciona com essa configuração. Use `npm start`.
- As rotas de API ficam no `server.py`, no dicionário `ROTAS`: `/api/total` (total de conteúdos do TabNews, que o navegador não consegue ler por CORS) e `/api/v1/status` (hora atual e versão, máximo de conexões e conexões abertas do Postgres).
- O `server.py` lê o `.env.development`. Variáveis de ambiente já definidas têm prioridade sobre o arquivo.

## Testes

- Toda rota precisa de um teste e2e que acessa o servidor e o banco de verdade, sem mocks: o teste faz requisições HTTP ao `server.py` rodando e confere a resposta. Os testes de API ficam em `tests/api/`, seguindo o caminho da rota (por exemplo, `tests/api/v1/status.test.js`).

## Banco de dados

- As credenciais do Postgres local ficam em `.env.development`, versionado de propósito porque só vale para o banco local. Os demais `.env*` continuam ignorados pelo `.gitignore`; não coloque segredos reais no `.env.development`. O `infra/compose.yaml` lê esse arquivo.

## Segurança

- Não exponha o servidor do Next.js na internet. Mantenha privada a porta do `npm run dev`.
- Ao tornar uma porta pública, sirva somente `out/`, nunca a raiz do projeto, que contém a pasta `.git`.
