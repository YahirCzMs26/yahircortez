const CONFIG_CONTACTO = {
  correoGmail: "cortezmoralesk55@gmail.com"
};

const DETALLES_EXPERIENCIA = {
  "exp-practicas-1": {
    categoria: "Prácticas",
    claseCategoria: "category-practicas",
    periodo: "2025 – 2026",
    titulo: "Prácticas Profesionales en Soporte y Desarrollo de TI",
    organizacion: "Organización / Dependencia Receptora (Personalizar)",
    resumen:
      "Participación en el análisis de requerimientos internos, mejora de módulos de gestión de información y documentación de procesos operativos en áreas administrativas.",
    contexto:
      "Apoyar la modernización de registros internos y fortalecer la organización de datos y soporte técnico para el personal operativo.",
    solucion:
      "Levantamiento de requerimientos con usuarios finales, estructuración de consultas SQL, ajustes en la interfaz web y elaboración de manuales técnicos y de usuario.",
    resultados:
      "Mayor agilidad en la consulta de reportes internos, reducción de capturas duplicadas y entrega de documentación formal de respaldo.",
    etiquetas: ["Desarrollo Web", "Bases de Datos", "Documentación", "Soporte TI"],
    documentos: [
      {
        tipo: "PDF",
        etiqueta: "Reporte de prácticas (.pdf)",
        ruta: "documentos/practicas-profesionales-reporte.pdf"
      }
    ]
  },

  "exp-internacional-1": {
    categoria: "Internacional",
    claseCategoria: "category-internacional",
    periodo: "2025",
    titulo: "Colaboración Internacional Interinstitucional (COIL / Proyecto Conjunto)",
    organizacion: "Universidad Veracruzana · Institución Aliada (Personalizar)",
    resumen:
      "Trabajo colaborativo en equipo internacional para el diagnóstico tecnológico y diseño de una propuesta digital con enfoque intercultural, comunicación remota y entregas estructuradas.",
    contexto:
      "Integrar perspectivas técnicas y organizacionales entre estudiantes de distintas instituciones para atender una problemática común mediante tecnologías de información.",
    solucion:
      "Coordinación semanal de entregables, definición de arquitectura funcional, documentación compartida y presentación conjunta de resultados.",
    resultados:
      "Entrega de memoria técnica y presentación final aprobada por docentes evaluadores de ambas instituciones.",
    etiquetas: ["Trabajo Multicultural", "Gestión de TI", "Propuesta Digital", "Comunicación Remota"],
    documentos: [
      {
        tipo: "DOCX",
        etiqueta: "Memoria del proyecto (.docx)",
        ruta: "documentos/colaboracion-internacional-memoria.docx"
      },
      {
        tipo: "PDF",
        etiqueta: "Constancia",
        ruta: "documentos/ColabInter.pdf"
      }
    ]
  },

  "exp-proyecto-1": {
    categoria: "Proyectos",
    claseCategoria: "category-proyectos",
    periodo: "2025",
    titulo: "Sistema Web y Base de Datos para Gestión Organizacional",
    organizacion: "Proyecto Académico / Aplicado",
    resumen:
      "Diseño e implementación de una aplicación web full-stack con modelo relacional normalizado, control de usuarios y generación de reportes para agilizar el seguimiento interno.",
    contexto:
      "Centralizar el control de registros operativos que anteriormente se manejaban en hojas de cálculo dispersas sin validación uniforme.",
    solucion:
      "Modelado de base de datos relacional, desarrollo de vistas limpias y responsivas, control de versiones con Git y documentación de la arquitectura implementada.",
    resultados:
      "Prototipo funcional validado con casos de uso reales, mayor integridad de datos y base escalable para futuras mejoras.",
    etiquetas: ["Full-Stack", "SQL", "Arquitectura Web", "Git & GitHub"],
    documentos: [
      {
        tipo: "PDF",
        etiqueta: "Documentación técnica (.pdf)",
        ruta: "documentos/proyecto-sistema-web-documentacion.pdf"
      }
    ]
  },

  "exp-proyecto-2": {
    categoria: "Proyectos",
    claseCategoria: "category-proyectos",
    periodo: "2024 – 2025",
    titulo: "Prototipo de Monitoreo IoT sobre Entorno Linux",
    organizacion: "Proyecto Tecnológico",
    resumen:
      "Integración de sensores, captura automatizada de lecturas y servidor ligero en Linux para consultar el estado del entorno en tiempo real y almacenar registros históricos.",
    contexto:
      "Diseñar una solución de bajo costo capaz de recolectar datos ambientales de manera continua y disponibilizarlos para su análisis.",
    solucion:
      "Configuración de servicios en Linux, recolección de datos desde dispositivos IoT, almacenamiento estructurado y panel básico de consulta.",
    resultados:
      "Operación estable del flujo de captura y documentación detallada de la arquitectura física y lógica del prototipo.",
    etiquetas: ["Proyectos IoT", "Administración Linux", "Bases de Datos", "Automatización"],
    documentos: [
      {
        tipo: "DOCX",
        etiqueta: "Especificación del proyecto (.docx)",
        ruta: "documentos/proyecto-iot-especificacion.docx"
      }
    ]
  }
};

