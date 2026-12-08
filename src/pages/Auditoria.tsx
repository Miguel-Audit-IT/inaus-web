import React from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  Building2,
  Calculator,
  Check,
  Code2,
  MessageSquare,
  ShieldCheck,
} from 'lucide-react';
import { SeoHead } from '../components/common/SeoHead';
import { OFFICIAL_CREDENTIALS } from '../data/credentials';
import { assetUrl, buildWhatsAppUrl } from '../utils/assets';

function handleSpotlightMove(e: React.MouseEvent<HTMLElement>): void {
  const rect = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
  e.currentTarget.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
}

const PRIMARY_CARDS = [
  {
    code: '01',
    id: 'empresa-bolivia',
    title: 'Empresa',
    subtitle: 'Empresas nacionales, extranjeras e inversionistas en Bolivia',
    description:
      'Estructuración contable, administrativa y de control desde el inicio de operación o en empresas en marcha, con acompañamiento claro para socios locales y extranjeros.',
    highlights: [
      'Implementación ordenada desde el primer día en Bolivia.',
      'Acompañamiento a empresas extranjeras e inversionistas.',
      'Atención remota digital o presencial coordinada en La Paz.',
    ],
    ctaLabel: 'Evaluar mi empresa',
    ctaTo:
      '/contacto?jurisdiccion=Bolivia%20(SIN%20%2F%20NIIF%20%2F%20CAUB)&area=Contabilidad%20y%20Outsourcing%20Contable&mensaje=Hola%20INAUS%2C%20busco%20estructurar%20u%20ordenar%20la%20gesti%C3%B3n%20contable%20y%20administrativa%20de%20mi%20empresa%20en%20Bolivia.',
    icon: Building2,
    isDark: false,
  },
  {
    code: '02',
    id: 'contabilidad-auditoria',
    title: 'Contabilidad y Auditoría',
    subtitle: 'Respaldo colegiado CAUB / CAULP · NIIF / NIA / SIN',
    description:
      'Contabilidad continua, análisis tributario preventivo y auditorías (operativa, forense y de sistemas) combinando validación automatizada de datos con criterio profesional.',
    highlights: [
      'Contabilidad mensual, conciliaciones y cierres gerenciales.',
      'Análisis tributario preventivo ante el SIN.',
      'Auditoría Operativa, Forense y de Sistemas con trazabilidad.',
    ],
    ctaLabel: 'Solicitar Contabilidad o Auditoría',
    ctaTo:
      '/contacto?jurisdiccion=Bolivia%20(SIN%20%2F%20NIIF%20%2F%20CAUB)&area=Auditor%C3%ADa%20(Operativa%2C%20Forense%20o%20de%20Sistemas)&mensaje=Hola%20INAUS%2C%20necesito%20evaluar%20servicios%20de%20Contabilidad%2C%20An%C3%A1lisis%20Tributario%20o%20Auditor%C3%ADa%20en%20Bolivia.',
    icon: ShieldCheck,
    isDark: false,
  },
  {
    code: '03',
    id: 'sistema-a-medida',
    title: 'Sistema a Medida',
    subtitle: 'Conectado al Área de Desarrollo Informático',
    description:
      'Solución de software ya lista (como DigitalConta SaaS) o desarrollo a la medida para automatizar registros, alertas, reportes y control diario de su operación.',
    highlights: [
      'Sistema listo para implementar o desarrollo a la medida.',
      'Alertas automáticas, cruces de datos y trazabilidad.',
      'Integrado con nuestra Área de Desarrollo Informático.',
    ],
    ctaLabel: 'Explorar Área de Desarrollo Informático',
    ctaTo: '/ingenieria-cloud',
    secondaryTo:
      '/contacto?jurisdiccion=Bolivia%20(SIN%20%2F%20NIIF%20%2F%20CAUB)&area=Sistema%20Listo%20o%20Desarrollo%20a%20la%20Medida%20(%C3%81rea%20de%20Desarrollo%20Inform%C3%A1tico)&mensaje=Hola%20INAUS%2C%20quiero%20evaluar%20un%20sistema%20listo%20o%20a%20la%20medida%20para%20apoyar%20mi%20operaci%C3%B3n.',
    icon: Code2,
    isDark: true,
  },
];

