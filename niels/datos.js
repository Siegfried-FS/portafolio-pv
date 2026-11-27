// niels/datos.js — Portafolio de Niels
"use strict";

const DATOS = {
  persona: {
    nombre: "Niels",
    titulo: "Mentor | AWS Student Builder Group UNAM",
    foto: "assets/foto.jpg",
    descripcion: "Desarrollador y líder en AWS Student Builder Group UNAM y organizador en AWS Student Community Day. Co-mentor en el AWS re:Invent Watch Party @ Playa Vicente y diseñador de la plantilla base de portafolios web universitarios.",
    ubicacion: "Ciudad de México, México",
    enlaces: [
      { etiqueta: "GitHub", url: "https://github.com/AWS-SBG-UNAM", icono: "github" },
      { etiqueta: "Comunidad UNAM", url: "https://github.com/AWS-SBG-UNAM", icono: "enlace" }
    ]
  },

  academico: [
    {
      institucion: "Universidad Nacional Autónoma de México (UNAM)",
      programa: "Ingeniería en Computación",
      inicio: "2021-08",
      fin: null,
      descripcion: "Estudiante e impulsor de iniciativas tecnológicas estudiantiles en el ecosistema cloud de AWS."
    }
  ],

  profesional: [
    {
      institucion: "AWS Student Builder Group UNAM",
      programa: "Co-organizador y Mentor Técnico",
      inicio: "2023-01",
      fin: null,
      descripcion: "Formación de estudiantes en computación en la nube, arquitecturas serverless y desarrollo de proyectos abiertos."
    }
  ],

  certificaciones: [],

  proyectos: [
    {
      nombre: "Plantilla de Portafolio Universitario",
      descripcion: "Estructura accesible y responsiva en JavaScript vanilla diseñada para que estudiantes publiquen su primer portafolio web sin costo de servidores.",
      url: "https://github.com/AWS-SBG-UNAM/portafolio-pv"
    }
  ]
};
