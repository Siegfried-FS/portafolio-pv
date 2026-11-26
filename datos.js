// datos.js — ÚNICO archivo que debes editar para personalizar tu portafolio.
// Reemplaza los valores de ejemplo con tu información.
// Los campos marcados como "opcional" pueden eliminarse si no los necesitas.

"use strict";

const DATOS = {
  persona: {
    // Nombre completo que se mostrará como título principal.
    nombre: "Mariana López García",
    // Tu rol, carrera o frase corta que te describa profesionalmente.
    titulo: "Estudiante de Ingeniería en Sistemas Computacionales",
    // Ruta a tu foto de perfil. Coloca la imagen en la carpeta assets/.
    foto: "assets/foto.jpg",
    // Texto breve (2–4 líneas) sobre quién eres y qué buscas.
    descripcion: "Estudiante apasionada por el desarrollo web y la experiencia de usuario. Me interesa crear soluciones tecnológicas accesibles y bien diseñadas. Busco oportunidades de prácticas profesionales donde pueda aprender y aportar en equipos colaborativos.",
    // Ciudad y país (opcional). Elimina esta línea si no quieres mostrarla.
    ubicacion: "Ciudad de México, México",
    // Botones estilo Linktree. Puedes agregar, quitar o reordenar.
    // icono: usa "linkedin", "github", "correo", "enlace", "portafolio", "cv" u otro disponible en iconos.js.
    enlaces: [
      { etiqueta: "LinkedIn", url: "https://www.linkedin.com/in/tu-usuario", icono: "linkedin" },
      { etiqueta: "GitHub", url: "https://github.com/tu-usuario", icono: "github" },
      { etiqueta: "Correo", url: "mailto:tu-correo@ejemplo.com", icono: "correo" },
    ]
  },

  // Historia académica. Deja el arreglo vacío [] si no quieres mostrar esta sección.
  academico: [
    {
      institucion: "Universidad Nacional Ejemplo",
      programa: "Licenciatura en Ingeniería en Sistemas Computacionales",
      // Formato de fecha: "AAAA-MM"
      inicio: "2022-08",
      // Usa null si todavía estás estudiando aquí; se mostrará como "Actualidad".
      fin: null,
      // Promedio (opcional).
      promedio: "9.4 / 10",
      // Descripción breve (opcional).
      descripcion: "Enfoque en desarrollo de software, estructuras de datos y diseño de interfaces.",
      // Lista de logros (opcional).
      logros: ["Beca de excelencia académica 2023", "Representante estudiantil del consejo académico"]
    },
    {
      institucion: "Centro de Bachillerato Tecnológico Ejemplo",
      programa: "Técnico en Programación",
      inicio: "2019-08",
      fin: "2022-06",
      descripcion: "Formación técnica en fundamentos de programación y bases de datos."
    }
  ],

  // Experiencia profesional. Deja el arreglo vacío [] si no quieres mostrar esta sección.
  profesional: [
    {
      organizacion: "Laboratorio de Innovación Digital",
      puesto: "Practicante de desarrollo web",
      inicio: "2024-06",
      fin: "2024-12",
      descripcion: "Desarrollé componentes de interfaz accesibles y colaboré en la documentación técnica de proyectos internos.",
      // Tecnologías o herramientas (opcional).
      tecnologias: ["HTML", "CSS", "JavaScript", "Git"]
    },
    {
      organizacion: "Proyecto comunitario universitario",
      puesto: "Voluntaria de soporte técnico",
      inicio: "2023-09",
      fin: "2024-05",
      descripcion: "Apoyé en la digitalización de procesos y capacitación básica en herramientas digitales para participantes del programa."
    }
  ],

  // Certificaciones. Deja el arreglo vacío [] si no quieres mostrar esta sección.
  certificaciones: [
    {
      nombre: "Fundamentos de desarrollo web",
      emisor: "Plataforma de aprendizaje Ejemplo",
      fecha: "2024-03",
      // Enlace de verificación (opcional).
      url: "https://ejemplo.com/verificacion",
      // Identificador de credencial (opcional).
      credencial: "CERT-2024-001"
    },
    {
      nombre: "Introducción a la accesibilidad web",
      emisor: "Instituto Ejemplo",
      fecha: "2023-11"
    }
  ],

  // Otros proyectos. Deja el arreglo vacío [] si no quieres mostrar esta sección.
  proyectos: [
    {
      nombre: "Sistema de gestión de biblioteca",
      descripcion: "Aplicación web para registrar préstamos y consultar disponibilidad de libros en una biblioteca escolar.",
      tecnologias: ["HTML", "CSS", "JavaScript"],
      // Enlace a la demo (opcional).
      url: "https://ejemplo.com/demo-biblioteca",
      // Enlace al repositorio (opcional).
      repositorio: "https://github.com/tu-usuario/biblioteca"
    },
    {
      nombre: "Calculadora de huella ecológica",
      descripcion: "Herramienta interactiva para estimar el impacto ambiental de hábitos cotidianos y sugerir acciones de mejora.",
      tecnologias: ["JavaScript", "CSS"],
      repositorio: "https://github.com/tu-usuario/huella-ecologica"
    }
  ]
};
