/* Unidad Educativa Privada Urubó — Comportamiento modular (4 páginas)
   Incluye: año dinámico, tema claro/oscuro con SVG, menú móvil accesible,
   carruseles interactivos (Swiper.js: Hero Ken Burns, Coverflow 3D y
   Testimonios Multi-Card), contadores animados, reveal on scroll, modal de
   circulares, galería filtrable con visor, modal de preinscripción y
   conexión a base de datos Supabase (PostgreSQL) con respaldo local + WhatsApp. */

const URUBO_WHATSAPP = "59176848634";
const URUBO_EMAIL = "colegiourubo@gmail.com";
const LOCAL_DB_KEY = "urubo_consultas_demo";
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
   2. TEMA CLARO / OSCURO (SOLO ÍCONO SVG + PERSISTENCIA localStorage)
   ========================================================================== */
const root = document.documentElement;
const themeBtn = document.getElementById("themeBtn");

function syncThemeBtn() {
  if (!themeBtn) return;
  const isDark = root.classList.contains("dark");
  themeBtn.setAttribute("aria-pressed", String(isDark));
  themeBtn.setAttribute(
    "aria-label",
    isDark ? "Cambiar a modo claro" : "Cambiar a modo oscuro"
  );
  themeBtn.setAttribute(
    "title",
    isDark ? "Cambiar a modo claro" : "Cambiar a modo oscuro"
  );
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
   4. CARRUSELES INTERACTIVOS CON SWIPER.JS (index.html)
   ========================================================================== */
if (typeof Swiper !== "undefined") {
  /* 4A. Hero Cinematográfico (Crossfade + Efecto Ken Burns) */
  const heroEl = document.querySelector(".hero-swiper");
  if (heroEl) {
    const heroSwiper = new Swiper(heroEl, {
      effect: "fade",
      fadeEffect: { crossFade: true },
      loop: true,
      speed: 850,
      grabCursor: true,
      autoplay: prefersReducedMotion
        ? false
        : {
            delay: 6500,
            disableOnInteraction: false,
            pauseOnMouseEnter: true
          },
      navigation: {
        nextEl: "#heroNext",
        prevEl: "#heroPrev"
      },
      pagination: {
        el: "#heroPagination",
        clickable: true
      }
    });

    const heroPauseBtn = document.getElementById("heroPause");
    if (heroPauseBtn) {
      let heroPaused = prefersReducedMotion;
      const syncHeroPause = () => {
        heroPauseBtn.textContent = heroPaused ? "Reanudar" : "Pausar";
        heroPauseBtn.setAttribute("aria-pressed", String(heroPaused));
      };

      heroPauseBtn.addEventListener("click", () => {
        heroPaused = !heroPaused;
        if (heroPaused) {
          heroSwiper.autoplay.stop();
        } else {
          heroSwiper.autoplay.start();
        }
        syncHeroPause();
      });
      syncHeroPause();
    }
  }

  /* 4B. Carrusel 3D Coverflow Arrastrable (Niveles y Programas) */
  const coverflowEl = document.querySelector(".coverflow-swiper");
  if (coverflowEl) {
    new Swiper(coverflowEl, {
      effect: "coverflow",
      grabCursor: true,
      centeredSlides: true,
      loop: true,
      slidesPerView: 1.15,
      spaceBetween: 16,
      coverflowEffect: {
        rotate: 10,
        stretch: 0,
        depth: 120,
        modifier: 1,
        slideShadows: false
      },
      breakpoints: {
        640: {
          slidesPerView: 1.7,
          spaceBetween: 20
        },
        1024: {
          slidesPerView: 2.5,
          spaceBetween: 24
        }
      },
      navigation: {
        nextEl: "#levelsNext",
        prevEl: "#levelsPrev"
      },
      pagination: {
        el: "#levelsPagination",
        clickable: true
      }
    });
  }

  /* 4C. Carrusel Multi-Card de Testimonios */
  const testimonialsEl = document.querySelector(".testimonials-swiper");
  if (testimonialsEl) {
    const testSwiper = new Swiper(testimonialsEl, {
      grabCursor: true,
      loop: true,
      spaceBetween: 20,
      slidesPerView: 1,
      autoplay: prefersReducedMotion
        ? false
        : {
            delay: 5500,
            disableOnInteraction: false,
            pauseOnMouseEnter: true
          },
      breakpoints: {
        768: {
          slidesPerView: 2
        },
        1024: {
          slidesPerView: 3
        }
      },
      navigation: {
        nextEl: "#testNext",
        prevEl: "#testPrev"
      },
      pagination: {
        el: "#testPagination",
        clickable: true
      }
    });

    const testPauseBtn = document.getElementById("testPause");
    if (testPauseBtn) {
      let testPaused = prefersReducedMotion;
      const syncTestPause = () => {
        testPauseBtn.textContent = testPaused ? "Reanudar" : "Pausar";
        testPauseBtn.setAttribute("aria-pressed", String(testPaused));
      };

      testPauseBtn.addEventListener("click", () => {
        testPaused = !testPaused;
        if (testPaused) {
          testSwiper.autoplay.stop();
        } else {
          testSwiper.autoplay.start();
        }
        syncTestPause();
      });
      syncTestPause();
    }
  }
}

/* ==========================================================================
   5. CIFRAS ANIMADAS Y REVEAL ON SCROLL (IntersectionObserver)
   ========================================================================== */
const revealEls = document.querySelectorAll(".reveal");
if (revealEls.length > 0) {
  if (prefersReducedMotion || typeof IntersectionObserver === "undefined") {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  } else {
    const revealObs = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealEls.forEach((el) => revealObs.observe(el));
  }
}

const counterEls = document.querySelectorAll("[data-counter]");
if (counterEls.length > 0) {
  const animateCounter = (el) => {
    const target = Number(el.dataset.counter || 0);
    const prefix = el.dataset.prefix || "";
    const suffix = el.dataset.suffix || "";

    if (prefersReducedMotion) {
      el.textContent = `${prefix}${target}${suffix}`;
      return;
    }

    const duration = 1100;
    const start = performance.now();

    const step = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(target * eased);
      el.textContent = `${prefix}${current}${suffix}`;
      if (progress < 1) {
        requestAnimationFrame(step);
      }
    };
    requestAnimationFrame(step);
  };

  if (typeof IntersectionObserver === "undefined") {
    counterEls.forEach(animateCounter);
  } else {
    const counterObs = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.3 }
    );
    counterEls.forEach((el) => counterObs.observe(el));
  }
}

