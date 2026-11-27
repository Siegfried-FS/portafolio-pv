# Guía del participante — AWS re:Invent Watch Party Playa Vicente 2026

Bienvenido al monorepo oficial de portafolios del **AWS re:Invent Watch Party @ Playa Vicente**. En este taller aprenderás a publicar tu primer portafolio web profesional y a colaborar en un proyecto de código abierto real utilizando Git, GitHub y despliegue continuo en la nube con **AWS Amplify**.

No necesitas tarjeta de crédito ni cuenta de AWS. Todo el flujo es completamente gratuito y se gestiona a través de GitHub.

---

## Mentores del taller

* **Roberto Flores Segundo (Siegfried):** Líder fundador del AWS User Group Playa Vicente, carpintero en activo, AWS Certified Cloud Practitioner y Lead Auditor ISO 27001:2022.
* **Niels:** Mentor y líder estudiantil en AWS Student Builder Group UNAM, organizador en AWS Student Community Day y creador de la arquitectura base del portafolio.

---

## Opción A: Crear tu portafolio usando un asistente de IA (Recomendado)

Si estás utilizando un asistente de código como Kiro, Claude Code, Cursor, GitHub Copilot, Gemini o ChatGPT en tu terminal o editor:

1. **Abre tu asistente en la carpeta del proyecto clonado.**
2. **Copia y pega este mensaje a tu IA:**
   > *"Hola. Quiero crear mi portafolio para el evento de AWS re:Invent Watch Party Playa Vicente. Lee primero el archivo AGENTS.md completo y guíame paso a paso para crear mi carpeta, llenar mis datos en datos.js, registrarme en participantes.js y preparar mi Pull Request."*
3. Tu asistente leerá las reglas automáticas de `AGENTS.md` y te entrevistará para llenar tu información de forma ordenada y sin errores.

---

## Opción B: Crear tu portafolio de forma manual

Si prefieres hacerlo por tu cuenta paso a paso, sigue estas instrucciones:

### Paso 1: Haz un fork del repositorio oficial
1. Entra en tu navegador al repositorio oficial:
   **[https://github.com/Siegfried-FS/portafolio-pv](https://github.com/Siegfried-FS/portafolio-pv)**
2. En la esquina superior derecha, haz clic en el botón **Fork** (Bifurcar).
3. Asegúrate de tener marcada la casilla *"Copy the main branch only"* y haz clic en **Create fork**.
4. Ahora tendrás una copia del proyecto en tu cuenta de GitHub (`https://github.com/<tu-usuario>/portafolio-pv`).

### Paso 2: Clona tu fork a tu computadora
Abre tu terminal y ejecuta:
```bash
git clone https://github.com/<tu-usuario>/portafolio-pv.git
cd portafolio-pv
```

### Paso 3: Duplica la carpeta plantilla
Para evitar que tu carpeta coincida con la de otro compañero, utiliza tu **nombre y apellido** o tu **alias preferido** (separado por guiones):
```bash
cp -r plantilla carlos-perez
```
*(Sustituye `carlos-perez` por tu propio nombre o alias).*

### Paso 4: Llena tu información
1. Entra a tu carpeta y abre `datos.js` con tu editor de texto:
   * Coloca tu nombre completo, carrera o rol, y una descripción breve.
   * Agrega tus enlaces (LinkedIn, GitHub, correo).
   * Añade tus estudios, cursos o proyectos escolares.
   * **Importante:** Las fechas deben tener el formato `"AAAA-MM"` (ejemplo: `"2024-08"`), o `null` si sigues estudiando ahí.
2. Guarda tu fotografía de perfil en formato JPG dentro de tu carpeta:
   `carlos-perez/assets/foto.jpg`

### Paso 5: Regístrate en el directorio principal
Abre el archivo `participantes.js` en la raíz del proyecto. Verás una lista de participantes. Agrega una coma después del último bloque y pega el tuyo al final:

```javascript
  {
    id: "carlos-perez",
    nombre: "Carlos Pérez Morales",
    rol: "Estudiante de Ingeniería en Sistemas",
    descripcion: "Entusiasta de Linux y la computación en la nube.",
    ruta: "carlos-perez/index.html",
    foto: "carlos-perez/assets/foto.jpg",
    tipo: "estudiante",
    badge: "Participante"
  }
```

### Paso 6: Valida tu portafolio
Para asegurar que no falten campos ni comas en tu archivo, corre el validador desde tu carpeta:
```bash
cd carlos-perez
node ../.kiro/validar-datos.cjs
```
Si todo está en orden, la consola mostrará el mensaje: `datos.js correcto`.

### Paso 7: Pruébalo en tu navegador
Regresa a la raíz y abre el archivo `index.html` en tu navegador con doble clic. Comprueba que tu tarjeta aparezca en el directorio de la portada y que al hacer clic en "Ver portafolio" se abra tu página completa.

---

## Cómo publicar tu portafolio en internet (Pull Request)

Una vez que comprobaste que tu portafolio funciona en tu computadora:

### 1. Guarda y sube tus cambios a tu fork
Ejecuta en tu terminal:
```bash
git add carlos-perez/ participantes.js
git commit -m "feat: agrega portafolio de Carlos Perez"
git push origin main
```

### 2. Abre el Pull Request en GitHub
1. Abre tu navegador y ve a tu repositorio en GitHub (`https://github.com/<tu-usuario>/portafolio-pv`).
2. Verás una barra amarilla en la parte superior que dice *"main had recent pushes"* con un botón verde: **Compare & pull request**. Haz clic en él.
3. Si no aparece la barra, ve a la pestaña **Pull requests** y haz clic en **New pull request**.
4. Escribe un título breve (ejemplo: *"Agrega portafolio de Carlos Pérez"*) y haz clic en **Create pull request**.

### 3. Aprobación y despliegue automático en AWS
* Roberto o Niels recibirán la notificación de tu Pull Request, revisarán tus archivos y le darán clic a **Merge pull request**.
* En cuanto se aprueba, **AWS Amplify** compila y publica tu sitio web automáticamente en la nube.
* En 2 minutos tu portafolio estará visible para todo el mundo en la dirección oficial del evento:
  `https://<dominio-amplify>.amplifyapp.com/carlos-perez/index.html`
