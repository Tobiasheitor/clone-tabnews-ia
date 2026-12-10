"use client";

import { useEffect, useState } from "react";

export default function TotalDeConteudos() {
  const [texto, setTexto] = useState("Carregando o número de conteúdos…");

  useEffect(() => {
    fetch("/api/total", { cache: "no-store" })
      .then((resposta) => {
        if (!resposta.ok) throw new Error(`Status ${resposta.status}`);
        return resposta.json();
      })
      .then(({ total }) =>
        setTexto(`${total.toLocaleString("pt-BR")} conteúdos publicados`),
      )
      .catch(() =>
        setTexto("Não foi possível obter o número de conteúdos agora."),
      );
  }, []);

  return (
    <p className="total" aria-live="polite">
      {texto}
    </p>
  );
}
