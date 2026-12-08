import React from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Layers } from 'lucide-react';
import { buildProjectContactUrl, PROJECTS_CATALOG, ProjectStatus } from '../../data/projects';

function handleSpotlightMove(e: React.MouseEvent<HTMLElement>): void {
  const rect = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
  e.currentTarget.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
}

function getStatusClasses(status: ProjectStatus): string {
  if (status === 'En Producción') {
    return 'border-emerald-600/30 bg-emerald-600/10 text-emerald-700 dark:border-emerald-400/30 dark:bg-emerald-400/10 dark:text-emerald-300';
  }
  return 'border-[#A68868]/40 bg-[#A68868]/10 text-[#071739] dark:border-[#E3C39D]/35 dark:bg-[#E3C39D]/10 dark:text-[#E3C39D]';
}

export const FeaturedProjects: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const featured = PROJECTS_CATALOG.filter((p) => p.featured).slice(0, 3);

  return (
    <section className="editorial-section border-b border-[#CDD5DB] bg-white transition-colors dark:border-[rgba(205,213,219,0.14)] dark:bg-[#071739]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#A68868] dark:text-[#E3C39D]">
              Evidencia Técnica y Demos
            </p>
            <h2 className="mt-2 font-serif text-3xl font-medium text-[#071739] dark:text-[#F8FAFC] sm:text-4xl">
              Proyectos y arquitecturas construidas
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#4B6382] dark:text-[#CDD5DB]">
              Productos propios y plataformas en desarrollo activo donde aplicamos ingeniería de
              software, datos y trazabilidad auditable.
            </p>
          </div>

          <Link to="/proyectos" className="btn-copper-outline shrink-0 px-5 py-2.5 text-xs">
            Ver todos los proyectos y arquitecturas
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {featured.map((project, idx) => (
            <motion.article
              key={project.id}
              onMouseMove={prefersReducedMotion ? undefined : handleSpotlightMove}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
              className="obsidian-card spotlight-card group flex flex-col justify-between rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#E3C39D]/70 hover:shadow-lg dark:hover:border-[#E3C39D]/45"
            >
              <div className="relative z-10">
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="inline-flex items-center gap-1.5 font-semibold text-[#A68868] dark:text-[#E3C39D]">
                    <Layers className="h-3.5 w-3.5" />
                    {project.category}
                  </span>
                  <span
                    className={`rounded-full border px-2.5 py-0.5 font-mono text-xs ${getStatusClasses(
                      project.status
                    )}`}
                  >
                    {project.status}
                  </span>
                </div>

                <h3 className="mt-4 font-serif text-xl font-medium text-[#071739] dark:text-[#F8FAFC]">
                  {project.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#4B6382] dark:text-[#CDD5DB]">
                  {project.solution}
                </p>

                <div className="mt-5 flex flex-wrap gap-1.5">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-[#CDD5DB] bg-[#F8FAFC] px-2.5 py-1 font-mono text-xs text-[#4B6382] dark:border-[rgba(205,213,219,0.16)] dark:bg-[#071739] dark:text-[#E3C39D]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="relative z-10 mt-6 border-t border-[#CDD5DB]/70 pt-4 dark:border-[rgba(205,213,219,0.12)]">
                <Link
                  to={buildProjectContactUrl(project.title)}
                  className="inline-flex items-center gap-2 text-xs font-semibold text-[#071739] transition-colors hover:text-[#A68868] dark:text-[#E3C39D] dark:hover:text-[#F8FAFC]"
                >
                  Solicitar demo o solución similar
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};