const CONTROL_COLUMNS = [
  {
    code: '01',
    title: 'Contabilidad y Operación',
    items: [
      'Registro diario de compras y ventas.',
      'Conciliaciones bancarias al día.',
      'Control de cuentas por cobrar y pagar.',
    ],
  },
  {
    code: '02',
    title: 'Análisis Tributario',
    items: [
      'Revisión preventiva de datos fiscales.',
      'Cruce de registros antes de declarar al SIN.',
      'Seguimiento oportuno de obligaciones.',
    ],
  },
  {
    code: '03',
    title: 'Auditorías Especializadas',
    items: [
      'Operativa: eficiencia y controles clave.',
      'Forense: anomalías con trazabilidad.',
      'Sistemas: accesos, controles TI e integridad.',
    ],
  },
  {
    code: '04',
    title: 'Sistema Listo o a la Medida',
    items: [
      'DigitalConta SaaS listo para operar.',
      'Automatización de reportes y alertas.',
      'Software a la medida de su flujo real.',
    ],
  },
];

const VALUE_FLOW_STEPS = [
  {
    step: '01',
    title: 'Diagnóstico y Orden',
    desc: 'Levantamos el estado contable, tributario y de procesos para ordenar la base.',
  },
  {
    step: '02',
    title: 'Control y Validación',
    desc: 'Aplicamos cruces automatizados con revisión humana y respaldo colegiado CAUB/CAULP.',
  },
  {
    step: '03',
    title: 'Reportes y Automatización',
    desc: 'Entregamos indicadores claros y escalamos con un sistema listo o a la medida.',
  },
];