document.addEventListener("DOMContentLoaded", () => {
  initHeaderAndNavigation();

  initPaginatedGrid({
    filterSelector: ".filter-btn",
    filterAttr: "data-filter",
    cardSelector: ".exp-card",
    cardCategoryAttr: "data-category",
    prevBtnId: "exp-prev-btn",
    nextBtnId: "exp-next-btn",
    statusId: "exp-carousel-status",
    counterId: "exp-carousel-counter",
    dotsId: "exp-carousel-dots",
    getPageSize: () => (window.innerWidth <= 720 ? 1 : 2)
  });

  initPaginatedGrid({
    filterSelector: ".distinction-filter-btn",
    filterAttr: "data-distinction-filter",
    cardSelector: ".distinction-card",
    cardCategoryAttr: "data-distinction-type",
    prevBtnId: "dist-prev-btn",
    nextBtnId: "dist-next-btn",
    statusId: "dist-carousel-status",
    counterId: "dist-carousel-counter",
    dotsId: "dist-carousel-dots",
    getPageSize: () => {
      if (window.innerWidth <= 720) return 1;
      if (window.innerWidth <= 960) return 2;
      return 3;
    }
  });

  initExperienceModal();
  initImageLightbox();
  initContactForm();
  initScrollTop();
  updateCurrentYear();
});

