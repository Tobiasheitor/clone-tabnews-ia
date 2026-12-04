// Inicia os fogos no canvas e devolve uma função que os encerra.
export function iniciarFogos(canvas) {
  const ctx = canvas.getContext('2d');
  let particulas = [];
  let quadro;

  function redimensionar() {
    canvas.width = innerWidth;
    canvas.height = innerHeight;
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

  function animar() {
    // Fundo semitransparente: deixa o rastro das partículas
    ctx.fillStyle = 'rgba(11, 2, 32, 0.2)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    for (const p of particulas) {
      p.x += p.vx;
      p.y += p.vy;
      p.vx *= 0.98;
      p.vy = p.vy * 0.98 + 0.06; // gravidade
      p.vida -= 0.014;
      ctx.fillStyle = `hsla(${p.matiz}, 100%, 60%, ${Math.max(p.vida, 0)})`;
      ctx.beginPath();
      ctx.arc(p.x, p.y, 3, 0, Math.PI * 2);
      ctx.fill();
    }
    particulas = particulas.filter((p) => p.vida > 0);
    quadro = requestAnimationFrame(animar);
  }

  redimensionar();
  addEventListener('resize', redimensionar);
  for (let i = 0; i < 4; i++) explodir();
  const timer = setInterval(explodir, 350);
  animar();

  return () => {
    clearInterval(timer);
    cancelAnimationFrame(quadro);
    removeEventListener('resize', redimensionar);
  };
}
