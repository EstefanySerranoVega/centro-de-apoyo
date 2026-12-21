/* Unidad Educativa Privada Urubó — Comportamiento modular (4 páginas)
   Incluye: año dinámico, tema claro/oscuro, menú móvil accesible, slider de
   banners de portada, carrusel de testimonios, galería filtrable con modal,
   modal de preinscripción y validación accesible del formulario de contacto. */

const URUBO_WHATSAPP = "59176848634";
const URUBO_EMAIL = "colegiourubo@gmail.com";
const prefersReducedMotion =
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ==========================================================================
   1. AÑO AUTOMÁTICO EN EL PIE DE PÁGINA
   ========================================================================== */
const yearEl = document.getElementById("year");
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

/* ==========================================================================
   2. TEMA CLARO / OSCURO CON PERSISTENCIA EN localStorage
   ========================================================================== */
const root = document.documentElement;
const themeBtn = document.getElementById("themeBtn");

function syncThemeBtn() {
  if (!themeBtn) return;
  const isDark = root.classList.contains("dark");
  themeBtn.textContent = isDark ? "Claro" : "Oscuro";
  themeBtn.setAttribute("aria-pressed", String(isDark));
}

if (themeBtn) {
  themeBtn.addEventListener("click", () => {
    const isDark = root.classList.toggle("dark");
    try {
      localStorage.setItem("urubo-theme", isDark ? "dark" : "light");
    } catch (e) {}
    syncThemeBtn();
  });
  syncThemeBtn();
}

/* ==========================================================================
   3. MENÚ MÓVIL RESPONSIVE Y ACCESIBLE
   ========================================================================== */
const navToggle = document.getElementById("navToggle");
const mobileNav = document.getElementById("mobileNav");

if (navToggle && mobileNav) {
  const setMenu = (open) => {
    mobileNav.classList.toggle("hidden", !open);
    navToggle.setAttribute("aria-expanded", String(open));
    navToggle.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
    navToggle.textContent = open ? "✕" : "☰";
  };

  navToggle.addEventListener("click", () => {
    setMenu(mobileNav.classList.contains("hidden"));
  });

  mobileNav.addEventListener("click", (e) => {
    if (e.target.closest("a")) setMenu(false);
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") setMenu(false);
  });

  window.matchMedia("(min-width: 768px)").addEventListener("change", (e) => {
    if (e.matches) setMenu(false);
  });
}

/* ==========================================================================
   4. SLIDER DE BANNERS DE PORTADA (index.html)
   ========================================================================== */
const HERO_BANNERS = [
  {
    badge: "Inscripciones abiertas · Pampa de la Isla",
    title: "Formación especializada en Inicial, Primaria y Secundaria.",
    desc: "Calidad, profesionalidad y acompañamiento cercano en la Unidad Educativa Privada Urubó, ubicada en Carretera a Cotoca, 6.º Anillo, Santa Cruz de la Sierra.",
    primaryLabel: "Ver servicios y horarios",
    primaryHref: "servicios.html",
    secondaryLabel: "Solicitar información",
    secondaryHref: "contacto.html",
    img: "assets/img/hero-colegio.jpg",
    alt: "Docente impartiendo clase a estudiantes de la Unidad Educativa Privada Urubó"
  },
  {
    badge: "Programa de Apoyo Escolar · Contraturno",
    title: "Refuerzo en Matemáticas, Lenguaje, Ciencias e Inglés.",
    desc: "Grupos organizados y seguimiento semanal para nivelar materias clave, cumplir tareas y preparar evaluaciones con confianza y tarifas transparentes.",
    primaryLabel: "Conocer materias y tarifas",
    primaryHref: "servicios.html#apoyo",
    secondaryLabel: "Consultar horarios",
    secondaryHref: "servicios.html#horarios",
    img: "assets/img/propuesta-aprendizaje.jpg",
    alt: "Maestra guiando lectura y apoyo escolar con estudiantes en el aula"
  },
  {
    badge: "Laboratorio · Biblioteca · Comunidad",
    title: "Un lugar para aprender, experimentar y crecer en valores.",
    desc: "Conectamos la teoría con prácticas guiadas de laboratorio, hábitos de lectura crítica y comunicación permanente con cada padre y madre de familia.",
    primaryLabel: "Conoce nuestro colegio",
    primaryHref: "nosotros.html",
    secondaryLabel: "Ver galería escolar",
    secondaryHref: "#galeria",
    img: "assets/img/actividad-laboratorio.jpg",
    alt: "Estudiante realizando prácticas experimentales de laboratorio guiadas por su docente"
  }
];

