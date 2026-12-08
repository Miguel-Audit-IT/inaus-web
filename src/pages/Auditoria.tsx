import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  Building2,
  Calculator,
  Check,
  Code2,
  Cpu,
  FileCheck2,
  Layers,
  MessageSquare,
  Scale,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { SeoHead } from '../components/common/SeoHead';
import { OFFICIAL_CREDENTIALS } from '../data/credentials';
import { assetUrl, buildWhatsAppUrl } from '../utils/assets';

const EXECUTIVE_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
const REVEAL_VIEWPORT = { once: true, amount: 'some' as const };

function handleSpotlightMove(e: React.MouseEvent<HTMLElement>): void {
  const rect = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
  e.currentTarget.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
}

type ScenarioId = 'nueva' | 'marcha' | 'sistema';

interface HeroScenario {
  id: ScenarioId;
  tabLabel: string;
  tag: string;
  headline: string;
  firstSteps: string[];
  ctaLabel: string;
  ctaTo: string;
}

const HERO_SCENARIOS: HeroScenario[] = [
  {
    id: 'nueva',
    tabLabel: 'Empresa Extranjera / Nueva',
    tag: 'Inicio Ordenado en Bolivia',
    headline: 'Estructuramos su base contable y tributaria desde el día uno.',
    firstSteps: [
      'Definición de obligaciones y calendario tributario ante el SIN.',
      'Orden contable y administrativo claro para socios locales o extranjeros.',
      'Acompañamiento remoto digital o presencial coordinado en La Paz.',
    ],
    ctaLabel: 'Ordenar mi empresa desde el inicio',
    ctaTo:
      '/contacto?area=auditoria&sub=empresa&mensaje=Hola%20INAUS%2C%20busco%20estructurar%20la%20contabilidad%20y%20operaci%C3%B3n%20de%20una%20empresa%20nueva%20o%20extranjera%20en%20Bolivia.',
  },
  {
    id: 'marcha',
    tabLabel: 'Operación en Marcha',
    tag: 'Control Activo y Prevención',
    headline: 'Contabilidad al día, prevención tributaria y auditorías de respaldo.',
    firstSteps: [
      'Conciliaciones, compras/ventas y cierres mensuales sin atrasos.',
      'Cruces preventivos de datos fiscales antes de cada declaración al SIN.',
      'Auditoría Operativa, Forense o de Sistemas con trazabilidad CAUB/CAULP.',
    ],
    ctaLabel: 'Evaluar mi operación actual',
    ctaTo:
      '/contacto?area=auditoria&sub=auditoria&mensaje=Hola%20INAUS%2C%20necesito%20ordenar%20la%20contabilidad%2C%20an%C3%A1lisis%20tributario%20o%20auditor%C3%ADa%20de%20mi%20empresa%20en%20Bolivia.',
  },
  {
    id: 'sistema',
    tabLabel: 'Automatización / Sistema',
    tag: 'Datos + Software Propio',
    headline: 'Conectamos su contabilidad con software listo o a la medida.',
    firstSteps: [
      'Implementación ágil con DigitalConta SaaS listo para operar.',
      'Alertas automáticas de vencimientos, cruces y reportes gerenciales.',
      'Desarrollo a la medida conectado con nuestra Área de Desarrollo Informático.',
    ],
    ctaLabel: 'Explorar sistema listo o a medida',
    ctaTo:
      '/contacto?area=software&sub=medida&jurisdiccion=Bolivia&mensaje=Hola%20INAUS%2C%20quiero%20automatizar%20nuestro%20control%20contable%20con%20DigitalConta%20SaaS%20o%20un%20sistema%20a%20la%20medida.',
  },
];

const STANDARDS_MARQUEE: { label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { label: 'CAUB / CAULP', icon: ShieldCheck },
  { label: 'NIIF / IFRS', icon: Scale },
  { label: 'NIAs', icon: FileCheck2 },
  { label: 'Auditoría Operativa', icon: Layers },
  { label: 'Auditoría Forense & TI', icon: Cpu },
  { label: 'DigitalConta SaaS', icon: Code2 },
  { label: 'Control Automatizado', icon: Sparkles },
  { label: 'Prevención Tributaria SIN', icon: Calculator },
];