function initHeaderAndNavigation() {
  const header = document.getElementById("header");
  const mobileToggle = document.getElementById("mobile-nav-toggle");
  const navMenu = document.getElementById("nav-menu");
  const navLinks = document.querySelectorAll(".nav-link");

  window.addEventListener(
    "scroll",
    () => {
      if (window.scrollY > 20) {
        header?.classList.add("is-scrolled");
      } else {
        header?.classList.remove("is-scrolled");
      }
    },
    { passive: true }
  );

  if (mobileToggle && navMenu) {
    mobileToggle.addEventListener("click", () => {
      const isOpen = navMenu.classList.toggle("is-open");
      mobileToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.forEach((link) => {
      link.addEventListener("click", () => {
        navMenu.classList.remove("is-open");
        mobileToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  const sections = document.querySelectorAll("main section[id]");
  if (!sections.length || !("IntersectionObserver" in window)) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = entry.target.getAttribute("id");
        navLinks.forEach((link) => {
          const isMatch = link.getAttribute("href") === `#${id}`;
          link.classList.toggle("active", isMatch);
        });
      });
    },
    {
      root: null,
      rootMargin: "-25% 0px -65% 0px",
      threshold: 0
    }
  );

  sections.forEach((section) => observer.observe(section));
}

function initPaginatedGrid(config) {
  const filterButtons = Array.from(document.querySelectorAll(config.filterSelector));
  const allCards = Array.from(document.querySelectorAll(config.cardSelector));
  const prevBtn = document.getElementById(config.prevBtnId);
  const nextBtn = document.getElementById(config.nextBtnId);
  const statusEl = document.getElementById(config.statusId);
  const counterEl = document.getElementById(config.counterId);
  const dotsEl = document.getElementById(config.dotsId);

  if (!allCards.length) return;

  let activeFilter = "all";
  let currentPage = 0;
  let lastPageSize = config.getPageSize();

  const getFilteredCards = () =>
    allCards.filter((card) => {
      if (activeFilter === "all") return true;
      return card.getAttribute(config.cardCategoryAttr) === activeFilter;
    });

  const render = () => {
    const filteredCards = getFilteredCards();
    const pageSize = config.getPageSize();
    const totalItems = filteredCards.length;
    const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));

    if (currentPage >= totalPages) currentPage = totalPages - 1;
    if (currentPage < 0) currentPage = 0;

    const startIndex = currentPage * pageSize;
    const endIndex = Math.min(startIndex + pageSize, totalItems);
    const visibleSet = new Set(filteredCards.slice(startIndex, endIndex));

    allCards.forEach((card) => {
      card.style.display = visibleSet.has(card) ? "flex" : "none";
    });

    const hasMultiplePages = totalPages > 1;

    if (prevBtn) {
      prevBtn.hidden = !hasMultiplePages;
      prevBtn.disabled = currentPage === 0;
    }

    if (nextBtn) {
      nextBtn.hidden = !hasMultiplePages;
      nextBtn.disabled = currentPage >= totalPages - 1;
    }

    if (statusEl) {
      statusEl.hidden = !hasMultiplePages;
    }

    if (counterEl && hasMultiplePages) {
      const firstNum = startIndex + 1;
      const rangeText = firstNum === endIndex ? `${firstNum}` : `${firstNum}–${endIndex}`;
      counterEl.textContent = `${rangeText} de ${totalItems}`;
    }

    if (dotsEl) {
      dotsEl.innerHTML = "";
      if (hasMultiplePages) {
        for (let page = 0; page < totalPages; page++) {
          const dot = document.createElement("button");
          dot.type = "button";
          dot.className = `carousel-dot${page === currentPage ? " is-active" : ""}`;
          dot.setAttribute("aria-label", `Ir a página ${page + 1}`);
          dot.addEventListener("click", () => {
            currentPage = page;
            render();
          });
          dotsEl.appendChild(dot);
        }
      }
    }

    lastPageSize = pageSize;
  };

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      activeFilter = button.getAttribute(config.filterAttr) || "all";
      currentPage = 0;

      filterButtons.forEach((btn) => {
        const isActive = btn === button;
        btn.classList.toggle("active", isActive);
        btn.setAttribute("aria-selected", String(isActive));
      });

      render();
    });
  });

  prevBtn?.addEventListener("click", () => {
    if (currentPage > 0) {
      currentPage -= 1;
      render();
    }
  });

  nextBtn?.addEventListener("click", () => {
    const totalPages = Math.max(1, Math.ceil(getFilteredCards().length / config.getPageSize()));
    if (currentPage < totalPages - 1) {
      currentPage += 1;
      render();
    }
  });

  let resizeTimer = null;
  window.addEventListener("resize", () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      const newPageSize = config.getPageSize();
      if (newPageSize !== lastPageSize) {
        const firstVisibleIndex = currentPage * lastPageSize;
        currentPage = Math.floor(firstVisibleIndex / newPageSize);
        render();
      }
    }, 120);
  });

  render();
}

