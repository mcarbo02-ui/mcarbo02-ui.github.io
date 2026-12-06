const MILESTONES = [
  {
    label: "Capítulo 1",
    title: "Relieves de la naturaleza",
    description:
      "\"Todo el mundo tiene tanto miedo a equivocarse, pero, siendo honesta, yo estoy lista para fallar.\" <br>- Rosalía, 2025",
    image: "src/img/Capitulo1.jpeg",
    fullText: [
      "No todo sale siempre a la primera, y mucho menos cuando lo intentamos por primera vez. Considero que estos relieves no solo plasman la naturaleza que rodea a la universidad, sino también una lección esencial que muchas veces nos cuesta asimilar: no rendirse ni venirse abajo ante el fracaso, porque lo verdaderamente importante es aprender de nuestros errores. De hecho, creo que equivocarse es fundamental; no solo nos deja una enseñanza, sino que nos permite transformar ese tropiezo en motivación para sacar nuestra mejor versión.",
      "Creo que esta técnica es ideal para llevarla al aula, ya que ofrece un proceso en el que los niños y niñas disfrutan y aprendan a través del arte, descubren su entorno, pierden el miedo a equivocarse y se enfrentan a situaciones que les enseñan a gestionar su frustración."
    ],
    gallery: [
      "src/img/Cap1_1.jpeg",
      "src/img/Cap1_2.jpeg",
      {
        src: "src/img/Cap1_3.jpeg",
        caption: "Al final, tras múltiples intentos, quedé muy orgullosa del resultado."
      }
    ]
  },
  {
    label: "Capítulo 2",
    title: "El arte en las celebraciones",
    description:
      "\"El duelo es todo el amor no expresado que nos queda por dar, un dolor hermoso que prefiero conservar como prueba de lo mucho que la quise\" <br>- Andrew Garfield, 2021",
    image: "src/img/Capitulo2.jpeg",
    fullText: [
      "Nunca antes me había planteado que el tema de la muerte pudiera tratarse y enseñarse en clase. Aunque es un asunto delicado, creo que, como todo, depende del enfoque que se le dé. De estos dos días de trabajo, considero que lo que más me ha impactado ha sido que la profesora nos diera libertad para crear lo que quisiéramos, algo poco habitual, ya que normalmente se espera que todo el alumnado haga exactamente lo mismo. Opino que fomentar esta autonomía es fundamental, puesto que todos hemos colaborado hacia un objetivo común, pero aportando cada uno desde su propia perspectiva, y es precisamente de ahí de donde nacen las diferentes opiniones que nos enriquecen.",
      "La actividad finalizó con una merienda y ofrenda en la que cada uno explicó a quién dedicaba su trabajo, lo que hizo que nos conociéramos un poco más y conectáramos como grupo. Al final, ha sido una celebración en la que hemos compartido y pensado en los demás. Me parece fundamental abordar estos temas en la escuela por todo lo que implican, y tengo claro que, en mi futuro como docente, lo llevaré a cabo."
    ],
    gallery: [
      "src/img/Cap2_1.jpeg",
      "src/img/Cap2_2.jpeg",
      {
        src: "src/img/Cap2_3.jpeg",
        caption: "El arte de compartir y apreciar."
      }
    ]
  },
  {
    label: "Capítulo 3",
    title: "La instalación artística",
    description:
      "La mitad del camino: equilibrio entre lo recorrido y lo que aún queda por descubrir.",
    image: "src/img/Capitulo3.jpeg"
  },
  {
    label: "Capítulo 4",
    title: "Bordando el impacto",
    description:
      "Momentos de calma para observar los matices, las texturas y la atmósfera del cuarto capítulo.",
    image: "src/img/Capitulo4.jpeg"
  },
  {
    label: "Capítulo 5",
    title: "Máscaras en la Educación Infantil",
    description:
      "El quinto y último capítulo reúne todo lo vivido en una imagen serena de despedida.",
    image: "src/img/Capitulo5.jpeg"
  }
];

