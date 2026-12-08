import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowUpRight,
  Cookie,
  Github,
  Linkedin,
  Mail,
  MapPin,
  MessageSquare,
  ShieldCheck,
} from 'lucide-react';
import { useCookieConsent } from '../../context/CookieConsentContext';
import { academyUrl, assetUrl, buildWhatsAppUrl, SITE_LINKS } from '../../utils/assets';

export const Footer: React.FC = () => {
  const { openSettings } = useCookieConsent();

  return (
    <footer className="border-t border-[#CDD5DB] bg-white text-[#4B6382] transition-colors dark:border-[rgba(205,213,219,0.14)] dark:bg-[#051029] dark:text-[#CDD5DB]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Marca */}
          <div>
            <Link to="/" className="mb-4 inline-flex items-center gap-3">
              <span className="inline-flex items-center justify-center rounded-md bg-[#071739] p-1.5 transition-colors dark:bg-transparent dark:p-0">
                <img
                  src={assetUrl('img/logo_inaus.png')}
                  alt="INAUS Technologies"
                  className="h-8 w-auto object-contain"
                />
              </span>
              <span className="font-serif text-base font-semibold tracking-tight text-[#071739] dark:text-[#F8FAFC]">
                INAUS <span className="text-[#A68868] dark:text-[#E3C39D]">Technologies</span>
              </span>
            </Link>
            <p className="text-sm leading-relaxed">
              Base tecnológica y operativa en Calama y Antofagasta (Chile); contabilidad formal y
              auditoría colegiada en Bolivia vía atención remota digital o presencial coordinada.
            </p>
            <div className="mt-5 flex items-center gap-3">
              <a
                href={SITE_LINKS.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn de Miguel Angel Jorge C."
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#CDD5DB] text-[#071739] transition-colors hover:border-[#071739] dark:border-[rgba(205,213,219,0.2)] dark:text-[#CDD5DB] dark:hover:border-[#E3C39D] dark:hover:text-[#E3C39D]"
              >
                <Linkedin className="h-4 w-4" />
              </a>
              <a
                href={SITE_LINKS.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Técnico INAUS"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#CDD5DB] text-[#071739] transition-colors hover:border-[#071739] dark:border-[rgba(205,213,219,0.2)] dark:text-[#CDD5DB] dark:hover:border-[#E3C39D] dark:hover:text-[#E3C39D]"
              >
                <Github className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Navegación y Áreas */}
          <div>
            <h3 className="mb-4 font-sans text-xs font-semibold uppercase tracking-widest text-[#071739] dark:text-[#E3C39D]">
              Áreas y Navegación
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link
                  to="/ingenieria-cloud"
                  className="hover:text-[#071739] dark:hover:text-[#E3C39D]"
                >
                  Área de Desarrollo Informático
                </Link>
              </li>
              <li>
                <Link to="/auditoria" className="hover:text-[#071739] dark:hover:text-[#E3C39D]">
                  Auditoría y Contabilidad
                </Link>
              </li>
              <li>
                <Link to="/proyectos" className="hover:text-[#071739] dark:hover:text-[#E3C39D]">
                  Proyectos
                </Link>
              </li>
              <li>
                <Link to="/academia" className="hover:text-[#071739] dark:hover:text-[#E3C39D]">
                  Academy
                </Link>
              </li>
              <li>
                <a
                  href={academyUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-medium text-[#071739] hover:text-[#A68868] dark:text-[#E3C39D] dark:hover:text-[#F8FAFC]"
                >
                  Campus INAUS Academy
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </li>
              <li>
                <Link to="/perspectivas" className="hover:text-[#071739] dark:hover:text-[#E3C39D]">
                  Perspectivas
                </Link>
              </li>
              <li>
                <Link to="/nodos" className="hover:text-[#071739] dark:hover:text-[#E3C39D]">
                  Presencia
                </Link>
              </li>
            </ul>
          </div>

          {/* Presencia Regional */}
          <div>
            <h3 className="mb-4 font-sans text-xs font-semibold uppercase tracking-widest text-[#071739] dark:text-[#E3C39D]">
              Presencia Regional
            </h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#A68868] dark:text-[#E3C39D]" />
                <div>
                  <span className="block font-semibold text-[#071739] dark:text-[#F8FAFC]">
                    Calama / Antofagasta, Chile
                  </span>
                  <span className="text-xs">Base tecnológica, software y control TI</span>
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#A68868] dark:text-[#E3C39D]" />
                <div>
                  <span className="block font-semibold text-[#071739] dark:text-[#F8FAFC]">
                    Bolivia (Remoto Digital / La Paz)
                  </span>
                  <span className="text-xs">Contabilidad y auditoría colegiada (CAUB / CAULP)</span>
                </div>
              </li>
            </ul>
          </div>

          {/* Conversemos */}
          <div>
            <h3 className="mb-4 font-sans text-xs font-semibold uppercase tracking-widest text-[#071739] dark:text-[#E3C39D]">
              Conversemos
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a
                  href={buildWhatsAppUrl(
                    'CL',
                    'Hola INAUS Chile, solicito coordinación para evaluar un proceso o proyecto.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-[#071739] hover:text-[#A68868] dark:text-[#CDD5DB] dark:hover:text-[#E3C39D]"
                >
                  <MessageSquare className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                  Chile: +56 9 2624 4266
                </a>
              </li>
              <li>
                <a
                  href={buildWhatsAppUrl(
                    'BO',
                    'Hola INAUS Bolivia, solicito información sobre contabilidad o auditoría colegiada.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-[#071739] hover:text-[#A68868] dark:text-[#CDD5DB] dark:hover:text-[#E3C39D]"
                >
                  <MessageSquare className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                  Bolivia: +591 6707 6448
                </a>
              </li>
              <li className="flex items-center gap-2 pt-1 text-xs">
                <Mail className="h-4 w-4 text-[#A68868] dark:text-[#E3C39D]" />
                {SITE_LINKS.email}
              </li>
            </ul>
            <Link
              to="/legales"
              className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#071739] hover:underline dark:text-[#E3C39D]"
            >
              <ShieldCheck className="h-4 w-4 text-[#A68868] dark:text-[#E3C39D]" />
              Política de Privacidad · Ley N° 21.719
            </Link>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-[#CDD5DB] pt-6 text-xs text-[#4B6382] dark:border-[rgba(205,213,219,0.12)] dark:text-[#A4B5C4] sm:flex-row">
          <p>
            &copy; {new Date().getFullYear()} INAUS Technologies &amp; INAUS Academy. Todos los
            derechos reservados.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={openSettings}
              className="inline-flex items-center gap-1.5 font-semibold text-[#071739] hover:text-[#A68868] dark:text-[#F8FAFC] dark:hover:text-[#E3C39D]"
            >
              <Cookie className="h-3.5 w-3.5" />
              Configuración de Cookies
            </button>
            <span>•</span>
            <Link to="/legales" className="hover:text-[#071739] dark:hover:text-[#E3C39D]">
              Privacidad / Ley N° 21.719
            </Link>
            <span>•</span>
            <Link to="/contacto" className="hover:text-[#071739] dark:hover:text-[#E3C39D]">
              Contacto
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
