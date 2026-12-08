import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { RotateCcw, RotateCw } from 'lucide-react';

interface MetricFlipItem {
  value: string;
  label: string;
  shortContext: string;
  whatItMeasures: string;
  professionalContext: string;
  tags: [string, string];
}

const METRIC_ITEMS: MetricFlipItem[] = [
  {
    value: '99.9%',
    label: 'Continuidad de Sistemas',
    shortContext: 'Arquitecturas Cloud y Sistemas Críticos',
    whatItMeasures:
      'Disponibilidad sostenida de servicios y bases de datos en operación continua.',
    professionalContext:
      'Logrado mediante despliegues estables, respaldos automatizados y monitoreo preventivo en entornos Linux y Cloud.',
    tags: ['Cloud / Linux', 'Alta Disponibilidad'],
  },
  {
    value: '-15%',
    label: 'Tiempo de Respuesta',
    shortContext: 'Ingeniería & Soporte Técnico',
    whatItMeasures:
      'Reducción en el tiempo promedio de diagnóstico y resolución de incidentes técnicos.',
    professionalContext:
      'Alcanzado en operación crítica al estandarizar protocolos de soporte, documentación y monitoreo.',
    tags: ['Infraestructura TI', 'Soporte Técnico'],
  },
  {
    value: '-20%',
    label: 'Menos Observaciones',
    shortContext: 'Auditor Interno Superior · HLB Bolivia',
    whatItMeasures:
      'Disminución de hallazgos recurrentes de auditoría y control interno entre períodos.',
    professionalContext:
      'Obtenido durante gestión como Auditor Interno Superior en HLB Bolivia mediante controles preventivos claros.',
    tags: ['NIA', 'ITGC'],
  },
  {
    value: '+80,000',
    label: 'Registros Validados / Mes',
    shortContext: 'Especialista Tributario · PwC',
    whatItMeasures:
      'Volumen mensual de registros contables y tributarios verificados de forma sistemática.',
    professionalContext:
      'Experiencia como Especialista Tributario en PwC aplicando cruces automatizados sobre grandes volúmenes de datos.',
    tags: ['Tax Compliance', 'IFRS'],
  },
];

interface MetricFlipCardProps {
  metric: MetricFlipItem;
  index: number;
}

