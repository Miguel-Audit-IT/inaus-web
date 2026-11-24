# INAUS Technologies & INAUS Academy — Plataforma Web Enterprise v2.0

Plataforma corporativa binacional (**Bolivia — Chile**) construida con **React 18 + TypeScript estricto + Vite + Tailwind CSS + Framer Motion**, con sistema de diseño dual **Obsidian & Alabaster Copper** (Dark Mode por defecto + Light Mode Ejecutivo) y despliegue continuo automatizado en **GitHub Pages**.

- **URL de Producción:** `https://miguel-audit-it.github.io/inaus-web/`
- **Socio Director:** Miguel Angel Jorge C. (Contador Auditor Colegiado UNIFRANZ — CAUB/CAULP & Ingeniero en Informática INACAP)

## Arquitectura y Stack Tecnológico

| Capa | Tecnología | Detalle |
| :--- | :--- | :--- |
| Frontend & Tipado | React 18 + TypeScript (`strict: true`) | Componentes modulares y datasets tipados |
| Bundler | Vite 5 (`base: '/inaus-web/'`) | Assets resueltos con `import.meta.env.BASE_URL` |
| Diseño Dual | Tailwind CSS (`darkMode: 'class'`) | **Obsidian & Copper** (`#070709`) y **Alabaster & Copper** (`#F8F9FA`) |
| Animaciones & UI | Framer Motion + Lucide React | Micro-interacciones ejecutivas y modales accesibles |
| Enrutamiento SPA | `react-router-dom` (`HashRouter`) + `public/404.html` | Cero errores 404 al recargar en GitHub Pages |
| CI/CD | GitHub Actions (`.github/workflows/deploy.yml`) | Build (`npm ci && npm run build`) y publicación automática en `main` |
| Formularios & Compliance | Formspree AJAX + Ley N° 21.719 (Chile) | Honeypot `_gotcha`, consentimiento expreso y derechos ARCOP |

## Los 6 Pilares Estratégicos (Consultoría & INAUS Academy)

1. **01 — Auditoría Forense & Compliance Analítico** (NIIF / NIA — Bolivia, CAUB/CAULP)
2. **02 — Especialidad en Gestión Contable, Tributaria y Laboral** (IFRS / SII — Chile)
3. **03 — Arquitectura Backend SaaS & DevOps Multicloud** (Python/Django, AWS RDS, Azure, Docker)
4. **04 — Data Architecture & SQL Tuning** (PostgreSQL Enterprise)
5. **05 — Ciberseguridad & Compliance Defensivo** (ITGC, ISO/IEC 27001, Ley N° 21.719)
6. **06 — Microsoldadura Avanzada & Electrónica Forense** (Hardware Sandbox — Calama)

## Desarrollo Local

```bash
npm install
npm run dev
```

## Validación y Compilación de Producción

```bash
npm run build
npm run preview
```

## Seguridad y Protección de Bóveda

- La carpeta confidencial `Boveda_Interna/` (manual de marca, paletas y respaldos históricos) está excluida del repositorio público mediante `.gitignore`.
- Todos los enlaces externos utilizan `target="_blank" rel="noopener noreferrer"`.
- Incluye `public/robots.txt`, `public/sitemap.xml` y datos estructurados JSON-LD.
