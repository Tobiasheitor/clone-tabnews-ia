import { describe, expect, inject, test } from "vitest";

const endereco = inject("endereco");

describe("site", () => {
  test("a home retorna 200 e mostra a página em construção", async () => {
    const resposta = await fetch(`${endereco}/`);

    expect(resposta.status).toBe(200);
    // Confere o <h1>: o <title> também tem esse texto.
    expect(await resposta.text()).toMatch(
      /<h1[^>]*>Página em construção<\/h1>/,
    );
  });

  // QUEBRA PROPOSITAL para validar o ESLint no CI (NÃO MESCLAR).
  test("teste sem expect", async () => {
    await fetch(`${endereco}/`);
  });

  test("um endereço que não existe retorna 404", async () => {
    const resposta = await fetch(`${endereco}/pagina-que-nao-existe`);

    expect(resposta.status).toBe(404);
  });
});
