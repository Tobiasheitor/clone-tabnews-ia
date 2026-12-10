# clone-tabnews-ia

Projeto de aprendizado em Next.js (App Router) e React, com JavaScript. Roda no GitHub Codespaces.

## Dependências

As versões das dependências estão em @package.json.

## Comandos

- `npm install`: instala as dependências.
- `npm run dev`: servidor de desenvolvimento. Usa a rota `/api/total` do `npm start`, que precisa estar ligado.
- `npm run build`: gera o site estático em `out/`.
- `npm start`: serve a pasta `out/` e a rota `/api/total` na porta 8080, com `server.py`. Exige `npm run build` antes.

## Arquitetura

- O site é exportado como arquivos estáticos (`output: 'export'`). Recursos que exigem o servidor do Next.js em execução, como Server Actions e login no servidor, não funcionam.
- `next start` não funciona com essa configuração. Use `npm start`.
- Chamadas a APIs externas que o navegador não consegue fazer (por CORS) passam pelo `server.py`.

## Segurança

- Não exponha o servidor do Next.js na internet. Mantenha privada a porta do `npm run dev`.
- Ao tornar uma porta pública, sirva somente `out/`, nunca a raiz do projeto, que contém a pasta `.git`.
