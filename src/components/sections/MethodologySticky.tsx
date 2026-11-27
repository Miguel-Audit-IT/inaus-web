import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { CheckCircle2, Cpu, FileSearch, ShieldCheck } from 'lucide-react';

interface MethodologyPhase {
  code: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  standards: string[];
  icon: React.ComponentType<{ className?: string }>;
}

const PHASES: MethodologyPhase[] = [
  {
    code: '01',
    title: 'Escuchamos y diagnosticamos',
    subtitle: 'Claridad desde el primer día, sin rodeos ni tecnicismos innecesarios',
    description:
      'Conversamos con su equipo y revisamos cómo operan hoy su contabilidad, sus impuestos y sus sistemas. Identificamos con precisión dónde están los riesgos reales ante el SII, el SIN o la Ley N° 21.719 sin detener su operación diaria.',
    highlights: [
      'Revisamos el 100% de sus movimientos contables y tributarios para detectar alertas a tiempo.',
      'Mapeamos brechas de cumplimiento bajo NIIF/NIA, IFRS/SII y controles de TI (ITGC).',
      'Entregamos un plan claro y priorizado en lenguaje gerencial para tomar decisiones rápidas.',
    ],
    standards: ['NIIF / NIA', 'IFRS / SII', 'ITGC', 'Ley N° 21.719'],
    icon: FileSearch,
  },
  {
    code: '02',
    title: 'Diseñamos y blindamos la solución',
    subtitle: 'Tecnología a medida y controles que su equipo realmente puede usar',
    description:
      'Convertimos el diagnóstico en soluciones concretas y fáciles de operar: fortalecemos sus sistemas en la nube, optimizamos sus bases de datos e instalamos controles claros que eliminan reprocesos y caídas inesperadas.',
    highlights: [
      'Implementamos plataformas estables en Python/Django sobre AWS y Microsoft Azure.',
      'Aceleramos sus reportes y bases de datos PostgreSQL para trabajar sin esperas.',
      'Establecemos respaldos seguros, permisos ordenados y protección alineada a ISO 27001.',
    ],
    standards: ['Python / Django', 'AWS & Azure', 'PostgreSQL', 'ISO 27001'],
    icon: Cpu,
  },
  {
    code: '03',
    title: 'Acompañamos y respaldamos con Fe Pública',
    subtitle: 'No desaparecemos tras la entrega; respondemos junto a usted',
    description:
      'Validamos que cada mejora funcione en la práctica, respaldamos sus estados financieros con dictámenes colegiados (CAUB/CAULP) y capacitamos a su equipo para que opere con autonomía y total tranquilidad.',
    highlights: [
      'Dictámenes de auditoría y respaldo documental listos ante cualquier fiscalización.',
      'Seguimiento cercano para asegurar continuidad operacional y cumplimiento sostenido.',
      'Transferencia de conocimiento y soporte ejecutivo cuando su negocio más lo necesita.',
    ],
    standards: ['CAUB / CAULP', 'Fe Pública', 'NIA 700', 'Acompañamiento'],
    icon: ShieldCheck,
  },
];

