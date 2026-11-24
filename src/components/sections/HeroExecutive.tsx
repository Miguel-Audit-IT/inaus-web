import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, ShieldCheck, Terminal, CheckCircle2 } from 'lucide-react';
import { FOUNDER_PROFILE } from '../../data/credentials';
import { assetUrl } from '../../utils/assets';

export const HeroExecutive: React.FC = () => {
  return (
    <section className="tech-grid-bg relative overflow-hidden border-b border-alabaster-border py-16 dark:border-[rgba(227,195,157,0.12)] lg:py-24">
      {/* Ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-96 w-96 rounded-full bg-copper-metallic/10 blur-3xl dark:bg-copper-metallic/15"
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Left Executive Copy */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7"
          >
            <div className="mb-6 flex flex-wrap items-center gap-2.5">
              <span className="copper-badge">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                BOLIVIA // LA PAZ • CHILE // CALAMA - ANTOFAGASTA
              </span>
              <span className="rounded-full border border-alabaster-border bg-white px-3 py-1 font-mono text-[11px] font-medium text-slate-600 dark:border-[rgba(227,195,157,0.14)] dark:bg-obsidian-surface dark:text-slate-400">
                v2.0 ENTERPRISE
              </span>
            </div>

            <h1 className="font-display text-4xl font-extrabold leading-[1.08] tracking-tight text-slate-900 dark:text-[#F5F5F7] sm:text-5xl lg:text-6xl">
              La Fe Pública codificada en{' '}
              <span className="copper-accent-text">arquitecturas inmutables.</span>
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-300 sm:text-lg">
              Firma binacional de consultoría estratégica liderada por{' '}
              <strong className="font-semibold text-slate-900 dark:text-white">
                {FOUNDER_PROFILE.fullName}
              </strong>{' '}
              (Contador Auditor Colegiado UNIFRANZ &amp; Ingeniero en Informática INACAP). Fusionamos
              auditoría financiera 4.0, ingeniería SaaS Multicloud, ciberseguridad ISO 27001 y
              electrónica forense para la industria minera y corporativa.
            </p>

            {/* Quick Authority Pills */}
            <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 font-mono text-xs text-slate-600 dark:text-slate-400">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-copper-deep dark:text-copper-light" />
                NIIF / NIA / IFRS / SII
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-copper-deep dark:text-copper-light" />
                Python · Django · PostgreSQL · AWS/Azure
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-copper-deep dark:text-copper-light" />
                ITGC · ISO 27001 · Ley N° 21.719
              </span>
            </div>

            {/* Dual CTA */}
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link to="/contacto" className="btn-copper-primary">
                Agendar Consultoría Ejecutiva
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a href="#diagnostico" className="btn-copper-outline">
                <Terminal className="h-4 w-4 text-copper-deep dark:text-copper-light" />
                Simulador de Diagnóstico
              </a>
            </div>
          </motion.div>

          {/* Right Executive Portrait Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.12 }}
            className="lg:col-span-5"
          >
            <div className="obsidian-card relative overflow-hidden rounded-2xl p-4 sm:p-5">
              <div className="relative overflow-hidden rounded-xl bg-slate-100 dark:bg-obsidian-elevated">
                <img
                  src={assetUrl('img/miguel_traje_corporativo.png')}
                  alt="Miguel Angel Jorge C. — Socio Director INAUS Technologies"
                  className="h-[420px] w-full object-cover object-top transition-transform duration-500 hover:scale-[1.02]"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#070709] via-[#070709]/80 to-transparent p-5 text-white">
                  <div className="flex items-center gap-2 font-mono text-[11px] text-copper-light">
                    <ShieldCheck className="h-3.5 w-3.5" />
                    SOCIO DIRECTOR · FE PÚBLICA ACTIVA
                  </div>
                  <p className="mt-1 font-display text-lg font-bold">{FOUNDER_PROFILE.fullName}</p>
                  <p className="text-xs text-slate-300">
                    Contador Auditor (CAUB/CAULP) · Ing. en Informática
                  </p>
                </div>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-3 font-mono text-[11px]">
                <div className="rounded-lg border border-alabaster-border bg-alabaster-bg px-3 py-2.5 dark:border-[rgba(227,195,157,0.12)] dark:bg-obsidian-bg">
                  <span className="block text-slate-500 dark:text-slate-400">TRAYECTORIA</span>
                  <span className="font-semibold text-slate-900 dark:text-[#F5F5F7]">
                    PwC · HLB · FANUC
                  </span>
                </div>
                <div className="rounded-lg border border-alabaster-border bg-alabaster-bg px-3 py-2.5 dark:border-[rgba(227,195,157,0.12)] dark:bg-obsidian-bg">
                  <span className="block text-slate-500 dark:text-slate-400">COBERTURA</span>
                  <span className="font-semibold text-copper-deep dark:text-copper-light">
                    100% Transaccional
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
