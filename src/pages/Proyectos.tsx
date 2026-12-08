import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Check, Cpu, Layers } from 'lucide-react';
import { SeoHead } from '../components/common/SeoHead';
import {
  buildProjectContactUrl,
  ProjectCategory,
  PROJECTS_CATALOG,
  ProjectStatus,
} from '../data/projects';

type ProjectFilter = 'Todos' | Exclude<ProjectCategory, 'Arquitectura Cloud'>;

const FILTERS: ProjectFilter[] = [
  'Todos',
  'Producto Propio',
  'Ingeniería & Salud',
  'Prototipo Industrial',
];

function handleSpotlightMove(e: React.MouseEvent<HTMLElement>): void {
  const rect = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
  e.currentTarget.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
}

function getStatusClasses(status: ProjectStatus): string {
  if (status === 'En Producción') {
    return 'border-emerald-600/30 bg-emerald-600/10 text-emerald-700 dark:border-emerald-400/30 dark:bg-emerald-400/10 dark:text-emerald-300';
  }
  if (status === 'Desarrollo Activo') {
    return 'border-[#A68868]/40 bg-[#A68868]/10 text-[#071739] dark:border-[#E3C39D]/35 dark:bg-[#E3C39D]/10 dark:text-[#E3C39D]';
  }
  return 'border-[#CDD5DB] bg-[#F8FAFC] text-[#4B6382] dark:border-[rgba(205,213,219,0.22)] dark:bg-[#071739] dark:text-[#CDD5DB]';
}

