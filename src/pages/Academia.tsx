import React from 'react';
import { ArrowUpRight, GraduationCap, CheckCircle2, MessageSquare } from 'lucide-react';
import { SeoHead } from '../components/common/SeoHead';
import { STRATEGIC_PILLARS } from '../data/pillars';
import { academyUrl, assetUrl, buildWhatsAppUrl } from '../utils/assets';

export const Academia: React.FC = () => {
  return (
    <div className="py-14">
      <SeoHead
        title="INAUS Academy — Formación Técnica y Aplicada"
        description="Programas prácticos y bootcamps aplicados en auditoría moderna, Python/Django, PostgreSQL, ciberseguridad ISO 27001 y electrónica para Chile y Bolivia."
        path="/academia"
        ogImage="img/academy_boletin.png"
      />
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        {/* Header */}
        <div className="mx-auto max-w-3xl text-center">
          <span className="copper-badge">
            <GraduationCap className="h-3.5 w-3.5" />
            ADMISIÓN 2026 // 6 MÓDULOS DE ESPECIALIZACIÓN
          </span>
          <h1 className="mt-4 font-display text-4xl font-extrabold text-slate-900 dark:text-[#F5F5F7] sm:text-5xl">
            INAUS <span className="copper-accent-text">Academy</span>
          </h1>
          <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-400">
            Educación ejecutiva y técnica de alto rigor. Formamos especialistas capaces de unir el
            cumplimiento normativo financiero (NIIF/NIA/IFRS/SII) con Python, PostgreSQL,
            ciberseguridad ISO 27001 y electrónica forense.
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <a
              href={academyUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-copper-primary px-6 py-3 text-sm"
            >
              Ingresar a INAUS Academy
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>

        {/* Academy Bulletins Showcase */}
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <div className="obsidian-card overflow-hidden rounded-2xl p-3">
            <img
              src={assetUrl('img/academy_boletin.png')}
              alt="Boletín Ejecutivo INAUS Academy — Programa Técnico"
              className="h-64 w-full rounded-xl object-cover"
            />
          </div>
          <div className="obsidian-card overflow-hidden rounded-2xl p-3">
            <img
              loading="lazy"
              src={assetUrl('img/academy_boletin2.png')}
              alt="Boletín Ejecutivo INAUS Academy — Laboratorios Aplicados"
              className="h-64 w-full rounded-xl object-cover"
            />
          </div>
        </div>

        {/* 6 Strategic Modules Grid */}
        <div className="mt-14">
          <div className="mb-8 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <span className="font-mono text-xs font-semibold uppercase tracking-widest text-copper-deep dark:text-copper-light">
                // MALLA CURRICULAR COMPLETA
              </span>
              <h2 className="mt-1 font-display text-3xl font-bold text-slate-900 dark:text-[#F5F5F7]">
                Los 6 Programas Oficiales
              </h2>
            </div>
            <span className="font-mono text-xs text-slate-500">
              Cupos limitados por cohorte • Entrevista de admisión
            </span>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {STRATEGIC_PILLARS.map((mod) => (
              <article
                key={mod.id}
                className="obsidian-card flex flex-col justify-between rounded-2xl p-6"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded bg-copper-deep/10 px-2.5 py-1 font-mono text-xs font-bold text-copper-deep dark:bg-copper-metallic/20 dark:text-copper-light">
                      MÓDULO {mod.code}
                    </span>
                    <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                      {mod.academyFormat}
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-lg font-bold leading-snug text-slate-900 dark:text-[#F5F5F7]">
                    {mod.title}
                  </h3>
                  <p className="mt-2 font-mono text-[11px] text-copper-deep dark:text-copper-light">
                    {mod.academyDuration} · {mod.jurisdiction}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {mod.summary}
                  </p>

                  <div className="mt-4 rounded-xl border border-alabaster-border bg-alabaster-bg p-3 dark:border-[rgba(227,195,157,0.1)] dark:bg-obsidian-bg">
                    <span className="block font-mono text-[10px] font-bold uppercase text-slate-500">
                      DIRIGIDO A
                    </span>
                    <span className="mt-0.5 block text-xs font-medium text-slate-800 dark:text-slate-200">
                      {mod.academyAudience}
                    </span>
                  </div>

                  <ul className="mt-4 space-y-1.5 text-xs text-slate-700 dark:text-slate-300">
                    {mod.deliverables.map((d) => (
                      <li key={d} className="flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-copper-deep dark:text-copper-light" />
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 border-t border-alabaster-border pt-4 dark:border-[rgba(227,195,157,0.12)]">
                  <a
                    href={buildWhatsAppUrl(
                      mod.whatsappNode,
                      `Hola INAUS Academy, solicito entrevista de admisión para el Módulo ${mod.code}: ${mod.title}.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-copper-primary w-full py-2.5 text-xs"
                  >
                    <MessageSquare className="h-3.5 w-3.5" />
                    Postular al Módulo {mod.code}
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
