"use client";

import { useEffect, useState } from "react";
import Confetti from "react-confetti";

export default function Confete() {
  const [tamanho, setTamanho] = useState(null);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const medir = () => setTamanho({ width: innerWidth, height: innerHeight });
    medir();
    addEventListener("resize", medir);
    return () => removeEventListener("resize", medir);
  }, []);

  if (!tamanho) return null;
  return (
    <Confetti
      {...tamanho}
      numberOfPieces={400}
      recycle={false}
      style={{ position: "fixed" }}
    />
  );
}
