// Carta - Librito
const cajaWrapper = document.querySelector(".caja-wrapper");
const modalCarta = document.getElementById("modalCarta");
const bookPages = document.querySelectorAll(".page");
const dotsContainer = document.getElementById("bookDots");
const btnPrev = document.getElementById("bookPrev");
const btnNext = document.getElementById("bookNext");
let currentPage = 0;

bookPages.forEach((_, i) => {
  const d = document.createElement("div");
  d.className = "dot" + (i === 0 ? " active" : "");
  d.addEventListener("click", () => goToPage(i));
  dotsContainer.appendChild(d);
});

function goToPage(n) {
  bookPages[currentPage].classList.remove("active");
  dotsContainer.children[currentPage].classList.remove("active");
  currentPage = n;
  bookPages[currentPage].classList.add("active");
  dotsContainer.children[currentPage].classList.add("active");
  btnPrev.disabled = currentPage === 0;
  btnNext.disabled = currentPage === bookPages.length - 1;
}

btnPrev.addEventListener("click", () => goToPage(currentPage - 1));
btnNext.addEventListener("click", () => goToPage(currentPage + 1));

cajaWrapper?.addEventListener("click", (e) => {
  if (e.target.closest(".regalo, .regalos")) {
    currentPage = 0;
    goToPage(0);
    modalCarta.classList.add("activo");
  }
});

modalCarta.addEventListener("click", (e) => {
  if (e.target === modalCarta) {
    modalCarta.classList.remove("activo");
    goToPage(0);
  }
});

// Todo Oscuro + Apagador + Canción
const overlay = document.getElementById("introOverlay");
const lightSwitch = document.getElementById("lightSwitch");
const cancion = document.getElementById("cancion");
const birthdayMessage = document.querySelector(".happy-birthday");
let onLightsOn = null;
const OVERLAY_FADE_MS = 1500;
const MESSAGE_REVEAL_MS = 750;

lightSwitch?.addEventListener("click", () => {
  overlay.classList.add("turning-on");
  cancion.currentTime = 0;
  cancion.play();

  overlay.classList.add("hidden");
  setTimeout(
    () => {
      birthdayMessage?.classList.remove("hidden-until-lights-on");
      onLightsOn?.();
    },
    Math.min(MESSAGE_REVEAL_MS, OVERLAY_FADE_MS),
  );
});

