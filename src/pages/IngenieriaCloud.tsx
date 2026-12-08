import React from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Box,
  Check,
  Cloud,
  Code2,
  Cpu,
  Database,
  GitBranch,
  Layers,
  MessageSquare,
  Server,
  ShieldCheck,
  Terminal,
  Workflow,
  Zap,
} from 'lucide-react';
import { SeoHead } from '../components/common/SeoHead';
import { buildWhatsAppUrl, SITE_LINKS } from '../utils/assets';

function handleSpotlightMove(e: React.MouseEvent<HTMLElement>): void {
  const rect = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
  e.currentTarget.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
}

const STACK_TOOLS: { name: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { name: 'Python', icon: Code2 },
  { name: 'Django', icon: Server },
  { name: 'Django REST Framework', icon: Workflow },
  { name: 'React', icon: Layers },
  { name: 'TypeScript', icon: Code2 },
  { name: 'Vite', icon: Zap },
  { name: 'Tailwind CSS', icon: Cpu },
  { name: 'PostgreSQL', icon: Database },
  { name: 'Docker', icon: Box },
  { name: 'AWS', icon: Cloud },
  { name: 'Microsoft Azure', icon: Cloud },
  { name: 'Linux', icon: Terminal },
  { name: 'Git', icon: GitBranch },
];

const COMPARISON_OPTIONS = [
  {
    code: '01',
    id: 'sistema-listo',
    badge: 'Implementación Ágil',
    title: 'Sistema listo para operar',
    whenText:
      'Ideal para ordenar gestión operativa, seguimiento, alertas o reportes en semanas sobre una base ya probada.',
    points: [
      'Base lista y adaptable a distintos rubros.',
      'Alertas automáticas y canales conectados.',
      'Despliegue rápido y costo predecible.',
    ],
    ctaLabel: 'Evaluar sistema listo',
    ctaTo:
      '/contacto?area=software&sub=listo&mensaje=Hola%20INAUS%2C%20me%20interesa%20evaluar%20un%20sistema%20ya%20listo%20para%20ordenar%20y%20automatizar%20nuestra%20operaci%C3%B3n.',
    isDark: false,
  },
  {
    code: '02',
    id: 'desarrollo-medida',
    badge: 'Arquitectura Dedicada',
    title: 'Desarrollo a la medida',
    whenText:
      'Para operaciones con reglas propias, integraciones específicas o necesidad de escalar por etapas sin rigidez.',
    points: [
      'Plataformas y APIs según sus flujos reales.',
      'Permisos por rol y trazabilidad integrada.',
      'Código documentado y escalable por etapas.',
    ],
    ctaLabel: 'Cotizar desarrollo a la medida',
    ctaTo:
      '/contacto?area=software&sub=medida&mensaje=Hola%20INAUS%2C%20necesito%20cotizar%20un%20sistema%20a%20la%20medida%20para%20los%20procesos%20de%20nuestra%20empresa.',
    isDark: true,
  },
];

const ENGINEERING_CAPABILITIES = [
  {
    code: '01',
    title: 'Aplicaciones Web y Plataformas',
    desc: 'Sistemas multiusuario para gestión interna, operaciones y portales de clientes.',
    icon: Code2,
  },
  {
    code: '02',
    title: 'Modelado y Orden de Datos',
    desc: 'Bases de datos PostgreSQL íntegras, rápidas y listas para reportes confiables.',
    icon: Database,
  },
  {
    code: '03',
    title: 'Automatización y Alertas',
    desc: 'Formularios digitales, aprobaciones y avisos que eliminan planillas repetitivas.',
    icon: Workflow,
  },
  {
    code: '04',
    title: 'Integraciones y Despliegue',
    desc: 'APIs externas, contenedores Docker y respaldos estables en AWS o Azure.',
    icon: Cloud,
  },
];

const PROJECT_SHOWCASE_SLOTS = [
  {
    id: 'slot-digitalconta',
    tag: 'Producto Propio · SaaS',
    title: 'DigitalConta SaaS',
    summary: 'Gestión multiempresa, control de vencimientos y alertas vía WhatsApp Business API.',
    stack: ['Python', 'Django', 'PostgreSQL', 'WhatsApp API'],
    slotLabel: 'Captura real · Panel Multi-empresa & Alertas',
  },
  {
    id: 'slot-amaru',
    tag: 'Desarrollo Activo · Offline-first',
    title: 'Plataforma Amaru Óptica',
    summary: 'PWA con sincronización IndexedDB, triggers PL/pgSQL y cadena de auditoría SHA-256.',
    stack: ['Django 5 / DRF', 'PostgreSQL 16', 'React + TS', 'Dexie.js'],
    slotLabel: 'Captura real · Operación Offline & Auditoría SHA-256',
  },
];