function initExperienceModal() {
  const modal = document.getElementById("experience-modal");
  const closeBtn = document.getElementById("exp-modal-close");
  const triggers = document.querySelectorAll(".open-exp-modal-btn");

  if (!modal) return;

  const elCategory = document.getElementById("exp-modal-category");
  const elPeriod = document.getElementById("exp-modal-period");
  const elTitle = document.getElementById("exp-modal-title");
  const elOrg = document.getElementById("exp-modal-org");
  const elSummary = document.getElementById("exp-modal-summary");
  const elContext = document.getElementById("exp-modal-context");
  const elSolution = document.getElementById("exp-modal-solution");
  const elResults = document.getElementById("exp-modal-results");
  const elTags = document.getElementById("exp-modal-tags");
  const elDocs = document.getElementById("exp-modal-docs");

  const closeModal = () => {
    modal.hidden = true;
    document.body.style.overflow = "";
  };

  triggers.forEach((btn) => {
    btn.addEventListener("click", () => {
      const expId = btn.getAttribute("data-exp");
      const data = DETALLES_EXPERIENCIA[expId];
      if (!data) return;

      elCategory.textContent = data.categoria;
      elCategory.className = `category-pill ${data.claseCategoria || ""}`;
      elPeriod.textContent = data.periodo;
      elTitle.textContent = data.titulo;
      elOrg.textContent = data.organizacion;
      elSummary.textContent = data.resumen;
      elContext.textContent = data.contexto;
      elSolution.textContent = data.solucion;
      elResults.textContent = data.resultados;

      elTags.innerHTML = "";
      data.etiquetas.forEach((tagText) => {
        const span = document.createElement("span");
        span.className = "mini-tag";
        span.textContent = tagText;
        elTags.appendChild(span);
      });

      elDocs.innerHTML = "";
      data.documentos.forEach((doc) => {
        const link = document.createElement("a");
        const isDocx = doc.tipo.toUpperCase() === "DOCX";
        link.href = doc.ruta;
        link.className = `doc-chip ${isDocx ? "doc-chip-docx" : "doc-chip-pdf"}`;

        if (isDocx) {
          link.setAttribute("download", "");
        } else {
          link.target = "_blank";
          link.rel = "noopener noreferrer";
        }

        const badge = document.createElement("span");
        badge.className = "doc-ext";
        badge.textContent = doc.tipo.toUpperCase();

        const label = document.createElement("span");
        label.textContent = doc.etiqueta;

        link.appendChild(badge);
        link.appendChild(label);
        elDocs.appendChild(link);
      });

      modal.hidden = false;
      document.body.style.overflow = "hidden";
      closeBtn?.focus();
    });
  });

  closeBtn?.addEventListener("click", closeModal);

  modal.addEventListener("click", (event) => {
    if (event.target === modal) closeModal();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !modal.hidden) closeModal();
  });
}

function initImageLightbox() {
  const lightbox = document.getElementById("image-lightbox");
  const closeBtn = document.getElementById("lightbox-close");
  const imgEl = document.getElementById("lightbox-img");
  const captionEl = document.getElementById("lightbox-caption");
  const openRawLink = document.getElementById("lightbox-open-raw");
  const triggers = document.querySelectorAll(".open-lightbox-btn");

  if (!lightbox || !imgEl) return;

  const closeLightbox = () => {
    lightbox.hidden = true;
    document.body.style.overflow = "";
  };

  triggers.forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const src = trigger.getAttribute("data-lightbox-src");
      const title = trigger.getAttribute("data-lightbox-title") || "Vista previa de imagen";
      if (!src) return;

      imgEl.src = src;
      imgEl.alt = title;
      if (captionEl) captionEl.textContent = title;
      if (openRawLink) openRawLink.href = src;

      lightbox.hidden = false;
      document.body.style.overflow = "hidden";
      closeBtn?.focus();
    });
  });

  closeBtn?.addEventListener("click", closeLightbox);

  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) closeLightbox();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !lightbox.hidden) closeLightbox();
  });
}