const MetricFlipCard: React.FC<MetricFlipCardProps> = ({ metric, index }) => {
  const prefersReducedMotion = useReducedMotion();
  const [pinned, setPinned] = useState(false);
  const [hovered, setHovered] = useState(false);

  const isFlipped = pinned || hovered;

  const handleToggle = () => {
    if (isFlipped) {
      setPinned(false);
      setHovered(false);
    } else {
      setPinned(true);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleToggle();
    }
  };

  const handlePointerEnter = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'mouse') {
      setHovered(true);
    }
  };

  const handlePointerLeave = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'mouse') {
      setHovered(false);
    }
  };

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.06 }}
      style={prefersReducedMotion ? undefined : { perspective: 1000 }}
      className="h-[272px]"
    >
      <div
        role="button"
        tabIndex={0}
        aria-pressed={isFlipped}
        aria-label={`${metric.value} ${metric.label}. ${
          isFlipped ? 'Mostrando detalle; presione para volver al frente.' : 'Presione para ver detalle.'
        }`}
        onClick={handleToggle}
        onKeyDown={handleKeyDown}
        onPointerEnter={handlePointerEnter}
        onPointerLeave={handlePointerLeave}
        className="group relative h-full w-full cursor-pointer rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A68868] focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-[#E3C39D] dark:focus-visible:ring-offset-[#071739]"
      >
        {prefersReducedMotion ? (
          /* Modo Reduced Motion: transición limpia de opacidad sin rotación 3D */
          <div className="obsidian-card relative h-full w-full overflow-hidden rounded-2xl p-6 transition-colors hover:border-[#A68868] dark:hover:border-[#E3C39D]/50">
            <motion.div
              animate={{ opacity: isFlipped ? 0 : 1 }}
              transition={{ duration: 0.2 }}
              className={`flex h-full flex-col justify-between ${
                isFlipped ? 'pointer-events-none' : ''
              }`}
              aria-hidden={isFlipped}
            >
              <div>
                <span className="font-mono text-4xl font-semibold tabular-nums tracking-tight text-[#071739] dark:text-[#E3C39D]">
                  {metric.value}
                </span>
                <h3 className="mt-4 font-serif text-xl font-medium text-[#071739] dark:text-[#F8FAFC]">
                  {metric.label}
                </h3>
                <p className="mt-1.5 text-xs font-medium text-[#A68868] dark:text-[#E3C39D]">
                  {metric.shortContext}
                </p>
              </div>
              <div className="flex items-center justify-between border-t border-[#CDD5DB]/70 pt-3.5 text-xs font-medium text-[#4B6382] dark:border-[rgba(205,213,219,0.12)] dark:text-[#A4B5C4]">
                <span>Ver detalle</span>
                <RotateCw className="h-3.5 w-3.5 text-[#A68868] dark:text-[#E3C39D]" />
              </div>
            </motion.div>

            <motion.div
              animate={{ opacity: isFlipped ? 1 : 0 }}
              transition={{ duration: 0.2 }}
              className={`absolute inset-0 flex h-full flex-col justify-between rounded-2xl bg-[#F8FAFC] p-6 dark:bg-[#112B63] ${
                isFlipped ? '' : 'pointer-events-none'
              }`}
              aria-hidden={!isFlipped}
            >
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#A68868] dark:text-[#E3C39D]">
                  {metric.value} · {metric.label}
                </p>
                <p className="mt-2.5 text-xs leading-relaxed text-[#071739] dark:text-[#F8FAFC]">
                  {metric.whatItMeasures}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-[#4B6382] dark:text-[#CDD5DB]">
                  {metric.professionalContext}
                </p>
              </div>
              <div className="flex items-center justify-between border-t border-[#CDD5DB]/70 pt-3 dark:border-[rgba(205,213,219,0.14)]">
                <div className="flex gap-1.5">
                  {metric.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded border border-[#CDD5DB] bg-white px-2 py-0.5 font-mono text-xs text-[#4B6382] dark:border-[rgba(205,213,219,0.18)] dark:bg-[#071739] dark:text-[#E3C39D]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#071739] dark:text-[#E3C39D]">
                  <RotateCcw className="h-3.5 w-3.5" />
                  Volver
                </span>
              </div>
            </motion.div>
          </div>
        ) : (
          /* Flip 3D suave */
          <motion.div
            animate={{ rotateY: isFlipped ? 180 : 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            style={{ transformStyle: 'preserve-3d' }}
            className="relative h-full w-full"
          >
            {/* FRENTE */}
            <div
              style={{ backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden' }}
              className="obsidian-card absolute inset-0 flex h-full w-full flex-col justify-between rounded-2xl p-6 transition-colors group-hover:border-[#A68868] dark:group-hover:border-[#E3C39D]/50"
            >
              <div>
                <span className="font-mono text-4xl font-semibold tabular-nums tracking-tight text-[#071739] dark:text-[#E3C39D]">
                  {metric.value}
                </span>
                <h3 className="mt-4 font-serif text-xl font-medium leading-snug text-[#071739] dark:text-[#F8FAFC]">
                  {metric.label}
                </h3>
                <p className="mt-1.5 text-xs font-medium text-[#A68868] dark:text-[#E3C39D]">
                  {metric.shortContext}
                </p>
              </div>

              <div className="flex items-center justify-between border-t border-[#CDD5DB]/70 pt-3.5 text-xs font-medium text-[#4B6382] dark:border-[rgba(205,213,219,0.12)] dark:text-[#A4B5C4]">
                <span>Ver detalle</span>
                <RotateCw className="h-3.5 w-3.5 text-[#A68868] transition-transform duration-300 group-hover:rotate-90 dark:text-[#E3C39D]" />
              </div>
            </div>

            {/* REVERSO */}
            <div
              style={{
                backfaceVisibility: 'hidden',
                WebkitBackfaceVisibility: 'hidden',
                transform: 'rotateY(180deg)',
              }}
              className="absolute inset-0 flex h-full w-full flex-col justify-between rounded-2xl border border-[#A68868] bg-[#F8FAFC] p-6 shadow-md dark:border-[#E3C39D]/45 dark:bg-[#112B63]"
            >
              <div>
                <p className="font-mono text-xs font-semibold text-[#A68868] dark:text-[#E3C39D]">
                  {metric.value} · {metric.label}
                </p>
                <p className="mt-2.5 text-xs font-medium leading-relaxed text-[#071739] dark:text-[#F8FAFC]">
                  {metric.whatItMeasures}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-[#4B6382] dark:text-[#CDD5DB]">
                  {metric.professionalContext}
                </p>
              </div>

              <div className="flex items-center justify-between gap-2 border-t border-[#CDD5DB]/70 pt-3 dark:border-[rgba(205,213,219,0.16)]">
                <div className="flex flex-wrap gap-1.5">
                  {metric.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded border border-[#CDD5DB] bg-white px-2 py-0.5 font-mono text-xs text-[#4B6382] dark:border-[rgba(205,213,219,0.2)] dark:bg-[#071739] dark:text-[#E3C39D]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <span className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-[#071739] dark:text-[#E3C39D]">
                  <RotateCcw className="h-3.5 w-3.5" />
                  Volver
                </span>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
};

export const MetricsImpact: React.FC = () => {
  return (
    <section className="editorial-section border-b border-[#CDD5DB] bg-white transition-colors dark:border-[rgba(205,213,219,0.14)] dark:bg-[#071739]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#A68868] dark:text-[#E3C39D]">
              Experiencia Verificable
            </p>
            <h2 className="mt-2 font-serif text-3xl font-medium text-[#071739] dark:text-[#F8FAFC] sm:text-4xl">
              Indicadores de trayectoria profesional
            </h2>
          </div>
          <p className="editorial-copy max-w-md text-sm text-[#4B6382] dark:text-[#CDD5DB]">
            Resultados correspondientes a experiencia verificable en infraestructura TI, auditoría
            interna y validación de datos — no promesas comerciales genéricas. Pase el cursor o
            haga clic en cada tarjeta para ver su contexto.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {METRIC_ITEMS.map((metric, idx) => (
            <MetricFlipCard key={metric.label} metric={metric} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
};
