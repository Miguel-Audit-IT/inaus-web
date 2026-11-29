import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, FileCheck2, ShieldAlert, Scale } from 'lucide-react';
import { SeoHead } from '../components/common/SeoHead';
import { STRATEGIC_PILLARS } from '../data/pillars';
import { OFFICIAL_CREDENTIALS } from '../data/credentials';
import { assetUrl, buildWhatsAppUrl } from '../utils/assets';

export const Auditoria: React.FC = () => {
  const auditPillars = STRATEGIC_PILLARS.filter(
    (p) => p.category === 'Auditoria' || p.category === 'Ciberseguridad'
  );

  return (
    <div className="py-14">
      <SeoHead
        title="Auditoría y Controles TI — Diferenciador Transversal"
        description="Auditoría y controles TI (ITGC, ISO 27001, Ley N° 21.719) integrados con respaldo contable NIIF/NIA e IFRS/SII para operaciones en Chile y Bolivia."
        path="/auditoria"
        ogImage="img/tech_auditoria.png"
      />
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        {/* Header */}
        <div className="max-w-3xl">
          <span className="copper-badge">PILARES 01 · 02 · 05 // FE PÚBLICA &amp; COMPLIANCE</span>
          <h1 className="mt-4 font-display text-4xl font-extrabold text-slate-900 dark:text-[#F5F5F7] sm:text-5xl">
            Auditoría 4.0, Gestión IFRS/SII y{' '}
            <span className="copper-accent-text">Compliance Defensivo</span>
          </h1>
          <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-400">
            Integramos el rigor normativo internacional (NIIF/NIA en Bolivia e IFRS/SII/Laboral en
            Chile) con auditoría de Controles Generales de TI (ITGC), ISO/IEC 27001 y adecuación a
            la Ley N° 21.719.
          </p>
        </div>

        {/* Hero Visual */}
        <div className="obsidian-card mt-10 overflow-hidden rounded-2xl">
          <div className="grid items-center lg:grid-cols-12">
            <div className="lg:col-span-6">
              <img
                src={assetUrl('img/tech_auditoria.png')}
                alt="Auditoría 4.0 Forense y Validación Algorítmica"
                className="h-80 w-full object-cover lg:h-full"
              />
            </div>
            <div className="p-6 sm:p-10 lg:col-span-6">
              <span className="font-mono text-xs font-bold uppercase tracking-wider text-copper-deep dark:text-copper-light">
                VISIÓN DEL SOCIO DIRECTOR
              </span>
              <blockquote className="mt-3 font-display text-xl font-bold leading-snug text-slate-900 dark:text-[#F5F5F7]">
                &ldquo;La Inteligencia Artificial y el análisis SQL no reemplazan el criterio
                pericial; lo elevan a una cobertura transaccional del 100%.&rdquo;
              </blockquote>
              <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                Con experiencia previa como Auditor Interno Superior en HLB Bolivia (-20%
                observaciones) y Especialista Tributario en PwC (+80,000 registros auditados/mes),
                aplicamos pruebas sustantivas reproducibles directamente sobre la base de datos.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link to="/contacto" className="btn-copper-primary py-2.5 text-xs">
                  Solicitar Dictamen o Diagnóstico
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <a
                  href={buildWhatsAppUrl(
                    'BO',
                    'Hola INAUS, solicito información sobre Auditoría 4.0, Compliance NIIF/IFRS o ITGC.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-copper-outline py-2.5 text-xs"
                >
                  Coordinar por WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Three Audit/Compliance Pillars */}
        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {auditPillars.map((pillar, idx) => {
            const Icon = idx === 0 ? Scale : idx === 1 ? FileCheck2 : ShieldAlert;
            return (
              <div key={pillar.id} className="obsidian-card flex flex-col rounded-2xl p-6">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-bold text-copper-deep dark:text-copper-light">
                    PILAR {pillar.code} · {pillar.jurisdiction.toUpperCase()}
                  </span>
                  <Icon className="h-5 w-5 text-copper-deep dark:text-copper-light" />
                </div>
                <h2 className="mt-3 font-display text-xl font-bold text-slate-900 dark:text-[#F5F5F7]">
                  {pillar.title}
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {pillar.summary}
                </p>
                <ul className="mt-5 space-y-2 text-xs text-slate-700 dark:text-slate-300">
                  {pillar.deliverables.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-copper-deep dark:text-copper-light" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-auto flex flex-wrap gap-1.5 pt-5">
                  {pillar.standards.map((std) => (
                    <span
                      key={std}
                      className="rounded border border-alabaster-border bg-alabaster-bg px-2 py-0.5 font-mono text-[10px] text-slate-700 dark:border-[rgba(227,195,157,0.16)] dark:bg-obsidian-bg dark:text-copper-light"
                    >
                      {std}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Credentials Strip */}
        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {OFFICIAL_CREDENTIALS.map((cred) => (
            <div key={cred.id} className="obsidian-card flex items-center gap-5 rounded-2xl p-5">
              <img
                loading="lazy"
                src={assetUrl(cred.image)}
                alt={cred.title}
                className="h-24 w-28 shrink-0 rounded-xl object-cover"
              />
              <div>
                <span className="font-mono text-[11px] font-bold text-emerald-600 dark:text-emerald-400">
                  ● {cred.status}
                </span>
                <h3 className="mt-1 font-display text-base font-bold text-slate-900 dark:text-[#F5F5F7]">
                  {cred.title}
                </h3>
                <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">{cred.issuer}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
