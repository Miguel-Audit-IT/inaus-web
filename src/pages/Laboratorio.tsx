import React from 'react';
import { Link } from 'react-router-dom';
import { Cpu, ShieldCheck, Wrench, ArrowRight, MessageSquare } from 'lucide-react';
import { SeoHead } from '../components/common/SeoHead';
import { assetUrl, buildWhatsAppUrl } from '../utils/assets';

export const Laboratorio: React.FC = () => {
  return (
    <div className="py-14">
      <SeoHead
        title="INAUS Lab — Diagnóstico y Electrónica Selectiva"
        description="Laboratorio técnico en Calama especializado en diagnóstico electrónico, microsoldadura BGA/SMD y recuperación selectiva de hardware y datos críticos."
        path="/laboratorio"
        ogImage="img/hardware_sandbox.png"
      />
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="max-w-3xl">
          <span className="copper-badge">PILAR 06 // HARDWARE SANDBOX LAB — CALAMA, CHILE</span>
          <h1 className="mt-4 font-display text-4xl font-extrabold text-slate-900 dark:text-[#F5F5F7] sm:text-5xl">
            Microsoldadura Avanzada &amp;{' '}
            <span className="copper-accent-text">Electrónica Forense</span>
          </h1>
          <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-400">
            Laboratorio especializado en intervención electrónica a nivel componente, BGA Rework y
            recuperación pericial de datos para equipamiento corporativo e industrial en escenarios
            de falla crítica.
          </p>
        </div>

        <div className="mt-10 grid items-center gap-8 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-6">
            <div className="obsidian-card rounded-2xl p-6 sm:p-8">
              <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-[#F5F5F7]">
                Rescate de activos y evidencia digital en hardware dañado
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                Cuando una placa base, servidor compacto o controlador industrial sufre picos de
                tensión, corrosión o daños físicos en faena, operamos bajo protocolo anti-estático
                ESD y microscopía electrónica para restablecer líneas de energía, reemplazar ICs y
                extraer información crítica de memorias NAND Flash.
              </p>

              <div className="mt-6 grid gap-4 sm:grid-cols-3">
                {[
                  { icon: Cpu, title: 'BGA / SMD Rework', text: 'Precisión nanométrica Sugon.' },
                  { icon: ShieldCheck, title: 'Cadena de Custodia', text: 'Confidencialidad B2B.' },
                  { icon: Wrench, title: 'NAND Forensics', text: 'Extracción pericial.' },
                ].map((card) => (
                  <div
                    key={card.title}
                    className="rounded-xl border border-alabaster-border bg-alabaster-bg p-3.5 dark:border-[rgba(227,195,157,0.12)] dark:bg-obsidian-bg"
                  >
                    <card.icon className="h-5 w-5 text-copper-deep dark:text-copper-light" />
                    <h3 className="mt-2 font-display text-xs font-bold text-slate-900 dark:text-[#F5F5F7]">
                      {card.title}
                    </h3>
                    <p className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">
                      {card.text}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href={buildWhatsAppUrl(
                    'CL',
                    'Hola INAUS Hardware Sandbox, requiero evaluación técnica corporativa de microsoldadura o recuperación forense de datos.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-copper-primary py-2.5 text-xs"
                >
                  <MessageSquare className="h-3.5 w-3.5" />
                  Solicitar Evaluación B2B
                </a>
                <Link to="/contacto" className="btn-copper-outline py-2.5 text-xs">
                  Abrir Ticket Técnico
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>

          <div className="grid gap-4 lg:col-span-6">
            <div className="obsidian-card overflow-hidden rounded-2xl p-3">
              <img
                src={assetUrl('img/hardware_sandbox.png')}
                alt="Estación Hardware Sandbox INAUS"
                className="h-64 w-full rounded-xl object-cover"
              />
            </div>
            <div className="obsidian-card overflow-hidden rounded-2xl p-3">
              <img
                loading="lazy"
                src={assetUrl('img/tech_microchip.png')}
                alt="Microelectrónica de precisión y circuitos integrados"
                className="h-56 w-full rounded-xl object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