// Globos flotantes
const globosContainer = document.getElementById("globosAnimados");
if (globosContainer) {
  const GLOBOS = [
    "recursos/globo-azul-rey.png",
    "recursos/globo-celeste.png",
    "recursos/globo-morado-lila.png",
    "recursos/globo-rojo-red.png",
  ];

  const globosActivos = [];
  const MAX_GLOBOS = 7;

  function randomBetween(min, max) {
    return Math.random() * (max - min) + min;
  }

  function lanzarConfeti(x, y, escala = 1) {
    const colores = ["#ff4d6d", "#ffd60a", "#06d6a0", "#118ab2", "#ffffff"];
    const total = Math.floor(64 * escala);

    for (let i = 0; i < total; i++) {
      const particula = document.createElement("span");
      // Arco centrado hacia arriba para una explosión más natural del globo
      const angulo = randomBetween(-Math.PI * 0.9, -Math.PI * 0.1);
      const distancia = randomBetween(55, 170) * escala;
      const dx = Math.cos(angulo) * distancia;
      const dy = Math.sin(angulo) * distancia;
      const gravedad = randomBetween(70, 180) * escala;
      const drift = randomBetween(-35, 35);
      const giroInicial = randomBetween(-120, 120);
      const giroFinal = giroInicial + randomBetween(240, 620);
      const duracion = randomBetween(850, 1450);
      const formaCircular = Math.random() < 0.42;

      particula.style.position = "fixed";
      particula.style.left = `${x}px`;
      particula.style.top = `${y}px`;
      particula.style.width = `${randomBetween(4, 10)}px`;
      particula.style.height = formaCircular
        ? `${randomBetween(4, 10)}px`
        : `${randomBetween(10, 18)}px`;
      particula.style.background =
        colores[Math.floor(Math.random() * colores.length)];
      particula.style.borderRadius = formaCircular ? "999px" : "2px";
      particula.style.pointerEvents = "none";
      particula.style.zIndex = "10001";
      particula.style.transform = `translate(-50%, -50%) rotate(${giroInicial}deg)`;
      particula.style.boxShadow = "0 0 4px rgba(255,255,255,0.35)";

      document.body.appendChild(particula);

      particula.animate(
        [
          {
            transform: `translate(-50%, -50%) rotate(${giroInicial}deg) scale(1)`,
            opacity: 1,
          },
          {
            transform: `translate(calc(-50% + ${dx * 0.55}px), calc(-50% + ${dy * 0.55}px)) rotate(${giroFinal * 0.5}deg) scale(0.92)`,
            opacity: 1,
            offset: 0.4,
          },
          {
            transform: `translate(calc(-50% + ${dx + drift}px), calc(-50% + ${dy + gravedad}px)) rotate(${giroFinal}deg) scale(0.5)`,
            opacity: 0,
          },
        ],
        {
          duration: duracion,
          easing: "cubic-bezier(0.22, 0.7, 0.2, 1)",
          fill: "forwards",
        },
      );

      setTimeout(() => particula.remove(), duracion + 80);
    }
  }

  function obtenerOrigenExplosion(rect) {
    // El PNG incluye cuerda; estimamos el "cuerpo" del globo con base en su ancho.
    const alturaCuerpo = Math.min(rect.height * 0.42, rect.width * 1.25);
    const centroX =
      rect.left +
      rect.width * 0.5 +
      randomBetween(-rect.width * 0.12, rect.width * 0.12);
    const centroY =
      rect.top +
      alturaCuerpo * 0.42 +
      randomBetween(-alturaCuerpo * 0.08, alturaCuerpo * 0.08);

    return {
      x: centroX,
      y: Math.max(12, centroY),
    };
  }

  function crearGlobo() {
    const globo = document.createElement("div");
    globo.className = "globo-item";

    const img = document.createElement("img");
    img.className = "globo";
    img.src = GLOBOS[Math.floor(Math.random() * GLOBOS.length)];
    img.alt = "Globo decorativo";

    const ancho = randomBetween(85, 145);
    globo.style.width = `${ancho}px`;
    globo.style.left = `${randomBetween(0, Math.max(0, window.innerWidth - ancho))}px`;
    globo.style.opacity = `${randomBetween(0.85, 1)}`;

    globo.appendChild(img);
    globosContainer.appendChild(globo);

    const data = {
      el: globo,
      x: parseFloat(globo.style.left),
      y: window.innerHeight + randomBetween(20, 320),
      speedY: randomBetween(0.6, 1.5),
      driftX: randomBetween(-0.25, 0.25),
      ancho,
      popped: false,
    };

    globo.style.top = `${data.y}px`;

    function explotar() {
      if (data.popped) return;
      data.popped = true;

      const rect = globo.getBoundingClientRect();
      const origen = obtenerOrigenExplosion(rect);
      lanzarConfeti(origen.x, origen.y, randomBetween(1, 1.25));
      globo.classList.add("globo-pop");

      setTimeout(() => {
        globo.remove();
        const idx = globosActivos.indexOf(data);
        if (idx >= 0) globosActivos.splice(idx, 1);
        setTimeout(crearGlobo, randomBetween(150, 700));
      }, 240);
    }

    globo.addEventListener("click", explotar);
    data.explotar = explotar;
    globosActivos.push(data);
  }

  function animarGlobos() {
    for (let i = 0; i < globosActivos.length; i++) {
      const g = globosActivos[i];
      if (g.popped) continue;

      g.y -= g.speedY;
      g.x += g.driftX;

      if (g.x < -100) g.x = window.innerWidth;
      if (g.x > window.innerWidth) g.x = -80;

      g.el.style.left = `${g.x}px`;
      g.el.style.top = `${g.y}px`;

      // Explota automáticamente cuando toca el techo
      if (g.y <= 0) {
        g.explotar();
      }
    }

    requestAnimationFrame(animarGlobos);
  }

  let globosIniciados = false;

  function iniciarGlobos() {
    if (globosIniciados) return;
    globosIniciados = true;

    for (let i = 0; i < MAX_GLOBOS; i++) {
      setTimeout(crearGlobo, i * 320);
    }

    animarGlobos();
  }

  window.addEventListener("resize", () => {
    globosActivos.forEach((g) => {
      g.x = Math.min(g.x, window.innerWidth - 80);
    });
  });

  onLightsOn = iniciarGlobos;
  if (!overlay || overlay.classList.contains("hidden")) {
    iniciarGlobos();
  }
}
