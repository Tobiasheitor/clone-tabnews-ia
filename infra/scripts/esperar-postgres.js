// Espera o Postgres do Docker aceitar conexões TCP, por até 30 s.
// O --host localhost evita o servidor temporário que a imagem sobe na
// inicialização, que só escuta no socket Unix.
import { execFileSync } from "node:child_process";

const prazo = Date.now() + 30_000;

process.stdout.write("Esperando o Postgres");
while (true) {
  try {
    execFileSync(
      "docker",
      ["exec", "postgres-dev", "pg_isready", "--host", "localhost"],
      { stdio: "ignore" },
    );
    break;
  } catch {
    if (Date.now() > prazo) {
      console.error("\nO Postgres não ficou pronto em 30 s");
      process.exit(1);
    }
    process.stdout.write(".");
    await new Promise((resolve) => setTimeout(resolve, 500));
  }
}
console.log("\nPostgres pronto");
