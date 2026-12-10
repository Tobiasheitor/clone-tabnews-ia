import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    environment: "node",
    include: ["tests/**/*.test.js"],
    // Sobe o server.py servindo out/ antes dos testes.
    globalSetup: ["tests/servidor.js"],
  },
});
