// roberto/datos.js — Portafolio de Roberto Flores Segundo (Siegfried)
"use strict";

const DATOS = {
  persona: {
    nombre: "Roberto Flores Segundo (Siegfried)",
    titulo: "Líder AWS User Group Playa Vicente & Carpintero",
    foto: "assets/foto.jpg",
    descripcion: "Carpintero en activo y líder fundador del AWS User Group Playa Vicente. Auditor líder ISO 27001:2022 y AWS Certified Cloud Practitioner. Enfocado en seguridad práctica en la nube, auditoría operativa y educación comunitaria con la convicción de que conectar es más valioso que impresionar.",
    ubicacion: "Playa Vicente, Veracruz, México",
    enlaces: [
      { etiqueta: "GitHub", url: "https://github.com/Siegfried-FS", icono: "github" },
      { etiqueta: "LinkedIn", url: "https://www.linkedin.com/in/roberto-flores-segundo", icono: "linkedin" },
      { etiqueta: "AWS User Group", url: "https://community.aws/user-groups/aws-user-group-playa-vicente", icono: "enlace" }
    ]
  },

  academico: [],

  profesional: [
    {
      institucion: "AWS User Group Playa Vicente",
      programa: "Líder Fundador y Organizador de Comunidad",
      inicio: "2024-01",
      fin: null,
      descripcion: "Creación y liderazgo de la primera comunidad oficial de AWS en la cuenca del Papaloapan. Organización de meetups técnicos, talleres prácticos de ciberseguridad y el AWS re:Invent Watch Party."
    },
    {
      institucion: "Taller Artesanal de Carpintería",
      programa: "Carpintero y Artesano",
      inicio: "2018-01",
      fin: null,
      descripcion: "Oficio activo de diseño, ensamble, acabado fino y restauración en madera sólida."
    }
  ],

  certificaciones: [
    {
      nombre: "AWS Certified Cloud Practitioner",
      emisor: "Amazon Web Services (AWS)",
      fecha: "2024-01",
      url: "https://cp.certmetrics.com/amazon/en/public/verify/credential"
    },
    {
      nombre: "Lead Auditor ISO/IEC 27001:2022",
      emisor: "Organismo Certificador Internacional",
      fecha: "2024-06"
    }
  ],

  proyectos: [
    {
      nombre: "AWS re:Invent Watch Party Playa Vicente",
      descripcion: "Evento presencial y virtual que conecta estudiantes con tecnologías cloud y metodologías de desarrollo colaborativo mediante monorepos en AWS Amplify.",
      url: "https://github.com/Siegfried-FS/portafolio-pv"
    },
    {
      nombre: "Laboratorio de Auditoría y Seguridad Cloud",
      descripcion: "Demostración de posturas de seguridad defensiva, trazabilidad de logs en CloudTrail y mitigación de vectores en entornos AWS.",
      url: "https://github.com/Siegfried-FS"
    }
  ]
};