export const Auditoria: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="hyphens-none break-normal">
      <SeoHead
        title="Auditoría y Contabilidad en Bolivia · Respaldo Colegiado CAUB / CAULP"
        description="Contabilidad continua, análisis tributario y auditoría operativa, forense y de sistemas en Bolivia para empresas nacionales, extranjeras e inversionistas."
        path="/auditoria"
        ogImage="img/tech_auditoria.png"
      />

      {/* BANDA 1: Cabecera Editorial Bolivia + 3 Fichas Principales */}
      <section className="editorial-section border-b border-[#CDD5DB] bg-[#F8FAFC] transition-colors dark:border-[rgba(205,213,219,0.14)] dark:bg-[#071739]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="max-w-3xl"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#A68868] dark:text-[#E3C39D]">
              Bolivia · Respaldo Colegiado CAUB / CAULP
            </p>
            <h1 className="mt-3 font-serif text-4xl font-medium text-[#071739] dark:text-[#F8FAFC] sm:text-5xl">
              Auditoría y{' '}
              <span className="italic text-[#A68868] dark:text-[#E3C39D]">Contabilidad</span>
            </h1>
            <p className="editorial-copy mt-4 text-lg font-medium text-[#071739] dark:text-[#F8FAFC]">
              Usted desarrolla su negocio en Bolivia; nosotros organizamos, controlamos y
              respaldamos su contabilidad, análisis tributario y auditoría.
            </p>
            <p className="editorial-copy mt-2.5 text-sm text-[#4B6382] dark:text-[#CDD5DB]">
              Acompañamos a empresas nacionales, empresas extranjeras e inversionistas que operan o
              se establecen en Bolivia, con respaldo colegiado vigente (<strong>CAUB / CAULP</strong>
              ), atención remota digital o presencial coordinada en La Paz, y validación
              automatizada de datos siempre supervisada por criterio profesional.
            </p>
          </motion.div>

          {/* 3 Fichas Principales: Empresa | Contabilidad y Auditoría | Sistema a Medida */}
          <div className="mt-12 grid gap-7 lg:grid-cols-3">
            {PRIMARY_CARDS.map((card, idx) => {
              const Icon = card.icon;
              return (
                <motion.article
                  key={card.id}
                  onMouseMove={prefersReducedMotion ? undefined : handleSpotlightMove}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.06 }}
                  className={`spotlight-card group flex flex-col justify-between rounded-2xl p-7 transition-all duration-300 hover:-translate-y-1 ${
                    card.isDark
                      ? 'border border-[#E3C39D]/35 bg-[#071739] text-[#F8FAFC] shadow-lg hover:border-[#E3C39D]/70 dark:bg-[#0C214D]'
                      : 'obsidian-card hover:border-[#A68868] hover:shadow-lg dark:hover:border-[#E3C39D]/50'
                  }`}
                >
                  <div className="relative z-10">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`font-mono text-xs font-semibold ${
                          card.isDark ? 'text-[#E3C39D]' : 'text-[#A68868] dark:text-[#E3C39D]'
                        }`}
                      >
                        {card.code}
                      </span>
                      <Icon
                        className={`h-5 w-5 ${
                          card.isDark ? 'text-[#E3C39D]' : 'text-[#A68868] dark:text-[#E3C39D]'
                        }`}
                      />
                    </div>

                    <h2
                      className={`mt-4 font-serif text-2xl font-medium ${
                        card.isDark ? 'text-[#F8FAFC]' : 'text-[#071739] dark:text-[#F8FAFC]'
                      }`}
                    >
                      {card.title}
                    </h2>
                    <p
                      className={`mt-1 text-xs font-semibold ${
                        card.isDark ? 'text-[#E3C39D]' : 'text-[#A68868] dark:text-[#E3C39D]'
                      }`}
                    >
                      {card.subtitle}
                    </p>
                    <p
                      className={`mt-3 text-sm leading-relaxed ${
                        card.isDark ? 'text-[#CDD5DB]' : 'text-[#4B6382] dark:text-[#CDD5DB]'
                      }`}
                    >
                      {card.description}
                    </p>

                    <ul
                      className={`mt-5 space-y-2 text-xs leading-relaxed ${
                        card.isDark ? 'text-[#CDD5DB]' : 'text-[#071739] dark:text-[#CDD5DB]'
                      }`}
                    >
                      {card.highlights.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <Check
                            className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${
                              card.isDark ? 'text-[#E3C39D]' : 'text-[#A68868] dark:text-[#E3C39D]'
                            }`}
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div
                    className={`relative z-10 mt-7 flex flex-col gap-2.5 border-t pt-5 ${
                      card.isDark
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
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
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

      {/* BANDA 2 (DEEP NAVY CONTRAST): Estructura de Control y Flujo de Valor */}
      <section className="editorial-section border-b border-[#E3C39D]/20 bg-[#071739] text-[#F8FAFC] dark:bg-[#051029]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#E3C39D]">
                Estructura de Control y Flujo de Valor
              </p>
              <h2 className="mt-2 font-serif text-3xl font-medium text-[#F8FAFC] sm:text-4xl">
                Cómo ordenamos su información y respaldamos su operación en Bolivia
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[#CDD5DB]">
              Integramos contabilidad mensual, análisis tributario, auditorías especializadas y
              software de apoyo en un solo flujo transparente.
            </p>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {CONTROL_COLUMNS.map((col, idx) => (
              <motion.div
                key={col.code}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
                className="rounded-2xl border border-[#CDD5DB]/15 bg-[#0C214D]/80 p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#E3C39D]/50"
              >
                <span className="font-mono text-xs font-semibold text-[#E3C39D]">{col.code}</span>
                <h3 className="mt-2 font-serif text-xl font-medium text-[#F8FAFC]">{col.title}</h3>
                <ul className="mt-4 space-y-2.5 text-xs leading-relaxed text-[#CDD5DB]">
                  {col.items.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#E3C39D]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="mt-10 rounded-2xl border border-[#E3C39D]/25 bg-[#0C214D]/55 p-6 sm:p-8"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#E3C39D]">
              Ciclo Práctico de Trabajo
            </p>
            <div className="mt-5 grid gap-6 md:grid-cols-3">
              {VALUE_FLOW_STEPS.map((item, idx) => (
                <div key={item.step} className="relative flex flex-col">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#E3C39D]/50 bg-[#071739] font-mono text-xs font-semibold text-[#E3C39D]">
                      {item.step}
                    </span>
                    <h3 className="font-serif text-lg font-medium text-[#F8FAFC]">{item.title}</h3>
                    {idx < VALUE_FLOW_STEPS.length - 1 && (
                      <ArrowRight className="ml-auto hidden h-4 w-4 shrink-0 text-[#E3C39D]/70 md:block" />
                    )}
                  </div>
                  <p className="mt-2.5 text-xs leading-relaxed text-[#CDD5DB]">{item.desc}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* BANDA 3: Automatización + Criterio Colegiado + Credenciales CAUB / CAULP */}
      <section className="editorial-section border-b border-[#CDD5DB] bg-white transition-colors dark:border-[rgba(205,213,219,0.14)] dark:bg-[#071739]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
            className="obsidian-card overflow-hidden rounded-2xl"
          >
            <div className="grid items-center lg:grid-cols-12">
              <div className="lg:col-span-5">
                <img
                  loading="lazy"
                  src={assetUrl('img/tech_auditoria.png')}
                  alt="Auditoría y Contabilidad Colegiada en Bolivia"
                  className="h-72 w-full object-cover lg:h-full"
                />
              </div>
              <div className="p-7 sm:p-10 lg:col-span-7">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#A68868] dark:text-[#E3C39D]">
                  Automatización + Respaldo Colegiado
                </span>
                <blockquote className="mt-3 font-serif text-2xl font-medium leading-snug text-[#071739] dark:text-[#F8FAFC]">
                  &ldquo;Automatizamos los cruces, alertas y tareas repetitivas con software propio;
                  la validación final y la Fe Pública siempre pasan por criterio humano.&rdquo;
                </blockquote>
                <p className="editorial-copy mt-4 text-sm text-[#4B6382] dark:text-[#CDD5DB]">
                  Con trayectoria como Auditor Interno Superior en HLB Bolivia y Especialista
                  Tributario en PwC, acompañamos a empresas locales, filiales extranjeras e
                  inversionistas mediante <em>DigitalConta SaaS</em> o coordinación presencial en La
                  Paz.
                </p>
              </div>
            </div>
          </motion.div>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {OFFICIAL_CREDENTIALS.map((cred) => (
              <div
                key={cred.id}
                className="obsidian-card flex items-center gap-5 rounded-2xl p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#A68868] dark:hover:border-[#E3C39D]/50"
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
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BANDA 4 (ÚNICO CIERRE EJECUTIVO Y DE COMPROMISO ANTES DEL FOOTER) */}
      <section className="border-t border-[#CDD5DB] bg-[#071739] py-20 text-[#F8FAFC] dark:border-[rgba(205,213,219,0.16)] dark:bg-[#051029]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
            className="rounded-2xl border border-[#E3C39D]/30 bg-[#0C214D]/80 px-6 py-10 sm:px-10 sm:py-14"
          >
            <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#E3C39D]">
                  Compromiso, Respaldo y Acompañamiento Real · Bolivia
                </p>
                <h2 className="mt-3 font-serif text-3xl font-medium leading-tight text-[#F8FAFC] sm:text-4xl">
                  Conversemos con claridad sobre su empresa en Bolivia
                </h2>
                <p className="editorial-copy mt-3 text-sm text-[#CDD5DB] sm:text-base">
                  Ya sea para estructurar una nueva operación, delegar su contabilidad y auditoría
                  con respaldo colegiado CAUB/CAULP, o sumar un sistema listo o a la medida, lo
                  acompañamos de principio a fin.
                </p>
              </div>

              <div className="flex shrink-0 flex-wrap items-center gap-3.5">
                <Link
                  to="/contacto?jurisdiccion=Bolivia%20(SIN%20%2F%20NIIF%20%2F%20CAUB)"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#E3C39D] px-6 py-2.5 font-sans text-sm font-semibold text-[#071739] shadow-md transition-colors duration-200 hover:bg-[#A68868] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E3C39D] focus-visible:ring-offset-2 focus-visible:ring-offset-[#071739]"
                >
                  <Calculator className="h-4 w-4" />
                  Solicitar evaluación
                  <ArrowRight className="h-4 w-4" />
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
