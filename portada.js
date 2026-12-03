// portada.js — Directorio interactivo + Partículas Canvas + Countdown + Mobile UX
"use strict";

document.addEventListener("DOMContentLoaded", function () {
  const prefersReduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* =========================================================
     1. PARTÍCULAS INTERACTIVAS EN CANVAS EN TODO EL SITIO (fixed)
     ========================================================= */
  function initParticles() {
    const canvas = document.getElementById("particles-bg");
    if (!canvas || prefersReduced) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const PALETTES = {
      oscuro: ["#b052ff", "#00c2ff", "#0578ff", "#6ee750", "#ff6200", "#ff4d8b"],
      claro:  ["#7c3aed", "#0578ff", "#0284c7", "#ea580c", "#db2777"]
    };

    const getPalette = function () {
      const t = document.documentElement.getAttribute("data-tema") || "oscuro";
      return PALETTES[t] || PALETTES.oscuro;
    };

    let particles = [];
    let palette = getPalette();
    let pointer = { x: -1000, y: -1000 };
    let width = 0;
    let height = 0;
    let lastScrollY = window.scrollY || 0;

    function setupSize() {
      width = window.innerWidth;
      height = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = width + "px";
      canvas.style.height = height + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const isMobile = width < 640;
      const targetCount = isMobile ? 26 : Math.min(58, Math.max(30, Math.floor((width * height) / 22000)));
      if (particles.length === 0 || Math.abs(particles.length - targetCount) > 8) {
        particles = Array.from({ length: targetCount }, function () {
          return {
            x: Math.random() * width,
            y: Math.random() * height,
            vx: (Math.random() - 0.5) * 0.46,
            vy: (Math.random() - 0.5) * 0.46,
            size: Math.random() * 2.4 + 1.2,
            depth: 0.15 + Math.random() * 0.35,
            color: palette[Math.floor(Math.random() * palette.length)]
          };
        });
      }
    }

    function refreshColors() {
      palette = getPalette();
      particles.forEach(function (p) {
        p.color = palette[Math.floor(Math.random() * palette.length)];
      });
    }

    const themeObs = new MutationObserver(refreshColors);
    themeObs.observe(document.documentElement, { attributes: true, attributeFilter: ["data-tema"] });

    setupSize();
    window.addEventListener("resize", setupSize);

    /* Parallax suave con el scroll para que las partículas respondan al bajar por todo el sitio */
    window.addEventListener("scroll", function () {
      const currentY = window.scrollY || 0;
      const deltaY = currentY - lastScrollY;
      lastScrollY = currentY;
      if (Math.abs(deltaY) < 250) {
        for (let i = 0; i < particles.length; i++) {
          const p = particles[i];
          p.y -= deltaY * p.depth * 0.18;
          if (p.y < -10) p.y = height + 10;
          if (p.y > height + 10) p.y = -10;
        }
      }
    }, { passive: true });

    window.addEventListener("mousemove", function (e) {
      pointer = { x: e.clientX, y: e.clientY };
    });
    window.addEventListener("touchmove", function (e) {
      if (e.touches && e.touches.length > 0) {
        pointer = { x: e.touches[0].clientX, y: e.touches[0].clientY };
      }
    }, { passive: true });
    window.addEventListener("mouseout", function () { pointer = { x: -1000, y: -1000 }; });
    window.addEventListener("touchend", function () { pointer = { x: -1000, y: -1000 }; });

    function tick() {
      ctx.clearRect(0, 0, width, height);
      const linkDist = width < 640 ? 105 : 140;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = 0.65;
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const d = Math.hypot(dx, dy);
          if (d < linkDist) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = p.color;
            ctx.globalAlpha = 0.2 * (1 - d / linkDist);
            ctx.lineWidth = 0.9;
            ctx.stroke();
          }
        }

        const dm = Math.hypot(p.x - pointer.x, p.y - pointer.y);
        if (dm < 150) {
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(pointer.x, pointer.y);
          ctx.strokeStyle = p.color;
          ctx.globalAlpha = 0.45 * (1 - dm / 150);
          ctx.lineWidth = 1.15;
          ctx.stroke();
        }
      }
      ctx.globalAlpha = 1;
      requestAnimationFrame(tick);
    }
    tick();
  }
  initParticles();

  /* =========================================================
     2. MICRO-CHISPAS AL HACER CLIC EN ACCIONES CLAVE
     ========================================================= */
  function spawnSparks(x, y) {
    if (prefersReduced) return;
    const cols = ["#b052ff", "#00c2ff", "#6ee750", "#ff6200", "#ff4d8b"];
    for (let i = 0; i < 8; i++) {
      const s = document.createElement("span");
      s.className = "click-spark";
      const ang = (Math.PI * 2 * i) / 8;
      const dist = 24 + Math.random() * 18;
      s.style.left = x + "px";
      s.style.top = y + "px";
      s.style.background = cols[i % cols.length];
      s.style.setProperty("--dx", Math.cos(ang) * dist + "px");
      s.style.setProperty("--dy", Math.sin(ang) * dist + "px");
      document.body.appendChild(s);
      setTimeout(function () { s.remove(); }, 520);
    }
  }

  /* =========================================================
     3. CONTADOR EN VIVO HACIA 3 DIC 2026 12:30 PM CST (UTC-6)
     ========================================================= */
  function initCountdown() {
    const targetMs = new Date("2026-12-03T12:30:00-06:00").getTime();
    const endMs = new Date("2026-12-03T15:30:00-06:00").getTime();
    const bar = document.getElementById("countdown-bar");
    const hEl = document.getElementById("cd-hrs");
    const mEl = document.getElementById("cd-min");
    const sEl = document.getElementById("cd-sec");
    if (!bar || !hEl || !mEl || !sEl) return;

    function update() {
      const now = Date.now();
      if (now >= targetMs && now <= endMs) {
        bar.innerHTML = '<span class="dot-live"></span><span class="cd-label" style="color:#6ee750;">¡EVENTO EN VIVO EN EL SALÓN DE JAVA · COBAEV 13!</span>';
        return;
      }
      if (now > endMs) {
        bar.innerHTML = '<span class="cd-label">EDICIÓN 2026 COMPLETADA · EXPLORA LOS PORTAFOLIOS DE LA COMUNIDAD</span>';
        return;
      }
      const diff = Math.max(0, Math.floor((targetMs - now) / 1000));
      const hrs = Math.floor(diff / 3600);
      const mins = Math.floor((diff % 3600) / 60);
      const secs = diff % 60;
      hEl.textContent = String(hrs).padStart(2, "0");
      mEl.textContent = String(mins).padStart(2, "0");
      sEl.textContent = String(secs).padStart(2, "0");
    }
    update();
    setInterval(update, 1000);
  }
  initCountdown();

  /* =========================================================
     4. SCROLL REVEAL SUAVE Y SEGURO (nunca oculta contenido en pantalla)
     ========================================================= */
  const revealEls = Array.from(document.querySelectorAll(".reveal"));
  if (!prefersReduced) {
    const pending = [];
    revealEls.forEach(function (el) {
      const rect = el.getBoundingClientRect();
      if (rect.top > window.innerHeight * 0.96) {
        el.classList.add("will-reveal");
        pending.push(el);
      }
    });

    function checkVisible() {
      for (let i = pending.length - 1; i >= 0; i--) {
        const el = pending[i];
        const r = el.getBoundingClientRect();
        if (r.top <= window.innerHeight + 60) {
          el.classList.add("is-visible");
          pending.splice(i, 1);
        }
      }
    }

    if ("IntersectionObserver" in window && pending.length > 0) {
      const io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      }, { threshold: 0.01, rootMargin: "0px 0px 60px 0px" });
      pending.forEach(function (el) { io.observe(el); });
    }
    window.addEventListener("scroll", checkVisible, { passive: true });
    window.addEventListener("hashchange", function () { setTimeout(checkVisible, 120); });
  }

  /* =========================================================
     5. MENÚ MÓVIL + BOTÓN FLOTANTE DE RETORNO AL BUSCADOR
     ========================================================= */
  const btnMenu = document.getElementById("boton-menu");
  const drawer = document.getElementById("mobile-drawer");
  if (btnMenu && drawer) {
    btnMenu.addEventListener("click", function () {
      const open = btnMenu.getAttribute("aria-expanded") === "true";
      btnMenu.setAttribute("aria-expanded", String(!open));
      drawer.hidden = open;
    });
    drawer.querySelectorAll("a").forEach(function (lnk) {
      lnk.addEventListener("click", function () {
        btnMenu.setAttribute("aria-expanded", "false");
        drawer.hidden = true;
      });
    });
  }

  const fabTop = document.getElementById("fab-top");
  if (fabTop) {
    window.addEventListener("scroll", function () {
      fabTop.hidden = window.scrollY < 560;
    }, { passive: true });
  }

  /* =========================================================
     6. DIRECTORIO INTERACTIVO + BUSCADOR + SPOTLIGHT CARDS
     ========================================================= */
  const contenedor = document.getElementById("directorio-participantes");
  const buscador = document.getElementById("buscador-participantes");
  const contador = document.getElementById("contador-resultados");
  const statTotal = document.getElementById("stat-total");
  const botonesFiltro = Array.from(document.querySelectorAll(".filter-btn"));
  const lista = (typeof PARTICIPANTES !== "undefined" && Array.isArray(PARTICIPANTES)) ? PARTICIPANTES : [];

  if (statTotal) statTotal.textContent = String(lista.length);

  const PALETA_AVATAR = [
    "linear-gradient(135deg, #b052ff, #7c3aed)",
    "linear-gradient(135deg, #0578ff, #00c2ff)",
    "linear-gradient(135deg, #ff4d8b, #b052ff)",
    "linear-gradient(135deg, #ff6200, #f59e0b)",
    "linear-gradient(135deg, #16a34a, #00c2ff)",
    "linear-gradient(135deg, #6366f1, #ec4899)"
  ];

  function obtenerIniciales(nombre) {
    const partes = String(nombre || "?").trim().split(/\s+/).filter(Boolean);
    if (partes.length === 1) return partes[0].slice(0, 2).toUpperCase();
    return (partes[0][0] + partes[partes.length - 1][0]).toUpperCase();
  }

  function colorPorId(id) {
    let hash = 0;
    for (let i = 0; i < id.length; i++) hash = (hash * 31 + id.charCodeAt(i)) >>> 0;
    return PALETA_AVATAR[hash % PALETA_AVATAR.length];
  }

  function normalizar(txt) {
    return String(txt || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  }

  let filtroActivo = "todos";
  let consultaActiva = "";

  function coincideFiltro(p) {
    if (filtroActivo === "todos") return true;
    if (filtroActivo === "equipo") return p.tipo === "organizador" || p.tipo === "speaker" || p.tipo === "mentor";
    return p.tipo === filtroActivo;
  }

  function renderizar() {
    if (!contenedor) return;
    const q = normalizar(consultaActiva.trim());
    const filtrados = lista.filter(function (p) {
      if (!coincideFiltro(p)) return false;
      if (!q) return true;
      return normalizar(p.nombre + " " + p.id + " " + (p.rol || "") + " " + (p.badge || "")).includes(q);
    });

    if (contador) contador.textContent = "Mostrando " + filtrados.length + " de " + lista.length + " portafolios";
    contenedor.innerHTML = "";

    if (filtrados.length === 0) {
      contenedor.innerHTML =
        '<div class="empty-state"><strong>No encontramos ese nombre todavía.</strong><p style="margin-top:8px;">Si te registraste hoy, duplica la carpeta <code>plantilla/</code> con tu nombre y súbela en tu Pull Request.</p></div>';
      return;
    }

    filtrados.forEach(function (p) {
      const tarjeta = document.createElement("article");
      const tipo = p.tipo || "participante";
      tarjeta.className = "tarjeta tipo-" + tipo;

      const avatarHtml = p.tieneFotoReal
        ? '<img class="tarjeta-foto" src="' + p.foto + '" alt="Foto de ' + p.nombre + '" loading="lazy">'
        : '<div class="tarjeta-avatar" style="background:' + colorPorId(p.id) + '" aria-hidden="true">' + obtenerIniciales(p.nombre) + '</div>';

      tarjeta.innerHTML =
        '<div class="tarjeta-header">' +
          avatarHtml +
          '<div class="tarjeta-info">' +
            '<h3>' + p.nombre + '</h3>' +
            (p.badge ? '<span class="tarjeta-badge">' + p.badge + '</span>' : '') +
          '</div>' +
        '</div>' +
        '<p class="tarjeta-descripcion">' + (p.descripcion || p.rol || '') + '</p>' +
        '<div class="folder-bar">' +
          '<span title="Carpeta en el repositorio">' + p.id + '/</span>' +
          '<button class="btn-copy-folder spring-press" type="button" data-folder="' + p.id + '/">Copiar</button>' +
        '</div>' +
        '<a class="tarjeta-enlace spring-press" href="' + p.ruta + '">Abrir portafolio →</a>';

      tarjeta.addEventListener("mousemove", function (e) {
        const rect = tarjeta.getBoundingClientRect();
        tarjeta.style.setProperty("--mx", (e.clientX - rect.left) + "px");
        tarjeta.style.setProperty("--my", (e.clientY - rect.top) + "px");
      });

      contenedor.appendChild(tarjeta);
    });

    contenedor.querySelectorAll(".btn-copy-folder").forEach(function (btn) {
      btn.addEventListener("click", function (e) {
        const val = btn.getAttribute("data-folder");
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(val).catch(function () {});
        }
        spawnSparks(e.clientX, e.clientY);
        const orig = btn.textContent;
        btn.textContent = "¡Listo!";
        setTimeout(function () { btn.textContent = orig; }, 1200);
      });
    });
  }

  if (buscador) {
    buscador.addEventListener("input", function (e) {
      consultaActiva = e.target.value;
      renderizar();
    });
  }

  botonesFiltro.forEach(function (btn) {
    btn.addEventListener("click", function () {
      botonesFiltro.forEach(function (b) { b.classList.remove("active"); });
      btn.classList.add("active");
      filtroActivo = btn.getAttribute("data-filtro") || "todos";
      renderizar();
    });
  });

  renderizar();

  /* Si se abre un enlace directo (#agenda, #guia, #comunidades), reajustar scroll tras renderizar las 33 tarjetas */
  if (window.location.hash) {
    const hashTarget = document.querySelector(window.location.hash);
    if (hashTarget) {
      hashTarget.scrollIntoView({ behavior: "auto" });
      document.querySelectorAll(".reveal.will-reveal").forEach(function (el) {
        if (el.getBoundingClientRect().top <= window.innerHeight + 80) {
          el.classList.add("is-visible");
        }
      });
    }
  }

  /* =========================================================
     7. SELECTOR DE TEMA OSCURO / CLARO
     ========================================================= */
  const botonTema = document.getElementById("boton-tema");
  if (botonTema) {
    const actualizarTextoBoton = function () {
      const actual = document.documentElement.getAttribute("data-tema");
      botonTema.textContent = actual === "oscuro" ? "Claro" : "Oscuro";
    };
    actualizarTextoBoton();
    botonTema.addEventListener("click", function (e) {
      const actual = document.documentElement.getAttribute("data-tema");
      const nuevo = actual === "oscuro" ? "claro" : "oscuro";
      document.documentElement.setAttribute("data-tema", nuevo);
      try { localStorage.setItem("tema-reinvent-pv", nuevo); } catch (err) {}
      spawnSparks(e.clientX, e.clientY);
      actualizarTextoBoton();
    });
  }
});