const heroSlider = document.getElementById("heroSlider");
const heroDots = document.querySelectorAll(".hero-dot");
const heroPauseBtn = document.getElementById("heroPause");

if (heroSlider && heroDots.length > 0) {
  const HERO_MS = 6500;
  let heroIdx = 0;
  let heroPaused = prefersReducedMotion;
  let heroTimer = null;

  const bgImg = document.getElementById("heroBgImg");
  const badgeEl = document.getElementById("heroBadge");
  const titleEl = document.getElementById("heroTitle");
  const descEl = document.getElementById("heroDesc");
  const primaryEl = document.getElementById("heroPrimaryCta");
  const secondaryEl = document.getElementById("heroSecondaryCta");
  const counterEl = document.getElementById("heroCounter");

  function renderHeroBanner(index) {
    heroIdx = (index + HERO_BANNERS.length) % HERO_BANNERS.length;
    const slide = HERO_BANNERS[heroIdx];

    bgImg.src = slide.img;
    bgImg.alt = slide.alt;
    badgeEl.textContent = slide.badge;
    titleEl.textContent = slide.title;
    descEl.textContent = slide.desc;
    primaryEl.textContent = slide.primaryLabel;
    primaryEl.href = slide.primaryHref;
    secondaryEl.textContent = slide.secondaryLabel;
    secondaryEl.href = slide.secondaryHref;
    if (counterEl) {
      counterEl.textContent = `0${heroIdx + 1} / 0${HERO_BANNERS.length}`;
    }

    heroDots.forEach((dot, i) => {
      const isCurrent = i === heroIdx;
      const bar = dot.querySelector(".hero-dot-bar");
      dot.setAttribute("aria-selected", String(isCurrent));
      dot.classList.toggle("bg-white/20", isCurrent);
      dot.classList.toggle("border-urubo-amber", isCurrent);

      if (bar) {
        bar.classList.remove("hero-progress-fill");
        bar.style.transform = isCurrent && !heroPaused ? "" : isCurrent ? "scaleX(1)" : "scaleX(0)";
        if (isCurrent && !heroPaused) {
          void bar.offsetWidth;
          bar.classList.add("hero-progress-fill");
        }
      }
    });

    restartHeroTimer();
  }

  function restartHeroTimer() {
    clearInterval(heroTimer);
    if (!heroPaused) {
      heroTimer = setInterval(() => renderHeroBanner(heroIdx + 1), HERO_MS);
    }
  }

  document.getElementById("heroPrev").addEventListener("click", () => {
    renderHeroBanner(heroIdx - 1);
  });

  document.getElementById("heroNext").addEventListener("click", () => {
    renderHeroBanner(heroIdx + 1);
  });

  heroDots.forEach((dot) => {
    dot.addEventListener("click", () => renderHeroBanner(Number(dot.dataset.banner)));
  });

  if (heroPauseBtn) {
    const syncHeroPause = () => {
      heroSlider.classList.toggle("carousel-paused", heroPaused);
      heroPauseBtn.textContent = heroPaused ? "Reanudar" : "Pausar";
      heroPauseBtn.setAttribute("aria-pressed", String(heroPaused));
    };

    heroPauseBtn.addEventListener("click", () => {
      heroPaused = !heroPaused;
      syncHeroPause();
      renderHeroBanner(heroIdx);
    });
    syncHeroPause();
  }

  heroSlider.addEventListener("mouseenter", () => {
    if (!heroPaused) {
      heroSlider.classList.add("carousel-paused");
      clearInterval(heroTimer);
    }
  });

  heroSlider.addEventListener("mouseleave", () => {
    if (!heroPaused) {
      heroSlider.classList.remove("carousel-paused");
      restartHeroTimer();
    }
  });

  let heroTouchX = 0;
  heroSlider.addEventListener(
    "touchstart",
    (e) => {
      heroTouchX = e.changedTouches[0].screenX;
    },
    { passive: true }
  );

  heroSlider.addEventListener(
    "touchend",
    (e) => {
      const diff = e.changedTouches[0].screenX - heroTouchX;
      if (Math.abs(diff) > 45) {
        renderHeroBanner(diff < 0 ? heroIdx + 1 : heroIdx - 1);
      }
    },
    { passive: true }
  );

  renderHeroBanner(0);
}

