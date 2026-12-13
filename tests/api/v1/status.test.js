import { describe, expect, inject, test } from "vitest";

const endereco = inject("endereco");

describe("GET /api/v1/status", () => {
  test("retorna a hora atual e o estado do banco de dados", async () => {
    const antes = Date.now();
    const resposta = await fetch(`${endereco}/api/v1/status`);
    const depois = Date.now();
    const corpo = await resposta.json();

    expect(resposta.status).toBe(200);

    // A hora vem em ISO 8601 e precisa cair durante a requisição
    // (com 1 s de folga, porque o Python dá microssegundos e o JS, milissegundos).
    const atualizadoEm = new Date(corpo.updated_at).getTime();
    expect(atualizadoEm).toBeGreaterThanOrEqual(antes - 1000);
    expect(atualizadoEm).toBeLessThanOrEqual(depois + 1000);

    expect(corpo.dependencies.database).toEqual({
      version: "19.0",
      max_connections: 100,
      // Só a conexão aberta pela própria rota.
      opened_connections: 1,
    });
  });
});
