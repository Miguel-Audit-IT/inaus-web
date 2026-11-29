import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  CheckCircle2,
  Compass,
  Cpu,
  FileSearch,
  LifeBuoy,
  ShieldCheck,
} from 'lucide-react';

interface MethodologyPhase {
  code: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  icon: React.ComponentType<{ className?: string }>;
}

const PHASES: MethodologyPhase[] = [
  {
    code: '01',
    title: 'Diagnóstico',
    subtitle: 'Comprender el proceso actual, el problema real y las necesidades de operación',
    description:
      'Escuchamos a su equipo y levantamos cómo funciona hoy el proceso, dónde se pierden horas, qué datos faltan y qué riesgos operativos o normativos existen antes de escribir una sola línea de código.',
    highlights: [
      'Levantamiento directo en terreno o remoto con quienes operan el proceso.',
      'Identificación clara de cuellos de botella, reprocesos y riesgos de control.',
    ],
    icon: FileSearch,
  },
  {
    code: '02',
    title: 'Diseño',
    subtitle: 'Definir alcance, propuesta técnica, arquitectura y criterios claros de éxito',
    description:
      'Traducimos el diagnóstico en una hoja de ruta concreta: arquitectura tecnológica, plazos realistas, entregables verificables y controles de trazabilidad acordados desde el inicio.',
    highlights: [
      'Alcance técnico transparente sin sorpresas ni sobrecostos ocultos.',
      'Diseño de datos, seguridad y trazabilidad alineado a su operación.',
    ],
    icon: Compass,
  },
  {
    code: '03',
    title: 'Implementación',
    subtitle: 'Desarrollar, configurar, integrar y desplegar la solución acordada',
    description:
      'Construimos y desplegamos el software, las automatizaciones o la infraestructura TI en ciclos ordenados y visibles, integrándonos con sus herramientas actuales sin detener el día a día.',
    highlights: [
      'Desarrollo modular en tecnologías probadas y despliegue seguro en nube o local.',
      'Integración con formularios, bases de datos y sistemas existentes.',
    ],
    icon: Cpu,
  },
  {
    code: '04',
    title: 'Validación',
    subtitle: 'Probar en entorno real, documentar, capacitar al equipo y verificar resultados',
    description:
      'No damos nada por terminado hasta comprobarlo funcionando con datos y usuarios reales. Entregamos documentación clara y capacitamos a su equipo para operar con autonomía.',
    highlights: [
      'Pruebas operacionales en conjunto con su equipo y verificación de métricas.',
      'Documentación práctica y sesiones de capacitación directa.',
    ],
    icon: ShieldCheck,
  },
  {
    code: '05',
    title: 'Soporte y evolución',
    subtitle: 'Acompañamiento continuo, mantenimiento y mejoras según el acuerdo',
    description:
      'Acompañamos la operación tras la puesta en marcha para mantener estabilidad, resolver incidentes oportunamente y evolucionar la plataforma a medida que su empresa crece.',
    highlights: [
      'Mantenimiento preventivo, monitoreo y soporte cercano según SLA acordado.',
      'Mejoras evolutivas guiadas por el uso real y nuevas metas del negocio.',
    ],
    icon: LifeBuoy,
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
              Metodología Clara
            </p>
            <h2 className="mt-3 font-serif text-3xl font-medium leading-tight text-[#071739] dark:text-[#F8FAFC] sm:text-4xl">
              Cómo trabajamos paso a paso
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#4B6382] dark:text-[#CDD5DB]">
              Un proceso estructurado en cinco etapas para entregar soluciones tecnológicas útiles,
              documentadas y trazables, sin burocracia innecesaria.
            </p>

            {/* Indicador dinámico de progreso de las 5 etapas */}
            <nav aria-label="Etapas de trabajo" className="mt-8 space-y-2">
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
                        ?.scrollIntoView({
                          behavior: prefersReducedMotion ? 'auto' : 'smooth',
                          block: 'center',
                        });
                    }}
                    className={`relative flex w-full items-center gap-3.5 rounded-xl border px-4 py-2.5 text-left transition-colors ${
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

          {/* Columna Derecha: 5 Etapas */}
          <div className="space-y-6 lg:col-span-7">
            {PHASES.map((phase, idx) => {
              const Icon = phase.icon;
              const isActive = activePhase === idx;
              return (
                <motion.article
                  id={`methodology-phase-${phase.code}`}
                  key={phase.code}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: false, amount: 0.5 }}
                  onViewportEnter={() => setActivePhase(idx)}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  className={`obsidian-card rounded-2xl p-6 transition-all sm:p-7 ${
                    isActive
                      ? 'border-[#A68868] dark:border-[#E3C39D]/45'
                      : 'border-[#CDD5DB] dark:border-[rgba(205,213,219,0.14)]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-4">
                    <span className="font-mono text-xs font-semibold text-[#A68868] dark:text-[#E3C39D]">
                      ETAPA {phase.code}
                    </span>
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#CDD5DB] bg-[#F8FAFC] text-[#071739] dark:border-[rgba(205,213,219,0.18)] dark:bg-[#071739] dark:text-[#E3C39D]">
                      <Icon className="h-5 w-5" />
                    </span>
                  </div>

                  <h3 className="mt-3 font-serif text-2xl font-medium text-[#071739] dark:text-[#F8FAFC]">
                    {phase.title}
                  </h3>
                  <p className="mt-1 text-xs font-semibold text-[#A68868] dark:text-[#E3C39D]">
                    {phase.subtitle}
                  </p>

                  <p className="mt-3 text-sm leading-relaxed text-[#4B6382] dark:text-[#CDD5DB]">
                    {phase.description}
                  </p>

                  <ul className="mt-4 space-y-2 text-xs leading-relaxed text-[#071739] dark:text-[#CDD5DB]">
                    {phase.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#A68868] dark:text-[#E3C39D]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