/* ==========================================================================
   5. CARRUSEL INTERACTIVO DE TESTIMONIOS (index.html)
   ========================================================================== */
const TESTIMONIALS = [
  {
    badge: "Madre de familia · Primaria y Apoyo Escolar",
    quote:
      "Mi hija reforzó Matemáticas y lectura en el turno de apoyo escolar. Los profesores nos informan cada semana su avance y hoy llega con confianza a sus exámenes.",
    author: "Sra. Carmen Flores",
    role: "Madre de estudiante de 5.º de Primaria",
    initials: "CF"
  },
  {
    badge: "Padre de familia · Nivel Inicial",
    quote:
      "Buscábamos un colegio en Pampa de la Isla donde traten a los niños con paciencia y orden. Desde el primer día vimos dedicación, seguridad y comunicación directa.",
    author: "Sr. Roberto Méndez",
    role: "Padre de estudiante de 2.ª Sección Inicial",
    initials: "RM"
  },
  {
    badge: "Estudiante · Nivel Secundaria",
    quote:
      "Las prácticas guiadas de laboratorio y el refuerzo de Física y Química me ayudaron a entender temas que antes solo memorizaba. Me siento preparada para la universidad.",
    author: "Valeria Justiniano",
    role: "Estudiante de 6.º de Secundaria",
    initials: "VJ"
  },
  {
    badge: "Madre de familia · Apoyo en Contraturno",
    quote:
      "Tener horarios y tarifas claras nos permitió organizar el refuerzo de nuestros dos hijos sin sorpresas. Se nota el compromiso real del plantel docente.",
    author: "Sra. Patricia Vaca",
    role: "Madre de familia · Zona 6.º Anillo, Santa Cruz",
    initials: "PV"
  }
];

const testimonialCarousel = document.getElementById("testimonialsCarousel");
const testimonialTabs = document.querySelectorAll(".testimonial-tab");
const testimonialPauseBtn = document.getElementById("testimonialPause");

