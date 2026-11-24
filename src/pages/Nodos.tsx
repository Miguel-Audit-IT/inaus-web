import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, MapPin, MessageSquare, Plane } from 'lucide-react';
import { assetUrl, buildWhatsAppUrl } from '../utils/assets';

export const Nodos: React.FC = () => {
  return (
    <div className="py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="max-w-3xl">
          <span className="copper-badge">CORREDOR BINACIONAL // BOLIVIA – CHILE</span>
          <h1 className="mt-4 font-display text-4xl font-extrabold text-slate-900 dark:text-[#F5F5F7] sm:text-5xl">
            Nodos Operativos <span className="copper-accent-text">La Paz &amp; Calama</span>
          </h1>
          <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-400">
            Enlazamos la matriz financiera y legal colegiada en Bolivia con el hub tecnológico,
            tributario e industrial minero del norte de Chile.
          </p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {/* Bolivia Node */}
          <div className="obsidian-card flex flex-col justify-between rounded-2xl p-6 sm:p-8">
            <div>
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-bold text-copper-deep dark:text-copper-light">
                  NODO BO // GOBERNANZA FINANCIERA
                </span>
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-emerald-600 dark:text-emerald-400">
                  <span className="h-2 w-2 rounded-full bg-emerald-500" />
                  ACTIVO
                </span>
              </div>
              <h2 className="mt-3 flex items-center gap-2 font-display text-2xl font-bold text-slate-900 dark:text-[#F5F5F7]">
                <MapPin className="h-5 w-5 text-copper-deep dark:text-copper-light" />
                La Paz, Bolivia
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                Epicentro de nuestra práctica de Fe Pública, auditoría colegiada y estructuración
                fiscal corporativa.
              </p>
              <ul className="mt-5 space-y-2.5 text-sm text-slate-700 dark:text-slate-300">
                {[
                  'Auditoría Externa bajo NIIF y NIA con Matrícula CAUB / CAULP vigente.',
                  'Estrategia y defensa tributaria ante el Servicio de Impuestos Nacionales (SIN).',
                  'Auditoría Forense y validación algorítmica de estados financieros.',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-copper-deep dark:text-copper-light" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-7 border-t border-alabaster-border pt-5 dark:border-[rgba(227,195,157,0.12)]">
              <a
                href={buildWhatsAppUrl(
                  'BO',
                  'Hola INAUS Nodo Bolivia, solicito coordinación para servicios de auditoría o consultoría en La Paz.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-copper-outline w-full py-2.5 text-xs"
              >
                <MessageSquare className="h-3.5 w-3.5 text-emerald-500" />
                WhatsApp Nodo Bolivia (+591 6707 6448)
              </a>
            </div>
          </div>

          {/* Chile Node */}
          <div className="obsidian-card flex flex-col justify-between rounded-2xl p-6 sm:p-8">
            <div>
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-bold text-copper-deep dark:text-copper-light">
                  NODO CL // HUB INDUSTRIAL &amp; TECH
                </span>
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-emerald-600 dark:text-emerald-400">
                  <span className="h-2 w-2 rounded-full bg-emerald-500" />
                  ACTIVO
                </span>
              </div>
              <h2 className="mt-3 flex items-center gap-2 font-display text-2xl font-bold text-slate-900 dark:text-[#F5F5F7]">
                <MapPin className="h-5 w-5 text-copper-deep dark:text-copper-light" />
                Calama — Antofagasta, Chile
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                Centro neurálgico para gestión contable-tributaria SII, ingeniería SaaS Multicloud y
                laboratorio de electrónica forense en la capital minera.
              </p>
              <ul className="mt-5 space-y-2.5 text-sm text-slate-700 dark:text-slate-300">
                {[
                  'Gestión Contable, Tributaria y Laboral bajo IFRS, SII y Código del Trabajo.',
                  'Ingeniería Backend SaaS (Python/Django), PostgreSQL Tuning y AWS/Azure.',
                  'Ciberseguridad ISO 27001 / Ley N° 21.719 y Hardware Sandbox Lab.',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-copper-deep dark:text-copper-light" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-7 border-t border-alabaster-border pt-5 dark:border-[rgba(227,195,157,0.12)]">
              <a
                href={buildWhatsAppUrl(
                  'CL',
                  'Hola INAUS Nodo Chile, solicito coordinación para servicios en Calama / Antofagasta.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-copper-primary w-full py-2.5 text-xs"
              >
                <MessageSquare className="h-3.5 w-3.5" />
                WhatsApp Nodo Chile (+56 9 2624 4266)
              </a>
            </div>
          </div>
        </div>

        {/* Tactical Deployment */}
        <div className="obsidian-card mt-10 overflow-hidden rounded-2xl">
          <div className="grid items-center lg:grid-cols-12">
            <div className="p-6 sm:p-10 lg:col-span-7">
              <span className="copper-badge">
                <Plane className="h-3.5 w-3.5" />
                INTERVENCIÓN TÁCTICA IN SITU
              </span>
              <h2 className="mt-4 font-display text-2xl font-bold text-slate-900 dark:text-[#F5F5F7] sm:text-3xl">
                Despliegue directo donde la criticidad lo requiera
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                Operamos con flexibilidad logística para desplegar auditorías en terreno, diagnósticos
                de bases de datos o intervenciones de hardware crítico directamente en faenas
                mineras y oficinas corporativas en toda la región andina.
              </p>
              <Link to="/contacto" className="btn-copper-primary mt-6 py-2.5 text-xs">
                Solicitar Despliegue In Situ
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
            <div className="lg:col-span-5">
              <img
                loading="lazy"
                src={assetUrl('img/tech_nodos.png')}
                alt="Mapa de Red de Nodos Binacionales"
                className="h-72 w-full object-cover lg:h-full"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
