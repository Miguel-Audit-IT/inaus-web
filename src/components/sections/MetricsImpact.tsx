import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

interface UnifiedMetricCard {
  value: string;
  label: string;
  roleAndOrg: string;
  detail: string;
  tags: [string, string];
}

const UNIFIED_METRICS: UnifiedMetricCard[] = [
  {
    value: '98.5%',
    label: 'Operación Sin Detenciones',
    roleAndOrg: 'Automatización Robótica FANUC · Minería',
    detail: 'Celdas robóticas y equipos críticos funcionando de forma continua en faena minera.',
    tags: ['FANUC', 'Alta Disponibilidad'],
  },
  {
    value: '-15%',
    label: 'Menor Tiempo de Respuesta',
    roleAndOrg: 'Ingeniería & Soporte Crítico OT/IT',
    detail: 'Equipos atendidos más rápido cuando ocurre una falla que amenaza la productividad.',
    tags: ['Soporte Crítico', 'OT / IT'],
  },
  {
    value: '-20%',
    label: 'Menos Observaciones',
    roleAndOrg: 'Auditor Interno Superior · HLB Bolivia',
    detail: 'Controles internos claros que evitan hallazgos repetidos y multas innecesarias.',
    tags: ['NIA', 'ITGC'],
  },
  {
    value: '+80,000',
    label: 'Registros Revisados al Mes',
    roleAndOrg: 'Especialista Tributario · PwC',
    detail: 'Revisión exhaustiva de datos contables y tributarios para decisiones sin dudas.',
    tags: ['Tax Compliance', 'IFRS'],
  },
];

function handleSpotlightMove(e: React.MouseEvent<HTMLElement>): void {
  const rect = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
  e.currentTarget.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
}

export const MetricsImpact: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="border-b border-[#CDD5DB] bg-white py-16 transition-colors dark:border-[rgba(205,213,219,0.14)] dark:bg-[#071739] lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#A68868] dark:text-[#E3C39D]">
              Experiencia que da tranquilidad
            </p>
            <h2 className="mt-2 font-serif text-3xl font-medium text-[#071739] dark:text-[#F8FAFC] sm:text-4xl">
              Resultados comprobados en minería y firmas internacionales
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#4B6382] dark:text-[#CDD5DB]">
            Indicadores correspondientes a experiencia profesional verificable en operación
            industrial, auditoría interna y validación masiva de datos — no promesas comerciales
            genéricas.
          </p>
        </div>

        {/* Grilla Bento Única de 4 tarjetas con micro-interacción táctil y spotlight */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {UNIFIED_METRICS.map((metric, idx) => (
            <motion.article
              key={metric.label}
              onMouseMove={prefersReducedMotion ? undefined : handleSpotlightMove}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
              className="obsidian-card spotlight-card flex flex-col justify-between rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#A68868] hover:shadow-lg dark:hover:border-[#E3C39D]/45"
            >
              <div className="relative z-10">
                <span className="font-mono text-3xl font-semibold tabular-nums tracking-tight text-[#071739] dark:text-[#E3C39D] sm:text-4xl">
                  {metric.value}
                </span>
                <h3 className="mt-3 font-serif text-lg font-medium text-[#071739] dark:text-[#F8FAFC]">
                  {metric.label}
                </h3>
                <p className="mt-1 text-xs font-semibold text-[#A68868] dark:text-[#E3C39D]">
                  {metric.roleAndOrg}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[#4B6382] dark:text-[#CDD5DB]">
                  {metric.detail}
                </p>
              </div>

              <div className="relative z-10 mt-5 flex flex-wrap gap-2 border-t border-[#CDD5DB]/70 pt-4 dark:border-[rgba(205,213,219,0.12)]">
                {metric.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md border border-[#CDD5DB] bg-[#F8FAFC] px-2.5 py-1 font-mono text-xs text-[#4B6382] dark:border-[rgba(205,213,219,0.16)] dark:bg-[#071739] dark:text-[#A4B5C4]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};