export const MethodologySticky: React.FC = () => {
  const [activePhase, setActivePhase] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="border-b border-[#CDD5DB] bg-[#F8FAFC] py-20 transition-colors dark:border-[rgba(205,213,219,0.14)] dark:bg-[#071739] lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          {/* Columna Izquierda Sticky */}
          <div className="lg:sticky lg:top-28 lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#A68868] dark:text-[#E3C39D]">
              Nuestra Forma de Trabajo
            </p>
            <h2 className="mt-3 font-serif text-3xl font-medium leading-tight text-[#071739] dark:text-[#F8FAFC] sm:text-4xl">
              Cómo trabajamos junto a su equipo
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#4B6382] dark:text-[#CDD5DB]">
              Un proceso claro en tres etapas diseñado para quitarle carga operativa, ordenar sus
              finanzas y tecnología, y darle respaldo real ante cualquier revisión.
            </p>

            {/* Indicador dinámico de progreso */}
            <nav aria-label="Progreso de metodología" className="mt-8 space-y-2.5">
              {PHASES.map((phase, idx) => {
                const isActive = activePhase === idx;
                return (
                  <button
                    key={phase.code}
                    type="button"
                    onClick={() => {
                      setActivePhase(idx);
                      document
                        .getElementById(`methodology-phase-${phase.code}`)
                        ?.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'center' });
                    }}
                    className={`relative flex w-full items-center gap-3.5 rounded-xl border px-4 py-3 text-left transition-colors ${
                      isActive
                        ? 'border-[#A68868] bg-white text-[#071739] shadow-sm dark:border-[#E3C39D]/50 dark:bg-[#0C214D] dark:text-[#F8FAFC]'
                        : 'border-transparent bg-transparent text-[#4B6382] hover:bg-white/60 dark:text-[#A4B5C4] dark:hover:bg-[#0C214D]/50'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId={prefersReducedMotion ? undefined : 'methodology-active-bar'}
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                        className="absolute bottom-2 left-0 top-2 w-1 rounded-r-full bg-[#071739] dark:bg-[#E3C39D]"
                      />
                    )}
                    <span
                      className={`font-mono text-xs font-semibold ${
                        isActive
                          ? 'text-[#A68868] dark:text-[#E3C39D]'
                          : 'text-[#4B6382] dark:text-[#A4B5C4]'
                      }`}
                    >
                      {phase.code}
                    </span>
                    <span className="text-sm font-medium">{phase.title}</span>
                  </button>
                );
              })}
            </nav>
          </div>

          {/* Columna Derecha: 3 Bloques Secuenciales */}
          <div className="space-y-8 lg:col-span-7">
            {PHASES.map((phase, idx) => {
              const Icon = phase.icon;
              const isActive = activePhase === idx;
              return (
                <motion.article
                  id={`methodology-phase-${phase.code}`}
                  key={phase.code}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: false, amount: 0.45 }}
                  onViewportEnter={() => setActivePhase(idx)}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className={`obsidian-card rounded-2xl p-6 transition-all sm:p-8 ${
                    isActive
                      ? 'border-[#A68868] dark:border-[#E3C39D]/45'
                      : 'border-[#CDD5DB] dark:border-[rgba(205,213,219,0.14)]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-4">
                    <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-[#A68868] dark:text-[#E3C39D]">
                      FASE {phase.code}
                    </span>
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#CDD5DB] bg-[#F8FAFC] text-[#071739] dark:border-[rgba(205,213,219,0.18)] dark:bg-[#071739] dark:text-[#E3C39D]">
                      <Icon className="h-5 w-5" />
                    </span>
                  </div>

                  <h3 className="mt-4 font-serif text-2xl font-medium text-[#071739] dark:text-[#F8FAFC]">
                    {phase.title}
                  </h3>
                  <p className="mt-1 text-xs font-semibold text-[#A68868] dark:text-[#E3C39D]">
                    {phase.subtitle}
                  </p>

                  <p className="mt-4 text-sm leading-relaxed text-[#4B6382] dark:text-[#CDD5DB]">
                    {phase.description}
                  </p>

                  <ul className="mt-5 space-y-2.5 text-sm text-[#071739] dark:text-[#CDD5DB]">
                    {phase.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#A68868] dark:text-[#E3C39D]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 flex flex-wrap gap-2 border-t border-[#CDD5DB]/70 pt-5 dark:border-[rgba(205,213,219,0.12)]">
                    {phase.standards.map((std) => (
                      <span
                        key={std}
                        className="rounded-md border border-[#CDD5DB] bg-[#F8FAFC] px-2.5 py-1 font-mono text-xs text-[#4B6382] dark:border-[rgba(205,213,219,0.16)] dark:bg-[#071739] dark:text-[#E3C39D]"
                      >
                        {std}
                      </span>
                    ))}
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
