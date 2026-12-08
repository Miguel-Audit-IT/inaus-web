import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MapPin, Users } from 'lucide-react';
import { assetUrl } from '../../utils/assets';

export const BinationalNodes: React.FC = () => {
  return (
    <section className="editorial-section bg-[#F8FAFC] transition-colors dark:bg-[#071739]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="obsidian-card overflow-hidden rounded-2xl">
          <div className="grid lg:grid-cols-12">
            <div className="p-6 sm:p-10 lg:col-span-7">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#A68868] dark:text-[#E3C39D]">
                Presencia y Alcance Operativo
              </p>
              <h2 className="mt-2 font-serif text-3xl font-medium text-[#071739] dark:text-[#F8FAFC]">
                Base tecnológica en Calama y Auditoría Colegiada en Bolivia
              </h2>
              <p className="editorial-copy mt-3 text-sm text-[#4B6382] dark:text-[#CDD5DB]">
                Operación tecnológica directa desde Calama, Chile, y contabilidad y auditoría
                colegiada para Bolivia en modalidad remota digital o presencial coordinada.
              </p>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-[#CDD5DB] bg-[#F8FAFC] p-4 dark:border-[rgba(205,213,219,0.14)] dark:bg-[#071739]">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#071739] dark:text-[#E3C39D]">
                    <MapPin className="h-4 w-4 text-[#A68868] dark:text-[#E3C39D]" />
                    Calama, Chile · Base Tecnológica
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-[#4B6382] dark:text-[#CDD5DB]">
                    Desarrollo informático, digitalización, infraestructura TI, control interno y
                    laboratorio de electrónica.
                  </p>
                </div>

                <div className="rounded-xl border border-[#CDD5DB] bg-[#F8FAFC] p-4 dark:border-[rgba(205,213,219,0.14)] dark:bg-[#071739]">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#071739] dark:text-[#E3C39D]">
                    <MapPin className="h-4 w-4 text-[#A68868] dark:text-[#E3C39D]" />
                    Bolivia · Auditoría y Contabilidad
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-[#4B6382] dark:text-[#CDD5DB]">
                    Atención remota digital vía DigitalConta SaaS o presencial en La Paz con
                    Matrícula CAUB/CAULP (SIN, NIIF/NIA).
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
