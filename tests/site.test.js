import { describe, expect, inject, test } from "vitest";

const endereco = inject("endereco");

describe("site", () => {
  test("a home retorna 200 e mostra a página em construção", async () => {
    const resposta = await fetch(`${endereco}/`);

    expect(resposta.status).toBe(200);
    expect(await resposta.text()).toContain("Página em construção");
  });

  test("um endereço que não existe retorna 404", async () => {
    const resposta = await fetch(`${endereco}/pagina-que-nao-existe`);

    expect(resposta.status).toBe(404);
  });
});