function initContactForm() {
  const form = document.getElementById("contact-form");
  const feedback = document.getElementById("form-feedback");
  const submitBtn = document.getElementById("contact-submit-btn");

  if (!form || !feedback || !submitBtn) return;

  const getConfiguredEmail = () => {
    const action = form.getAttribute("action") || "";
    const match = action.match(/formsubmit\.co\/([^/?#]+)/i);
    const fromAction = match ? match[1].trim() : "";

    if (fromAction && fromAction !== "tu-correo@gmail.com") {
      return fromAction;
    }
    return CONFIG_CONTACTO.correoGmail;
  };

  const showFeedback = (html, type) => {
    feedback.innerHTML = html;
    feedback.className = `form-feedback is-visible ${type === "success" ? "is-success" : "is-info"}`;
  };

  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    const nombre = document.getElementById("nombre")?.value.trim() || "";
    const correo = document.getElementById("correo")?.value.trim() || "";
    const asunto = document.getElementById("asunto")?.value.trim() || "";
    const mensaje = document.getElementById("mensaje")?.value.trim() || "";
    const targetEmail = getConfiguredEmail();

    if (!nombre || !correo || !asunto || !mensaje) {
      showFeedback("Por favor completa todos los campos obligatorios antes de enviar.", "info");
      return;
    }

    if (!targetEmail || targetEmail === "tu-correo@gmail.com") {
      showFeedback(
        "El formulario ya está preparado con <strong>FormSubmit</strong>. Para activarlo, sustituye <code>tu-correo@gmail.com</code> por tu Gmail real en el atributo <code>action</code> del formulario en <code>index.html</code> (y en <code>assets/js/main.js</code>).",
        "info"
      );
      return;
    }

    const gmailFallbackUrl =
      `https://mail.google.com/mail/?view=cm&fs=1` +
      `&to=${encodeURIComponent(targetEmail)}` +
      `&su=${encodeURIComponent(asunto)}` +
      `&body=${encodeURIComponent(`Hola Kevin,\n\nSoy ${nombre} (${correo}).\n\n${mensaje}`)}`;

    if (window.location.protocol === "file:") {
      showFeedback(
        `Al abrir el archivo de forma local (<code>file://</code>), el navegador bloquea el envío externo. Una vez publicado en <strong>GitHub Pages</strong>, el formulario llegará directo a tu Gmail. Mientras tanto, puedes <a href="${gmailFallbackUrl}" target="_blank" rel="noopener noreferrer">abrir este mensaje en Gmail</a>.`,
        "info"
      );
      return;
    }

    const originalHtml = submitBtn.innerHTML;
    submitBtn.disabled = true;
    submitBtn.textContent = "Enviando mensaje...";

    try {
      const formData = new FormData(form);
      const response = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(targetEmail)}`, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: formData
      });

      if (!response.ok) {
        throw new Error("Respuesta no satisfactoria de FormSubmit");
      }

      showFeedback(
        `¡Gracias por tu mensaje, <strong>${escapeHtml(nombre)}</strong>! Se ha enviado correctamente y te responderé pronto a <strong>${escapeHtml(correo)}</strong>.`,
        "success"
      );
      form.reset();
    } catch (_error) {
      showFeedback(
        `No se pudo completar el envío automático en este momento. Puedes enviarlo directamente haciendo clic aquí: <a href="${gmailFallbackUrl}" target="_blank" rel="noopener noreferrer">Abrir correo en Gmail</a>.`,
        "info"
      );
    } finally {
      submitBtn.disabled = false;
      submitBtn.innerHTML = originalHtml;
    }
  });
}

function escapeHtml(text) {
  const div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}

function initScrollTop() {
  const scrollBtn = document.getElementById("scroll-top-btn");
  if (!scrollBtn) return;

  window.addEventListener(
    "scroll",
    () => {
      scrollBtn.classList.toggle("is-visible", window.scrollY > 360);
    },
    { passive: true }
  );

  scrollBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

function updateCurrentYear() {
  const yearEl = document.getElementById("current-year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
}
