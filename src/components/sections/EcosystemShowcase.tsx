import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, GraduationCap, Layers } from 'lucide-react';
import { academyUrl, assetUrl, SITE_LINKS } from '../../utils/assets';

export const EcosystemShowcase: React.FC = () => {
  return (
    <section className="border-b border-alabaster-border bg-white/60 py-20 dark:border-[rgba(227,195,157,0.12)] dark:bg-obsidian-surface/40">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mb-10 max-w-3xl">
          <span className="font-mono text-xs font-semibold uppercase tracking-widest text-copper-deep dark:text-copper-light">
            // ECOSISTEMA PROPIO INAUS
          </span>
          <h2 className="mt-2 font-display text-3xl font-extrabold text-slate-900 dark:text-[#F5F5F7] sm:text-4xl">
            Tecnología propietaria y educación ejecutiva de alto nivel
          </h2>
        </div>

        <div className="grid gap-8 lg:grid-cols-2">
          {/* DigitalConta SaaS */}
          <div className="obsidian-card flex flex-col justify-between overflow-hidden rounded-2xl p-6 sm:p-8">
            <div>
              <div className="mb-4 flex items-center justify-between gap-2">
                <span className="copper-badge">
                  <Layers className="h-3.5 w-3.5" />
                  PRODUCTO SAAS PROPIO
                </span>
                <span className="font-mono text-[11px] text-slate-500">
                  Python · Django · WhatsApp API
                </span>
              </div>

              <h3 className="font-display text-2xl font-bold text-slate-900 dark:text-[#F5F5F7]">
                DigitalConta SaaS
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                Plataforma SaaS desarrollada in-house con <strong>Python / Django</strong>,{' '}
                <strong>PostgreSQL</strong> y <strong>WhatsApp Business API</strong> para automatizar
                recepción de comprobantes, alertas tributarias y conciliación contable continua en
                tiempo real.
              </p>

              <div className="mt-6 overflow-hidden rounded-xl border border-alabaster-border dark:border-[rgba(227,195,157,0.14)]">
                <img
                  loading="lazy"
                  src={assetUrl('img/boton_multicloud.png')}
                  alt="DigitalConta SaaS Multicloud Architecture"
                  className="h-48 w-full object-cover"
                />
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link to="/ingenieria-cloud" className="btn-copper-primary py-2.5 text-xs">
                Ver Arquitectura SaaS
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
              <a
                href={SITE_LINKS.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-copper-outline py-2.5 text-xs"
              >
                Repositorios en GitHub
              </a>
            </div>
          </div>

          {/* INAUS Academy */}
          <div className="obsidian-card flex flex-col justify-between overflow-hidden rounded-2xl p-6 sm:p-8">
            <div>
              <div className="mb-4 flex items-center justify-between gap-2">
                <span className="copper-badge">
                  <GraduationCap className="h-3.5 w-3.5" />
                  EDUCACIÓN EJECUTIVA
                </span>
                <span className="font-mono text-[11px] text-slate-500">6 Especialidades 2026</span>
              </div>

              <h3 className="font-display text-2xl font-bold text-slate-900 dark:text-[#F5F5F7]">
                INAUS Academy &amp; Boletines Técnicos
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                Programas intensivos basados en casos reales de minería, auditoría NIIF/IFRS,
                despliegue Multicloud, PostgreSQL Tuning, ISO 27001 y microsoldadura forense.
              </p>

              <div className="mt-6 grid grid-cols-2 gap-3">
                <div className="overflow-hidden rounded-xl border border-alabaster-border dark:border-[rgba(227,195,157,0.14)]">
                  <img
                    loading="lazy"
                    src={assetUrl('img/academy_boletin.png')}
                    alt="Boletín Técnico INAUS Academy Edición 1"
                    className="h-48 w-full object-cover"
                  />
                </div>
                <div className="overflow-hidden rounded-xl border border-alabaster-border dark:border-[rgba(227,195,157,0.14)]">
                  <img
                    loading="lazy"
                    src={assetUrl('img/academy_boletin2.png')}
                    alt="Boletín Técnico INAUS Academy Edición 2"
                    className="h-48 w-full object-cover"
                  />
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link to="/academia" className="btn-copper-primary py-2.5 text-xs">
                Explorar los 6 Módulos
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
              <a
                href={academyUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-copper-outline py-2.5 text-xs"
              >
                Ir a la Plataforma
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <Link to="/perspectivas" className="btn-copper-outline py-2.5 text-xs">
                Leer Research &amp; Informes
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
