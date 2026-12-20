const SECTION_TITLES = ["Experiencia", "Aplicación en el aula", "Reflexión"];

const EXAMPLE_SECTION = {
  paragraphs: [
    "Este es un bloque de ejemplo para visualizar cómo se mostrará el contenido de cada sección al pulsar sobre su título.",
    "Aquí podrás incluir tus textos, reflexiones y fotografías correspondientes a la experiencia, la aplicación en el aula o la reflexión de cada cuadro."
  ],
  image: "src/img/Cap1_1.jpeg",
  caption: "Ejemplo de imagen y pie de foto dentro de la sección."
};

const MILESTONES = [
  {
    label: "Cuadro 1",
    title: "Relieves de la naturaleza",
    description:
      "\"Todo el mundo tiene tanto miedo a equivocarse, pero, siendo honesta, yo estoy lista para fallar.\" <br>- Rosalía, 2025",
    image: "src/img/Capitulo1.jpeg",
    sections: {
      "Experiencia": {
        paragraphs: [
          "Nunca había probado esta técnica de relieves con yeso. Sí que había trabajado antes con la arcilla, pero me ha parecido muy interesante ver cómo interactúan ambos materiales, sus distintos tiempos de secado y la diferencia de acabados. Algo clave que descubrí es la importancia de que los moldes tengan suficiente grosor para que la pieza no se estropee; de hecho, necesité varios intentos hasta lograr que una figura saliera entera sin romperse. Por otro lado, me llamó mucho la atención que no todos los elementos de la naturaleza se plasmaban igual: si querías un resultado más marcado, convenía elegir piezas con texturas pronunciadas, puntas o semillas, y comprobar esa diferencia me resultó muy interesante. Otra cosa que me encantó fue que después cada uno pintara sus figuras como quisiera, lo que hizo que surgieran combinaciones muy variadas y algunas que nunca hubiera imaginado. Considero que esta técnica tiene algo muy especial, no solo por todo lo que aprendes durante el proceso, sino también porque el resultado final refleja tanto la diversidad de la naturaleza que rodea nuestra facultad como la variedad de personalidades de nuestra clase."
        ],
        images: [
          "src/img/Cap1_1.jpeg",
          "src/img/Cap1_2.jpeg",
          "src/img/Cap1_3.jpeg"
        ],
        groupCaption: "Materiales: Yeso y arcilla"
      },
      "Aplicación en el aula": {
        paragraphs: [
          "Creo que es una técnica ideal para llevar al aula, ya que permite que el alumnado disfrute y aprenda a través del arte, explore su entorno, pierda el miedo a equivocarse y sepa gestionar la frustración cuando algo no sale a la primera. Además, el resultado es muy vistoso y permite trabajar contenidos de muchas otras áreas."
        ],
        images: [
          "src/img/Cap1_1.jpeg",
          "src/img/Cap1_2.jpeg",
          "src/img/Cap1_3.jpeg"
        ],
        groupCaption: "Materiales: Yeso y arcilla"
      },
      "Reflexión": {
        paragraphs: [
          "No todo sale bien al principio, y menos aún cuando probamos algo por primera vez. Considero que estos relieves no solo plasman la naturaleza que rodea a la universidad, sino también una lección esencial que muchas veces nos cuesta asimilar: no rendirse ni venirse abajo ante el fracaso, porque lo verdaderamente importante es aprender de nuestros errores. De hecho, creo que equivocarse es fundamental; no solo nos deja una enseñanza, sino que me gusta pensar que el fracaso es el motor que a veces podemos llegar a necesitar para motivarnos y sacar nuestra mejor versión."
        ],
        images: [
          "src/img/Cap1_1.jpeg",
          "src/img/Cap1_2.jpeg",
          "src/img/Cap1_3.jpeg"
        ],
        groupCaption: "Materiales: Yeso y arcilla"
      }
    }
  },
  {
    label: "Cuadro 2",
    title: "El arte en las celebraciones",
    description:
      "\"El duelo es todo el amor no expresado que nos queda por dar, un dolor hermoso que prefiero conservar como prueba de lo mucho que la quise\" <br>- Andrew Garfield, 2021",
    image: "src/img/Capitulo2.jpeg"
  },
  {
    label: "Cuadro 3",
    title: "La instalación artística",
    description:
      "La mitad del camino: equilibrio entre lo recorrido y lo que aún queda por descubrir.",
    image: "src/img/Capitulo3.jpeg"
  },
  {
    label: "Cuadro 4",
    title: "Bordando el impacto",
    description:
      "Momentos de calma para observar los matices, las texturas y la atmósfera del cuarto capítulo.",
    image: "src/img/Capitulo4.jpeg"
  },
  {
    label: "Cuadro 5",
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
const progressBar = document.getElementById("progress-bar");
const currentYearEl = document.getElementById("current-year");
const counterTextEl = document.getElementById("counter-text");
const btnPrev = document.getElementById("btn-prev");
const btnNext = document.getElementById("btn-next");

const modalBackdrop = document.getElementById("modal-backdrop");
const modalCard = document.getElementById("modal-card");
const modalClose = document.getElementById("modal-close");
const modalMenuView = document.getElementById("modal-menu-view");
const modalSections = document.getElementById("modal-sections");
const modalYear = document.getElementById("modal-year");
const modalTitle = document.getElementById("modal-title");
const modalDetailView = document.getElementById("modal-detail-view");
const modalBack = document.getElementById("modal-back");
const modalDetailKicker = document.getElementById("modal-detail-kicker");
const modalDetailTitle = document.getElementById("modal-detail-title");
const modalDetailDesc = document.getElementById("modal-detail-desc");
const modalDetailMedia = document.getElementById("modal-detail-media");

let cardElements = [];
let cardCenters = [];
let scrollTicking = false;

/**
 * Construye cada capítulo como un cuadro enmarcado con su cartel debajo.
 */
function renderTimeline() {
  const fragment = document.createDocumentFragment();

  MILESTONES.forEach((item, index) => {
    const article = document.createElement("article");
    article.className = "timeline-item";
    article.dataset.index = String(index);
    article.dataset.label = item.label;

    const card = document.createElement("div");
    card.className = "timeline-card";
    card.setAttribute("role", "button");
    card.setAttribute("tabindex", "0");
    card.setAttribute("aria-label", `${item.label}: ${item.title}`);

    const frame = document.createElement("div");
    frame.className = "card-frame";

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
    const frameOverlay = document.createElement("img");
    frameOverlay.className = "frame-overlay";
    frameOverlay.src = "src/img/MarcoCuadro.jpeg";
    frameOverlay.alt = "";
    frameOverlay.setAttribute("aria-hidden", "true");
    frameOverlay.decoding = "async";
    frameOverlay.draggable = false;

    media.appendChild(img);
    frame.appendChild(media);
    frame.appendChild(frameOverlay);

    const content = document.createElement("div");
    content.className = "card-content";
    content.innerHTML = `
      <div class="card-meta">
        <span class="card-year">${item.label}</span>
      </div>
      <h3 class="card-title">${item.title}</h3>
      <p class="card-desc">${item.description}</p>
    `;

    card.appendChild(frame);
    card.appendChild(content);

    card.addEventListener("click", () => {
      if (!dragState.moved) openModal(item, frame);
    });
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openModal(item, frame);
      }
    });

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
 * Convierte el scroll vertical de la rueda del ratón en cambio de cuadro (uno por vez).
 */
let wheelLocked = false;

viewport.addEventListener(
  "wheel",
  (e) => {
    if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
      e.preventDefault();
      if (wheelLocked || Math.abs(e.deltaY) < 4) return;
      wheelLocked = true;
      scrollByStep(e.deltaY > 0 ? 1 : -1);
      setTimeout(() => {
        wheelLocked = false;
      }, 360);
    }
  },
  { passive: false }
);

viewport.addEventListener("scroll", onViewportScroll, { passive: true });
window.addEventListener("resize", () => {
  cacheCardCenters();
  onViewportScroll();
  if (!modalDetailView.hidden) fitDetailText();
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
  const step = viewport.clientWidth;
  viewport.scrollBy({ left: direction * step, behavior: "smooth" });
}

btnPrev.addEventListener("click", () => scrollByStep(-1));
btnNext.addEventListener("click", () => scrollByStep(1));

window.addEventListener("keydown", (e) => {
  if (modalBackdrop.classList.contains("is-open")) {
    if (e.key === "Escape") {
      if (!modalDetailView.hidden) {
        showMenuView();
      } else {
        closeModal();
      }
    }
    return;
  }
  if (e.key === "ArrowRight") scrollByStep(1);
  if (e.key === "ArrowLeft") scrollByStep(-1);
});

/**
 * Modal de detalle: muestra las 3 secciones y abre el bloque de ejemplo al pulsar.
 */
function showMenuView() {
  modalCard.classList.remove("modal-card--detail");
  modalDetailView.hidden = true;
  modalMenuView.hidden = false;
}

const modalDetailBody = modalDetailView.querySelector(".modal-detail-body");

function fitDetailText() {
  let size = 18.5;
  let line = 1.76;
  modalDetailDesc.style.fontSize = `${size}px`;
  modalDetailDesc.style.lineHeight = String(line);

  while (modalDetailBody.scrollHeight > modalDetailBody.clientHeight && size > 14.5) {
    size -= 0.5;
    line = Math.max(1.56, line - 0.02);
    modalDetailDesc.style.fontSize = `${size}px`;
    modalDetailDesc.style.lineHeight = line.toFixed(2);
  }
}

function openSectionDetail(item, sectionTitle) {
  const data = (item.sections && item.sections[sectionTitle]) || EXAMPLE_SECTION;

  modalDetailKicker.textContent = `${item.label} · ${item.title}`;
  modalDetailTitle.textContent = sectionTitle;
  modalDetailDesc.innerHTML = "";
  modalDetailMedia.innerHTML = "";
  modalDetailBody.scrollTop = 0;

  data.paragraphs.forEach((text) => {
    const p = document.createElement("p");
    p.textContent = text;
    modalDetailDesc.appendChild(p);
  });

  const galleryItems = data.images
    ? data.images
    : [{ src: data.image, caption: data.caption }];

  galleryItems.forEach((entry, index) => {
    const src = typeof entry === "string" ? entry : entry.src;
    const caption = typeof entry === "string" ? "" : entry.caption;

    const fig = document.createElement("figure");
    fig.className = "modal-detail-figure";

    const frame = document.createElement("div");
    frame.className = "modal-detail-frame";

    const img = document.createElement("img");
    img.src = src;
    img.alt = `${item.title} — ${sectionTitle} (${index + 1})`;
    img.decoding = "async";
    img.onerror = () => {
      img.src = FALLBACK_SVG;
    };
    frame.appendChild(img);
    fig.appendChild(frame);

    if (caption) {
      const cap = document.createElement("figcaption");
      cap.className = "modal-detail-caption";
      cap.textContent = caption;
      fig.appendChild(cap);
    }

    modalDetailMedia.appendChild(fig);
  });

  if (data.groupCaption) {
    const groupCap = document.createElement("p");
    groupCap.className = "modal-detail-group-caption";
    groupCap.textContent = data.groupCaption;
    modalDetailMedia.appendChild(groupCap);
  }
  modalMenuView.hidden = true;
  modalDetailView.hidden = false;
  modalCard.classList.add("modal-card--detail");
  requestAnimationFrame(fitDetailText);
}

function openModal(item, sourceEl) {
  modalYear.textContent = item.label;
  modalTitle.textContent = item.title;
  modalSections.innerHTML = "";
  showMenuView();

  SECTION_TITLES.forEach((sectionTitle, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "modal-section-btn";
    btn.innerHTML = `
      <span class="modal-section-left">
        <span class="modal-section-num">0${idx + 1}</span>
        <span class="modal-section-name">${sectionTitle}</span>
      </span>
      <span class="modal-section-arrow" aria-hidden="true">→</span>
    `;
    btn.addEventListener("click", () => openSectionDetail(item, sectionTitle));
    modalSections.appendChild(btn);
  });

  modalBackdrop.style.setProperty("--painting-bg", `url("${item.image}")`);

  if (sourceEl) {
    const rect = sourceEl.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = cx - window.innerWidth / 2;
    const dy = cy - window.innerHeight / 2;

    modalCard.style.setProperty("--origin-x", `${dx}px`);
    modalCard.style.setProperty("--origin-y", `${dy}px`);
    modalCard.style.setProperty("--origin-scale", "0.24");
    document.body.style.setProperty("--zoom-origin", `${cx}px ${cy}px`);
  } else {
    modalCard.style.setProperty("--origin-x", "0px");
    modalCard.style.setProperty("--origin-y", "0px");
    modalCard.style.setProperty("--origin-scale", "0.92");
    document.body.style.setProperty("--zoom-origin", "50% 50%");
  }

  void modalCard.offsetWidth;
  document.body.classList.add("is-modal-open");
  modalBackdrop.classList.add("is-open");
  modalBackdrop.setAttribute("aria-hidden", "false");
  modalClose.focus();
}

modalBack.addEventListener("click", showMenuView);

function closeModal() {
  document.body.classList.remove("is-modal-open");
  modalBackdrop.classList.remove("is-open");
  modalBackdrop.setAttribute("aria-hidden", "true");
}

modalClose.addEventListener("click", closeModal);
modalBackdrop.addEventListener("click", (e) => {
  if (e.target === modalBackdrop) closeModal();
});

// Inicialización
renderTimeline();
setupRevealObserver();
updateProgress();
