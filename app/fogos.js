const FUNDO = "#0b0220";
const INTERVALO = 350; // ms entre explosões

// Inicia os fogos no canvas e devolve uma função que os encerra.
export function iniciarFogos(canvas) {
  // alpha: false: o canvas é opaco, o navegador não precisa misturá-lo com o que está atrás.
  const ctx = canvas.getContext("2d", { alpha: false });
  const particulas = [];
  let quadro;
  let ultimaExplosao = 0;

  function redimensionar() {
    canvas.width = innerWidth;
    canvas.height = innerHeight;
    ctx.fillStyle = FUNDO;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  }

  function explodir() {
    const x = Math.random() * canvas.width;
    const y = Math.random() * canvas.height * 0.8;
    const matiz = Math.random() * 360;
    for (let i = 0; i < 80; i++) {
      const angulo = Math.random() * Math.PI * 2;
      const forca = Math.random() * 7 + 1;
      particulas.push({
        x,
        y,
        vx: Math.cos(angulo) * forca,
        vy: Math.sin(angulo) * forca,
        vida: 1,
        matiz: matiz + Math.random() * 40,
      });
    }
  }

  function animar(agora) {
    // As explosões nascem aqui, e não num setInterval: com a aba em segundo
    // plano o requestAnimationFrame pausa e as partículas não se acumulam.
    if (agora - ultimaExplosao >= INTERVALO) {
      explodir();
      ultimaExplosao = agora;
    }

    // Fundo semitransparente: deixa o rastro das partículas
    ctx.fillStyle = "rgba(11, 2, 32, 0.2)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Atualiza, desenha e remove as partículas mortas numa só passada, sem criar um array novo por quadro.
    let vivas = 0;
    for (const p of particulas) {
      p.x += p.vx;
      p.y += p.vy;
      p.vx *= 0.98;
      p.vy = p.vy * 0.98 + 0.06; // gravidade
      p.vida -= 0.014;
      if (p.vida <= 0) continue;
      ctx.fillStyle = `hsla(${p.matiz}, 100%, 60%, ${p.vida})`;
      ctx.beginPath();
      ctx.arc(p.x, p.y, 3, 0, Math.PI * 2);
      ctx.fill();
      particulas[vivas++] = p;
    }
    particulas.length = vivas;

    quadro = requestAnimationFrame(animar);
  }

  redimensionar();
  addEventListener("resize", redimensionar);
  for (let i = 0; i < 4; i++) explodir();
  quadro = requestAnimationFrame((agora) => {
    ultimaExplosao = agora;
    animar(agora);
  });

  return () => {
    cancelAnimationFrame(quadro);
    removeEventListener("resize", redimensionar);
  };
}