if (testimonialCarousel && testimonialTabs.length > 0) {
  const SLIDE_MS = 6000;
  let activeIdx = 0;
  let isPaused = prefersReducedMotion;
  let timer = null;

  function renderTestimonial(index) {
    activeIdx = (index + TESTIMONIALS.length) % TESTIMONIALS.length;
    const item = TESTIMONIALS[activeIdx];

    document.getElementById("testimonialBadge").textContent = item.badge;
    document.getElementById("testimonialCounter").textContent = `${activeIdx + 1} / ${TESTIMONIALS.length}`;
    document.getElementById("testimonialQuote").textContent = `“${item.quote}”`;
    document.getElementById("testimonialAuthor").textContent = item.author;
    document.getElementById("testimonialRole").textContent = item.role;
    document.getElementById("testimonialInitials").textContent = item.initials;

    testimonialTabs.forEach((tab, i) => {
      const bar = tab.querySelector(".testimonial-bar");
      const isCurrent = i === activeIdx;
      tab.setAttribute("aria-selected", String(isCurrent));
      tab.classList.toggle("bg-urubo-ice", isCurrent);
      tab.classList.toggle("dark:bg-urubo-navy-card", isCurrent);

      bar.classList.remove("progress-fill");
      bar.style.transform = isCurrent && !isPaused ? "" : isCurrent ? "scaleX(1)" : "scaleX(0)";
      if (isCurrent && !isPaused) {
        void bar.offsetWidth;
        bar.classList.add("progress-fill");
      }
    });

    restartTimer();
  }

  function restartTimer() {
    clearInterval(timer);
    if (!isPaused) {
      timer = setInterval(() => renderTestimonial(activeIdx + 1), SLIDE_MS);
    }
  }

  document.getElementById("testimonialPrev").addEventListener("click", () => {
    renderTestimonial(activeIdx - 1);
  });

  document.getElementById("testimonialNext").addEventListener("click", () => {
    renderTestimonial(activeIdx + 1);
  });

  testimonialTabs.forEach((tab) => {
    tab.addEventListener("click", () => renderTestimonial(Number(tab.dataset.slide)));
  });

  if (testimonialPauseBtn) {
    const syncPauseBtn = () => {
      testimonialCarousel.classList.toggle("carousel-paused", isPaused);
      testimonialPauseBtn.textContent = isPaused ? "Reanudar" : "Pausar";
      testimonialPauseBtn.setAttribute("aria-pressed", String(isPaused));
    };

    testimonialPauseBtn.addEventListener("click", () => {
      isPaused = !isPaused;
      syncPauseBtn();
      renderTestimonial(activeIdx);
    });
    syncPauseBtn();
  }

  testimonialCarousel.addEventListener("mouseenter", () => {
    if (!isPaused) {
      testimonialCarousel.classList.add("carousel-paused");
      clearInterval(timer);
    }
  });

  testimonialCarousel.addEventListener("mouseleave", () => {
    if (!isPaused) {
      testimonialCarousel.classList.remove("carousel-paused");
      restartTimer();
    }
  });

  let touchStartX = 0;
  testimonialCarousel.addEventListener(
    "touchstart",
    (e) => {
      touchStartX = e.changedTouches[0].screenX;
    },
    { passive: true }
  );

  testimonialCarousel.addEventListener(
    "touchend",
    (e) => {
      const diff = e.changedTouches[0].screenX - touchStartX;
      if (Math.abs(diff) > 45) {
        renderTestimonial(diff < 0 ? activeIdx + 1 : activeIdx - 1);
      }
    },
    { passive: true }
  );

  renderTestimonial(0);
}

/* ==========================================================================
   6. GALERÍA FILTRABLE + MODAL VISOR (index.html)
   ========================================================================== */
const filterButtons = document.querySelectorAll(".gallery-filter");
const galleryCards = document.querySelectorAll(".gallery-item");
const lightboxModal = document.getElementById("lightboxModal");

if (filterButtons.length > 0 && galleryCards.length > 0) {
  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const category = btn.dataset.filter;

      filterButtons.forEach((b) => {
        const active = b === btn;
        b.setAttribute("aria-pressed", String(active));
        b.classList.toggle("bg-urubo-blue", active);
        b.classList.toggle("text-white", active);
        b.classList.toggle("dark:bg-urubo-amber", active);
        b.classList.toggle("dark:text-urubo-navy", active);
        b.classList.toggle("border-transparent", active);
      });

      galleryCards.forEach((card) => {
        const matches = category === "todos" || card.dataset.category === category;
        card.classList.toggle("hidden", !matches);
      });
    });
  });
}

if (lightboxModal) {
  const modalImg = document.getElementById("lightboxImg");
  const modalCategory = document.getElementById("lightboxCategory");
  const modalTitle = document.getElementById("lightboxTitle");
  const modalDesc = document.getElementById("lightboxDesc");
  const closeBtn = document.getElementById("lightboxClose");
  let lastTrigger = null;

  const openLightbox = (card) => {
    lastTrigger = card;
    const img = card.querySelector("img");
    modalImg.src = img.getAttribute("src");
    modalImg.alt = img.getAttribute("alt");
    modalCategory.textContent = card.dataset.label || "Vida escolar";
    modalTitle.textContent = card.dataset.title || "";
    modalDesc.textContent = card.dataset.desc || "";

    lightboxModal.classList.remove("hidden");
    lightboxModal.classList.add("flex");
    document.body.classList.add("overflow-hidden");
    closeBtn.focus();
  };

  const closeLightbox = () => {
    if (lightboxModal.classList.contains("hidden")) return;
    lightboxModal.classList.add("hidden");
    lightboxModal.classList.remove("flex");
    document.body.classList.remove("overflow-hidden");
    if (lastTrigger) lastTrigger.focus();
  };

  document.querySelectorAll(".gallery-trigger").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      openLightbox(trigger.closest(".gallery-item"));
    });
  });

  closeBtn.addEventListener("click", closeLightbox);
  lightboxModal.addEventListener("click", (e) => {
    if (e.target === lightboxModal) closeLightbox();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeLightbox();
  });
}

