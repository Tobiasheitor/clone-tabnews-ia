// Sobe o server.py numa porta livre e passa o endereço para os testes.
// Exige o build em out/ (o npm test roda o next build antes).
import { spawn } from "node:child_process";

export default async function setup({ provide }) {
  const servidor = spawn("python3", ["server.py"], {
    env: { ...process.env, PORT: "0" },
    stdio: ["ignore", "pipe", "inherit"],
  });

  const endereco = await new Promise((resolve, reject) => {
    const prazo = setTimeout(
      () => reject(new Error("O server.py não subiu em 10 s")),
      10_000,
    );
    servidor.on("error", reject);
    servidor.on("exit", (codigo) =>
      reject(new Error(`O server.py saiu com código ${codigo}`)),
    );
    servidor.stdout.on("data", (dados) => {
      const achado = dados.toString().match(/http:\/\/\S+/);
      if (achado) {
        clearTimeout(prazo);
        resolve(achado[0]);
      }
    });
  });

  provide("endereco", endereco);

  return () => servidor.kill();
}
