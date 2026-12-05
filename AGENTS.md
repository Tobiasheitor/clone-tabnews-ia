# clone-tabnews-ia

Projeto de aprendizado em Next.js (App Router) e React, com JavaScript. Roda no GitHub Codespaces.

## Dependências

As versões das dependências estão em @package.json.

## Comandos

- `npm install`: instala as dependências.
- `npm run dev`: servidor de desenvolvimento.
- `npm run build`: gera o site estático em `out/`.
- `npm run lint`: verifica o código com o ESLint.
- `npm run format`: formata os arquivos com o Prettier. `npm run format:check` só verifica.
- `npm start`: serve a pasta `out/` na porta 8080 com Python. Exige `npm run build` antes.

## Hook de pre-commit

- O Husky roda o lint-staged a cada commit (`.husky/pre-commit`). O `npm install` ativa o hook pelo script `prepare`.
- O lint-staged (`.lintstagedrc.js`) roda só nos arquivos em stage: `eslint --fix` e depois `prettier --write` nos arquivos de código, e `prettier --write` nos demais. As correções entram no commit. Se o ESLint encontrar um erro que não corrige sozinho, o commit é cancelado.

## Arquitetura

- O site é exportado como arquivos estáticos (`output: 'export'`). Recursos que exigem o servidor do Next.js em execução, como Server Actions e login no servidor, não funcionam.
- `next start` não funciona com essa configuração. Use `npm start`.

## Segurança

- Não exponha o servidor do Next.js na internet. Mantenha privada a porta do `npm run dev`.
- Ao tornar uma porta pública, sirva somente `out/`, nunca a raiz do projeto, que contém a pasta `.git`.
