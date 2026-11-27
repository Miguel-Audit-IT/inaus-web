import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Check } from 'lucide-react';
import { STRATEGIC_PILLARS, StrategicPillar } from '../../data/pillars';
import { assetUrl } from '../../utils/assets';

type FilterType = 'Todos' | StrategicPillar['category'];
const FILTERS: FilterType[] = ['Todos', 'Auditoria', 'Ingenieria', 'Ciberseguridad', 'Hardware'];

function handleSpotlightMove(e: React.MouseEvent<HTMLElement>): void {
  const rect = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
  e.currentTarget.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
}

export const SixPillarsMatrix: React.FC = () => {
  const [filter, setFilter] = useState<FilterType>('Todos');
  const prefersReducedMotion = useReducedMotion();

  const visiblePillars =
    filter === 'Todos'
      ? STRATEGIC_PILLARS
      : STRATEGIC_PILLARS.filter((p) => p.category === filter);

  return (
    <section
      id="pilares"
      className="border-b border-[#CDD5DB] bg-[#F8FAFC] py-20 transition-colors dark:border-[rgba(205,213,219,0.14)] dark:bg-[#071739]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#A68868] dark:text-[#E3C39D]">
              Cómo Podemos Ayudarle
            </p>
            <h2 className="mt-2 font-serif text-3xl font-medium text-[#071739] dark:text-[#F8FAFC] sm:text-4xl">
              Soluciones concretas para cada frente de su empresa
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#4B6382] dark:text-[#CDD5DB]">
              Acompañamos a dueños de empresa, gerentes de finanzas y líderes de TI en Chile y
              Bolivia con respuestas prácticas y respaldo normativo real.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {FILTERS.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-all ${
                  filter === cat
                    ? 'bg-[#071739] text-white dark:bg-[#E3C39D] dark:text-[#071739]'
                    : 'border border-[#CDD5DB] bg-white text-[#4B6382] hover:border-[#071739] hover:text-[#071739] dark:border-[rgba(205,213,219,0.18)] dark:bg-[#0C214D] dark:text-[#CDD5DB] dark:hover:border-[#E3C39D] dark:hover:text-[#E3C39D]'
                }`}
              >
                {cat === 'Auditoria' ? 'Auditoría & Fiscal' : cat}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {visiblePillars.map((pillar, index) => {
            const isHardwareLab = pillar.id === 'microsoldadura-electronica-forense';
            return (
              <motion.article
                key={pillar.id}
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
                    src={assetUrl(pillar.image)}
                    alt={pillar.title}
                    className={`h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 ${
                      isHardwareLab ? 'object-top' : 'object-center'
                    }`}
                  />
                </div>

                <div className="relative z-10 flex flex-1 flex-col p-7">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-mono font-semibold text-[#A68868] dark:text-[#E3C39D]">
                      Pilar {pillar.code}
                    </span>
                    <span className="font-medium text-[#4B6382] dark:text-[#A4B5C4]">
                      {pillar.jurisdiction}
                    </span>
                  </div>

                  <h3 className="mt-3 font-serif text-xl font-medium leading-snug text-[#071739] dark:text-[#F8FAFC]">
                    {pillar.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#4B6382] dark:text-[#CDD5DB]">
                    {pillar.summary}
                  </p>

                  <ul className="mt-5 space-y-2 text-xs leading-relaxed text-[#071739] dark:text-[#CDD5DB]">
                    {pillar.deliverables.slice(0, 2).map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#A68868] dark:text-[#E3C39D]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {pillar.standards.slice(0, 2).map((std) => (
                      <span
                        key={std}
                        className="rounded-md border border-[#CDD5DB] bg-[#F8FAFC] px-2.5 py-1 font-mono text-xs text-[#4B6382] dark:border-[rgba(205,213,219,0.16)] dark:bg-[#071739] dark:text-[#E3C39D]"
                      >
                        {std}
                      </span>
                    ))}
                  </div>

                  <div className="mt-auto border-t border-[#CDD5DB]/70 pt-5 mt-6 dark:border-[rgba(205,213,219,0.12)]">
                    <Link
                      to={pillar.route}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-[#071739] transition-colors hover:text-[#A68868] dark:text-[#E3C39D] dark:hover:text-[#F8FAFC]"
                    >
                      Cómo le ayudamos
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
