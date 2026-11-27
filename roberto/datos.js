// roberto/datos.js — Portafolio Oficial de Roberto Flores Segundo (Siegfried)
"use strict";

const DATOS = {
  persona: {
    nombre: "Roberto Flores Segundo (Siegfried)",
    titulo: "Líder AWS User Group Playa Vicente & Carpintero",
    foto: "assets/foto.jpg",
    descripcion: "Carpintero en activo y líder fundador del AWS User Group Playa Vicente. Becario internacional AWS All Builders Welcome Grant en re:Invent (Las Vegas) y Top 3 Creadores Tech LATAM 2026. AWS Certified Cloud Practitioner y Auditor Líder ISO 27001:2022. Enfocado en seguridad cloud práctica, docencia STEM y reducción de la brecha digital en jóvenes de zonas rurales bajo el principio de que conectar es más valioso que impresionar.",
    ubicacion: "Playa Vicente, Veracruz, México",
    enlaces: [
      { etiqueta: "GitHub", url: "https://github.com/Siegfried-FS", icono: "github" },
      { etiqueta: "LinkedIn", url: "https://www.linkedin.com/in/roberto-flores-b1a012322/", icono: "linkedin" },
      { etiqueta: "Web", url: "https://siegfried-fs.com", icono: "enlace" },
      { etiqueta: "AWS User Group", url: "https://community.aws/user-groups/aws-user-group-playa-vicente", icono: "enlace" },
      { etiqueta: "Credly", url: "https://www.credly.com/users/roberto-flores.0f207daf", icono: "enlace" }
    ]
  },

  academico: [
    {
      institucion: "Secretaría de Educación Pública (SEP) / Fundación Carlos Slim",
      programa: "Técnico en Sistemas Informáticos",
      inicio: "2019-01",
      fin: "2020-06",
      promedio: null,
      descripcion: "Formación técnica oficial (421 hrs, folio 19C-D3CDTSI19-0603) en redes, soporte y sistemas computacionales.",
      logros: ["Diploma oficial SEP / DGTVE"]
    }
  ],

  profesional: [
    {
      institucion: "AWS User Group Playa Vicente",
      programa: "Fundador y Líder de Comunidad",
      inicio: "2024-01",
      fin: null,
      descripcion: "Creación y liderazgo de la primera comunidad oficial de AWS en la cuenca del Papaloapan. Organización del programa formativo 'De Cero a Cloud' (12 semanas) en el COBAEV 13 y de la sede oficial de la Watch Party de AWS re:Invent 2026."
    },
    {
      institucion: "Taller Familiar de Carpintería",
      programa: "Carpintero y Artesano",
      inicio: "2018-01",
      fin: null,
      descripcion: "Oficio activo y base de sustento en Playa Vicente. Diseño, ensamble de precisión y acabado en madera sólida."
    },
    {
      institucion: "BlackcoreMx",
      programa: "Responsable de Seguridad de la Información (SOC 1 & ISO 27001)",
      inicio: "2024-01",
      fin: "2025-04",
      descripcion: "Liderazgo de auditoría SOC 1 Tipo 2 con informe emitido en primera revisión, implementación de controles ISO 27001:2022 y concientización contra phishing e ingeniería social."
    },
    {
      institucion: "UNAM (#CertOps) & Space Coding Academy",
      programa: "Instructor de Seguridad Cloud & Docente STEM",
      inicio: "2024-06",
      fin: null,
      descripcion: "Profesor voluntario de Seguridad Cloud e IAM para la Facultad de Ciencias de la UNAM y ponente interuniversitario en Reto Mixtle (UAEH, IPN-UPIITA)."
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
      nombre: "Certified ISO/IEC 27001:2022 Lead Auditor",
      emisor: "CertiProf",
      fecha: "2024-06"
    },
    {
      nombre: "AWS Incident Response Demonstrated",
      emisor: "AWS Skill Builder",
      fecha: "2026-01"
    },
    {
      nombre: "Google Cybersecurity Professional",
      emisor: "Google / Coursera",
      fecha: "2023-08"
    }
  ],

  proyectos: [
    {
      nombre: "AWS All Builders Welcome Grant (Las Vegas, NV)",
      descripcion: "Beca internacional completa otorgada por Amazon Web Services para asistir a AWS re:Invent 2025.",
      url: "https://community.aws"
    },
    {
      nombre: "Monorepo Comunitario — AWS re:Invent Watch Party",
      descripcion: "Arquitectura abierta en AWS Amplify para que estudiantes publiquen su primer portafolio web sin costo de infraestructura mediante Pull Requests en GitHub.",
      url: "https://github.com/Siegfried-FS/portafolio-pv"
    },
    {
      nombre: "Top 3 Creadores Tech LATAM 2026 & Autor AWS Builder Center",
      descripcion: "Reconocimiento por parte de AWS Community LATAM y publicación de guías técnicas de seguridad defensiva, trazabilidad de CloudTrail y auditoría práctica.",
      url: "https://github.com/Siegfried-FS"
    },
    {
      nombre: "Programa Comunitario 'De Cero a Cloud'",
      descripcion: "Ruta formativa de 12 semanas en computación en la nube para estudiantes del COBAEV 13 en Playa Vicente, Veracruz.",
      url: "https://github.com/Siegfried-FS"
    }
  ]
};
