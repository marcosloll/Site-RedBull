// Animação ao rolar
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visivel");
      }
    });
  },
  { threshold: 0.1 },
);

document
  .querySelectorAll(
    ".secao-conteudo, .modalidade-card, .atleta-destaque, .atleta-card",
  )
  .forEach((el) => observer.observe(el));

// Contador animado
const counterObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.querySelectorAll(".counter-number").forEach((counter) => {
          const target = parseInt(counter.dataset.target);
          const step = target / (2000 / 16);
          let current = 0;
          const timer = setInterval(() => {
            current += step;
            if (current >= target) {
              counter.textContent = target;
              clearInterval(timer);
            } else {
              counter.textContent = Math.floor(current);
            }
          }, 16);
        });
        counterObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.3 },
);

counterObserver.observe(document.querySelector(".numeros"));

// Partículas no rodapé
const canvasRodape = document.getElementById("canvas-rodape");
const ctxRodape = canvasRodape.getContext("2d");
const rodape = document.getElementById("rodape");

function resizeRodape() {
  canvasRodape.width = rodape.offsetWidth;
  canvasRodape.height = rodape.offsetHeight;
}

resizeRodape();
window.addEventListener("resize", resizeRodape);

const particulas = Array.from({ length: 60 }, () => ({
  x: Math.random() * canvasRodape.width,
  y: Math.random() * canvasRodape.height,
  r: Math.random() * 2 + 1,
  dx: (Math.random() - 0.5) * 0.6,
  dy: (Math.random() - 0.5) * 0.6,
  alpha: Math.random() * 0.4 + 0.1,
}));

function animarParticulas() {
  ctxRodape.clearRect(0, 0, canvasRodape.width, canvasRodape.height);
  particulas.forEach((p) => {
    ctxRodape.beginPath();
    ctxRodape.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctxRodape.fillStyle = `rgba(255,255,255,${p.alpha})`;
    ctxRodape.fill();
    p.x += p.dx;
    p.y += p.dy;
    if (p.x < 0 || p.x > canvasRodape.width) p.dx *= -1;
    if (p.y < 0 || p.y > canvasRodape.height) p.dy *= -1;
  });
  requestAnimationFrame(animarParticulas);
}

animarParticulas();

// Botão voltar ao topo
const btnTopo = document.getElementById("btn-topo");
window.addEventListener("scroll", () => {
  if (window.scrollY > 400) {
    btnTopo.classList.add("visivel");
  } else {
    btnTopo.classList.remove("visivel");
  }
});

// Menu hamburguer
// Menu hamburguer
const toggleBtn = document.getElementById("toggle_btn");
const toggleBtnIcon = document.querySelector(".toggle_btn i");
const dropDownMenu = document.getElementById("dropdown");

toggleBtn.onclick = function () {
  dropDownMenu.classList.toggle("open");
  const isOpen = dropDownMenu.classList.contains("open");
  toggleBtnIcon.classList = isOpen ? "fa-solid fa-xmark" : "fa-solid fa-bars";
};

function toggleMenu() {
  dropDownMenu.classList.remove("open");
  toggleBtnIcon.classList = "fa-solid fa-bars";
}

// Fecha o menu ao redimensionar para desktop
window.addEventListener("resize", () => {
  if (window.innerWidth > 768) {
    dropDownMenu.classList.remove("open");
    toggleBtnIcon.classList = "fa-solid fa-bars";
  }
});