export const IngenieriaCloud: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="hyphens-none break-normal">
      <SeoHead
        title="Área de Desarrollo Informático · Sistemas Listos o a la Medida"
        description="Desarrollo de software empresarial, sistemas listos o a la medida, automatización de flujos, PostgreSQL y despliegue estable en AWS y Azure."
        path="/ingenieria-cloud"
      />

      {/* BANDA 1: Cabecera Concisa + Comparativa Sistema Listo vs. Desarrollo a la Medida */}
      <section className="editorial-section border-b border-[#CDD5DB] bg-[#F8FAFC] transition-colors dark:border-[rgba(205,213,219,0.14)] dark:bg-[#071739]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="max-w-3xl"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#A68868] dark:text-[#E3C39D]">
              Área de Desarrollo Informático · Calama, Chile
            </p>
            <h1 className="mt-3 font-serif text-4xl font-medium text-[#071739] dark:text-[#F8FAFC] sm:text-5xl">
              Ingeniería de software para{' '}
              <span className="italic text-[#A68868] dark:text-[#E3C39D]">
                procesos, operaciones y crecimiento
              </span>
            </h1>
            <p className="editorial-copy mt-4 text-base text-[#4B6382] dark:text-[#CDD5DB] sm:text-lg">
              Plataformas web, automatización e integraciones para distintos rubros. Definimos con
              usted si conviene partir con un <strong>sistema listo</strong> o un{' '}
              <strong>desarrollo a la medida</strong>.
            </p>
          </motion.div>

          <div className="mt-12 grid gap-7 lg:grid-cols-2">
            {COMPARISON_OPTIONS.map((option, idx) => (
              <motion.article
                key={option.id}
                onMouseMove={prefersReducedMotion ? undefined : handleSpotlightMove}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                className={`spotlight-card group flex flex-col justify-between rounded-2xl p-7 transition-all duration-300 hover:-translate-y-1 sm:p-8 ${
                  option.isDark
                    ? 'border border-[#E3C39D]/35 bg-[#071739] text-[#F8FAFC] shadow-lg hover:border-[#E3C39D]/70 dark:bg-[#0C214D]'
                    : 'obsidian-card hover:border-[#A68868] hover:shadow-lg dark:hover:border-[#E3C39D]/50'
                }`}
              >
                <div className="relative z-10">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span
                      className={`font-mono font-semibold ${
                        option.isDark ? 'text-[#E3C39D]' : 'text-[#A68868] dark:text-[#E3C39D]'
                      }`}
                    >
                      OPCIÓN {option.code}
                    </span>
                    <span
                      className={`rounded-full border px-3 py-0.5 font-medium ${
                        option.isDark
                          ? 'border-[#E3C39D]/30 bg-[#0C214D] text-[#E3C39D]'
                          : 'border-[#CDD5DB] bg-[#F8FAFC] text-[#4B6382] dark:border-[rgba(205,213,219,0.2)] dark:bg-[#071739] dark:text-[#E3C39D]'
                      }`}
                    >
                      {option.badge}
                    </span>
                  </div>

                  <h2
                    className={`mt-4 font-serif text-2xl font-medium sm:text-3xl ${
                      option.isDark ? 'text-[#F8FAFC]' : 'text-[#071739] dark:text-[#F8FAFC]'
                    }`}
                  >
                    {option.title}
                  </h2>

                  <p
                    className={`mt-3 text-sm leading-relaxed ${
                      option.isDark ? 'text-[#CDD5DB]' : 'text-[#4B6382] dark:text-[#CDD5DB]'
                    }`}
                  >
                    {option.whenText}
                  </p>

                  <ul
                    className={`mt-5 space-y-2 text-sm ${
                      option.isDark ? 'text-[#CDD5DB]' : 'text-[#071739] dark:text-[#CDD5DB]'
                    }`}
                  >
                    {option.points.map((pt) => (
                      <li key={pt} className="flex items-start gap-2.5">
                        <Check
                          className={`mt-1 h-4 w-4 shrink-0 ${
                            option.isDark ? 'text-[#E3C39D]' : 'text-[#A68868] dark:text-[#E3C39D]'
                          }`}
                        />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div
                  className={`relative z-10 mt-7 border-t pt-5 ${
                    option.isDark
                      ? 'border-[#CDD5DB]/20'
                      : 'border-[#CDD5DB]/70 dark:border-[rgba(205,213,219,0.12)]'
                  }`}
                >
                  <Link
                    to={option.ctaTo}
                    className={
                      option.isDark
                        ? 'inline-flex items-center gap-2 text-sm font-semibold text-[#E3C39D] transition-colors hover:text-white'
                        : 'editorial-link'
                    }
                  >
                    {option.ctaLabel}
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* FRANJA ANIMADA CONTINUA (MARQUEE INFINITO) DE STACK TECNOLÓGICO */}
      <section
        aria-label="Stack y herramientas tecnológicas"
        className="border-b border-[#CDD5DB] bg-white py-6 transition-colors dark:border-[rgba(205,213,219,0.14)] dark:bg-[#0C214D]/60"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <p className="mb-4 text-center text-xs font-semibold uppercase tracking-[0.18em] text-[#4B6382] dark:text-[#A4B5C4]">
            Herramientas y Stack de Producción
          </p>

          {prefersReducedMotion ? (
            <div className="flex flex-wrap items-center justify-center gap-3">
              {STACK_TOOLS.map((tool) => {
                const Icon = tool.icon;
                return (
                  <span
                    key={tool.name}
                    className="inline-flex items-center gap-2 rounded-lg border border-[#CDD5DB] bg-[#F8FAFC] px-3.5 py-2 font-mono text-xs font-medium text-[#071739] dark:border-[rgba(205,213,219,0.18)] dark:bg-[#071739] dark:text-[#CDD5DB]"
                  >
                    <Icon className="h-3.5 w-3.5 text-[#A68868] dark:text-[#E3C39D]" />
                    {tool.name}
                  </span>
                );
              })}
            </div>
          ) : (
            <div className="stack-marquee-container stack-marquee-mask overflow-hidden py-1">
              <div className="stack-marquee-track gap-3">
                {[0, 1].map((dupIndex) => (
                  <div
                    key={dupIndex}
                    aria-hidden={dupIndex === 1}
                    className="flex shrink-0 items-center gap-3 pr-3"
                  >
                    {STACK_TOOLS.map((tool) => {
                      const Icon = tool.icon;
                      return (
                        <span
                          key={`${dupIndex}-${tool.name}`}
                          className="inline-flex items-center gap-2 whitespace-nowrap rounded-lg border border-[#CDD5DB] bg-[#F8FAFC] px-4 py-2 font-mono text-xs font-medium text-[#071739] transition-colors hover:border-[#A68868] dark:border-[rgba(205,213,219,0.18)] dark:bg-[#071739] dark:text-[#CDD5DB] dark:hover:border-[#E3C39D]/60"
                        >
                          <Icon className="h-3.5 w-3.5 text-[#A68868] dark:text-[#E3C39D]" />
                          {tool.name}
                        </span>
                      );
                    })}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* BANDA 2 (DEEP NAVY CONTRAST): Qué Construimos y Automatizamos */}
      <section className="editorial-section border-b border-[#E3C39D]/20 bg-[#071739] text-[#F8FAFC] dark:bg-[#051029]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#E3C39D]">
                Capacidades de Ingeniería
              </p>
              <h2 className="mt-2 font-serif text-3xl font-medium text-[#F8FAFC] sm:text-4xl">
                Qué construimos y automatizamos
              </h2>
            </div>
            <p className="max-w-sm text-sm text-[#CDD5DB]">
              Software estable, datos ordenados y operación sin fricción para su equipo.
            </p>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {ENGINEERING_CAPABILITIES.map((cap, idx) => {
              const Icon = cap.icon;
              return (
                <motion.div
                  key={cap.code}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.35, delay: idx * 0.05 }}
                  className="rounded-2xl border border-[#CDD5DB]/15 bg-[#0C214D]/80 p-6 transition-all duration-200 hover:-translate-y-1 hover:border-[#E3C39D]/55"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-semibold text-[#E3C39D]">
                      {cap.code}
                    </span>
                    <Icon className="h-5 w-5 text-[#E3C39D]" />
                  </div>
                  <h3 className="mt-3 font-serif text-xl font-medium text-[#F8FAFC]">
                    {cap.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#CDD5DB]">{cap.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* BANDA 3 (WHITE): Slots Limpios para Capturas Reales de Proyectos Propios */}
      <section className="editorial-section border-b border-[#CDD5DB] bg-white transition-colors dark:border-[rgba(205,213,219,0.14)] dark:bg-[#071739]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#A68868] dark:text-[#E3C39D]">
                Evidencia de Desarrollo Propio
              </p>
              <h2 className="mt-2 font-serif text-3xl font-medium text-[#071739] dark:text-[#F8FAFC] sm:text-4xl">
                Proyectos y arquitecturas reales
              </h2>
            </div>
            <Link to="/proyectos" className="btn-copper-outline shrink-0 text-xs">
              Ver catálogo completo
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-8 lg:grid-cols-2">
            {PROJECT_SHOWCASE_SLOTS.map((proj) => (
              <article
                key={proj.id}
                className="obsidian-card flex flex-col overflow-hidden rounded-2xl transition-all duration-200 hover:-translate-y-0.5 hover:border-[#A68868] hover:shadow-lg dark:hover:border-[#E3C39D]/50"
              >
                <div className="flex aspect-video flex-col justify-between border-b border-[#CDD5DB] bg-[#F8FAFC] p-5 dark:border-[rgba(205,213,219,0.14)] dark:bg-[#051029]">
                  <div className="flex items-center justify-between border-b border-[#CDD5DB]/70 pb-3 dark:border-[rgba(205,213,219,0.12)]">
                    <div className="flex items-center gap-1.5">
                      <span className="h-2.5 w-2.5 rounded-full bg-[#CDD5DB] dark:bg-[#4B6382]" />
                      <span className="h-2.5 w-2.5 rounded-full bg-[#CDD5DB] dark:bg-[#4B6382]" />
                      <span className="h-2.5 w-2.5 rounded-full bg-[#CDD5DB] dark:bg-[#4B6382]" />
                    </div>
                    <span className="font-mono text-xs text-[#4B6382] dark:text-[#A4B5C4]">
                      {proj.title.toLowerCase().replace(/\s+/g, '-')}.inaus
                    </span>
                  </div>

                  <div className="my-auto flex flex-col items-center justify-center rounded-xl border border-dashed border-[#CDD5DB] bg-white/70 px-6 py-8 text-center dark:border-[rgba(205,213,219,0.2)] dark:bg-[#0C214D]/50">
                    <Layers className="h-7 w-7 text-[#A68868] dark:text-[#E3C39D]" />
                    <p className="mt-3 font-serif text-base font-medium text-[#071739] dark:text-[#F8FAFC]">
                      {proj.slotLabel}
                    </p>
                    <p className="mt-1 text-xs text-[#4B6382] dark:text-[#A4B5C4]">
                      Demo disponible bajo solicitud
                    </p>
                  </div>
                </div>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <span className="text-xs font-semibold text-[#A68868] dark:text-[#E3C39D]">
                      {proj.tag}
                    </span>
                    <h3 className="mt-1.5 font-serif text-2xl font-medium text-[#071739] dark:text-[#F8FAFC]">
                      {proj.title}
                    </h3>
                    <p className="mt-2 text-sm text-[#4B6382] dark:text-[#CDD5DB]">{proj.summary}</p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {proj.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-[#CDD5DB] bg-[#F8FAFC] px-2.5 py-1 font-mono text-xs text-[#071739] dark:border-[rgba(205,213,219,0.18)] dark:bg-[#071739] dark:text-[#E3C39D]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#CDD5DB]/70 pt-4 dark:border-[rgba(205,213,219,0.12)]">
                    <Link to="/proyectos" className="editorial-link text-xs">
                      Ver ficha técnica
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                    <a
                      href={SITE_LINKS.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-medium text-[#4B6382] hover:text-[#071739] dark:text-[#A4B5C4] dark:hover:text-[#E3C39D]"
                    >
                      <GitBranch className="h-3.5 w-3.5" />
                      GitHub
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* BANDA 4: Cierre Ejecutivo Único hacia Proyectos y Contacto */}
      <section className="border-t border-[#CDD5DB] bg-[#071739] py-20 text-[#F8FAFC] dark:border-[rgba(205,213,219,0.16)] dark:bg-[#051029]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
            className="rounded-2xl border border-[#E3C39D]/30 bg-[#0C214D]/80 px-6 py-10 sm:px-10 sm:py-12"
          >
            <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
              <div className="max-w-xl">
                <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#E3C39D]">
                  <ShieldCheck className="h-4 w-4" />
                  Evaluación Técnica Directa
                </p>
                <h2 className="mt-3 font-serif text-3xl font-medium leading-tight text-[#F8FAFC] sm:text-4xl">
                  ¿Sistema listo o desarrollo a la medida?
                </h2>
                <p className="editorial-copy mt-2.5 text-sm text-[#CDD5DB]">
                  Conversemos 20 minutos para definir la arquitectura más práctica para su negocio.
                </p>
              </div>

              <div className="flex shrink-0 flex-wrap items-center gap-3.5">
                <Link
                  to="/contacto?area=software"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#E3C39D] px-6 py-2.5 font-sans text-sm font-semibold text-[#071739] shadow-md transition-colors duration-200 hover:bg-[#A68868] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E3C39D] focus-visible:ring-offset-2 focus-visible:ring-offset-[#071739]"
                >
                  Solicitar evaluación
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href={buildWhatsAppUrl(
                    'CL',
                    'Hola INAUS, quiero evaluar un sistema listo o un desarrollo a la medida para mi empresa.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-[#CDD5DB]/30 px-5 py-2.5 font-sans text-sm font-semibold text-[#F8FAFC] transition-colors duration-200 hover:border-[#E3C39D] hover:text-[#E3C39D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E3C39D] focus-visible:ring-offset-2 focus-visible:ring-offset-[#071739]"
                >
                  <MessageSquare className="h-4 w-4 text-emerald-400" />
                  WhatsApp (+56 9 2624 4266)
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};
