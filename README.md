# Portafolio — Fredy Alexander Nofuya Garreta

Portfolio profesional de **Fredy Alexander Nofuya Garreta** — Bioingeniero, Desarrollador de Software y QA Tester.

Construido con **React 18 + Vite 5**. SPA con navegación por anclas (`#section-id`), diseño responsive, y formulario de contacto con EmailJS.

---

## Desarrollo local

### Prerrequisitos

- Node.js ≥ 18
- npm (incluido con Node.js)

### Comandos

```bash
# Instalar dependencias
npm install

# Iniciar servidor de desarrollo en http://localhost:5173
npm run dev

# Compilar para producción (salida en dist/)
npm run build

# Previsualizar el build de producción localmente
npm run preview
```

---

## Assets (marcadores de posición)

Dos archivos de assets deben colocarse manualmente antes de que el sitio muestre contenido visual completo:

| Asset | Ruta esperada |
|-------|--------------|
| Foto de perfil (hero) | `src/assets/images/hero-photo.jpg` |
| Curriculum Vitae | `src/assets/cv/fredy-nofuya-cv.pdf` |

Los directorios ya existen en el repositorio (rastreados con `.gitkeep`). Simplemente coloca los archivos reales en esas rutas y el sitio los usará de forma automática.

El botón **"Descargar CV"** en la barra de navegación y en la sección Hero apunta a `src/assets/cv/fredy-nofuya-cv.pdf`. Una vez colocado el archivo, el atributo `download` del enlace activará la descarga directamente desde el navegador.

> **Nota técnica:** el enlace usa un import estático de Vite (`import cvFile from '../../assets/cv/fredy-nofuya-cv.pdf'`) en lugar de una ruta en crudo. Esto garantiza que Vite incluya el archivo en el bundle y genere la URL correcta tanto en desarrollo como en producción.

---

## Variables de entorno

Las variables de entorno son **opcionales** y solo son necesarias para habilitar el envío real de correos desde el formulario de contacto (EmailJS).

Crea un archivo `.env` en la raíz del proyecto (ya está incluido en `.gitignore`, sus valores nunca se publican en el repositorio):

```env
VITE_EMAILJS_SERVICE_ID=tu_service_id
VITE_EMAILJS_TEMPLATE_ID=tu_template_id
VITE_EMAILJS_PUBLIC_KEY=tu_public_key
```

| Variable | Propósito |
|----------|-----------|
| `VITE_EMAILJS_SERVICE_ID` | Identificador del servicio de EmailJS |
| `VITE_EMAILJS_TEMPLATE_ID` | Identificador de la plantilla de correo en EmailJS |
| `VITE_EMAILJS_PUBLIC_KEY` | Clave pública de la cuenta EmailJS |

**Comportamiento sin variables**: el formulario de contacto se renderiza y valida con normalidad. Al enviarlo, se omite la llamada a EmailJS y se muestra el mensaje de confirmación sin enviar correo real.

**Comportamiento con variables**: si las tres variables están definidas, `emailjs.sendForm()` se invoca al enviar el formulario y el mensaje se entrega al correo configurado en la plantilla.

Consulta [https://www.emailjs.com/docs/](https://www.emailjs.com/docs/) para crear una cuenta, un servicio y una plantilla gratuitos.

---

## Despliegue en AWS Amplify

### Configuración del repositorio

1. Abre la consola de [AWS Amplify](https://console.aws.amazon.com/amplify/).
2. Selecciona **"New app" → "Host web app"** y conecta el repositorio de GitHub.
3. Selecciona la rama `main` como rama de despliegue.

### Configuración de build

La configuración de build ya está incluida en el archivo `amplify.yml` en la raíz del repositorio:

```yaml
version: 1
frontend:
  phases:
    preBuild:
      commands:
        - npm ci
    build:
      commands:
        - npm run build
  artifacts:
    baseDirectory: dist
    files:
      - '**/*'
  cache:
    paths:
      - node_modules/**/*
```

Amplify la detectará automáticamente; no es necesario modificarla en la consola.

### Variables de entorno en Amplify

Si el formulario de contacto con EmailJS debe funcionar en producción, agrega las variables en la consola de Amplify:

1. Ve a **App settings → Environment variables**.
2. Agrega las tres variables:
   - `VITE_EMAILJS_SERVICE_ID`
   - `VITE_EMAILJS_TEMPLATE_ID`
   - `VITE_EMAILJS_PUBLIC_KEY`

Nunca incluyas los valores reales en el repositorio.

### Despliegue continuo

Cada push a la rama `main` dispara un nuevo despliegue automático en Amplify.

### Enrutamiento SPA

El archivo `public/_redirects` contiene la regla:

```
/*  /index.html  200
```

Esto garantiza que las rutas del lado del cliente (p. ej. navegar directamente a `/#proyectos`) no devuelvan un error 404 desde el servidor.

---

## Accesibilidad — Contraste de color

Los ratios de contraste del esquema de color cumplen el estándar **WCAG 2.1 AA**:

| Foreground | Background | Ratio | Resultado |
|------------|------------|-------|-----------|
| `#E5EDF5` (texto principal) | `#0B1120` (fondo) | ≈ 13.6:1 | ✅ WCAG AA |
| `#94A3B8` (texto secundario) | `#0B1120` (fondo) | ≈ 5.1:1 | ✅ WCAG AA |

---

## Estructura del proyecto

```
src/
├── assets/
│   ├── cv/           # fredy-nofuya-cv.pdf (agregar manualmente)
│   └── images/       # hero-photo.jpg (agregar manualmente)
├── components/       # Componentes reutilizables (Navbar, ProjectCard, etc.)
├── data/             # Datos estáticos (skills, experience, projects)
├── hooks/            # Custom hooks (useScrollSpy, useIntersectionObserver)
├── sections/         # Secciones de página (Hero, About, Skills, etc.)
└── styles/           # CSS global y variables de diseño
public/
└── _redirects        # Regla de enrutamiento SPA para Amplify
amplify.yml           # Configuración de build para AWS Amplify
```
