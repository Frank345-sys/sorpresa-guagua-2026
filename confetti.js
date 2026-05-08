/**
 * Dos capas de confeti: canvas1 (fondo rosado) y canvas2 (transparente encima).
 */
(function () {
  window.addEventListener("contextmenu", function (e) {
    e.preventDefault();
  });

  const COLORS = [
    "rgba(255, 155, 170, 1)",
    "rgba(224, 130, 144, 1)",
    "rgba(251, 208, 214, 1)",
    "rgba(248, 93, 116, 1)",
    "rgba(246, 121, 139, 1)",
    "rgba(238, 174, 184, 1)",
    "rgba(255, 255, 255, 1)",
  ];

  const START_DELAY_MS = 1500;
  const PARTICLE_COUNT = 100;

  /**
   * @param {string} canvasId
   * @param {{ solidBackground: string | null }} opts - null = lienzo transparente (solo clearRect)
   */
  function startLayer(canvasId, opts) {
    const canvas = document.getElementById(canvasId);
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    let ancho = (canvas.width = window.innerWidth);
    let alto = (canvas.height = window.innerHeight);
    let confetis = [];

    function crearConfeti() {
      confetis = [];
      for (let i = 0; i < PARTICLE_COUNT; i++) {
        confetis.push({
          x: Math.random() * ancho,
          y: Math.random() * -alto,
          r: Math.random() * 5 + 2,
          color: COLORS[Math.floor(Math.random() * COLORS.length)],
          velocidadY: Math.random() * 2 + 1,
        });
      }
    }

    function animar() {
      if (opts.solidBackground) {
        ctx.fillStyle = opts.solidBackground;
        ctx.fillRect(0, 0, ancho, alto);
      } else {
        ctx.clearRect(0, 0, ancho, alto);
      }

      for (let i = 0; i < confetis.length; i++) {
        const c = confetis[i];
        ctx.beginPath();
        ctx.arc(c.x, c.y, c.r, 0, Math.PI * 2);
        ctx.fillStyle = c.color;
        ctx.fill();

        c.y += c.velocidadY;
        if (c.y > alto) {
          c.y = -10;
          c.x = Math.random() * ancho;
        }
      }

      requestAnimationFrame(animar);
    }

    crearConfeti();
    setTimeout(function () {
      animar();
    }, START_DELAY_MS);
  }

  startLayer("canvas1", { solidBackground: "rgba(255, 182, 193, 1)" });
  startLayer("canvas2", { solidBackground: null });
})();