/* ==========================================================================
   6. MODAL DE NOVEDADES Y CIRCULARES (index.html)
   ========================================================================== */
const circularModal = document.getElementById("circularModal");
if (circularModal) {
  const cTag = document.getElementById("circularTag");
  const cDate = document.getElementById("circularDate");
  const cTitle = document.getElementById("circularTitle");
  const cBody = document.getElementById("circularBody");
  const cClose = document.getElementById("circularClose");
  let lastCircularTrigger = null;

  const openCircular = (btn) => {
    lastCircularTrigger = btn;
    cTag.textContent = btn.dataset.tag || "Comunicado";
    cDate.textContent = btn.dataset.date || "";
    cTitle.textContent = btn.dataset.title || "";
    cBody.textContent = btn.dataset.body || "";

    circularModal.classList.remove("hidden");
    circularModal.classList.add("flex");
    document.body.classList.add("overflow-hidden");
    cClose.focus();
  };

  const closeCircular = () => {
    if (circularModal.classList.contains("hidden")) return;
    circularModal.classList.add("hidden");
    circularModal.classList.remove("flex");
    document.body.classList.remove("overflow-hidden");
    if (lastCircularTrigger) lastCircularTrigger.focus();
  };

  document.querySelectorAll("[data-open-circular]").forEach((btn) => {
    btn.addEventListener("click", () => openCircular(btn));
  });

  cClose.addEventListener("click", closeCircular);
  circularModal.addEventListener("click", (e) => {
    if (e.target === circularModal) closeCircular();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeCircular();
  });
}

/* ==========================================================================
   7. GALERÍA FILTRABLE + MODAL VISOR (index.html)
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
   8. CONEXIÓN A BASE DE DATOS SUPABASE (PostgreSQL) + RESPALDO LOCAL
   ========================================================================== */
function getLocalConsultations() {
  try {
    return JSON.parse(localStorage.getItem(LOCAL_DB_KEY) || "[]");
  } catch (e) {
    return [];
  }
}

function saveLocalConsultation(record) {
  try {
    const list = getLocalConsultations();
    list.unshift({
      ...record,
      created_at: new Date().toLocaleString("es-BO")
    });
    localStorage.setItem(LOCAL_DB_KEY, JSON.stringify(list.slice(0, 10)));
  } catch (e) {}
}

async function saveConsultationToDB(record) {
  const cfg = window.URUBO_SUPABASE || {};
  const hasSupabase = Boolean(cfg.url && cfg.anonKey);

  // Guardado local inmediato para respaldo y vista previa
  saveLocalConsultation(record);

  if (!hasSupabase) {
    return { mode: "local", ok: true };
  }

  try {
    const endpoint = `${cfg.url.replace(/\/$/, "")}/rest/v1/${cfg.table || "consultas"}`;
    const response = await fetch(endpoint, {
      method: "POST",
      headers: {
        apikey: cfg.anonKey,
        Authorization: `Bearer ${cfg.anonKey}`,
        "Content-Type": "application/json",
        Prefer: "return=representation"
      },
      body: JSON.stringify(record)
    });

    if (!response.ok) {
      return { mode: "local-fallback", ok: false, status: response.status };
    }
    return { mode: "supabase", ok: true };
  } catch (err) {
    return { mode: "local-fallback", ok: false };
  }
}