/* ==========================================================================
   7. MODAL DE PREINSCRIPCIÓN / CONSULTA DE CUPO (servicios.html)
   ========================================================================== */
const enrollModal = document.getElementById("enrollModal");

if (enrollModal) {
  const enrollClose = document.getElementById("enrollClose");
  const enrollForm = document.getElementById("enrollForm");
  const enrollProgram = document.getElementById("enrollProgram");
  const enrollStatus = document.getElementById("enrollStatus");
  let lastEnrollTrigger = null;

  const openEnrollModal = (programName, trigger) => {
    lastEnrollTrigger = trigger;
    if (enrollProgram && programName) {
      enrollProgram.value = programName;
    }
    if (enrollStatus) enrollStatus.textContent = "";
    enrollModal.classList.remove("hidden");
    enrollModal.classList.add("flex");
    document.body.classList.add("overflow-hidden");
    document.getElementById("enrollName").focus();
  };

  const closeEnrollModal = () => {
    if (enrollModal.classList.contains("hidden")) return;
    enrollModal.classList.add("hidden");
    enrollModal.classList.remove("flex");
    document.body.classList.remove("overflow-hidden");
    if (lastEnrollTrigger) lastEnrollTrigger.focus();
  };

  document.querySelectorAll("[data-open-enroll]").forEach((btn) => {
    btn.addEventListener("click", () => {
      openEnrollModal(btn.dataset.openEnroll, btn);
    });
  });

  enrollClose.addEventListener("click", closeEnrollModal);
  enrollModal.addEventListener("click", (e) => {
    if (e.target === enrollModal) closeEnrollModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeEnrollModal();
  });

  if (enrollForm) {
    enrollForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const parentName = document.getElementById("enrollName").value.trim();
      const phone = document.getElementById("enrollPhone").value.trim();
      const program = enrollProgram.value;
      const shift = document.getElementById("enrollShift").value;

      if (parentName.length < 2) {
        enrollStatus.textContent = "Por favor, escribe el nombre del padre, madre o tutor.";
        document.getElementById("enrollName").focus();
        return;
      }

      if (!/^[0-9+\-\s()]{7,18}$/.test(phone)) {
        enrollStatus.textContent = "Ingresa un número de teléfono o WhatsApp válido.";
        document.getElementById("enrollPhone").focus();
        return;
      }

      const text =
        `Hola Unidad Educativa Privada Urubó, soy ${parentName}. ` +
        `Deseo solicitar información e inscripción para: ${program} (Turno: ${shift}). ` +
        `Mi teléfono de contacto es: ${phone}.`;

      const waUrl = `https://wa.me/${URUBO_WHATSAPP}?text=${encodeURIComponent(text)}`;
      window.open(waUrl, "_blank", "noopener,noreferrer");
      enrollStatus.textContent =
        "Se abrió WhatsApp con tu solicitud prellenada hacia el +591 76848634.";
      enrollForm.reset();
    });
  }
}

/* ==========================================================================
   8. VALIDACIÓN ACCESIBLE DEL FORMULARIO DE CONTACTO (contacto.html)
   Envía los datos estructurados directamente al WhatsApp oficial del colegio
   (+591 76848634) o por correo electrónico según la preferencia elegida.
   ========================================================================== */
const contactForm = document.getElementById("contactForm");