const PRIMARY_CARDS = [
  {
    code: '01',
    id: 'empresa-bolivia',
    title: 'Empresa',
    subtitle: 'Nacionales, extranjeras e inversionistas',
    description:
      'Estructuración contable y administrativa clara para operar en Bolivia con orden desde el primer día.',
    highlights: [
      'Arranque ordenado para nuevas sociedades y filiales.',
      'Soporte directo a inversionistas y socios extranjeros.',
      'Atención remota digital o presencial en La Paz.',
    ],
    ctaLabel: 'Evaluar mi empresa',
    ctaTo:
      '/contacto?area=auditoria&sub=empresa&mensaje=Hola%20INAUS%2C%20busco%20estructurar%20u%20ordenar%20la%20gesti%C3%B3n%20contable%20y%20administrativa%20de%20mi%20empresa%20en%20Bolivia.',
    icon: Building2,
    isDark: false,
  },
  {
    code: '02',
    id: 'contabilidad-auditoria',
    title: 'Contabilidad y Auditoría',
    subtitle: 'Respaldo Colegiado CAUB / CAULP',
    description:
      'Contabilidad mensual, análisis tributario preventivo y auditoría operativa, forense o de sistemas.',
    highlights: [
      'Cierres puntuales y conciliaciones al día.',
      'Revisión fiscal preventiva ante el SIN.',
      'Validación automatizada supervisada por criterio humano.',
    ],
    ctaLabel: 'Solicitar Contabilidad o Auditoría',
    ctaTo:
      '/contacto?area=auditoria&sub=auditoria&mensaje=Hola%20INAUS%2C%20necesito%20evaluar%20servicios%20de%20Contabilidad%2C%20An%C3%A1lisis%20Tributario%20o%20Auditor%C3%ADa%20en%20Bolivia.',
    icon: ShieldCheck,
    isDark: false,
  },
  {
    code: '03',
    id: 'sistema-a-medida',
    title: 'Sistema a Medida',
    subtitle: 'Área de Desarrollo Informático',
    description:
      'DigitalConta SaaS listo para operar o software a la medida para automatizar reportes, alertas y control.',
    highlights: [
      'Menos planillas manuales y cero reprocesos.',
      'Cruces automáticos, alertas y trazabilidad.',
      'Escalable por etapas según su crecimiento.',
    ],
    ctaLabel: 'Ver Desarrollo Informático',
    ctaTo: '/ingenieria-cloud',
    secondaryTo:
      '/contacto?area=software&sub=medida&jurisdiccion=Bolivia&mensaje=Hola%20INAUS%2C%20quiero%20evaluar%20un%20sistema%20listo%20o%20a%20la%20medida%20para%20apoyar%20mi%20operaci%C3%B3n.',
    icon: Code2,
    isDark: true,
  },
];

interface FlowStep {
  step: string;
  title: string;
  shortDesc: string;
  focusLabel: string;
  deliverables: string[];
}

const INTERACTIVE_FLOW_STEPS: FlowStep[] = [
  {
    step: '01',
    title: 'Diagnóstico y Orden',
    shortDesc: 'Levantamos el estado contable, tributario y documental para ordenar la base.',
    focusLabel: 'Qué resolvemos en esta etapa',
    deliverables: [
      'Revisión de registros de compras, ventas y saldos bancarios.',
      'Mapa claro de obligaciones tributarias y brechas de control.',
      'Plan concreto de trabajo con alcance y tiempos definidos.',
    ],
  },
  {
    step: '02',
    title: 'Control y Validación',
    shortDesc: 'Aplicamos cruces automatizados con revisión colegiada CAUB/CAULP.',
    focusLabel: 'Cómo blindamos sus números',
    deliverables: [
      'Cruce preventivo de datos antes de declarar ante el SIN.',
      'Control interno y auditoría operativa, forense o de sistemas.',
      'Supervisión humana y Fe Pública sobre cada informe clave.',
    ],
  },
  {
    step: '03',
    title: 'Reportes y Sistema',
    shortDesc: 'Entregamos indicadores claros y escalamos con software listo o a la medida.',
    focusLabel: 'Cómo gana visibilidad continua',
    deliverables: [
      'Estados financieros y reportes ejecutivos fáciles de leer.',
      'Alertas automáticas y operación digital vía DigitalConta SaaS.',
      'Integración con soluciones a la medida para su crecimiento.',
    ],
  },
];

