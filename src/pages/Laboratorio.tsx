import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  ChevronDown,
  Cpu,
  HardDrive,
  Laptop,
  Lock,
  MessageSquare,
  Microscope,
  Monitor,
  ShieldCheck,
  Smartphone,
} from 'lucide-react';
import { SeoHead } from '../components/common/SeoHead';
import { assetUrl, buildWhatsAppUrl } from '../utils/assets';

function handleSpotlightMove(e: React.MouseEvent<HTMLElement>): void {
  const rect = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
  e.currentTarget.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
}

const EQUIPMENT_CATEGORIES = [
  {
    code: '01',
    id: 'smartphones-gama-alta',
    equipoParam: 'smartphone',
    title: 'Smartphones Gama Alta',
    subtitle: 'iPhone & Flagship Android',
    description:
      'Microsoldadura de placa base, fallas de encendido o carga, reemplazo de circuitos integrados (IC) y recuperación de datos.',
    icon: Smartphone,
    whatsappText:
      'Hola INAUS Lab, necesito solicitar un diagnóstico para un Smartphone de gama alta (iPhone / Flagship Android).',
    contactMsg:
      'Hola INAUS Lab, necesito diagnóstico técnico para un Smartphone de gama alta (modelo y falla): ',
  },
  {
    code: '02',
    id: 'laptops-macbook',
    equipoParam: 'laptop',
    title: 'Laptops & MacBook',
    subtitle: 'Equipos profesionales y ultrabooks',
    description:
      'Reparación de placa madre, líneas de energía, cortocircuitos, problemas de sobrecalentamiento y mantenimiento térmico avanzado.',
    icon: Laptop,
    whatsappText:
      'Hola INAUS Lab, necesito solicitar un diagnóstico para una Laptop o MacBook.',
    contactMsg:
      'Hola INAUS Lab, necesito diagnóstico técnico para una Laptop / MacBook (modelo y falla): ',
  },
  {
    code: '03',
    id: 'pcs-workstations',
    equipoParam: 'pc',
    title: 'PCs & Workstations',
    subtitle: 'Alto rendimiento y estaciones técnicas',
    description:
      'Diagnóstico profundo de hardware, placas, fuentes de poder, optimización térmica y recuperación de equipos críticos.',
    icon: Monitor,
    whatsappText:
      'Hola INAUS Lab, necesito solicitar un diagnóstico para un PC o Workstation de alto rendimiento.',
    contactMsg:
      'Hola INAUS Lab, necesito diagnóstico técnico para un PC / Workstation (detalle del equipo y falla): ',
  },
  {
    code: '04',
    id: 'microsoldadura-rescate',
    equipoParam: 'microsoldadura',
    title: 'Microsoldadura & Rescate de Datos',
    subtitle: 'BGA / SMD Rework y extracción forense',
    description:
      'Intervención bajo microscopio sobre componentes dañados y extracción segura de información en equipos con daño crítico.',
    icon: Cpu,
    whatsappText:
      'Hola INAUS Lab, necesito evaluar un caso de microsoldadura de precisión o rescate de datos.',
    contactMsg:
      'Hola INAUS Lab, requiero evaluación de microsoldadura avanzada o rescate de datos para el siguiente equipo: ',
  },
];

const LAB_STANDARDS = [
  {
    code: '01',
    title: 'Diagnóstico Transparente',
    description:
      'Evaluamos la falla real a nivel componente y entregamos un presupuesto claro antes de realizar cualquier intervención.',
    icon: ShieldCheck,
  },
  {
    code: '02',
    title: 'Protocolo Antiestático ESD & Microscopía',
    description:
      'Trabajamos con estaciones de precisión, control térmico calibrado y protección ESD para cuidar cada pista de la placa.',
    icon: Microscope,
  },
  {
    code: '03',
    title: 'Privacidad y Resguardo de Datos',
    description:
      'Respetamos estrictamente la confidencialidad de la información almacenada en su equipo durante todo el proceso técnico.',
    icon: Lock,
  },
];

