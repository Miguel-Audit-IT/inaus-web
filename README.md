# INAUS Technologies & INAUS Academy — Plataforma Web Corporativa v3.0

Plataforma web corporativa de **INAUS Technologies & INAUS Academy**, empresa tecnológica con base comercial y operativa en **Calama y Antofagasta (Chile)** y cobertura regional disponible en **La Paz (Bolivia)**.

Nuestro enfoque principal es el desarrollo de **software empresarial, digitalización de procesos, infraestructura TI y tecnología para contratistas y operaciones**, integrando **Auditoría y Controles TI (ITGC, ISO/IEC 27001, Ley N° 21.719 y respaldo contable NIIF/IFRS)** como diferenciador transversal desde el diseño.

- **URL de Producción Actual (GitHub Pages):** `https://miguel-audit-it.github.io/inaus-web/`
- **Dirección Tecnológica y Auditoría TI:** Miguel Angel Jorge C.

---

## 1. Stack Tecnológico y Sistema de Diseño

| Capa | Tecnología / Estándar | Detalle |
| :--- | :--- | :--- |
| **Frontend & Tipado** | React 18 + TypeScript (`strict: true`) | Arquitectura modular con datasets tipados (`src/data/`) |
| **Bundler** | Vite 5 (`base: '/inaus-web/'`) | Resolución segura de assets con `assetUrl()` (`import.meta.env.BASE_URL`) |
| **Estilos & Tema Dual** | Tailwind CSS (`darkMode: 'class'`) + `ThemeContext` | Persistencia en `localStorage` (Dark Mode por defecto + Light Mode editorial) |
| **Animaciones & UX** | Framer Motion + Lucide React | Parallax editorial en Hero, metodología sticky en 5 etapas, filtros `layoutId`, spotlight CSS y soporte completo de `useReducedMotion()` |
| **Paleta Dual** | **Editorial Navy & Sand Copper** | **Dark:** `#071739` / `#0C214D` / `#E3C39D` / `#A68868` · **Light:** `#F8FAFC` / `#FFFFFF` / `#071739` / `#4B6382` |
| **Tipografía** | **Newsreader** + **Inter** + **JetBrains Mono** | Serif editorial para titulares, Inter para UI/lectura y JetBrains Mono solo para métricas tabulares y códigos normativos |

---

## 2. Mapa de Rutas Activas (`HashRouter`)

La aplicación expone **10 rutas activas** en `src/App.tsx` (más fallback `*` → `/`):

| Ruta | Vista | Propósito Principal |
| :--- | :--- | :--- |
| `/` | `Home` | Portada tecnológica, métricas verificables, metodología en 5 etapas, jerarquía de servicios, proyectos destacados, configurador interactivo y bóveda de credenciales |
| `/proyectos` | `Proyectos` | Catálogo transparente de productos propios, desarrollos activos y prototipos funcionales (`DigitalConta SaaS`, `Amaru Óptica`, `INAUS Academy`, `e-LOTO`) |
| `/ingenieria-cloud` | `IngenieriaCloud` | Desarrollo de software empresarial, digitalización, AWS/Azure y PostgreSQL Tuning |
| `/auditoria` | `Auditoria` | Diferenciador transversal: Auditoría y Controles TI (ITGC, ISO 27001, Ley N° 21.719) y respaldo NIIF/IFRS |
| `/academia` | `Academia` | INAUS Academy — Programas técnicos y formación práctica aplicada |
| `/laboratorio` | `Laboratorio` | INAUS Lab — Diagnóstico y reparación selectiva de electrónica en Calama |
| `/perspectivas` | `Perspectivas` | Informes y artículos técnicos con lector modal integrado |
| `/nodos` | `Nodos` | Presencia comercial en Calama y Antofagasta y cobertura regional en La Paz, Bolivia |
| `/contacto` | `Contacto` | Formulario de contacto directo con minimización de datos, Formspree AJAX y flujo ARSOP+ |
| `/legales` | `Legales` | Política de Privacidad transparente (Art. 14 ter — Ley N° 21.719) y centro de preferencias |

---

## 3. Cumplimiento Normativo (Ley N° 21.719) y SEO Técnico

### Privacidad desde el Diseño (*Privacy by Design*)
- **CMP y Bloqueo Previo Real de GA4 (`CookieConsentContext.tsx` / `CookieBanner.tsx`):** Google Analytics 4 no se carga en `index.html`; se inyecta dinámicamente solo tras consentimiento expreso. Los 3 botones de primera capa (*Aceptar todo*, *Rechazar todo*, *Configurar*) mantienen igual peso visual y contraste WCAG AAA sin *Dark Patterns*. La revocación desde el Footer (*Configuración de Cookies*) desactiva GA4 y limpia cookies `_ga*`.
- **Formulario de Contacto Auditable (`Contacto.tsx`):** Minimización estricta de campos, protección *honeypot*, checkboxes granulares desmarcados por defecto (obligatorio para consulta + opcional independiente para novedades), opción dedicada **Derechos ARSOP+** y registro automático en el payload enviado a Formspree (`consent_timestamp_utc`, `privacy_policy_version`, `consent_service_inquiry`, `consent_marketing`).

### SEO Técnico y Datos Estructurados
- **Metadatos dinámicos por ruta (`src/components/common/SeoHead.tsx`):** Títulos únicos, descripciones de 140–160 caracteres, `<link rel="canonical">` y etiquetas Open Graph / Twitter en las 10 vistas.
- **JSON-LD (`index.html`):** Esquema `["ProfessionalService", "Organization"]` en `es-CL` declarando áreas de servicio tecnológicas y cobertura en Calama, Antofagasta y Bolivia.
- **Rastreo:** `public/robots.txt` y `public/sitemap.xml` actualizados con todas las rutas activas.

---

## 4. Desarrollo Local y Despliegue CI/CD

```bash
# Instalar dependencias
npm install

# Entorno de desarrollo local
npm run dev

# Validación estricta de tipos TypeScript
npx tsc --noEmit

# Compilación de producción (ejecuta tsc --noEmit && vite build)
npm run build
```

- **Despliegue Automático:** Configurado mediante GitHub Actions (`.github/workflows/deploy.yml`). Cada `push` a `main` instala dependencias (`npm ci`), valida y compila (`npm run build`) y publica `./dist` en **GitHub Pages**.
- **Resguardo de Repositorio:** Los archivos internos, variables de entorno y dependencias están excluidos del control de versiones mediante `.gitignore`.

---

## 5. Hoja de Ruta Pendiente (Fase 3B)

- [ ] Reemplazo de isotipo/logotipo con versiones nativas optimizadas para **Dark Mode** y **Light Mode**.
- [ ] Conexión de dominio propio corporativo y actualización de URLs canónicas / `sitemap.xml`.
- [ ] Migración de hosting a **Cloudflare Pages** (usando `public/_redirects` ya incluido) o **Vercel** (usando `vercel.json` ya incluido).
- [ ] Transición de `HashRouter` a `BrowserRouter` (`base: '/'`) para URLs limpias sin `#`.
