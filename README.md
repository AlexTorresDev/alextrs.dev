# alextrs.dev

Sitio personal y portafolio de Alex Torres, construido con [Astro](https://astro.build/) y publicado en [alextrs.dev](https://alextrs.dev).

Incluye presentación profesional, hoja de vida, proyectos, artículos bilingües y una PWA con soporte para español e inglés.

## Características

- Sitio bilingüe con rutas en español e inglés
- Página de inicio, hoja de vida y blog
- Artículos en Markdown y MDX
- Navegación adaptable y selector de idioma
- Modo claro y oscuro
- SEO, mapa del sitio y manifest PWA
- Integración con Tailwind CSS y Preact
- Despliegue automático en GitHub Pages

## Tecnologías

- [Astro](https://astro.build/)
- [Preact](https://preactjs.com/)
- [Tailwind CSS](https://tailwindcss.com/)
- [TypeScript](https://www.typescriptlang.org/)
- [MDX](https://mdxjs.com/)
- [vite-plugin-pwa](https://vite-pwa-org.netlify.app/)
- [pnpm](https://pnpm.io/)

## Requisitos

- Node.js 24
- pnpm 11

## Instalación

Clona el repositorio e instala las dependencias:

```bash
git clone https://github.com/AlexTorresDev/alextrs.dev.git
cd alextrs.dev
pnpm install
```

Crea un archivo de entorno a partir del ejemplo:

```bash
cp .env.example .env
```

La variable disponible es:

| Variable | Descripción | Valor predeterminado |
| --- | --- | --- |
| `PUBLIC_BLOG_ENABLED` | Habilita o deshabilita las rutas y artículos del blog | `true` |

## Desarrollo

Inicia el servidor local:

```bash
pnpm dev
```

Astro estará disponible normalmente en `http://localhost:4321`.

## Comandos

| Comando | Descripción |
| --- | --- |
| `pnpm dev` | Inicia el servidor de desarrollo |
| `pnpm start` | Alias de `pnpm dev` |
| `pnpm build` | Genera el sitio de producción en `dist/` |
| `pnpm preview` | Previsualiza el resultado generado |
| `pnpm check` | Ejecuta la comprobación de tipos de Astro |
| `pnpm format` | Formatea los archivos configurados con Prettier |
| `pnpm format:check` | Comprueba el formato sin modificar archivos |
| `pnpm test` | Construye el sitio y ejecuta las pruebas de salida |

## Estructura

```text
src/
├── components/      Componentes reutilizables de Astro y Preact
├── content/         Artículos bilingües en Markdown
├── data/            Datos de proyectos, experiencia, habilidades y redes
├── i18n/            Traducciones y utilidades de internacionalización
├── layouts/         Diseños base de las páginas
├── pages/           Rutas españolas e inglesas
└── styles/          Estilos globales
utils/
└── seoConfig.ts     Configuración SEO y PWA
tests/
└── site-output.test.mjs
```

## Publicación

Las ramas y pull requests hacia `main` pasan por el flujo de GitHub Actions ubicado en `.github/workflows/deploy.yml`.

El flujo instala las dependencias, verifica tipos y formato, construye el sitio y ejecuta las pruebas. Los cambios enviados a `main` se despliegan automáticamente en GitHub Pages.

## Licencia

El código fuente, componentes, configuración y scripts de este proyecto se distribuyen bajo la licencia [ISC](./LICENSE).

Los artículos del blog, fotografías, diseños y elementos de identidad de Alex Torres no están incluidos en la licencia ISC. Todo el contenido y diseño de este sitio son © 2026 Alex Torres, reservados todos los derechos, salvo que se indique expresamente lo contrario.
