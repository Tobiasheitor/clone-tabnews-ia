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

## Arquitetura

- O site é exportado como arquivos estáticos (`output: 'export'`). Recursos que exigem o servidor do Next.js em execução, como Server Actions e login no servidor, não funcionam.
- `next start` não funciona com essa configuração. Use `npm start`.

## Segurança

- Não exponha o servidor do Next.js na internet. Mantenha privada a porta do `npm run dev`.
- Ao tornar uma porta pública, sirva somente `out/`, nunca a raiz do projeto, que contém a pasta `.git`.
