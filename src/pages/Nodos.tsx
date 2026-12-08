import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, MapPin, MessageSquare, Users } from 'lucide-react';
import { SeoHead } from '../components/common/SeoHead';
import { assetUrl, buildWhatsAppUrl } from '../utils/assets';

export const Nodos: React.FC = () => {
  return (
    <div className="py-14">
      <SeoHead
        title="Presencia en Calama, Antofagasta y Cobertura Regional"
        description="Base operativa y comercial en Calama y Antofagasta con soporte presencial y remoto, más cobertura regional en La Paz, Bolivia para auditoría y control TI."
        path="/nodos"
        ogImage="img/tech_nodos.png"
      />
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#A68868] dark:text-[#E3C39D]">
            Dónde Operamos
          </p>
          <h1 className="mt-3 font-serif text-4xl font-medium text-[#071739] dark:text-[#F8FAFC] sm:text-5xl">
            Presencia en <span className="italic text-[#A68868] dark:text-[#E3C39D]">Chile y Bolivia</span>
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#4B6382] dark:text-[#CDD5DB]">
            Acompañamos de forma directa —presencial y remota— a empresas y equipos en Calama,
            Antofagasta y La Paz, integrando conocimiento normativo local con soporte tecnológico
            cercano.
          </p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {/* Chile */}
          <div className="obsidian-card flex flex-col justify-between rounded-2xl p-6 sm:p-8">
            <div>
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#A68868] dark:text-[#E3C39D]">
                  Base Operativa y Tecnológica
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-700 dark:text-emerald-400">
                  <span className="h-2 w-2 rounded-full bg-emerald-500" />
                  Presencial y remoto
                </span>
              </div>
              <h2 className="mt-3 flex items-center gap-2 font-serif text-2xl font-medium text-[#071739] dark:text-[#F8FAFC]">
                <MapPin className="h-5 w-5 text-[#A68868] dark:text-[#E3C39D]" />
                Calama, Chile (Cobertura Antofagasta)
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#4B6382] dark:text-[#CDD5DB]">
                Centro operativo y comercial enfocado en soluciones tecnológicas, control interno
                TI y soporte directo para empresas y contratistas.
              </p>
              <ul className="mt-5 space-y-2.5 text-sm text-[#071739] dark:text-[#CDD5DB]">
                {[
                  'Desarrollo de software empresarial, digitalización de procesos y plataformas SaaS.',
                  'Infraestructura TI, despliegues en nube, respaldos y control interno (ITGC / ISO 27001).',
                  'Laboratorio de electrónica selectiva y recuperación técnica en Calama.',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#A68868] dark:text-[#E3C39D]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-7 border-t border-[#CDD5DB] pt-5 dark:border-[rgba(205,213,219,0.14)]">
              <a
                href={buildWhatsAppUrl(
                  'CL',
                  'Hola INAUS Chile, me gustaría conversar sobre soluciones de software, TI o control interno en Calama / Antofagasta.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-copper-primary w-full py-2.5 text-xs"
              >
                <MessageSquare className="h-3.5 w-3.5" />
                Conversar por WhatsApp Chile (+56 9 2624 4266)
              </a>
            </div>
          </div>

          {/* Bolivia */}
          <div className="obsidian-card flex flex-col justify-between rounded-2xl p-6 sm:p-8">
            <div>
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#A68868] dark:text-[#E3C39D]">
                  Contabilidad y Auditoría Colegiada
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-700 dark:text-emerald-400">
                  <span className="h-2 w-2 rounded-full bg-emerald-500" />
                  100% Digital / La Paz
                </span>
              </div>
              <h2 className="mt-3 flex items-center gap-2 font-serif text-2xl font-medium text-[#071739] dark:text-[#F8FAFC]">
                <MapPin className="h-5 w-5 text-[#A68868] dark:text-[#E3C39D]" />
                Bolivia (Atención Remota Digital / La Paz)
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#4B6382] dark:text-[#CDD5DB]">
                Servicios formales de contabilidad, cumplimiento tributario (SIN) y auditoría
                financiera respaldados por Matrícula Colegiada vigente (CAUB / CAULP).
              </p>
              <ul className="mt-5 space-y-2.5 text-sm text-[#071739] dark:text-[#CDD5DB]">
                {[
                  'Auditoría financiera externa bajo NIIF / NIA con Fe Pública CAUB y CAULP vigente.',
                  'Contabilidad mensual y cumplimiento tributario ante el Servicio de Impuestos Nacionales (SIN).',
                  'Operación 100% digital mediante DigitalConta SaaS o atención presencial coordinada en La Paz.',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#A68868] dark:text-[#E3C39D]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-7 border-t border-[#CDD5DB] pt-5 dark:border-[rgba(205,213,219,0.14)]">
              <a
                href={buildWhatsAppUrl(
                  'BO',
                  'Hola INAUS Bolivia, me gustaría consultar por servicios de contabilidad o auditoría colegiada (CAUB/CAULP).'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-copper-outline w-full py-2.5 text-xs"
              >
                <MessageSquare className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                Conversar por WhatsApp Bolivia (+591 6707 6448)
              </a>
            </div>
          </div>
        </div>

        {/* Cercanía y acompañamiento en terreno */}
        <div className="obsidian-card mt-10 overflow-hidden rounded-2xl">
          <div className="grid items-center lg:grid-cols-12">
            <div className="p-6 sm:p-10 lg:col-span-7">
              <span className="copper-badge">
                <Users className="h-3.5 w-3.5 text-[#A68868] dark:text-[#E3C39D]" />
                Acompañamiento Presencial y Remoto
              </span>
              <h2 className="mt-4 font-serif text-2xl font-medium text-[#071739] dark:text-[#F8FAFC] sm:text-3xl">
                Estamos donde su equipo nos necesita
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#4B6382] dark:text-[#CDD5DB]">
                Ya sea mediante reuniones presenciales en sus oficinas o faenas, o en sesiones
                remotas ágiles con sus áreas financiera y de TI, nos integramos como un aliado
                cercano para resolver problemas reales sin burocracia.
              </p>
              <Link to="/contacto" className="btn-copper-primary mt-6 py-2.5 text-xs">
                Agendar una conversación
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
            <div className="border-t border-[#CDD5DB] bg-[#F1F5F9] dark:border-[rgba(205,213,219,0.14)] dark:bg-[#071739] lg:col-span-5 lg:border-l lg:border-t-0">
              <img
                loading="lazy"
                src={assetUrl('img/tech_nodos.png')}
                alt="Presencia regional de INAUS en Chile y Bolivia"
                className="h-72 w-full object-cover lg:h-full"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
