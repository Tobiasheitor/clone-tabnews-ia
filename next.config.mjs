const emDesenvolvimento = process.env.NODE_ENV === "development";

export default emDesenvolvimento
  ? {
      // No npm run dev, /api/total vem do server.py (deixe o npm start ligado).
      rewrites: async () => [
        {
          source: "/api/total",
          destination: "http://127.0.0.1:8080/api/total",
        },
      ],
    }
  : {
      // Gera arquivos estáticos em out/: o servidor do Next.js não fica exposto.
      output: "export",
    };
