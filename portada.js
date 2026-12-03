// portada.js — Directorio interactivo AWS re:Invent 2026 Watch & Build Party Playa Vicente
"use strict";

document.addEventListener("DOMContentLoaded", function () {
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
    for (let i = 0; i < id.length; i++) {
      hash = (hash * 31 + id.charCodeAt(i)) >>> 0;
    }
    return PALETA_AVATAR[hash % PALETA_AVATAR.length];
  }

  function normalizar(txt) {
    return String(txt || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");
  }

  let filtroActivo = "todos";
  let consultaActiva = "";

  function coincideFiltro(p) {
    if (filtroActivo === "todos") return true;
    if (filtroActivo === "equipo") {
      return p.tipo === "organizador" || p.tipo === "speaker" || p.tipo === "mentor";
    }
    return p.tipo === filtroActivo;
  }

  function renderizar() {
    if (!contenedor) return;
    const q = normalizar(consultaActiva.trim());
    const filtrados = lista.filter(function (p) {
      if (!coincideFiltro(p)) return false;
      if (!q) return true;
      const texto = normalizar(p.nombre + " " + p.id + " " + (p.rol || "") + " " + (p.badge || ""));
      return texto.includes(q);
    });

    if (contador) {
      contador.textContent = "Mostrando " + filtrados.length + " de " + lista.length + " portafolios";
    }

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
        ? '<img class="tarjeta-foto" src="' + p.foto + '" alt="Foto de ' + p.nombre + '" onerror="this.style.display=\'none\'">'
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
          '<button class="btn-copy-folder" type="button" data-folder="' + p.id + '/">Copiar</button>' +
        '</div>' +
        '<a class="tarjeta-enlace" href="' + p.ruta + '">Abrir portafolio →</a>';

      contenedor.appendChild(tarjeta);
    });

    contenedor.querySelectorAll(".btn-copy-folder").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const val = btn.getAttribute("data-folder");
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(val).catch(function () {});
        }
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

  // Selector de tema oscuro / claro
  const botonTema = document.getElementById("boton-tema");
  if (botonTema) {
    const actualizarTextoBoton = function () {
      const actual = document.documentElement.getAttribute("data-tema");
      botonTema.textContent = actual === "oscuro" ? "Modo claro" : "Modo oscuro";
    };
    actualizarTextoBoton();
    botonTema.addEventListener("click", function () {
      const actual = document.documentElement.getAttribute("data-tema");
      const nuevo = actual === "oscuro" ? "claro" : "oscuro";
      document.documentElement.setAttribute("data-tema", nuevo);
      try { localStorage.setItem("tema-reinvent-pv", nuevo); } catch (e) {}
      actualizarTextoBoton();
    });
  }
});
