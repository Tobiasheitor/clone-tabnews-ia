// Configuração do lint-staged, executado pelo hook de pre-commit do Husky.
// Comando do ESLint conforme a documentação do Next.js:
// node_modules/next/dist/docs/01-app/03-api-reference/05-config/03-eslint.md
const path = require("path");

const buildEslintCommand = (filenames) =>
  `eslint --fix ${filenames
    .map((f) => `"${path.relative(process.cwd(), f)}"`)
    .join(" ")}`;

// Os padrões não se sobrepõem, para que o ESLint e o Prettier não editem o
// mesmo arquivo ao mesmo tempo. Nos arquivos de código, o Prettier roda
// depois do ESLint.
module.exports = {
  "*.{js,jsx,mjs,cjs,ts,tsx}": [buildEslintCommand, "prettier --write"],
  "!(*.{js,jsx,mjs,cjs,ts,tsx})": "prettier --ignore-unknown --write",
};
