import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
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
      className="border-b border-alabaster-border bg-white/60 py-20 dark:border-[rgba(227,195,157,0.12)] dark:bg-obsidian-surface/40"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mb-10 max-w-3xl">
          <span className="font-mono text-xs font-semibold uppercase tracking-widest text-copper-deep dark:text-copper-light">
            // SIMULADOR INTERACTIVO DE DIAGNÓSTICO
          </span>
          <h2 className="mt-2 font-display text-3xl font-extrabold text-slate-900 dark:text-[#F5F5F7] sm:text-4xl">
            Calcula tu hoja de ruta normativa y stack técnico
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            Selecciona tu jurisdicción operativa y el frente crítico de tu organización para
            generar una recomendación inmediata lista para transferir a nuestro equipo.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Controls */}
          <div className="obsidian-card space-y-6 rounded-2xl p-6 lg:col-span-5">
            <div>
              <label className="mb-3 block font-mono text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-copper-light">
                1. Jurisdicción Operativa
              </label>
              <div className="grid gap-2.5">
                {(Object.keys(JURISDICTION_LABELS) as JurisdictionOption[]).map((key) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setJurisdiction(key)}
                    className={`rounded-xl border px-4 py-3 text-left text-sm font-semibold transition-all ${
                      jurisdiction === key
                        ? 'border-copper-deep bg-copper-deep/10 text-copper-deep dark:border-copper-light dark:bg-copper-metallic/15 dark:text-copper-light'
                        : 'border-alabaster-border bg-alabaster-bg text-slate-700 hover:border-slate-400 dark:border-[rgba(227,195,157,0.12)] dark:bg-obsidian-bg dark:text-slate-300'
                    }`}
                  >
                    {JURISDICTION_LABELS[key]}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="mb-3 block font-mono text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-copper-light">
                2. Área Crítica Prioritaria
              </label>
              <div className="grid gap-2.5">
                {(Object.keys(CRITICAL_AREA_LABELS) as CriticalAreaOption[]).map((key) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setArea(key)}
                    className={`rounded-xl border px-4 py-3 text-left text-xs font-semibold leading-snug transition-all sm:text-sm ${
                      area === key
                        ? 'border-copper-deep bg-copper-deep/10 text-copper-deep dark:border-copper-light dark:bg-copper-metallic/15 dark:text-copper-light'
                        : 'border-alabaster-border bg-alabaster-bg text-slate-700 hover:border-slate-400 dark:border-[rgba(227,195,157,0.12)] dark:bg-obsidian-bg dark:text-slate-300'
                    }`}
                  >
                    {CRITICAL_AREA_LABELS[key]}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Output Recommendation */}
          <div className="obsidian-card flex flex-col justify-between rounded-2xl p-6 sm:p-8 lg:col-span-7">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-alabaster-border pb-4 dark:border-[rgba(227,195,157,0.12)]">
                <span className="copper-badge">
                  <Compass className="h-3.5 w-3.5" />
                  PILAR RECOMENDADO #{result.primaryPillarCode}
                </span>
                <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                  HORIZONTE: {result.estimatedTimeline}
                </span>
              </div>

              <h3 className="mt-5 font-display text-2xl font-bold text-slate-900 dark:text-[#F5F5F7]">
                {result.headline}
              </h3>

              <div className="mt-6">
                <h4 className="mb-3 flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-copper-light">
                  <ShieldCheck className="h-4 w-4 text-copper-deep dark:text-copper-light" />
                  Hoja de Ruta Normativa &amp; Ejecutiva
                </h4>
                <ol className="space-y-2.5 text-sm text-slate-700 dark:text-slate-300">
                  {result.normativeRoadmap.map((step, i) => (
                    <li key={step} className="flex items-start gap-3">
                      <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-copper-deep/15 font-mono text-[11px] font-bold text-copper-deep dark:bg-copper-metallic/20 dark:text-copper-light">
                        {i + 1}
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="mt-6">
                <h4 className="mb-3 flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-copper-light">
                  <Cpu className="h-4 w-4 text-copper-deep dark:text-copper-light" />
                  Stack Técnico &amp; Frameworks Recomendados
                </h4>
                <div className="flex flex-wrap gap-2">
                  {result.recommendedStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-alabaster-border bg-alabaster-bg px-3 py-1.5 font-mono text-xs font-medium text-slate-800 dark:border-[rgba(227,195,157,0.18)] dark:bg-obsidian-bg dark:text-copper-light"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-3 border-t border-alabaster-border pt-6 dark:border-[rgba(227,195,157,0.12)]">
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
                <MessageSquare className="h-4 w-4 text-emerald-500" />
                Enviar por WhatsApp (+56 9 2624 4266)
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
