"use client";

import { useRef, useState } from "react";
import Festa from "./Festa";

export default function Pagina() {
  const [aberta, setAberta] = useState(false);
  const botao = useRef(null);

  function fechar() {
    setAberta(false);
    botao.current.focus();
  }

  return (
    <>
      <button id="abrir" ref={botao} onClick={() => setAberta(true)}>
        Clique aqui
      </button>
      {aberta && <Festa aoFechar={fechar} />}
    </>
  );
}
