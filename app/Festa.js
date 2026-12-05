import { useEffect, useRef } from "react";
import { iniciarFogos } from "./fogos";

export default function Festa({ aoFechar }) {
  const ceu = useRef(null);
  const botaoFechar = useRef(null);

  useEffect(() => {
    botaoFechar.current.focus();
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    return iniciarFogos(ceu.current);
  }, []);

  useEffect(() => {
    const aoTeclar = (e) => {
      if (e.key === "Escape") aoFechar();
    };
    addEventListener("keydown", aoTeclar);
    return () => removeEventListener("keydown", aoTeclar);
  }, [aoFechar]);

  return (
    <div id="festa" role="dialog" aria-modal="true" aria-labelledby="titulo">
      <canvas ref={ceu} />
      <div className="banner">
        <div className="arcoiris" aria-hidden="true" />
        <div className="icones" aria-hidden="true">
          <span>🌽</span> <span>🚜</span> <span>🏆</span> <span>🌾</span>{" "}
          <span>🎉</span>
        </div>
        <h1 id="titulo">PARABÉNS!</h1>
        <p>
          Você ganhou o<br />
          seguro agrícola!
        </p>
        <button id="fechar" ref={botaoFechar} onClick={aoFechar}>
          Fechar
        </button>
      </div>
    </div>
  );
}