const LAB_FAQS = [
  {
    question: '¿Las reparaciones tienen garantía?',
    answer:
      'Sí. Toda reparación aprobada cuenta con garantía sobre el trabajo efectuado y los componentes intervenidos, detallando el alcance y condiciones en la orden técnica de entrega.',
  },
  {
    question: '¿Cuánto tarda un diagnóstico o reparación de placa?',
    answer:
      'Un diagnóstico electrónico profundo suele tomar entre 24 y 48 horas hábiles. Los plazos de reparación de placa dependen de la complejidad de la falla y disponibilidad de circuitos integrados, informándose siempre antes de aprobar el trabajo.',
  },
  {
    question: '¿Pierdo mi información durante el proceso?',
    answer:
      'Nuestro enfoque prioriza preservar sus datos intactos y evitar formateos innecesarios. En equipos con daño severo o sin encendido, evaluamos primero la estabilidad de la placa para rescatar su información de forma segura.',
  },
  {
    question: '¿Trabajan con cualquier equipo o solo gama alta?',
    answer:
      'Atendemos de forma selectiva equipos de gama alta (iPhone, Android flagship, MacBook, laptops profesionales, workstations y casos de microsoldadura o rescate de datos), donde la reparación a nivel componente aporta valor real frente al reemplazo.',
  },
  {
    question: '¿Cómo agendo la revisión de mi equipo?',
    answer:
      'Puede solicitar una hora directamente por WhatsApp (+56 9 2624 4266) o mediante nuestro formulario de contacto indicando modelo del equipo y síntoma principal para coordinar recepción en Calama.',
  },
];

