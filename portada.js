// portada.js — Carga y renderizado de tarjetas en la portada
"use strict";

document.addEventListener("DOMContentLoaded", function () {
  const contenedor = document.getElementById("directorio-participantes");
  const lista = (typeof PARTICIPANTES !== "undefined") ? PARTICIPANTES : [];

  if (!contenedor) return;

  if (lista.length === 0) {
    contenedor.innerHTML = "<p>No hay participantes registrados aún.</p>";
    return;
  }

  contenedor.innerHTML = "";

  lista.forEach(function (p) {
    const tarjeta = document.createElement("article");
    tarjeta.className = "tarjeta" + (p.tipo === "mentor" ? " mentor" : "");

    const fotoSrc = p.foto || "assets/foto.jpg";

    tarjeta.innerHTML = `
      <div class="tarjeta-header">
        <img class="tarjeta-foto" src="${fotoSrc}" alt="Foto de ${p.nombre}" onerror="this.src='assets/foto.jpg'">
        <div class="tarjeta-info">
          <h3>${p.nombre}</h3>
          ${p.badge ? `<span class="tarjeta-badge">${p.badge}</span>` : ""}
        </div>
      </div>
      <p class="tarjeta-descripcion">${p.descripcion || p.rol || ""}</p>
      <a class="tarjeta-enlace" href="${p.ruta}">Ver portafolio</a>
    `;

    contenedor.appendChild(tarjeta);
  });

  // Selector de tema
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
      try {
        localStorage.setItem("tema", nuevo);
      } catch (e) {}
      actualizarTextoBoton();
    });
  }
});