export const Proyectos: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<ProjectFilter>('Todos');
  const prefersReducedMotion = useReducedMotion();

  const visibleProjects =
    activeFilter === 'Todos'
      ? PROJECTS_CATALOG
      : PROJECTS_CATALOG.filter((item) => item.category === activeFilter);

  return (
    <div className="py-14">
      <SeoHead
        title="Proyectos, Arquitectura SaaS y Demos Reales"
        description="Conoce proyectos reales de INAUS Technologies: DigitalConta SaaS, Amaru Óptica offline-first, INAUS Academy y prototipo e-LOTO en Chile y Bolivia."
        path="/proyectos"
      />
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        {/* Encabezado Editorial */}
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#A68868] dark:text-[#E3C39D]">
            Evidencia Técnica Transparente
          </p>
          <h1 className="mt-3 font-serif text-4xl font-medium text-[#071739] dark:text-[#F8FAFC] sm:text-5xl">
            Proyectos y Arquitectura{' '}
            <span className="italic text-[#A68868] dark:text-[#E3C39D]">en Acción</span>
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#4B6382] dark:text-[#CDD5DB]">
            Presentamos con total transparencia el estado real de nuestras soluciones: separamos{' '}
            <strong className="font-semibold text-[#071739] dark:text-[#F8FAFC]">
              productos propios en producción
            </strong>
            ,{' '}
            <strong className="font-semibold text-[#071739] dark:text-[#F8FAFC]">
              desarrollos activos
            </strong>{' '}
            y{' '}
            <strong className="font-semibold text-[#071739] dark:text-[#F8FAFC]">
              prototipos funcionales demostrativos
            </strong>{' '}
            para que pueda evaluar nuestra capacidad de ingeniería con claridad.
          </p>
        </div>

        {/* Filtros con layoutId */}
        <div
          role="tablist"
          aria-label="Filtrar proyectos por categoría"
          className="mt-10 flex flex-wrap gap-2"
        >
          {FILTERS.map((cat) => {
            const isActive = activeFilter === cat;
            return (
              <button
                key={cat}
                role="tab"
                aria-selected={isActive}
                type="button"
                onClick={() => setActiveFilter(cat)}
                className={`relative overflow-hidden rounded-lg border px-4 py-2 text-xs font-semibold transition-colors ${
                  isActive
                    ? 'border-[#071739] text-white dark:border-[#E3C39D] dark:text-[#071739]'
                    : 'border-[#CDD5DB] bg-white text-[#4B6382] hover:border-[#071739] hover:text-[#071739] dark:border-[rgba(205,213,219,0.18)] dark:bg-[#0C214D] dark:text-[#CDD5DB] dark:hover:border-[#E3C39D] dark:hover:text-[#E3C39D]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId={prefersReducedMotion ? undefined : 'projects-filter-active'}
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    className="absolute inset-0 bg-[#071739] dark:bg-[#E3C39D]"
                  />
                )}
                <span className="relative z-10">{cat}</span>
              </button>
            );
          })}
        </div>

        {/* Grilla de Proyectos (2 columnas en desktop) */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeFilter}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
            transition={{ duration: 0.22 }}
            className="mt-8 grid gap-7 md:grid-cols-2"
          >
            {visibleProjects.map((project) => (
              <article
                key={project.id}
                onMouseMove={prefersReducedMotion ? undefined : handleSpotlightMove}
                className="obsidian-card spotlight-card group flex flex-col justify-between rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#E3C39D]/70 hover:shadow-lg sm:p-8 dark:hover:border-[#E3C39D]/45"
              >
                <div className="relative z-10">
                  {/* Badges de categoría y estado */}
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="inline-flex items-center gap-1.5 font-semibold text-[#A68868] dark:text-[#E3C39D]">
                      <Layers className="h-3.5 w-3.5" />
                      {project.category}
                    </span>
                    <span
                      className={`rounded-full border px-3 py-0.5 font-mono text-xs font-medium ${getStatusClasses(
                        project.status
                      )}`}
                    >
                      {project.status}
                    </span>
                  </div>

                  <h2 className="mt-4 font-serif text-2xl font-medium text-[#071739] dark:text-[#F8FAFC]">
                    {project.title}
                  </h2>

                  {/* Bloque Problema -> Solución */}
                  <div className="mt-5 grid gap-4 rounded-xl border border-[#CDD5DB] bg-[#F8FAFC] p-4 dark:border-[rgba(205,213,219,0.14)] dark:bg-[#071739]">
                    <div>
                      <span className="block text-xs font-semibold uppercase tracking-wider text-[#A68868] dark:text-[#E3C39D]">
                        Problema
                      </span>
                      <p className="mt-1 text-sm leading-relaxed text-[#4B6382] dark:text-[#CDD5DB]">
                        {project.problem}
                      </p>
                    </div>
                    <div className="border-t border-[#CDD5DB]/70 pt-3 dark:border-[rgba(205,213,219,0.12)]">
                      <span className="block text-xs font-semibold uppercase tracking-wider text-[#071739] dark:text-[#F8FAFC]">
                        Solución Construida
                      </span>
                      <p className="mt-1 text-sm leading-relaxed text-[#071739] dark:text-[#CDD5DB]">
                        {project.solution}
                      </p>
                    </div>
                  </div>

                  {/* Resumen de Arquitectura */}
                  <div className="mt-5">
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#4B6382] dark:text-[#A4B5C4]">
                      <Cpu className="h-3.5 w-3.5 text-[#A68868] dark:text-[#E3C39D]" />
                      Arquitectura Técnica
                    </span>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#4B6382] dark:text-[#CDD5DB]">
                      {project.architecture}
                    </p>
                  </div>

                  {/* Entregables Concretos */}
                  <ul className="mt-5 space-y-2 text-xs leading-relaxed text-[#071739] dark:text-[#CDD5DB]">
                    {project.deliverables.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#A68868] dark:text-[#E3C39D]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Stack Técnico */}
                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-[#CDD5DB] bg-[#F8FAFC] px-2.5 py-1 font-mono text-xs text-[#071739] dark:border-[rgba(205,213,219,0.18)] dark:bg-[#071739] dark:text-[#E3C39D]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* CTA contextual hacia Contacto y acceso directo cuando existe liveUrl */}
                <div className="relative z-10 mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#CDD5DB]/70 pt-5 dark:border-[rgba(205,213,219,0.12)]">
                  <Link
                    to={buildProjectContactUrl(project.title)}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#071739] transition-colors hover:text-[#A68868] dark:text-[#E3C39D] dark:hover:text-[#F8FAFC]"
                  >
                    Solicitar demo o solución similar
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-copper-outline px-3.5 py-2 text-xs"
                    >
                      Abrir plataforma
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </article>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};