export const Laboratorio: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="hyphens-none break-normal">
      <SeoHead
        title="INAUS Lab · Laboratorio de Microelectrónica y Reparación de Gama Alta"
        description="Laboratorio de microelectrónica en Calama: reparación de gama alta para iPhone, MacBook, laptops, workstations, microsoldadura BGA/SMD y rescate de datos."
        path="/laboratorio"
        ogImage="img/hardware_sandbox.png"
      />

      {/* BANDA 1: Hero Enfocado en Gama Alta */}
      <section className="editorial-section border-b border-[#CDD5DB] bg-[#F8FAFC] transition-colors dark:border-[rgba(205,213,219,0.14)] dark:bg-[#071739]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="lg:col-span-6"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#A68868] dark:text-[#E3C39D]">
                INAUS Lab · Calama, Chile · Servicio Selectivo
              </p>
              <h1 className="mt-3 font-serif text-4xl font-medium leading-[1.08] text-[#071739] dark:text-[#F8FAFC] sm:text-5xl">
                Laboratorio de Microelectrónica y{' '}
                <span className="italic text-[#A68868] dark:text-[#E3C39D]">
                  Reparación de Gama Alta
                </span>
              </h1>
              <p className="editorial-copy mt-5 text-base text-[#4B6382] dark:text-[#CDD5DB]">
                No somos un servicio técnico genérico. Intervenimos equipos de alto valor a nivel
                componente mediante microsoldadura BGA/SMD, diagnóstico electrónico bajo microscopio
                y rescate seguro de datos.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <a
                  href={buildWhatsAppUrl(
                    'CL',
                    'Hola INAUS Lab, necesito agendar una evaluación técnica para mi equipo en Calama.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-copper-primary px-6"
                >
                  <MessageSquare className="h-4 w-4" />
                  Agendar revisión por WhatsApp
                </a>
                <a href="#equipos" className="btn-copper-outline px-5">
                  Ver equipos que reparamos
                </a>
              </div>
            </motion.div>

            {/* Fotografías Reales del Laboratorio */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08 }}
              className="grid gap-4 lg:col-span-6"
            >
              <div className="obsidian-card overflow-hidden rounded-2xl p-3">
                <img
                  src={assetUrl('img/hardware_sandbox.png')}
                  alt="Estación de microsoldadura y diagnóstico INAUS Lab"
                  className="h-64 w-full rounded-xl object-cover object-top"
                />
              </div>
              <div className="obsidian-card overflow-hidden rounded-2xl p-3">
                <img
                  loading="lazy"
                  src={assetUrl('img/tech_microchip.png')}
                  alt="Microelectrónica de precisión y circuitos integrados"
                  className="h-44 w-full rounded-xl object-cover"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* BANDA 2 (DEEP NAVY CONTRAST): ¿Qué equipo necesitas reparar? (Estilo Wiltech) */}
      <section
        id="equipos"
        className="editorial-section border-b border-[#E3C39D]/20 bg-[#071739] text-[#F8FAFC] dark:bg-[#051029]"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#E3C39D]">
                Atención Especializada por Equipo
              </p>
              <h2 className="mt-2 font-serif text-3xl font-medium text-[#F8FAFC] sm:text-4xl">
                ¿Qué equipo necesitas reparar?
              </h2>
            </div>
            <p className="max-w-md text-sm text-[#CDD5DB]">
              Selecciona la categoría de tu equipo para solicitar diagnóstico técnico directo.
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {EQUIPMENT_CATEGORIES.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.article
                  key={item.id}
                  onMouseMove={prefersReducedMotion ? undefined : handleSpotlightMove}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.05 }}
                  className="spotlight-card group flex flex-col justify-between rounded-2xl border border-[#CDD5DB]/18 bg-[#0C214D]/85 p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#E3C39D]/60"
                >
                  <div className="relative z-10">
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-mono text-xs font-semibold text-[#E3C39D]">
                        {item.code}
                      </span>
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#E3C39D]/25 bg-[#071739] text-[#E3C39D]">
                        <Icon className="h-5 w-5" />
                      </span>
                    </div>

                    <h3 className="mt-4 font-serif text-2xl font-medium text-[#F8FAFC]">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-xs font-semibold text-[#E3C39D]">{item.subtitle}</p>
                    <p className="mt-3 text-sm leading-relaxed text-[#CDD5DB]">
                      {item.description}
                    </p>
                  </div>

                  <div className="relative z-10 mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#CDD5DB]/15 pt-5">
                    <Link
                      to={`/contacto?area=lab&equipo=${item.equipoParam}&mensaje=${encodeURIComponent(
                        item.contactMsg
                      )}`}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-[#E3C39D] transition-colors hover:text-white"
                    >
                      Solicitar diagnóstico
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </Link>

                    <a
                      href={buildWhatsAppUrl('CL', item.whatsappText)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-[#CDD5DB] transition-colors hover:text-[#E3C39D]"
                    >
                      <MessageSquare className="h-3.5 w-3.5 text-emerald-400" />
                      WhatsApp Chile
                    </a>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* BANDA 3 (WHITE): Estándares del Laboratorio */}
      <section className="editorial-section border-b border-[#CDD5DB] bg-white transition-colors dark:border-[rgba(205,213,219,0.14)] dark:bg-[#071739]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#A68868] dark:text-[#E3C39D]">
              Estándares del Laboratorio
            </p>
            <h2 className="mt-2 font-serif text-3xl font-medium text-[#071739] dark:text-[#F8FAFC] sm:text-4xl">
              Confianza técnica respaldada por método
            </h2>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {LAB_STANDARDS.map((std, idx) => {
              const Icon = std.icon;
              return (
                <motion.article
                  key={std.code}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.35, delay: idx * 0.05 }}
                  className="obsidian-card rounded-2xl p-7 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#A68868] dark:hover:border-[#E3C39D]/50"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-semibold text-[#A68868] dark:text-[#E3C39D]">
                      {std.code}
                    </span>
                    <Icon className="h-5 w-5 text-[#A68868] dark:text-[#E3C39D]" />
                  </div>
                  <h3 className="mt-4 font-serif text-xl font-medium text-[#071739] dark:text-[#F8FAFC]">
                    {std.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#4B6382] dark:text-[#CDD5DB]">
                    {std.description}
                  </p>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* BANDA 4 (PAPER): Preguntas Frecuentes (Acordeón Interactivo) */}
      <section className="editorial-section border-b border-[#CDD5DB] bg-[#F8FAFC] transition-colors dark:border-[rgba(205,213,219,0.14)] dark:bg-[#071739]">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <div className="text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#A68868] dark:text-[#E3C39D]">
              Preguntas Frecuentes
            </p>
            <h2 className="mt-2 font-serif text-3xl font-medium text-[#071739] dark:text-[#F8FAFC] sm:text-4xl">
              Resolvemos sus dudas antes de ingresar su equipo
            </h2>
          </div>

          <div className="mt-10 space-y-3">
            {LAB_FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={faq.question} className="obsidian-card overflow-hidden rounded-xl">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left transition-colors hover:bg-[#F8FAFC] dark:hover:bg-[#112B63]/60"
                  >
                    <span className="font-serif text-lg font-medium text-[#071739] dark:text-[#F8FAFC]">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-[#A68868] transition-transform duration-200 dark:text-[#E3C39D] ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={prefersReducedMotion ? false : { height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={prefersReducedMotion ? undefined : { height: 0, opacity: 0 }}
                        transition={{ duration: 0.22, ease: 'easeOut' }}
                        className="overflow-hidden"
                      >
                        <div className="border-t border-[#CDD5DB]/70 px-6 py-4 text-sm leading-relaxed text-[#4B6382] dark:border-[rgba(205,213,219,0.12)] dark:text-[#CDD5DB]">
                          {faq.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* BANDA 5: Cierre Exclusivo del Lab (Sin menciones a Contabilidad/Auditoría) */}
      <section className="border-t border-[#CDD5DB] bg-[#071739] py-20 text-[#F8FAFC] dark:border-[rgba(205,213,219,0.16)] dark:bg-[#051029]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
            className="rounded-2xl border border-[#E3C39D]/30 bg-[#0C214D]/80 px-6 py-10 sm:px-10 sm:py-12"
          >
            <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
              <div className="max-w-xl">
                <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#E3C39D]">
                  <HardDrive className="h-4 w-4" />
                  INAUS Lab · Recepción Coordinada en Calama
                </p>
                <h2 className="mt-3 font-serif text-3xl font-medium leading-tight text-[#F8FAFC] sm:text-4xl">
                  Agende la evaluación técnica de su equipo
                </h2>
                <p className="editorial-copy mt-2.5 text-sm text-[#CDD5DB]">
                  Indíquenos el modelo y la falla principal para coordinar el diagnóstico con
                  criterio técnico y total transparencia.
                </p>
              </div>

              <div className="flex shrink-0 flex-wrap items-center gap-3.5">
                <Link
                  to="/contacto?area=lab&mensaje=Hola%20INAUS%20Lab%2C%20necesito%20agendar%20una%20evaluaci%C3%B3n%20t%C3%A9cnica%20para%20mi%20equipo."
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#E3C39D] px-6 py-2.5 font-sans text-sm font-semibold text-[#071739] shadow-md transition-colors duration-200 hover:bg-[#A68868] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E3C39D] focus-visible:ring-offset-2 focus-visible:ring-offset-[#071739]"
                >
                  Solicitar diagnóstico
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href={buildWhatsAppUrl(
                    'CL',
                    'Hola INAUS Lab, quiero agendar el diagnóstico técnico de un equipo en Calama.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-[#CDD5DB]/30 px-5 py-2.5 font-sans text-sm font-semibold text-[#F8FAFC] transition-colors duration-200 hover:border-[#E3C39D] hover:text-[#E3C39D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E3C39D] focus-visible:ring-offset-2 focus-visible:ring-offset-[#071739]"
                >
                  <MessageSquare className="h-4 w-4 text-emerald-400" />
                  WhatsApp Lab (+56 9 2624 4266)
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};