const FALLBACK_SVG =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="560" viewBox="0 0 800 560">
      <rect width="800" height="560" fill="#f4f4f5"/>
      <circle cx="400" cy="280" r="96" fill="none" stroke="#d4d4d8" stroke-width="1.5"/>
      <line x1="240" y1="280" x2="560" y2="280" stroke="#e4e4e7" stroke-width="1.5"/>
    </svg>`
  );

const viewport = document.getElementById("timeline-viewport");
const itemsContainer = document.getElementById("timeline-items");
const axisEl = itemsContainer.querySelector(".timeline-axis");
const progressBar = document.getElementById("progress-bar");
const currentYearEl = document.getElementById("current-year");
const counterTextEl = document.getElementById("counter-text");
const btnPrev = document.getElementById("btn-prev");
const btnNext = document.getElementById("btn-next");

const modalBackdrop = document.getElementById("modal-backdrop");
const modalCard = document.getElementById("modal-card");
const modalClose = document.getElementById("modal-close");
const modalImg = document.getElementById("modal-img");
const modalGallery = document.getElementById("modal-gallery");
const modalYear = document.getElementById("modal-year");
const modalTitle = document.getElementById("modal-title");
const modalDesc = document.getElementById("modal-desc");

let cardElements = [];
let cardCenters = [];
let scrollTicking = false;

/**
 * Construye los hitos alternando arriba (top) y abajo (bottom).
 */
function renderTimeline() {
  const fragment = document.createDocumentFragment();

  MILESTONES.forEach((item, index) => {
    const positionClass = index % 2 === 0 ? "timeline-item--top" : "timeline-item--bottom";

    const article = document.createElement("article");
    article.className = `timeline-item ${positionClass}`;
    article.dataset.index = String(index);
    article.dataset.label = item.label;

    const stem = document.createElement("span");
    stem.className = "timeline-stem";
    stem.setAttribute("aria-hidden", "true");

    const node = document.createElement("span");
    node.className = "timeline-node";
    node.setAttribute("aria-hidden", "true");

    const card = document.createElement("div");
    card.className = "timeline-card";
    card.setAttribute("role", "button");
    card.setAttribute("tabindex", "0");
    card.setAttribute("aria-label", `${item.label}: ${item.title}`);

    const media = document.createElement("div");
    media.className = "card-media";

    const img = document.createElement("img");
    img.src = item.image;
    img.alt = item.title;
    img.loading = "lazy";
    img.decoding = "async";
    img.draggable = false;
    img.addEventListener("error", () => {
      img.src = FALLBACK_SVG;
    });
    media.appendChild(img);

    const content = document.createElement("div");
    content.className = "card-content";
    content.innerHTML = `
      <div class="card-meta">
        <span class="card-year">${item.label}</span>
      </div>
      <h3 class="card-title">${item.title}</h3>
      <p class="card-desc">${item.description}</p>
    `;

    card.appendChild(media);
    card.appendChild(content);

    card.addEventListener("click", () => {
      if (!dragState.moved) openModal(item);
    });
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openModal(item);
      }
    });

    article.appendChild(stem);
    article.appendChild(node);
    article.appendChild(card);
    fragment.appendChild(article);
  });

  itemsContainer.appendChild(fragment);
  cardElements = Array.from(itemsContainer.querySelectorAll(".timeline-item"));
  cacheCardCenters();
  updateCounter(0);
}

function cacheCardCenters() {
  const containerOffset = itemsContainer.offsetLeft;
  cardCenters = cardElements.map((el) => containerOffset + el.offsetLeft + el.offsetWidth / 2);

  if (axisEl && cardElements.length > 0) {
    const lastEl = cardElements[cardElements.length - 1];
    axisEl.style.width = `${lastEl.offsetLeft + lastEl.offsetWidth / 2}px`;
  }
}

/**
 * Revela los hitos conforme entran en el viewport horizontal.
 */
function setupRevealObserver() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
        }
      });
    },
    { root: viewport, threshold: 0.15 }
  );

  cardElements.forEach((el) => observer.observe(el));
}

/**
 * Actualiza barra de progreso, año activo y contador.
 */
function updateProgress() {
  scrollTicking = false;
  const maxScroll = viewport.scrollWidth - viewport.clientWidth;
  const pct = maxScroll > 0 ? (viewport.scrollLeft / maxScroll) * 100 : 0;
  progressBar.style.width = `${Math.min(100, Math.max(0, pct))}%`;

  const viewportCenter = viewport.scrollLeft + viewport.clientWidth / 2;
  let closestIdx = 0;
  let minDistance = Infinity;

  for (let i = 0; i < cardCenters.length; i++) {
    const dist = Math.abs(cardCenters[i] - viewportCenter);
    if (dist < minDistance) {
      minDistance = dist;
      closestIdx = i;
    }
  }

  updateCounter(closestIdx);
}

function onViewportScroll() {
  if (!scrollTicking) {
    scrollTicking = true;
    requestAnimationFrame(updateProgress);
  }
}

function updateCounter(index) {
  const active = MILESTONES[index];
  if (!active) return;
  currentYearEl.textContent = active.label;
  const currentStr = String(index + 1).padStart(2, "0");
  const totalStr = String(MILESTONES.length).padStart(2, "0");
  counterTextEl.textContent = `${currentStr} / ${totalStr}`;
}

/**
 * Convierte el scroll vertical de la rueda del ratón en desplazamiento horizontal.
 */
viewport.addEventListener(
  "wheel",
  (e) => {
    if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
      e.preventDefault();
      viewport.scrollLeft += e.deltaY * 1.15;
    }
  },
  { passive: false }
);

viewport.addEventListener("scroll", onViewportScroll, { passive: true });
window.addEventListener("resize", () => {
  cacheCardCenters();
  onViewportScroll();
});

/**
 * Soporte para arrastrar con el ratón (drag-to-scroll).
 */
const dragState = {
  active: false,
  moved: false,
  startX: 0,
  scrollStart: 0
};

viewport.addEventListener("pointerdown", (e) => {
  if (e.button !== 0) return;
  dragState.active = true;
  dragState.moved = false;
  dragState.startX = e.clientX;
  dragState.scrollStart = viewport.scrollLeft;
  viewport.classList.add("is-dragging");
});

window.addEventListener("pointermove", (e) => {
  if (!dragState.active) return;
  const delta = e.clientX - dragState.startX;
  if (Math.abs(delta) > 5) dragState.moved = true;
  viewport.scrollLeft = dragState.scrollStart - delta;
});

window.addEventListener("pointerup", () => {
  if (!dragState.active) return;
  dragState.active = false;
  viewport.classList.remove("is-dragging");
  setTimeout(() => {
    dragState.moved = false;
  }, 50);
});

/**
 * Botones y teclado para navegar paso a paso.
 */
function scrollByStep(direction) {
  const step = Math.min(420, viewport.clientWidth * 0.65);
  viewport.scrollBy({ left: direction * step, behavior: "smooth" });
}

btnPrev.addEventListener("click", () => scrollByStep(-1));
btnNext.addEventListener("click", () => scrollByStep(1));

window.addEventListener("keydown", (e) => {
  if (modalBackdrop.classList.contains("is-open")) {
    if (e.key === "Escape") closeModal();
    return;
  }
  if (e.key === "ArrowRight") scrollByStep(1);
  if (e.key === "ArrowLeft") scrollByStep(-1);
});

/**
 * Modal de detalle.
 */
function openModal(item) {
  modalYear.textContent = item.label;
  modalTitle.textContent = item.title;
  modalDesc.innerHTML = "";
  modalGallery.innerHTML = "";
  modalCard.classList.remove(
    "modal-card--text-lg",
    "modal-card--text-md",
    "modal-card--text-sm"
  );

  if (item.fullText && item.gallery) {
    modalCard.classList.add("modal-card--chapter");

    const totalChars = item.fullText.join("").length;
    if (totalChars < 500) {
      modalCard.classList.add("modal-card--text-lg");
    } else if (totalChars < 820) {
      modalCard.classList.add("modal-card--text-md");
    } else if (totalChars >= 1100) {
      modalCard.classList.add("modal-card--text-sm");
    }

    item.fullText.forEach((paragraph) => {
      const p = document.createElement("p");
      p.textContent = paragraph;
      modalDesc.appendChild(p);
    });

    item.gallery.forEach((entry, index) => {
      const src = typeof entry === "string" ? entry : entry.src;
      const caption = typeof entry === "string" ? "" : entry.caption;

      const fig = document.createElement("figure");
      fig.className = "modal-gallery-item";

      const frame = document.createElement("div");
      frame.className = "modal-gallery-frame";

      const img = document.createElement("img");
      img.src = src;
      img.alt = `${item.title} — imagen ${index + 1}`;
      img.decoding = "async";
      img.onerror = () => {
        img.src = FALLBACK_SVG;
      };
      frame.appendChild(img);
      fig.appendChild(frame);

      if (caption) {
        const cap = document.createElement("figcaption");
        cap.className = "modal-gallery-caption";
        cap.textContent = caption;
        fig.appendChild(cap);
      }

      modalGallery.appendChild(fig);
    });
  } else {
    modalCard.classList.remove("modal-card--chapter");
    modalImg.src = item.image;
    modalImg.alt = item.title;
    modalImg.onerror = () => {
      modalImg.src = FALLBACK_SVG;
    };
    const p = document.createElement("p");
    p.textContent = item.description;
    modalDesc.appendChild(p);
  }

  modalBackdrop.classList.add("is-open");
  modalBackdrop.setAttribute("aria-hidden", "false");
  modalClose.focus();
}

function closeModal() {
  modalBackdrop.classList.remove("is-open");
  modalBackdrop.setAttribute("aria-hidden", "true");
}

modalClose.addEventListener("click", closeModal);
modalBackdrop.addEventListener("click", (e) => {
  if (e.target === modalBackdrop) closeModal();
});

/**
 * Estrellitas minimalistas en el fondo con movimiento suave.
 */
function initStarfield() {
  const canvas = document.getElementById("starfield");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const STAR_COUNT = 55;
  let width = 0;
  let height = 0;
  let stars = [];

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function createStars() {
    stars = Array.from({ length: STAR_COUNT }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      size: i % 3 === 0 ? 8 + Math.random() * 8 : 2.5 + Math.random() * 2.5,
      isSparkle: i % 3 === 0,
      vx: (Math.random() - 0.35) * 0.22,
      vy: -(0.14 + Math.random() * 0.26),
      alpha: 0.55 + Math.random() * 0.4,
      phase: Math.random() * Math.PI * 2,
      twinkleSpeed: 0.015 + Math.random() * 0.02,
      isWhite: i % 3 !== 0
    }));
  }

  function drawSparkle(x, y, r, color) {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(x, y - r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.quadraticCurveTo(x, y, x, y + r);
    ctx.quadraticCurveTo(x, y, x - r, y);
    ctx.quadraticCurveTo(x, y, x, y - r);
    ctx.fill();
  }

  function frame() {
    ctx.clearRect(0, 0, width, height);

    for (const s of stars) {
      if (!reduceMotion) {
        s.x += s.vx;
        s.y += s.vy;
        s.phase += s.twinkleSpeed;

        if (s.y < -12) s.y = height + 12;
        if (s.x < -12) s.x = width + 12;
        if (s.x > width + 12) s.x = -12;
      }

      const opacity = Math.max(0.3, Math.min(1, s.alpha + Math.sin(s.phase) * 0.25));
      const color = s.isWhite
        ? `rgba(255, 255, 255, ${opacity.toFixed(2)})`
        : `rgba(155, 118, 210, ${(opacity * 0.85).toFixed(2)})`;

      if (s.isSparkle) {
        drawSparkle(s.x, s.y, s.size, color);
      } else {
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    if (!reduceMotion) {
      requestAnimationFrame(frame);
    }
  }

  resize();
  createStars();
  frame();

  window.addEventListener("resize", () => {
    resize();
    createStars();
    if (reduceMotion) frame();
  });
}

// Inicialización
renderTimeline();
setupRevealObserver();
updateProgress();
initStarfield();