if (contactForm) {
  const formStatus = document.getElementById("formStatus");
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  const phoneRegex = /^[0-9+\-\s()]{7,18}$/;

  const validators = {
    nombre: (v) => (v.length < 2 ? "Escribe tu nombre completo (mínimo 2 caracteres)." : ""),
    correo: (v) => {
      if (!v) return "Ingresa tu correo electrónico.";
      return emailRegex.test(v) ? "" : "Formato no válido (ejemplo: familia@correo.com).";
    },
    telefono: (v) => {
      if (!v) return "Ingresa un teléfono o WhatsApp de contacto.";
      return phoneRegex.test(v) ? "" : "Ingresa entre 7 y 15 dígitos válidos (ej. 76848634).";
    },
    nivel: (v) => (!v ? "Selecciona el nivel o programa de interés." : ""),
    mensaje: (v) => (v.length < 10 ? "Cuéntanos brevemente tu consulta (mínimo 10 caracteres)." : "")
  };

  const setFieldError = (input, message) => {
    const wrapper = input.closest(".form-field");
    if (!wrapper) return;
    const errorEl = wrapper.querySelector(".form-error");
    wrapper.classList.toggle("has-error", Boolean(message));
    input.setAttribute("aria-invalid", message ? "true" : "false");

    if (errorEl) {
      if (message) {
        const errId = `${input.id}-error`;
        errorEl.id = errId;
        input.setAttribute("aria-describedby", errId);
      } else {
        input.removeAttribute("aria-describedby");
      }
      errorEl.textContent = message;
    }
  };

  const validateField = (input) => {
    const rule = validators[input.name];
    const message = rule ? rule(input.value.trim()) : "";
    setFieldError(input, message);
    return !message;
  };

  contactForm.querySelectorAll("input, select, textarea").forEach((field) => {
    field.addEventListener("blur", () => validateField(field));
    field.addEventListener("input", () => {
      if (field.closest(".form-field")?.classList.contains("has-error")) {
        validateField(field);
      }
    });
  });

  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    formStatus.textContent = "";

    const fields = [...contactForm.querySelectorAll("input, select, textarea")];
    const results = fields.map(validateField);
    const firstInvalid = fields[results.indexOf(false)];

    if (firstInvalid) {
      firstInvalid.focus();
      formStatus.className = "text-sm font-medium text-red-700 dark:text-red-400";
      formStatus.textContent = "Revisa los campos marcados antes de enviar tu consulta.";
      return;
    }

    const data = new FormData(contactForm);
    const nombre = data.get("nombre").toString().trim();
    const correo = data.get("correo").toString().trim();
    const telefono = data.get("telefono").toString().trim();
    const nivel = data.get("nivel").toString().trim();
    const canal = (data.get("canal") || "whatsapp").toString();
    const mensaje = data.get("mensaje").toString().trim();

    const texto =
      `Hola Unidad Educativa Privada Urubó, envío una consulta desde la web:\n` +
      `• Nombre: ${nombre}\n` +
      `• Correo: ${correo}\n` +
      `• Teléfono: ${telefono}\n` +
      `• Interés: ${nivel}\n` +
      `• Mensaje: ${mensaje}`;

    if (canal === "correo") {
      const subject = `Consulta web (${nivel}) — Unidad Educativa Privada Urubó`;
      window.location.href = `mailto:${URUBO_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(texto)}`;
      formStatus.className = "text-sm font-medium text-emerald-700 dark:text-emerald-400";
      formStatus.textContent = `¡Gracias, ${nombre}! Se abrió tu correo dirigido a ${URUBO_EMAIL} con los datos listos para enviar.`;
    } else {
      const waUrl = `https://wa.me/${URUBO_WHATSAPP}?text=${encodeURIComponent(texto)}`;
      window.open(waUrl, "_blank", "noopener,noreferrer");
      formStatus.className = "text-sm font-medium text-emerald-700 dark:text-emerald-400";
      formStatus.textContent = `¡Gracias, ${nombre}! Se abrió WhatsApp (+591 76848634) con tu consulta completa lista para enviar.`;
    }

    contactForm.reset();
    fields.forEach((f) => setFieldError(f, ""));
  });
}
