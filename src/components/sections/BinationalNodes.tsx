import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MapPin, Users } from 'lucide-react';
import { assetUrl } from '../../utils/assets';

export const BinationalNodes: React.FC = () => {
  return (
    <section className="bg-[#F8FAFC] py-20 transition-colors dark:bg-[#071739]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="obsidian-card overflow-hidden rounded-2xl">
          <div className="grid lg:grid-cols-12">
            <div className="p-6 sm:p-10 lg:col-span-7">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#A68868] dark:text-[#E3C39D]">
                Dónde Operamos
              </p>
              <h2 className="mt-2 font-serif text-3xl font-medium text-[#071739] dark:text-[#F8FAFC]">
                Presencia directa en Chile y Bolivia, cerca de su operación
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#4B6382] dark:text-[#CDD5DB]">
                Trabajamos cara a cara con equipos en Calama, Antofagasta y La Paz, combinando
                atención presencial y acompañamiento remoto para que siempre cuente con alguien que
                entiende la normativa y la realidad de ambos países.
              </p>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-[#CDD5DB] bg-[#F8FAFC] p-4 dark:border-[rgba(205,213,219,0.14)] dark:bg-[#071739]">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#071739] dark:text-[#E3C39D]">
                    <MapPin className="h-4 w-4 text-[#A68868] dark:text-[#E3C39D]" />
                    Calama — Antofagasta, Chile
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-[#4B6382] dark:text-[#CDD5DB]">
                    Atención cercana a empresas y operación minera: gestión contable/SII/laboral,
                    ingeniería Cloud y laboratorio de electrónica forense.
                  </p>
                </div>

                <div className="rounded-xl border border-[#CDD5DB] bg-[#F8FAFC] p-4 dark:border-[rgba(205,213,219,0.14)] dark:bg-[#071739]">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#071739] dark:text-[#E3C39D]">
                    <MapPin className="h-4 w-4 text-[#A68868] dark:text-[#E3C39D]" />
                    La Paz, Bolivia
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-[#4B6382] dark:text-[#CDD5DB]">
                    Respaldo colegiado (CAUB/CAULP), auditoría externa bajo NIIF/NIA y acompañamiento
                    tributario directo ante el SIN.
                  </p>
                </div>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-4">
                <Link to="/nodos" className="btn-copper-primary py-2.5 text-xs">
                  Conocer nuestra presencia regional
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <span className="inline-flex items-center gap-2 text-xs text-[#4B6382] dark:text-[#A4B5C4]">
                  <Users className="h-4 w-4 text-[#A68868] dark:text-[#E3C39D]" />
                  Atención presencial y remota en ambos países
                </span>
              </div>
            </div>

            <div className="relative min-h-[280px] border-t border-[#CDD5DB] bg-[#F1F5F9] dark:border-[rgba(205,213,219,0.14)] dark:bg-[#071739] lg:col-span-5 lg:border-l lg:border-t-0">
              <img
                loading="lazy"
                src={assetUrl('img/tech_nodos.png')}
                alt="Presencia regional de INAUS en Chile y Bolivia"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
