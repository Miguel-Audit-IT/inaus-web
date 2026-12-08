import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Cloud, Database, Server, CheckCircle2 } from 'lucide-react';
import { SeoHead } from '../components/common/SeoHead';
import { assetUrl, buildWhatsAppUrl, SITE_LINKS } from '../utils/assets';

export const IngenieriaCloud: React.FC = () => {
  return (
    <div className="py-14">
      <SeoHead
        title="Desarrollo de Software, Cloud y Datos"
        description="Ingeniería de software empresarial, automatización, AWS, Microsoft Azure y optimización PostgreSQL para empresas y contratistas en Calama y Antofagasta."
        path="/ingenieria-cloud"
        ogImage="img/tech_multicloud.png"
      />
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="max-w-3xl">
          <span className="copper-badge">ÁREA DE DESARROLLO INFORMÁTICO · CALAMA, CHILE</span>
          <h1 className="mt-4 font-serif text-4xl font-medium text-[#071739] dark:text-[#F8FAFC] sm:text-5xl">
            Área de{' '}
            <span className="italic text-[#A68868] dark:text-[#E3C39D]">Desarrollo Informático</span>
          </h1>
          <p className="editorial-copy mt-4 text-base text-[#4B6382] dark:text-[#CDD5DB]">
            Implementamos un <strong>sistema ya listo para operar</strong> o diseñamos un{' '}
            <strong>sistema a la medida de su negocio</strong> — el paso natural para apoyar,
            ordenar y automatizar su operación con infraestructura confiable en la nube y bases de
            datos PostgreSQL.
          </p>
        </div>

        {/* Dos modalidades claras: Sistema Listo vs. Sistema a la Medida */}
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <div className="obsidian-card rounded-2xl p-6 sm:p-7">
            <span className="font-mono text-xs font-semibold text-[#A68868] dark:text-[#E3C39D]">
              OPCIÓN 01 · SISTEMA LISTO
            </span>
            <h2 className="mt-2 font-serif text-2xl font-medium text-[#071739] dark:text-[#F8FAFC]">
              Sistemas listos para implementar
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[#4B6382] dark:text-[#CDD5DB]">
              Plataformas probadas como <strong>DigitalConta SaaS</strong> y módulos de control
              documental, facturación y alertas por WhatsApp listos para adaptar a su flujo en
              semanas.
            </p>
            <div className="mt-5">
              <Link
                to="/contacto?area=Sistema%20%2F%20Software%20(Listo%20o%20a%20la%20Medida)&mensaje=Hola%20INAUS%2C%20me%20interesa%20evaluar%20un%20sistema%20ya%20listo%20para%20nuestra%20operaci%C3%B3n."
                className="editorial-link text-xs"
              >
                Evaluar sistema listo
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          <div className="obsidian-card rounded-2xl p-6 sm:p-7">
            <span className="font-mono text-xs font-semibold text-[#A68868] dark:text-[#E3C39D]">
              OPCIÓN 02 · SISTEMA A LA MEDIDA
            </span>
            <h2 className="mt-2 font-serif text-2xl font-medium text-[#071739] dark:text-[#F8FAFC]">
              Desarrollo a la medida del negocio
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[#4B6382] dark:text-[#CDD5DB]">
              Software web, APIs, control de inventario, mantención y reportería construidos según
              las reglas exactas de su empresa, con controles de auditoría y seguridad integrados.
            </p>
            <div className="mt-5">
              <Link
                to="/contacto?area=Sistema%20%2F%20Software%20(Listo%20o%20a%20la%20Medida)&mensaje=Hola%20INAUS%2C%20necesito%20cotizar%20un%20sistema%20a%20la%20medida%20para%20nuestra%20empresa."
                className="editorial-link text-xs"
              >
                Cotizar desarrollo a la medida
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>

        {/* Main Showcase */}
        <div className="mt-10 grid items-center gap-8 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-6">
            <div className="obsidian-card overflow-hidden rounded-2xl p-3">
              <img
                src={assetUrl('img/tech_multicloud.png')}
                alt="Arquitectura Multicloud AWS y Azure"
                className="h-72 w-full rounded-xl object-cover"
              />
            </div>
            <div className="grid grid-cols-3 gap-3">
              {[
                { icon: Cloud, label: 'AWS RDS / EC2', sub: 'Alta Disponibilidad' },
                { icon: Server, label: 'Microsoft Azure', sub: 'Nube Híbrida' },
                { icon: Database, label: 'PostgreSQL', sub: 'SQL Tuning' },
              ].map((item) => (
                <div key={item.label} className="obsidian-card rounded-xl p-4 text-center">
                  <item.icon className="mx-auto h-6 w-6 text-copper-deep dark:text-copper-light" />
                  <p className="mt-2 font-mono text-xs font-bold text-slate-900 dark:text-[#F5F5F7]">
                    {item.label}
                  </p>
                  <p className="mt-0.5 text-[11px] text-slate-500">{item.sub}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-6 lg:col-span-6">
            <div className="obsidian-card rounded-2xl p-6 sm:p-8">
              <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-[#F5F5F7]">
                Ingeniería orientada a integridad financiera
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                Migrar a la nube sin gobernanza multiplica el riesgo operativo. Construimos
                arquitecturas contenedorizadas con Docker y pipelines CI/CD trazables que garantizan
                consistencia entre desarrollo, QA y producción.
              </p>

              <ul className="mt-5 space-y-2.5 text-sm text-slate-700 dark:text-slate-300">
                {[
                  'Backend SaaS & APIs seguras en Python / Django (como DigitalConta SaaS + WhatsApp Business API).',
                  'SQL Tuning sobre PostgreSQL: análisis de planes EXPLAIN ANALYZE, índices compuestos y particionamiento.',
                  'Despliegue inmutable con Docker, geo-respaldos cifrados y monitoreo continuo de latencia.',
                  'Integración nativa con controles ITGC e ISO/IEC 27001 desde el diseño.',
                ].map((line) => (
                  <li key={line} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-copper-deep dark:text-copper-light" />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-wrap items-center gap-4">
                <Link to="/contacto" className="btn-copper-primary py-2.5 text-xs">
                  Cotizar Arquitectura Cloud
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <a
                  href={buildWhatsAppUrl(
                    'CL',
                    'Hola INAUS, requiero asesoría en Arquitectura Backend SaaS, Multicloud o PostgreSQL Tuning.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-copper-outline py-2.5 text-xs"
                >
                  WhatsApp Ingeniería
                </a>
              </div>
            </div>

            <div className="obsidian-card flex flex-col items-center gap-5 rounded-2xl p-5 sm:flex-row">
              <img
                loading="lazy"
                src={assetUrl('img/boton_multicloud.png')}
                alt="DigitalConta SaaS y Soluciones Multicloud"
                className="h-28 w-44 shrink-0 rounded-xl object-cover"
              />
              <div>
                <span className="font-mono text-[11px] font-bold text-copper-deep dark:text-copper-light">
                  PROYECTO INSIGNIA
                </span>
                <h3 className="mt-1 font-display text-lg font-bold text-slate-900 dark:text-[#F5F5F7]">
                  DigitalConta SaaS
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                  Motor contable automatizado en Python/Django integrado con WhatsApp Business API
                  para captura inteligente de documentos y reportes gerenciales.
                </p>
                <a
                  href={SITE_LINKS.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-block font-mono text-xs font-semibold text-copper-deep hover:underline dark:text-copper-light"
                >
                  Explorar GitHub Técnico →
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
