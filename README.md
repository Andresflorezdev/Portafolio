# Portafolio de Andrés Felipe Flórez

Portafolio personal de desarrollo de software. Presenta mi perfil, experiencia, formación, tecnologías y proyectos, junto con enlaces para contactarme y consultar mi CV.

## Despliegue

URL del portafolio: _Agregar aquí el enlace del despliegue._

## Contenido

- Presentación y perfil profesional.
- Trayectoria y formación.
- Tecnologías que utilizo.
- Proyectos con sus detalles e imágenes.
- Sección de contacto y enlaces profesionales.
- Opciones para descargar el CV o consultarlo en Google Drive.

## Tecnologías

- Next.js con App Router
- React
- TypeScript
- Tailwind CSS

## Requisitos

- Node.js
- pnpm

El proyecto especifica pnpm como gestor de paquetes. Si no está instalado, puedes habilitarlo con Corepack.

## Desarrollo local

Instala las dependencias:

```bash
pnpm install
```

Inicia el servidor de desarrollo:

```bash
pnpm dev
```

Abre [http://localhost:3000](http://localhost:3000) en el navegador.

## Comandos disponibles

```bash
pnpm dev
pnpm lint
pnpm build
pnpm start
```

- `pnpm dev`: inicia el servidor de desarrollo.
- `pnpm lint`: ejecuta ESLint.
- `pnpm build`: genera la versión de producción.
- `pnpm start`: inicia la aplicación compilada.

## Estructura del proyecto

Se muestran los archivos del proyecto versionados en el repositorio. Se omiten `node_modules/` y `.next/` porque contienen dependencias y archivos generados.

```text
.
├── .gitignore
├── AGENTS.md
├── README.md
├── eslint.config.mjs
├── next.config.ts
├── package.json
├── pnpm-lock.yaml
├── pnpm-workspace.yaml
├── tsconfig.json
├── public/
│   ├── Andres_Felipe_Florez_Paternina_CV.pdf
│   └── images/
│       ├── foto-perfil.png
│       ├── proyectos/
│       │   ├── raton-de-biblioteca.png
│       │   ├── raton-de-biblioteca-1.png
│       │   ├── rifas-1.png
│       │   └── rifas-2.png
│       └── tecnologias/
│           ├── css.svg
│           ├── docker.svg
│           ├── git.svg
│           ├── github.png
│           ├── html.svg
│           ├── intellij.svg
│           ├── java.svg
│           ├── js.svg
│           ├── linux.svg
│           ├── mongo.svg
│           ├── mysql.svg
│           ├── nestJS.svg
│           ├── nextJS.png
│           ├── nodejs.svg
│           ├── postgresql.svg
│           ├── postman.png
│           ├── python.svg
│           ├── react.svg
│           ├── sprintboot.png
│           ├── supabase.svg
│           ├── taiwind.svg
│           ├── ts.svg
│           ├── ubuntu.svg
│           └── vscode.svg
├── src/
│   ├── app/
│   │   ├── favicon.ico
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── components/
│   │   ├── ContactSection.tsx
│   │   ├── CursorFollower.tsx
│   │   ├── CvActionButton.tsx
│   │   ├── DownloadIcon.tsx
│   │   ├── JourneySection.tsx
│   │   ├── ProjectImageCarousel.tsx
│   │   ├── ProjectsSection.tsx
│   │   ├── SiteFooter.tsx
│   │   ├── SiteNavigation.tsx
│   │   └── TechnologyCarousel.tsx
│   └── data/
│       └── portfolio.ts
```
