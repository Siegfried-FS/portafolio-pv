# Monorepo de portafolios comunitarios — AWS re:Invent Watch Party Playa Vicente 2026

Repositorio colaborativo para que los estudiantes y miembros de la comunidad publiquen su portafolio web personal sin costo de servidores ni necesidad de abrir cuentas individuales de nube. Todo el proyecto se despliega automáticamente en AWS Amplify mediante integración continua (CI/CD) al aprobarse los Pull Requests.

---

## Mentores del evento

* **Roberto Flores Segundo (Siegfried):** Líder fundador del AWS User Group Playa Vicente, carpintero en activo, AWS Certified Cloud Practitioner y Lead Auditor ISO 27001:2022.
* **Niels:** Mentor y líder estudiantil en AWS Student Builder Group UNAM, organizador en AWS Student Community Day y creador de la arquitectura base de plantillas de portafolio web.

---

## Estructura del monorepo

```text
portafolio-pv/
├── index.html              <- Portada principal y directorio de participantes
├── estilos-portada.css     <- Estilos accesibles de la portada del evento
├── portada.js              <- Script que renderiza dinámicamente las tarjetas
├── participantes.js        <- Listado central de participantes registrados
├── participantes.json      <- Formato JSON auxiliar de participantes
├── plantilla/              <- Plantilla base para duplicar (creada por Niels / UNAM)
│   ├── index.html
│   ├── app.js
│   ├── datos.js            <- Archivo de configuración del portafolio individual
│   ├── estilos.css
│   ├── iconos.js
│   └── assets/             <- Carpeta para tu fotografía personal
├── roberto/                <- Portafolio personal de Roberto Flores
├── niels/                  <- Portafolio personal de Niels
└── tu-nombre/              <- Tu carpeta individual generada a partir de plantilla/
```

---

## Cómo publicar tu portafolio paso a paso

No requieres tarjeta de crédito ni cuenta de AWS. Todo el flujo se gestiona desde GitHub.

> **¿Usas un asistente de IA (Kiro, Claude Code, Cursor, Copilot)?**
> Dile a tu IA: *"Ayúdame a crear mi portafolio. Lee primero AGENTS.md y GUIA_DEL_PARTICIPANTE.md"*. La IA sabrá exactamente cómo duplicar la plantilla, ayudarte a llenar tus datos sin errores y preparar tu Pull Request.
>
> Para ver la guía detallada con capturas y explicaciones, consulta [GUIA_DEL_PARTICIPANTE.md](GUIA_DEL_PARTICIPANTE.md).

### 1. Haz un fork del repositorio central
Entra al repositorio oficial del evento:
**[https://github.com/Siegfried-FS/portafolio-pv](https://github.com/Siegfried-FS/portafolio-pv)**

En la esquina superior derecha de la página, haz clic en el botón **Fork** (Bifurcar) para crear una copia en tu cuenta personal de GitHub. Asegúrate de dejar marcada la opción "Copy the main branch only".

### 2. Clona tu fork a tu computadora
```bash
git clone https://github.com/<tu-usuario>/portafolio-pv.git
cd portafolio-pv
```

### 3. Duplica la carpeta plantilla
Crea una carpeta con tu nombre y apellido, o bien con tu alias o sobrenombre preferido (ejemplo: `carlos-perez` o `tu-alias`) para evitar que coincida con el de otra persona:
```bash
cp -r plantilla carlos-perez
```

### 4. Llena tu información
Abre `daniel/datos.js` con tu editor favorito y reemplaza la información con tus estudios, proyectos y enlaces de contacto. Coloca tu fotografía en `daniel/assets/foto.jpg`.

### 5. Regístrate en el directorio general
Abre el archivo `participantes.js` en la raíz del proyecto y añade tu bloque al final de la lista:

```javascript
  {
    id: "daniel",
    nombre: "Daniel Pérez",
    rol: "Estudiante de Ingeniería en Sistemas",
    descripcion: "Interesado en redes y desarrollo web.",
    ruta: "daniel/index.html",
    foto: "daniel/assets/foto.jpg",
    tipo: "estudiante",
    badge: "Participante"
  }
```

### 6. Prueba tu portafolio localmente
Abre `index.html` de la raíz en tu navegador con doble clic. Verifica que tu tarjeta aparezca y que al hacer clic te lleve a tu portafolio personal en `daniel/index.html`.

### 7. Envía tu Pull Request
Guarda y sube tus cambios a tu fork:
```bash
git add .
git commit -m "feat: agrega portafolio de Daniel Perez"
git push origin main
```
Luego entra a GitHub y haz clic en **Contribute -> Open pull request**.

---

## Despliegue en AWS Amplify

Una vez que Roberto o Niels revisen y acepten tu Pull Request en la rama principal (`main`), el servicio de AWS Amplify compilará y desplegará automáticamente la actualización en la nube. Tu portafolio estará visible públicamente en cuestión de minutos en la dirección oficial del evento:

`https://<dominio-amplify>.amplifyapp.com/daniel/`

---

## Créditos y agradecimientos

Este proyecto surge de la colaboración entre la comunidad regional de la cuenca del Papaloapan y el ecosistema estudiantil universitario de la Ciudad de México:
* **AWS User Group Playa Vicente**
* **AWS Student Builder Group UNAM**
