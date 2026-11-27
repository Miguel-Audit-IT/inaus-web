import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Compass, Cpu, MessageSquare, ShieldCheck } from 'lucide-react';
import {
  CRITICAL_AREA_LABELS,
  CriticalAreaOption,
  evaluateDiagnostic,
  JURISDICTION_LABELS,
  JurisdictionOption,
} from '../../data/diagnostic';
import { buildWhatsAppUrl } from '../../utils/assets';

export const InteractiveDiagnostic: React.FC = () => {
  const [jurisdiction, setJurisdiction] = useState<JurisdictionOption>('binacional');
  const [area, setArea] = useState<CriticalAreaOption>('auditoria-tributaria');
  const prefersReducedMotion = useReducedMotion();
  const navigate = useNavigate();

  const result = useMemo(() => evaluateDiagnostic(jurisdiction, area), [jurisdiction, area]);

  const handleTransferToContact = () => {
    const params = new URLSearchParams({
      jurisdiccion: JURISDICTION_LABELS[jurisdiction],
      area: CRITICAL_AREA_LABELS[area],
      mensaje: result.prefillMessage,
    });
    navigate(`/contacto?${params.toString()}`);
  };

  return (
    <section
      id="diagnostico"
      className="border-b border-[#CDD5DB] bg-white py-20 transition-colors dark:border-[rgba(205,213,219,0.14)] dark:bg-[#071739]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mb-10 max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#A68868] dark:text-[#E3C39D]">
            Configurador de Arquitectura B2B
          </p>
          <h2 className="mt-2 font-serif text-3xl font-medium text-[#071739] dark:text-[#F8FAFC] sm:text-4xl">
            Calcula tu hoja de ruta normativa y stack técnico en tiempo real
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#4B6382] dark:text-[#CDD5DB]">
            Selecciona tu jurisdicción operativa y el frente crítico de tu organización para
            generar una recomendación ejecutable lista para transferir a nuestro equipo.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Controles con indicador fluido layoutId */}
          <div className="obsidian-card space-y-6 rounded-2xl p-6 lg:col-span-5">
            <div>
              <span className="mb-3 block text-xs font-semibold uppercase tracking-wider text-[#071739] dark:text-[#E3C39D]">
                1. Jurisdicción Operativa
              </span>
              <div className="grid gap-2.5">
                {(Object.keys(JURISDICTION_LABELS) as JurisdictionOption[]).map((key) => {
                  const active = jurisdiction === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setJurisdiction(key)}
                      className={`relative overflow-hidden rounded-xl border px-4 py-3 text-left text-sm font-medium transition-colors ${
                        active
                          ? 'border-[#071739] text-white dark:border-[#E3C39D] dark:text-[#071739]'
                          : 'border-[#CDD5DB] bg-[#F8FAFC] text-[#071739] hover:border-[#A68868] dark:border-[rgba(205,213,219,0.16)] dark:bg-[#071739] dark:text-[#CDD5DB] dark:hover:border-[#E3C39D]/50'
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId={prefersReducedMotion ? undefined : 'jurisdiction-active-bg'}
                          transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                          className="absolute inset-0 bg-[#071739] dark:bg-[#E3C39D]"
                        />
                      )}
                      <span className="relative z-10">{JURISDICTION_LABELS[key]}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <span className="mb-3 block text-xs font-semibold uppercase tracking-wider text-[#071739] dark:text-[#E3C39D]">
                2. Área Crítica Prioritaria
              </span>
              <div className="grid gap-2.5">
                {(Object.keys(CRITICAL_AREA_LABELS) as CriticalAreaOption[]).map((key) => {
                  const active = area === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setArea(key)}
                      className={`relative overflow-hidden rounded-xl border px-4 py-3 text-left text-xs font-medium leading-snug transition-colors sm:text-sm ${
                        active
                          ? 'border-[#071739] text-white dark:border-[#E3C39D] dark:text-[#071739]'
                          : 'border-[#CDD5DB] bg-[#F8FAFC] text-[#071739] hover:border-[#A68868] dark:border-[rgba(205,213,219,0.16)] dark:bg-[#071739] dark:text-[#CDD5DB] dark:hover:border-[#E3C39D]/50'
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId={prefersReducedMotion ? undefined : 'area-active-bg'}
                          transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                          className="absolute inset-0 bg-[#071739] dark:bg-[#E3C39D]"
                        />
                      )}
                      <span className="relative z-10">{CRITICAL_AREA_LABELS[key]}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Panel de Resultados con AnimatePresence mode="wait" */}
          <div className="obsidian-card flex flex-col justify-between rounded-2xl p-6 sm:p-8 lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={`${jurisdiction}-${area}`}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: 0.22, ease: 'easeOut' }}
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#CDD5DB] pb-4 dark:border-[rgba(205,213,219,0.14)]">
                  <span className="copper-badge">
                    <Compass className="h-3.5 w-3.5 text-[#A68868] dark:text-[#E3C39D]" />
                    <span className="font-mono">Pilar #{result.primaryPillarCode}</span>
                  </span>
                  <span className="text-xs font-medium text-[#4B6382] dark:text-[#A4B5C4]">
                    Horizonte: {result.estimatedTimeline}
                  </span>
                </div>

                <h3 className="mt-5 font-serif text-2xl font-medium text-[#071739] dark:text-[#F8FAFC]">
                  {result.headline}
                </h3>

                <div className="mt-6">
                  <h4 className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#071739] dark:text-[#E3C39D]">
                    <ShieldCheck className="h-4 w-4 text-[#A68868] dark:text-[#E3C39D]" />
                    Hoja de Ruta Normativa &amp; Entregables
                  </h4>
                  <ol className="space-y-2.5 text-sm text-[#071739] dark:text-[#CDD5DB]">
                    {result.normativeRoadmap.map((step, i) => (
                      <li key={step} className="flex items-start gap-3">
                        <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#071739]/10 font-mono text-xs font-semibold text-[#071739] dark:bg-[#E3C39D]/20 dark:text-[#E3C39D]">
                          {i + 1}
                        </span>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ol>
                </div>

                <div className="mt-6">
                  <h4 className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#071739] dark:text-[#E3C39D]">
                    <Cpu className="h-4 w-4 text-[#A68868] dark:text-[#E3C39D]" />
                    Stack Técnico &amp; Frameworks Recomendados
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {result.recommendedStack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-[#CDD5DB] bg-[#F8FAFC] px-3 py-1.5 font-mono text-xs font-medium text-[#071739] dark:border-[rgba(205,213,219,0.18)] dark:bg-[#071739] dark:text-[#E3C39D]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="mt-8 flex flex-wrap gap-3 border-t border-[#CDD5DB] pt-6 dark:border-[rgba(205,213,219,0.14)]">
              <button
                type="button"
                onClick={handleTransferToContact}
                className="btn-copper-primary flex-1 sm:flex-none"
              >
                Pre-llenar Solicitud en Contacto
                <ArrowRight className="h-4 w-4" />
              </button>
              <a
                href={buildWhatsAppUrl('CL', result.prefillMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-copper-outline flex-1 sm:flex-none"
              >
                <MessageSquare className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                WhatsApp (+56 9 2624 4266)
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