function renderRecentConsultations() {
  const box = document.getElementById("recentConsultations");
  const badge = document.getElementById("dbModeBadge");
  if (!box) return;

  const cfg = window.URUBO_SUPABASE || {};
  if (badge) {
    const active = Boolean(cfg.url && cfg.anonKey);
    badge.textContent = active ? "Supabase PostgreSQL activo" : "Modo Demo Local (listo para Supabase)";
  }

  const list = getLocalConsultations();
  box.replaceChildren();

  if (list.length === 0) {
    const p = document.createElement("p");
    p.className = "text-xs text-urubo-muted dark:text-slate-400";
    p.textContent = "Aún no enviaste consultas desde este navegador. Cuando envíes el formulario, verás aquí el registro guardado.";
    box.appendChild(p);
    return;
  }

  list.slice(0, 5).forEach((item) => {
    const row = document.createElement("div");
    row.className = "rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-urubo-navy p-3 text-xs space-y-1";

    const top = document.createElement("div");
    top.className = "flex items-center justify-between gap-2";

    const name = document.createElement("strong");
    name.className = "text-urubo-navy dark:text-white";
    name.textContent = `${item.nombre} · ${item.nivel}`;

    const date = document.createElement("span");
    date.className = "text-[10px] text-slate-500 dark:text-slate-400";
    date.textContent = item.created_at || "";

    top.appendChild(name);
    top.appendChild(date);

    const detail = document.createElement("p");
    detail.className = "text-urubo-muted dark:text-slate-300";
    detail.textContent = `Tel: ${item.telefono}${item.mensaje ? ` — ${item.mensaje}` : ""}`;

    row.appendChild(top);
    row.appendChild(detail);
    box.appendChild(row);
  });
}

/* ==========================================================================
   9. MODAL DE PREINSCRIPCIÓN / CONSULTA DE CUPO (servicios.html)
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
    enrollForm.addEventListener("submit", async (e) => {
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

      const dbRes = await saveConsultationToDB({
        origen: "preinscripcion",
        nombre: parentName,
        correo: "",
        telefono: phone,
        nivel: program,
        turno: shift,
        mensaje: `Preinscripción rápida · Turno ${shift}`
      });

      const text =
        `Hola Unidad Educativa Privada Urubó, soy ${parentName}. ` +
        `Deseo solicitar información e inscripción para: ${program} (Turno: ${shift}). ` +
        `Mi teléfono de contacto es: ${phone}.`;

      const waUrl = `https://wa.me/${URUBO_WHATSAPP}?text=${encodeURIComponent(text)}`;
      window.open(waUrl, "_blank", "noopener,noreferrer");

      enrollStatus.textContent =
        dbRes.mode === "supabase"
          ? "✓ Preinscripción guardada en Supabase (PostgreSQL) y abierta en WhatsApp."
          : "✓ Preinscripción registrada y abierta en WhatsApp (+591 76848634).";
      enrollForm.reset();
    });
  }
}

/* ==========================================================================
   10. VALIDACIÓN ACCESIBLE + GUARDADO EN BD DEL FORMULARIO (contacto.html)
   ========================================================================== */
const contactForm = document.getElementById("contactForm");

if (contactForm) {
  renderRecentConsultations();

  const clearBtn = document.getElementById("clearLocalDb");
  if (clearBtn) {
    clearBtn.addEventListener("click", () => {
      try {
        localStorage.removeItem(LOCAL_DB_KEY);
      } catch (e) {}
      renderRecentConsultations();
    });
  }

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

  contactForm.addEventListener("submit", async (e) => {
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

    const dbRes = await saveConsultationToDB({
      origen: "contacto",
      nombre,
      correo,
      telefono,
      nivel,
      turno: "",
      mensaje
    });

    renderRecentConsultations();

    const texto =
      `Hola Unidad Educativa Privada Urubó, envío una consulta desde la web:\n` +
      `• Nombre: ${nombre}\n` +
      `• Correo: ${correo}\n` +
      `• Teléfono: ${telefono}\n` +
      `• Interés: ${nivel}\n` +
      `• Mensaje: ${mensaje}`;

    const dbNote =
      dbRes.mode === "supabase"
        ? "Guardado en Supabase (PostgreSQL)"
        : "Registrado en el historial local (listo para conectar Supabase)";

    if (canal === "correo") {
      const subject = `Consulta web (${nivel}) — Unidad Educativa Privada Urubó`;
      window.location.href = `mailto:${URUBO_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(texto)}`;
      formStatus.className = "text-sm font-medium text-emerald-700 dark:text-emerald-400";
      formStatus.textContent = `✓ ${dbNote} y correo preparado para ${URUBO_EMAIL}.`;
    } else if (canal === "bd") {
      formStatus.className = "text-sm font-medium text-emerald-700 dark:text-emerald-400";
      formStatus.textContent = `✓ ¡Gracias, ${nombre}! ${dbNote}.`;
    } else {
      const waUrl = `https://wa.me/${URUBO_WHATSAPP}?text=${encodeURIComponent(texto)}`;
      window.open(waUrl, "_blank", "noopener,noreferrer");
      formStatus.className = "text-sm font-medium text-emerald-700 dark:text-emerald-400";
      formStatus.textContent = `✓ ${dbNote} y abierto en WhatsApp (+591 76848634).`;
    }

    contactForm.reset();
    fields.forEach((f) => setFieldError(f, ""));
  });
}
