import React from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Check, ShieldCheck } from 'lucide-react';
import {
  ACCOUNTING_AUDIT_SERVICES,
  COMPLEMENTARY_UNITS,
  CORE_TECH_SOLUTIONS,
} from '../../data/pillars';
import { assetUrl } from '../../utils/assets';

function handleSpotlightMove(e: React.MouseEvent<HTMLElement>): void {
  const rect = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
  e.currentTarget.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
}

export const SixPillarsMatrix: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="pilares"
      className="editorial-section border-b border-[#CDD5DB] bg-[#F8FAFC] transition-colors dark:border-[rgba(205,213,219,0.14)] dark:bg-[#071739]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        {/* 1. BLOQUE PRIORITARIO: Contabilidad, Análisis Tributario y Tipos de Auditoría */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#A68868] dark:text-[#E3C39D]">
              Auditoría y Contabilidad · Servicios Explícitos
            </p>
            <h2 className="mt-2 font-serif text-3xl font-medium text-[#071739] dark:text-[#F8FAFC] sm:text-4xl">
              Contabilidad, Análisis Tributario y Auditorías Especializadas
            </h2>
            <p className="editorial-copy mt-3 text-sm text-[#4B6382] dark:text-[#CDD5DB]">
              Elija exactamente el frente que necesita cubrir: respaldo colegiado (CAUB/CAULP) en
              Bolivia vía atención remota digital o presencial coordinada, y control interno /
              auditoría de sistemas desde Calama, Chile.
            </p>
          </div>
          <Link to="/auditoria" className="btn-copper-outline shrink-0 text-xs">
            Ver detalle de Auditoría y Contabilidad
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {ACCOUNTING_AUDIT_SERVICES.map((srv, idx) => (
            <motion.article
              key={srv.id}
              onMouseMove={prefersReducedMotion ? undefined : handleSpotlightMove}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: idx * 0.04 }}
              className="obsidian-card spotlight-card group flex flex-col justify-between rounded-2xl p-5 transition-all duration-200 hover:-translate-y-1 hover:border-[#A68868] dark:hover:border-[#E3C39D]/50"
            >
              <div className="relative z-10">
                <span className="font-mono text-xs font-semibold text-[#A68868] dark:text-[#E3C39D]">
                  {srv.code}
                </span>
                <h3 className="mt-2 font-serif text-xl font-medium text-[#071739] dark:text-[#F8FAFC]">
                  {srv.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#4B6382] dark:text-[#CDD5DB]">
                  {srv.description}
                </p>
              </div>
              <div className="relative z-10 mt-5 border-t border-[#CDD5DB]/70 pt-3.5 dark:border-[rgba(205,213,219,0.12)]">
                <Link
                  to={`/contacto?area=${encodeURIComponent(srv.profileArea)}&mensaje=${encodeURIComponent(
                    `Hola INAUS, me interesa evaluar el servicio de ${srv.title} para nuestra organización.`
                  )}`}
                  className="editorial-link text-xs"
                >
                  Consultar
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </motion.article>
          ))}
        </div>

        {/* 2. BLOQUE ÁREA DE DESARROLLO INFORMÁTICO: Sistemas Listos o a la Medida */}
        <div className="mt-16 flex flex-col justify-between gap-6 border-t border-[#CDD5DB] pt-14 dark:border-[rgba(205,213,219,0.14)] lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#A68868] dark:text-[#E3C39D]">
              Área de Desarrollo Informático · Sistemas Listos o a la Medida
            </p>
            <h2 className="mt-2 font-serif text-3xl font-medium text-[#071739] dark:text-[#F8FAFC] sm:text-4xl">
              Un sistema ya listo o un desarrollo a la medida de su negocio
            </h2>
            <p className="editorial-copy mt-3 text-sm text-[#4B6382] dark:text-[#CDD5DB]">
              El paso natural para apoyar, ordenar y automatizar su operación desde Calama y
              Antofagasta, integrando control y trazabilidad desde el código.
            </p>
          </div>
          <Link to="/ingenieria-cloud" className="btn-copper-outline shrink-0 text-xs">
            Explorar Desarrollo Informático
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-8 grid gap-7 md:grid-cols-2">
          {CORE_TECH_SOLUTIONS.map((solution, index) => (
            <motion.article
              key={solution.id}
              onMouseMove={prefersReducedMotion ? undefined : handleSpotlightMove}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="obsidian-card spotlight-card group flex flex-col overflow-hidden rounded-2xl transition-all duration-300 hover:-translate-y-1 hover:border-[#E3C39D]/70 hover:shadow-lg dark:hover:border-[#E3C39D]/45"
            >
              <div className="relative h-44 overflow-hidden border-b border-[#CDD5DB] bg-[#F1F5F9] dark:border-[rgba(205,213,219,0.12)] dark:bg-[#071739]">
                <img
                  loading="lazy"
                  src={assetUrl(solution.image)}
                  alt={solution.title}
                  className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              <div className="relative z-10 flex flex-1 flex-col p-7">
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-mono font-semibold text-[#A68868] dark:text-[#E3C39D]">
                    Solución {solution.code}
                  </span>
                  <div className="flex gap-2">
                    {solution.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-[#CDD5DB] bg-[#F8FAFC] px-2 py-0.5 font-mono text-xs text-[#4B6382] dark:border-[rgba(205,213,219,0.16)] dark:bg-[#071739] dark:text-[#E3C39D]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <h3 className="mt-3 font-serif text-2xl font-medium leading-snug text-[#071739] dark:text-[#F8FAFC]">
                  {solution.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#4B6382] dark:text-[#CDD5DB]">
                  {solution.description}
                </p>

                <ul className="mt-4 space-y-2 text-xs leading-relaxed text-[#071739] dark:text-[#CDD5DB]">
                  {solution.deliverables.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#A68868] dark:text-[#E3C39D]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-auto border-t border-[#CDD5DB]/70 pt-5 mt-6 dark:border-[rgba(205,213,219,0.12)]">
                  <Link to={solution.route} className="editorial-link">
                    Cómo le ayudamos
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* 3. BLOQUE COMPLEMENTARIO — INAUS Academy & INAUS Lab */}
        <div className="mt-14 border-t border-[#CDD5DB] pt-10 dark:border-[rgba(205,213,219,0.14)]">
          <p className="mb-4 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#4B6382] dark:text-[#A4B5C4]">
            <ShieldCheck className="h-4 w-4 text-[#A68868] dark:text-[#E3C39D]" />
            Unidades Complementarias
          </p>
          <div className="grid gap-6 md:grid-cols-2">
            {COMPLEMENTARY_UNITS.map((unit) => (
              <article
                key={unit.id}
                onMouseMove={prefersReducedMotion ? undefined : handleSpotlightMove}
                className="obsidian-card spotlight-card group flex flex-col overflow-hidden rounded-2xl transition-all duration-300 hover:-translate-y-0.5 hover:border-[#E3C39D]/70 sm:flex-row dark:hover:border-[#E3C39D]/45"
              >
                <div className="h-44 shrink-0 overflow-hidden bg-[#F1F5F9] sm:h-auto sm:w-44 dark:bg-[#071739]">
                  <img
                    loading="lazy"
                    src={assetUrl(unit.image)}
                    alt={unit.title}
                    className={`h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 ${
                      unit.imagePosition === 'top' ? 'object-top' : 'object-center'
                    }`}
                  />
                </div>
                <div className="relative z-10 flex flex-1 flex-col justify-between p-6">
                  <div>
                    <span className="text-xs font-semibold text-[#A68868] dark:text-[#E3C39D]">
                      {unit.badge}
                    </span>
                    <h3 className="mt-1.5 font-serif text-xl font-medium text-[#071739] dark:text-[#F8FAFC]">
                      {unit.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[#4B6382] dark:text-[#CDD5DB]">
                      {unit.description}
                    </p>
                  </div>

                  <div className="mt-4 pt-2">
                    <Link to={unit.route} className="editorial-link text-xs">
                      {unit.ctaLabel}
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
