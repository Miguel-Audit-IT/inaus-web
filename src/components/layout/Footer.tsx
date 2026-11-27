import React from 'react';
import { Link } from 'react-router-dom';
import { Cookie, Github, Linkedin, Mail, MapPin, MessageSquare, ShieldCheck } from 'lucide-react';
import { useCookieConsent } from '../../context/CookieConsentContext';
import { assetUrl, buildWhatsAppUrl, SITE_LINKS } from '../../utils/assets';

export const Footer: React.FC = () => {
  const { openSettings } = useCookieConsent();
  return (
    <footer className="border-t border-alabaster-border bg-white text-slate-600 transition-colors dark:border-[rgba(227,195,157,0.14)] dark:bg-[#050507] dark:text-slate-400">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div>
            <Link to="/" className="mb-4 inline-flex items-center gap-3">
              <img
                src={assetUrl('img/logo_inaus.png')}
                alt="INAUS Technologies"
                className="h-9 w-auto object-contain"
              />
              <span className="font-display text-sm font-extrabold tracking-tight text-slate-900 dark:text-[#F5F5F7]">
                INAUS <span className="copper-accent-text">TECHNOLOGIES</span>
              </span>
            </Link>
            <p className="text-sm leading-relaxed">
              Firma binacional Bolivia–Chile que integra Fe Pública contable (NIIF/NIA/IFRS),
              arquitectura SaaS Multicloud, ciberseguridad ISO 27001 y electrónica forense.
            </p>
            <div className="mt-5 flex items-center gap-3">
              <a
                href={SITE_LINKS.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn de Miguel Angel Jorge C."
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-alabaster-border text-slate-700 transition-colors hover:border-copper-deep hover:text-copper-deep dark:border-[rgba(227,195,157,0.18)] dark:text-slate-300 dark:hover:border-copper-light dark:hover:text-copper-light"
              >
                <Linkedin className="h-4 w-4" />
              </a>
              <a
                href={SITE_LINKS.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Técnico INAUS"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-alabaster-border text-slate-700 transition-colors hover:border-copper-deep hover:text-copper-deep dark:border-[rgba(227,195,157,0.18)] dark:text-slate-300 dark:hover:border-copper-light dark:hover:text-copper-light"
              >
                <Github className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Navigation Column */}
          <div>
            <h3 className="mb-4 font-mono text-xs font-bold uppercase tracking-widest text-slate-900 dark:text-copper-light">
              Arquitectura del Sitio
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/auditoria" className="hover:text-copper-deep dark:hover:text-copper-light">
                  Auditoría 4.0, IFRS/SII & ISO 27001
                </Link>
              </li>
              <li>
                <Link to="/ingenieria-cloud" className="hover:text-copper-deep dark:hover:text-copper-light">
                  Backend SaaS, Multicloud & PostgreSQL
                </Link>
              </li>
              <li>
                <Link to="/academia" className="hover:text-copper-deep dark:hover:text-copper-light">
                  INAUS Academy (6 Especialidades)
                </Link>
              </li>
              <li>
                <Link to="/laboratorio" className="hover:text-copper-deep dark:hover:text-copper-light">
                  Hardware Sandbox & Microsoldadura
                </Link>
              </li>
              <li>
                <Link to="/perspectivas" className="hover:text-copper-deep dark:hover:text-copper-light">
                  Perspectivas & Research
                </Link>
              </li>
            </ul>
          </div>

          {/* Binational Nodes */}
          <div>
            <h3 className="mb-4 font-mono text-xs font-bold uppercase tracking-widest text-slate-900 dark:text-copper-light">
              Nodos Operativos
            </h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-copper-deep dark:text-copper-light" />
                <div>
                  <span className="block font-semibold text-slate-900 dark:text-[#F5F5F7]">
                    Sede Gobernanza Financiera
                  </span>
                  <span>La Paz, Bolivia (CAUB / CAULP)</span>
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-copper-deep dark:text-copper-light" />
                <div>
                  <span className="block font-semibold text-slate-900 dark:text-[#F5F5F7]">
                    Hub Industrial & Tecnológico
                  </span>
                  <span>Calama — Antofagasta, Chile</span>
                </div>
              </li>
            </ul>
          </div>

          {/* Direct Contact */}
          <div>
            <h3 className="mb-4 font-mono text-xs font-bold uppercase tracking-widest text-slate-900 dark:text-copper-light">
              Terminal de Contacto
            </h3>
            <ul className="space-y-2.5 font-mono text-xs">
              <li>
                <a
                  href={buildWhatsAppUrl('CL', 'Hola INAUS Chile, solicito coordinación para una consultoría ejecutiva.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-slate-700 hover:text-copper-deep dark:text-slate-300 dark:hover:text-copper-light"
                >
                  <MessageSquare className="h-3.5 w-3.5 text-emerald-500" />
                  Chile: +56 9 2624 4266
                </a>
              </li>
              <li>
                <a
                  href={buildWhatsAppUrl('BO', 'Hola INAUS Bolivia, solicito coordinación para una auditoría o consultoría.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-slate-700 hover:text-copper-deep dark:text-slate-300 dark:hover:text-copper-light"
                >
                  <MessageSquare className="h-3.5 w-3.5 text-emerald-500" />
                  Bolivia: +591 6707 6448
                </a>
              </li>
              <li className="flex items-center gap-2 pt-1 text-slate-600 dark:text-slate-400">
                <Mail className="h-3.5 w-3.5 text-copper-deep dark:text-copper-light" />
                {SITE_LINKS.email}
              </li>
            </ul>
            <Link
              to="/legales"
              className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-copper-deep hover:underline dark:text-copper-light"
            >
              <ShieldCheck className="h-3.5 w-3.5" />
              Privacidad & Cumplimiento Ley N° 21.719
            </Link>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-alabaster-border pt-6 font-mono text-[11px] text-slate-500 dark:border-[rgba(227,195,157,0.1)] dark:text-slate-500 sm:flex-row">
          <p>&copy; {new Date().getFullYear()} INAUS Technologies &amp; INAUS Academy. Todos los derechos reservados.</p>
          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={openSettings}
              className="inline-flex items-center gap-1.5 font-semibold text-slate-700 hover:text-copper-deep dark:text-slate-300 dark:hover:text-copper-light"
            >
              <Cookie className="h-3.5 w-3.5" />
              Configuración de Cookies
            </button>
            <span>•</span>
            <Link to="/legales" className="hover:text-copper-deep dark:hover:text-copper-light">
              Aviso Legal
            </Link>
            <span>•</span>
            <Link to="/contacto" className="hover:text-copper-deep dark:hover:text-copper-light">
              Portal Clientes
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
