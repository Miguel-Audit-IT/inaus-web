import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight, Check } from 'lucide-react';
import { STRATEGIC_PILLARS, StrategicPillar } from '../../data/pillars';
import { assetUrl } from '../../utils/assets';

type FilterType = 'Todos' | StrategicPillar['category'];
const FILTERS: FilterType[] = ['Todos', 'Auditoria', 'Ingenieria', 'Ciberseguridad', 'Hardware'];

export const SixPillarsMatrix: React.FC = () => {
  const [filter, setFilter] = useState<FilterType>('Todos');

  const visiblePillars =
    filter === 'Todos'
      ? STRATEGIC_PILLARS
      : STRATEGIC_PILLARS.filter((p) => p.category === filter);

  return (
    <section id="pilares" className="border-b border-alabaster-border py-20 dark:border-[rgba(227,195,157,0.12)]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <span className="font-mono text-xs font-semibold uppercase tracking-widest text-copper-deep dark:text-copper-light">
              // ARQUITECTURA DE SERVICIOS &amp; ACADEMY
            </span>
            <h2 className="mt-2 font-display text-3xl font-extrabold text-slate-900 dark:text-[#F5F5F7] sm:text-4xl">
              Matriz de los 6 Pilares Estratégicos
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              Cada pilar opera bajo doble modalidad: <strong>Consultoría Corporativa B2B</strong>{' '}
              para organizaciones en Bolivia y Chile, y <strong>Formación Ejecutiva</strong> en
              INAUS Academy.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {FILTERS.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                className={`rounded-lg px-3.5 py-2 font-mono text-xs font-semibold transition-all ${
                  filter === cat
                    ? 'bg-copper-deep text-white dark:bg-copper-metallic dark:text-[#070709]'
                    : 'border border-alabaster-border bg-white text-slate-700 hover:border-copper-deep dark:border-[rgba(227,195,157,0.16)] dark:bg-obsidian-surface dark:text-slate-300 dark:hover:border-copper-light'
                }`}
              >
                {cat === 'Auditoria' ? 'Auditoría & Fiscal' : cat}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visiblePillars.map((pillar, index) => (
            <motion.article
              key={pillar.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="obsidian-card group flex flex-col overflow-hidden rounded-2xl transition-all hover:-translate-y-1 hover:border-copper-deep/50 dark:hover:border-copper-light/40"
            >
              <div className="relative h-44 overflow-hidden bg-slate-900">
                <img
                  loading="lazy"
                  src={assetUrl(pillar.image)}
                  alt={pillar.title}
                  className="h-full w-full object-cover opacity-85 transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#070709] via-[#070709]/35 to-transparent" />
                <div className="absolute left-4 top-4 flex items-center gap-2">
                  <span className="rounded bg-[#070709]/85 px-2.5 py-1 font-mono text-xs font-bold text-copper-light backdrop-blur">
                    {pillar.code}
                  </span>
                  <span className="rounded bg-[#070709]/80 px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-white/90 backdrop-blur">
                    {pillar.jurisdiction}
                  </span>
                </div>
              </div>

              <div className="flex flex-1 flex-col p-6">
                <h3 className="font-display text-lg font-bold leading-snug text-slate-900 dark:text-[#F5F5F7]">
                  {pillar.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {pillar.summary}
                </p>

                <ul className="mt-4 space-y-1.5 text-xs text-slate-700 dark:text-slate-300">
                  {pillar.deliverables.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-copper-deep dark:text-copper-light" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex flex-wrap gap-1.5">
                  {pillar.standards.map((std) => (
                    <span
                      key={std}
                      className="rounded border border-alabaster-border bg-alabaster-bg px-2 py-0.5 font-mono text-[10px] font-medium text-slate-700 dark:border-[rgba(227,195,157,0.16)] dark:bg-obsidian-bg dark:text-copper-light"
                    >
                      {std}
                    </span>
                  ))}
                </div>

                <div className="mt-auto flex items-center justify-between border-t border-alabaster-border pt-4 mt-6 dark:border-[rgba(227,195,157,0.12)]">
                  <Link
                    to={pillar.route}
                    className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-copper-deep hover:underline dark:text-copper-light"
                  >
                    Explorar Pilar
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                  <Link
                    to="/academia"
                    className="font-mono text-[11px] text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
                  >
                    Ver en Academy →
                  </Link>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};
