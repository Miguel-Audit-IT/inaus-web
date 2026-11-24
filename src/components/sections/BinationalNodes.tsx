import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MapPin, Plane } from 'lucide-react';
import { assetUrl } from '../../utils/assets';

export const BinationalNodes: React.FC = () => {
  return (
    <section className="py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="obsidian-card overflow-hidden rounded-2xl">
          <div className="grid lg:grid-cols-12">
            <div className="p-6 sm:p-10 lg:col-span-7">
              <span className="font-mono text-xs font-semibold uppercase tracking-widest text-copper-deep dark:text-copper-light">
                // CORREDOR BINACIONAL BOLIVIA – CHILE
              </span>
              <h2 className="mt-2 font-display text-3xl font-extrabold text-slate-900 dark:text-[#F5F5F7]">
                Presencia estratégica e intervención táctica in situ
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                Conectamos la gobernanza financiera y Fe Pública desde La Paz con el hub industrial,
                minero y de ingeniería en Calama y Antofagasta, con capacidad de despliegue en
                terreno donde la criticidad operativa lo exija.
              </p>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-alabaster-border bg-alabaster-bg p-4 dark:border-[rgba(227,195,157,0.14)] dark:bg-obsidian-bg">
                  <div className="flex items-center gap-2 font-mono text-xs font-bold text-copper-deep dark:text-copper-light">
                    <MapPin className="h-4 w-4" />
                    LA PAZ, BOLIVIA
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                    Sede de Gobernanza Financiera: Auditoría Colegiada CAUB/CAULP, NIIF/NIA y
                    defensa fiscal ante el SIN.
                  </p>
                </div>

                <div className="rounded-xl border border-alabaster-border bg-alabaster-bg p-4 dark:border-[rgba(227,195,157,0.14)] dark:bg-obsidian-bg">
                  <div className="flex items-center gap-2 font-mono text-xs font-bold text-copper-deep dark:text-copper-light">
                    <MapPin className="h-4 w-4" />
                    CALAMA — ANTOFAGASTA, CHILE
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                    Hub Tecnológico &amp; Minero: Gestión IFRS/SII/Laboral, Ingeniería SaaS
                    Multicloud y Hardware Sandbox Lab.
                  </p>
                </div>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-4">
                <Link to="/nodos" className="btn-copper-primary py-2.5 text-xs">
                  Ver Detalle de Nodos
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <span className="inline-flex items-center gap-2 font-mono text-xs text-slate-500 dark:text-slate-400">
                  <Plane className="h-4 w-4 text-copper-deep dark:text-copper-light" />
                  Despliegue en faenas y corporaciones
                </span>
              </div>
            </div>

            <div className="relative min-h-[280px] bg-slate-950 lg:col-span-5">
              <img
                loading="lazy"
                src={assetUrl('img/tech_nodos.png')}
                alt="Red Binacional de Nodos Operativos INAUS"
                className="h-full w-full object-cover opacity-85"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#070709]/80 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 rounded-xl border border-copper-light/25 bg-[#070709]/85 p-3 font-mono text-[11px] text-copper-light backdrop-blur">
                NODE_SYNC: LA_PAZ &lt;==&gt; CALAMA_ANTOFAGASTA [ONLINE]
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