export const Auditoria: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const [activeScenario, setActiveScenario] = useState<ScenarioId>('nueva');
  const [activeStepIdx, setActiveStepIdx] = useState<number>(0);

  const currentScenario =
    HERO_SCENARIOS.find((s) => s.id === activeScenario) || HERO_SCENARIOS[0];
  const currentStep = INTERACTIVE_FLOW_STEPS[activeStepIdx];

  return (
    <div className="hyphens-none break-normal">
      <SeoHead
        title="Auditoría y Contabilidad en Bolivia · Respaldo Colegiado CAUB / CAULP"
        description="Contabilidad continua, análisis tributario y auditoría operativa, forense y de sistemas en Bolivia para empresas nacionales, extranjeras e inversionistas."
        path="/auditoria"
        ogImage="img/credencial_caub.jpg"
      />

      {/* BANDA 1: HERO DINÁMICO + SELECTOR INTERACTIVO DE ESCENARIO */}
      <section className="editorial-section border-b border-[#CDD5DB] bg-[#F8FAFC] transition-colors dark:border-[rgba(205,213,219,0.14)] dark:bg-[#071739]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            {/* Izquierda: Titular con punch directo */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: EXECUTIVE_EASE }}
              className="lg:col-span-6"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#A68868] dark:text-[#E3C39D]">
                Bolivia · Respaldo Colegiado CAUB / CAULP
              </p>
              <h1 className="mt-3 font-serif text-4xl font-medium leading-[1.08] text-[#071739] dark:text-[#F8FAFC] sm:text-5xl">
                Control real sobre su{' '}
                <span className="italic text-[#A68868] dark:text-[#E3C39D]">
                  contabilidad y auditoría
                </span>
              </h1>
              <p className="editorial-copy mt-4 text-base text-[#4B6382] dark:text-[#CDD5DB] sm:text-lg">
                Usted hace crecer su empresa en Bolivia; nosotros ordenamos sus números, prevenimos
                riesgos tributarios y respaldamos cada cierre con criterio colegiado.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <Link to="/contacto?area=auditoria" className="btn-copper-primary group px-6">
                  Solicitar evaluación
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                </Link>
                <a
                  href={buildWhatsAppUrl(
                    'BO',
                    'Hola INAUS Bolivia, quiero conversar sobre contabilidad, análisis tributario o auditoría para mi empresa.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-copper-outline px-5"
                >
                  <MessageSquare className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                  WhatsApp Bolivia
                </a>
              </div>
            </motion.div>

            {/* Derecha: Tarjeta Interactiva con 3 Pestañas de Escenario */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.08, ease: EXECUTIVE_EASE }}
              className="lg:col-span-6"
            >
              <div className="rounded-2xl border border-[#E3C39D]/30 bg-[#071739] p-6 text-[#F8FAFC] shadow-xl sm:p-7 dark:bg-[#0C214D]">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#E3C39D]">
                    ¿Cuál es su escenario hoy?
                  </span>
                  <span className="font-mono text-[11px] text-[#CDD5DB]">
                    Remoto digital · La Paz
                  </span>
                </div>

                {/* 3 Pestañas Clicables */}
                <div
                  role="tablist"
                  aria-label="Escenario de su empresa en Bolivia"
                  className="mt-4 grid gap-2 sm:grid-cols-3"
                >
                  {HERO_SCENARIOS.map((scenario) => {
                    const isActive = scenario.id === activeScenario;
                    return (
                      <button
                        key={scenario.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => setActiveScenario(scenario.id)}
                        className={`rounded-xl border px-3 py-2.5 text-left text-xs font-semibold leading-snug transition-all duration-200 ${isActive
                          ? 'border-[#E3C39D] bg-[#E3C39D] text-[#071739] shadow-sm'
                          : 'border-[#CDD5DB]/20 bg-[#0C214D]/70 text-[#CDD5DB] hover:border-[#E3C39D]/55 hover:text-white dark:bg-[#071739]/70'
                          }`}
                      >
                        {scenario.tabLabel}
                      </button>
                    );
                  })}
                </div>

                {/* Panel Dinámico con AnimatePresence */}
                <div className="mt-5 min-h-[215px] rounded-xl border border-[#CDD5DB]/15 bg-[#0C214D]/75 p-5 dark:bg-[#071739]/75">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={currentScenario.id}
                      initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
                      transition={{ duration: 0.24, ease: EXECUTIVE_EASE }}
                    >
                      <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#E3C39D]">
                        {currentScenario.tag}
                      </span>
                      <h2 className="mt-1.5 font-serif text-xl font-medium leading-snug text-[#F8FAFC]">
                        {currentScenario.headline}
                      </h2>

                      <ul className="mt-4 space-y-2 text-xs leading-relaxed text-[#CDD5DB]">
                        {currentScenario.firstSteps.map((step) => (
                          <li key={step} className="flex items-start gap-2">
                            <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#E3C39D]" />
                            <span>{step}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="mt-5 border-t border-[#CDD5DB]/15 pt-4">
                        <Link
                          to={currentScenario.ctaTo}
                          className="group inline-flex items-center gap-2 text-xs font-semibold text-[#E3C39D] transition-colors hover:text-white"
                        >
                          {currentScenario.ctaLabel}
                          <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                        </Link>
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* BANDA 2: 3 TARJETAS PRINCIPALES CON ELEVACIÓN SUTIL */}
      <section className="editorial-section border-b border-[#CDD5DB] bg-[#F8FAFC] transition-colors dark:border-[rgba(205,213,219,0.14)] dark:bg-[#071739]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={REVEAL_VIEWPORT}
            transition={{ duration: 0.45, ease: EXECUTIVE_EASE }}
            className="flex flex-col justify-between gap-4 md:flex-row md:items-end"
          >
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#A68868] dark:text-[#E3C39D]">
                Tres Frentes Claros · Bolivia
              </p>
              <h2 className="mt-2 font-serif text-3xl font-medium text-[#071739] dark:text-[#F8FAFC] sm:text-4xl">
                Elija el respaldo que su empresa necesita hoy
              </h2>
            </div>
            <p className="max-w-sm text-sm text-[#4B6382] dark:text-[#CDD5DB]">
              Sin paquetes rígidos: combinamos criterio colegiado con automatización real.
            </p>
          </motion.div>

          <div className="mt-10 grid gap-7 lg:grid-cols-3">
            {PRIMARY_CARDS.map((card, idx) => {
              const Icon = card.icon;
              return (
                <motion.article
                  key={card.id}
                  onMouseMove={prefersReducedMotion ? undefined : handleSpotlightMove}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={REVEAL_VIEWPORT}
                  transition={{ duration: 0.45, delay: idx * 0.06, ease: EXECUTIVE_EASE }}
                  className={`spotlight-card group flex flex-col justify-between rounded-2xl p-7 transition-all duration-200 hover:-translate-y-0.5 ${card.isDark
                    ? 'border border-[#E3C39D]/35 bg-[#071739] text-[#F8FAFC] shadow-lg hover:border-[#E3C39D] dark:bg-[#0C214D]'
                    : 'obsidian-card hover:border-[#E3C39D] hover:shadow-md dark:hover:border-[#E3C39D]/70'
                    }`}
                >
                  <div className="relative z-10">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`font-mono text-xs font-semibold ${card.isDark ? 'text-[#E3C39D]' : 'text-[#A68868] dark:text-[#E3C39D]'
                          }`}
                      >
                        {card.code}
                      </span>
                      <span
                        className={`inline-flex h-10 w-10 items-center justify-center rounded-xl border transition-colors ${card.isDark
                          ? 'border-[#E3C39D]/30 bg-[#0C214D] text-[#E3C39D]'
                          : 'border-[#CDD5DB] bg-[#F8FAFC] text-[#A68868] group-hover:border-[#E3C39D] dark:border-[rgba(205,213,219,0.18)] dark:bg-[#071739] dark:text-[#E3C39D]'
                          }`}
                      >
                        <Icon className="h-5 w-5" />
                      </span>
                    </div>

                    <h3
                      className={`mt-4 font-serif text-2xl font-medium ${card.isDark ? 'text-[#F8FAFC]' : 'text-[#071739] dark:text-[#F8FAFC]'
                        }`}
                    >
                      {card.title}
                    </h3>
                    <p
                      className={`mt-1 text-xs font-semibold ${card.isDark ? 'text-[#E3C39D]' : 'text-[#A68868] dark:text-[#E3C39D]'
                        }`}
                    >
                      {card.subtitle}
                    </p>
                    <p
                      className={`mt-3 text-sm leading-relaxed ${card.isDark ? 'text-[#CDD5DB]' : 'text-[#4B6382] dark:text-[#CDD5DB]'
                        }`}
                    >
                      {card.description}
                    </p>

                    <ul
                      className={`mt-5 space-y-2 text-xs leading-relaxed ${card.isDark ? 'text-[#CDD5DB]' : 'text-[#071739] dark:text-[#CDD5DB]'
                        }`}
                    >
                      {card.highlights.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <Check
                            className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${card.isDark ? 'text-[#E3C39D]' : 'text-[#A68868] dark:text-[#E3C39D]'
                              }`}
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div
                    className={`relative z-10 mt-7 flex flex-col gap-2.5 border-t pt-5 ${card.isDark
                      ? 'border-[#CDD5DB]/20'
                      : 'border-[#CDD5DB]/70 dark:border-[rgba(205,213,219,0.12)]'
                      }`}
                  >
                    <Link
                      to={card.ctaTo}
                      className={
                        card.isDark
                          ? 'inline-flex items-center gap-2 text-sm font-semibold text-[#E3C39D] transition-colors hover:text-white'
                          : 'editorial-link'
                      }
                    >
                      {card.ctaLabel}
                      <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                    </Link>
                    {card.secondaryTo && (
                      <Link
                        to={card.secondaryTo}
                        className="text-xs font-medium text-[#CDD5DB] underline-offset-4 transition-colors hover:text-[#E3C39D] hover:underline"
                      >
                        O cotizar directamente en Contacto
                      </Link>
                    )}
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* BANDA 3 (DEEP NAVY CONTRAST): FLUJO INTERACTIVO DE 3 PASOS */}
      <section className="editorial-section border-b border-[#E3C39D]/20 bg-[#071739] text-[#F8FAFC] dark:bg-[#051029]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={REVEAL_VIEWPORT}
            transition={{ duration: 0.45, ease: EXECUTIVE_EASE }}
            className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end"
          >
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#E3C39D]">
                Método Activo de Trabajo
              </p>
              <h2 className="mt-2 font-serif text-3xl font-medium text-[#F8FAFC] sm:text-4xl">
                De desorden documental a control total en 3 etapas
              </h2>
            </div>
            <p className="max-w-sm text-sm text-[#CDD5DB]">
              Pase el cursor o haga clic en cada etapa para ver el entregable concreto.
            </p>
          </motion.div>

          {/* Línea de avance progresivo sincronizada con la etapa activa */}
          <div className="mt-8" aria-hidden="true">
            <div className="h-0.5 w-full overflow-hidden rounded-full bg-[#CDD5DB]/15">
              <motion.div
                className="h-full rounded-full bg-[#E3C39D]"
                initial={false}
                animate={{
                  width: `${((activeStepIdx + 1) / INTERACTIVE_FLOW_STEPS.length) * 100}%`,
                }}
                transition={
                  prefersReducedMotion
                    ? { duration: 0 }
                    : { duration: 0.35, ease: EXECUTIVE_EASE }
                }
              />
            </div>
          </div>

          <div className="mt-5 grid gap-5 md:grid-cols-3">
            {INTERACTIVE_FLOW_STEPS.map((step, idx) => {
              const isActive = activeStepIdx === idx;
              return (
                <button
                  key={step.step}
                  type="button"
                  onClick={() => setActiveStepIdx(idx)}
                  onMouseEnter={() => setActiveStepIdx(idx)}
                  className={`group relative overflow-hidden rounded-2xl border p-6 text-left transition-all duration-200 hover:-translate-y-0.5 ${isActive
                    ? 'border-[#E3C39D] bg-[#0C214D] shadow-lg'
                    : 'border-[#CDD5DB]/15 bg-[#0C214D]/45 hover:border-[#E3C39D]/50'
                    }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId={prefersReducedMotion ? undefined : 'auditoria-step-accent'}
                      transition={{ duration: 0.28, ease: EXECUTIVE_EASE }}
                      className="absolute inset-x-0 top-0 h-0.5 bg-[#E3C39D]"
                    />
                  )}
                  <div className="flex items-center justify-between gap-3">
                    <span
                      className={`inline-flex h-9 w-9 items-center justify-center rounded-full border font-mono text-xs font-semibold transition-colors ${isActive
                        ? 'border-[#E3C39D] bg-[#E3C39D] text-[#071739]'
                        : 'border-[#E3C39D]/40 bg-[#071739] text-[#E3C39D]'
                        }`}
                    >
                      {step.step}
                    </span>
                    {idx < INTERACTIVE_FLOW_STEPS.length - 1 && (
                      <ArrowRight
                        className={`hidden h-4 w-4 transition-transform duration-200 md:block ${isActive ? 'translate-x-1 text-[#E3C39D]' : 'text-[#CDD5DB]/40'
                          }`}
                      />
                    )}
                  </div>
                  <h3 className="mt-4 font-serif text-xl font-medium text-[#F8FAFC]">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#CDD5DB]">{step.shortDesc}</p>
                </button>
              );
            })}
          </div>

          {/* Detalle Dinámico del Paso Seleccionado */}
          <div className="mt-6 rounded-2xl border border-[#E3C39D]/30 bg-[#0C214D]/75 p-6 sm:p-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentStep.step}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
                transition={{ duration: 0.24, ease: EXECUTIVE_EASE }}
                className="grid items-center gap-6 lg:grid-cols-12"
              >
                <div className="lg:col-span-4">
                  <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#E3C39D]">
                    Etapa {currentStep.step} · {currentStep.focusLabel}
                  </span>
                  <h3 className="mt-2 font-serif text-2xl font-medium text-[#F8FAFC]">
                    {currentStep.title}
                  </h3>
                </div>
                <ul className="grid gap-3 sm:grid-cols-3 lg:col-span-8">
                  {currentStep.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 rounded-xl border border-[#CDD5DB]/15 bg-[#071739]/80 p-4 text-xs leading-relaxed text-[#CDD5DB]"
                    >
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#E3C39D]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* BANDA 4 (WHITE): PRESENCIA HUMANA REAL + CREDENCIALES CAUB / CAULP */}
      <section className="editorial-section border-b border-[#CDD5DB] bg-white transition-colors dark:border-[rgba(205,213,219,0.14)] dark:bg-[#071739]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={REVEAL_VIEWPORT}
            transition={{ duration: 0.45, ease: EXECUTIVE_EASE }}
            className="obsidian-card overflow-hidden rounded-2xl transition-colors duration-200 hover:border-[#E3C39D]/70"
          >
            <div className="grid items-center lg:grid-cols-12">
              {/* Presencia Humana Real */}
              <div className="flex flex-col justify-between bg-[#071739] p-7 text-[#F8FAFC] sm:p-9 lg:col-span-5 dark:bg-[#051029]">
                <div className="flex items-center gap-4">
                  <img
                    src={assetUrl('img/miguel_perfil.jpg')}
                    alt="Miguel Angel Jorge C. — Socio Director y Auditor Colegiado CAUB/CAULP"
                    className="h-20 w-20 shrink-0 rounded-2xl border-2 border-[#E3C39D]/50 object-cover object-top"
                  />
                  <div>
                    <p className="font-serif text-xl font-medium text-[#F8FAFC]">
                      Miguel Angel Jorge C.
                    </p>
                    <p className="mt-0.5 text-xs font-semibold text-[#E3C39D]">
                      Socio Director · Auditor Colegiado
                    </p>
                    <p className="mt-1 font-mono text-[11px] text-[#CDD5DB]">
                      CAUB / CAULP · Bolivia
                    </p>
                  </div>
                </div>

                <div className="mt-6 space-y-2.5 border-t border-[#CDD5DB]/15 pt-5 text-xs text-[#CDD5DB]">
                  <p className="flex items-start gap-2">
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#E3C39D]" />
                    <span>Ex Auditor Interno Superior en HLB Bolivia.</span>
                  </p>
                  <p className="flex items-start gap-2">
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#E3C39D]" />
                    <span>Ex Especialista Tributario en PwC.</span>
                  </p>
                  <p className="flex items-start gap-2">
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#E3C39D]" />
                    <span>Atención directa a socios locales, extranjeros e inversionistas.</span>
                  </p>
                </div>
              </div>

              {/* Criterio Profesional */}
              <div className="p-7 sm:p-10 lg:col-span-7">
                <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#A68868] dark:text-[#E3C39D]">
                  Automatización + Criterio Humano
                </span>
                <blockquote className="mt-3 font-serif text-2xl font-medium leading-snug text-[#071739] dark:text-[#F8FAFC]">
                  &ldquo;Automatizamos los cruces y alertas con software propio; la validación final
                  y la Fe Pública siempre pasan por criterio humano.&rdquo;
                </blockquote>
                <p className="editorial-copy mt-4 text-sm text-[#4B6382] dark:text-[#CDD5DB]">
                  Trabajamos de forma remota digital vía <em>DigitalConta SaaS</em> o presencial
                  coordinada en La Paz, con trato directo y responsabilidad verificable.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Insignias de Matrícula Vigente */}
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {OFFICIAL_CREDENTIALS.map((cred, idx) => (
              <motion.div
                key={cred.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={REVEAL_VIEWPORT}
                transition={{ duration: 0.45, delay: idx * 0.06, ease: EXECUTIVE_EASE }}
                className="obsidian-card flex items-center gap-5 rounded-2xl p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#E3C39D] dark:hover:border-[#E3C39D]/60"
              >
                <img
                  loading="lazy"
                  src={assetUrl(cred.image)}
                  alt={cred.title}
                  className="h-24 w-28 shrink-0 rounded-xl object-cover"
                />
                <div>
                  <span className="font-mono text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                    ● {cred.status}
                  </span>
                  <h3 className="mt-1 font-serif text-lg font-medium text-[#071739] dark:text-[#F8FAFC]">
                    {cred.title}
                  </h3>
                  <p className="mt-1 text-xs text-[#4B6382] dark:text-[#CDD5DB]">{cred.issuer}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CINTA CONTINUA (MARQUEE SOBRIO) DE ESTÁNDARES Y RESPALDOS REALES */}
      <section
        aria-label="Estándares normativos y respaldos reales"
        className="border-b border-[#CDD5DB] bg-[#F8FAFC] py-6 transition-colors dark:border-[rgba(205,213,219,0.14)] dark:bg-[#0C214D]/60"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          {prefersReducedMotion ? (
            <div className="flex flex-wrap items-center justify-center gap-3">
              {STANDARDS_MARQUEE.map((item) => {
                const Icon = item.icon;
                return (
                  <span
                    key={item.label}
                    className="inline-flex items-center gap-2 rounded-lg border border-[#CDD5DB] bg-white px-3.5 py-2 font-mono text-xs font-medium text-[#071739] dark:border-[rgba(205,213,219,0.18)] dark:bg-[#071739] dark:text-[#CDD5DB]"
                  >
                    <Icon className="h-3.5 w-3.5 text-[#A68868] dark:text-[#E3C39D]" />
                    {item.label}
                  </span>
                );
              })}
            </div>
          ) : (
            <div className="stack-marquee-container stack-marquee-mask overflow-hidden py-1">
              <div className="stack-marquee-track gap-3">
                {[0, 1].map((dupIndex) => (
                  <div
                    key={dupIndex}
                    aria-hidden={dupIndex === 1}
                    className="flex shrink-0 items-center gap-3 pr-3"
                  >
                    {STANDARDS_MARQUEE.map((item) => {
                      const Icon = item.icon;
                      return (
                        <span
                          key={`${dupIndex}-${item.label}`}
                          className="inline-flex items-center gap-2 whitespace-nowrap rounded-lg border border-[#CDD5DB] bg-white px-4 py-2 font-mono text-xs font-medium text-[#071739] transition-colors hover:border-[#A68868] dark:border-[rgba(205,213,219,0.18)] dark:bg-[#071739] dark:text-[#CDD5DB] dark:hover:border-[#E3C39D]/60"
                        >
                          <Icon className="h-3.5 w-3.5 text-[#A68868] dark:text-[#E3C39D]" />
                          {item.label}
                        </span>
                      );
                    })}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* BANDA 5: ÚNICO CIERRE EJECUTIVO ANTES DEL FOOTER */}
      <section className="border-t border-[#CDD5DB] bg-[#071739] py-20 text-[#F8FAFC] dark:border-[rgba(205,213,219,0.16)] dark:bg-[#051029]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={REVEAL_VIEWPORT}
            transition={{ duration: 0.45, ease: EXECUTIVE_EASE }}
            className="rounded-2xl border border-[#E3C39D]/30 bg-[#0C214D]/80 px-6 py-10 sm:px-10 sm:py-14"
          >
            <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#E3C39D]">
                  Atención Directa · Bolivia
                </p>
                <h2 className="mt-3 font-serif text-3xl font-medium leading-tight text-[#F8FAFC] sm:text-4xl">
                  Conversemos con claridad sobre su empresa
                </h2>
                <p className="editorial-copy mt-3 text-sm text-[#CDD5DB] sm:text-base">
                  Evaluamos su escenario contable, tributario o de auditoría sin rodeos y le
                  entregamos un plan concreto antes de iniciar.
                </p>
              </div>

              <div className="flex shrink-0 flex-wrap items-center gap-3.5">
                <Link
                  to="/contacto?area=auditoria"
                  className="group inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#E3C39D] px-6 py-2.5 font-sans text-sm font-semibold text-[#071739] shadow-md transition-colors duration-200 hover:bg-[#A68868] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E3C39D] focus-visible:ring-offset-2 focus-visible:ring-offset-[#071739]"
                >
                  <Calculator className="h-4 w-4" />
                  Solicitar evaluación
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                </Link>
                <a
                  href={buildWhatsAppUrl(
                    'BO',
                    'Hola INAUS Bolivia, solicito orientación sobre empresa, contabilidad, auditoría colegiada o sistema a medida.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-[#CDD5DB]/30 px-5 py-2.5 font-sans text-sm font-semibold text-[#F8FAFC] transition-colors duration-200 hover:border-[#E3C39D] hover:text-[#E3C39D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E3C39D] focus-visible:ring-offset-2 focus-visible:ring-offset-[#071739]"
                >
                  <MessageSquare className="h-4 w-4 text-emerald-400" />
                  WhatsApp Bolivia (+591 6707 6448)
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};
