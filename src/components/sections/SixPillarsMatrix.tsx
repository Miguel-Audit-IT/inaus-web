import React from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Check, ShieldCheck } from 'lucide-react';
import {
  COMPLEMENTARY_UNITS,
  CORE_TECH_SOLUTIONS,
  CROSS_CUTTING_DIFFERENTIATOR,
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
      className="border-b border-[#CDD5DB] bg-[#F8FAFC] py-20 transition-colors dark:border-[rgba(205,213,219,0.14)] dark:bg-[#071739]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        {/* Encabezado Bloque Principal */}
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#A68868] dark:text-[#E3C39D]">
            Bloque Principal · Soluciones Tecnológicas
          </p>
          <h2 className="mt-2 font-serif text-3xl font-medium text-[#071739] dark:text-[#F8FAFC] sm:text-4xl">
            Tecnología aplicada para ordenar, automatizar y escalar su operación
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#4B6382] dark:text-[#CDD5DB]">
            Nuestro núcleo comercial en Calama y Antofagasta: cuatro líneas tecnológicas concretas
            pensadas para empresas y contratistas que necesitan resultados medibles.
          </p>
        </div>

        {/* 1. Grilla Principal (2x2) — Soluciones Tecnológicas */}
        <div className="mt-10 grid gap-7 md:grid-cols-2">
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
              <div className="relative h-48 overflow-hidden border-b border-[#CDD5DB] bg-[#F1F5F9] dark:border-[rgba(205,213,219,0.12)] dark:bg-[#071739]">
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

                <ul className="mt-5 space-y-2 text-xs leading-relaxed text-[#071739] dark:text-[#CDD5DB]">
                  {solution.deliverables.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#A68868] dark:text-[#E3C39D]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-auto border-t border-[#CDD5DB]/70 pt-5 mt-6 dark:border-[rgba(205,213,219,0.12)]">
                  <Link
                    to={solution.route}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#071739] transition-colors hover:text-[#A68868] dark:text-[#E3C39D] dark:hover:text-[#F8FAFC]"
                  >
                    Cómo le ayudamos
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* 2. Bloque Diferenciador Transversal — Auditoría y Controles TI */}
        <motion.div
          onMouseMove={prefersReducedMotion ? undefined : handleSpotlightMove}
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className="obsidian-card spotlight-card mt-10 overflow-hidden rounded-2xl border-[#A68868]/60 transition-all hover:border-[#E3C39D] dark:border-[#E3C39D]/30"
        >
          <div className="relative z-10 grid items-center lg:grid-cols-12">
            <div className="p-7 sm:p-9 lg:col-span-8">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#A68868]/40 bg-[#F8FAFC] px-3.5 py-1 text-xs font-semibold text-[#071739] dark:border-[#E3C39D]/30 dark:bg-[#071739] dark:text-[#E3C39D]">
                <ShieldCheck className="h-3.5 w-3.5 text-[#A68868] dark:text-[#E3C39D]" />
                {CROSS_CUTTING_DIFFERENTIATOR.badge}
              </span>
              <h3 className="mt-4 font-serif text-2xl font-medium text-[#071739] dark:text-[#F8FAFC] sm:text-3xl">
                {CROSS_CUTTING_DIFFERENTIATOR.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#4B6382] dark:text-[#CDD5DB]">
                {CROSS_CUTTING_DIFFERENTIATOR.description}
              </p>

              <ul className="mt-5 grid gap-2.5 text-xs text-[#071739] dark:text-[#CDD5DB] sm:grid-cols-3">
                {CROSS_CUTTING_DIFFERENTIATOR.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#A68868] dark:text-[#E3C39D]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6">
                <Link
                  to={CROSS_CUTTING_DIFFERENTIATOR.route}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#071739] transition-colors hover:text-[#A68868] dark:text-[#E3C39D] dark:hover:text-[#F8FAFC]"
                >
                  {CROSS_CUTTING_DIFFERENTIATOR.ctaLabel}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="h-56 border-t border-[#CDD5DB] bg-[#F1F5F9] dark:border-[rgba(205,213,219,0.14)] dark:bg-[#071739] lg:col-span-4 lg:h-full lg:border-l lg:border-t-0">
              <img
                loading="lazy"
                src={assetUrl(CROSS_CUTTING_DIFFERENTIATOR.image)}
                alt={CROSS_CUTTING_DIFFERENTIATOR.title}
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </motion.div>

        {/* 3. Bloque Complementario — INAUS Academy & INAUS Lab */}
        <div className="mt-10">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-[#4B6382] dark:text-[#A4B5C4]">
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
                    <Link
                      to={unit.route}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#071739] transition-colors hover:text-[#A68868] dark:text-[#E3C39D] dark:hover:text-[#F8FAFC]"
                    >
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
