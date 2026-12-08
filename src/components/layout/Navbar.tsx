import React, { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ArrowRight, ChevronDown, Globe, MapPin, Menu, Moon, Sun, X } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { assetUrl } from '../../utils/assets';

const SOLUTIONS_LINKS = [
  {
    label: 'Desarrollo Informático',
    description: 'Software, digitalización, infraestructura TI y datos',
    to: '/ingenieria-cloud',
  },
  {
    label: 'Auditoría y Contabilidad',
    description: 'Control interno TI, cumplimiento y auditoría colegiada',
    to: '/auditoria',
  },
  {
    label: 'INAUS Lab',
    description: 'Diagnóstico y reparación selectiva de electrónica',
    to: '/laboratorio',
  },
  {
    label: 'Perspectivas',
    description: 'Informes técnicos y criterio normativo',
    to: '/perspectivas',
  },
];

export const Navbar: React.FC = () => {
  const { theme, toggleTheme } = useTheme();
  const { pathname } = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [solutionsOpen, setSolutionsOpen] = useState(false);
  const [scopeOpen, setScopeOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const scopeRef = useRef<HTMLDivElement>(null);

  const isSolutionsActive =
    pathname === '/auditoria' ||
    pathname === '/ingenieria-cloud' ||
    pathname === '/laboratorio' ||
    pathname === '/perspectivas';

  useEffect(() => {
    setSolutionsOpen(false);
    setScopeOpen(false);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      const target = event.target as Node;
      if (dropdownRef.current && !dropdownRef.current.contains(target)) {
        setSolutionsOpen(false);
      }
      if (scopeRef.current && !scopeRef.current.contains(target)) {
        setScopeOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `whitespace-nowrap rounded-md px-3 py-2 text-sm font-medium transition-colors ${
      isActive
        ? 'text-[#071739] underline decoration-[#A68868] decoration-2 underline-offset-8 dark:text-[#E3C39D] dark:decoration-[#E3C39D]'
        : 'text-[#4B6382] hover:text-[#071739] dark:text-[#CDD5DB] dark:hover:text-[#F8FAFC]'
    }`;

  return (
    <header className="sticky top-0 z-50 border-b border-[#CDD5DB] bg-[#F8FAFC]/95 backdrop-blur-md transition-colors dark:border-[rgba(205,213,219,0.14)] dark:bg-[#071739]/95">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6">
        {/* Brand + Logo nítido en Light y Dark Mode */}
        <Link to="/" className="flex shrink-0 items-center gap-3">
          <span className="inline-flex items-center justify-center rounded-md bg-[#071739] p-1.5 transition-colors dark:bg-transparent dark:p-0">
            <img
              src={assetUrl('img/logo_inaus.png')}
              alt="INAUS Technologies"
              className="h-8 w-auto object-contain"
            />
          </span>
          <div className="hidden sm:block">
            <span className="block font-serif text-base font-semibold leading-none tracking-tight text-[#071739] dark:text-[#F8FAFC]">
              INAUS <span className="text-[#A68868] dark:text-[#E3C39D]">Technologies</span>
            </span>
            <span className="mt-1 block font-sans text-xs text-[#4B6382] dark:text-[#A4B5C4]">
              Tecnología &amp; Control TI
            </span>
          </div>
        </Link>

        {/* Menú Principal en 1 sola línea (5 ítems - Ley de Hick) */}
        <nav aria-label="Navegación principal" className="hidden items-center gap-1 lg:flex">
          <NavLink to="/" end className={navLinkClass}>
            Inicio
          </NavLink>

          {/* Dropdown Soluciones (hover + click) */}
          <div
            ref={dropdownRef}
            className="relative"
            onMouseEnter={() => setSolutionsOpen(true)}
            onMouseLeave={() => setSolutionsOpen(false)}
          >
            <button
              type="button"
              aria-expanded={solutionsOpen}
              onClick={() => setSolutionsOpen((prev) => !prev)}
              className={`inline-flex items-center gap-1 whitespace-nowrap rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                isSolutionsActive
                  ? 'text-[#071739] underline decoration-[#A68868] decoration-2 underline-offset-8 dark:text-[#E3C39D] dark:decoration-[#E3C39D]'
                  : 'text-[#4B6382] hover:text-[#071739] dark:text-[#CDD5DB] dark:hover:text-[#F8FAFC]'
              }`}
            >
              Soluciones
              <ChevronDown
                className={`h-4 w-4 transition-transform ${solutionsOpen ? 'rotate-180' : ''}`}
              />
            </button>

            {solutionsOpen && (
              <div className="absolute left-0 top-full w-72 pt-2">
                <div className="rounded-xl border border-[#CDD5DB] bg-white p-2 shadow-xl dark:border-[rgba(205,213,219,0.16)] dark:bg-[#0C214D]">
                  {SOLUTIONS_LINKS.map((item) => (
                    <Link
                      key={item.to}
                      to={item.to}
                      className="block rounded-lg px-3.5 py-2.5 transition-colors hover:bg-[#F8FAFC] dark:hover:bg-[#112B63]"
                    >
                      <span className="block text-sm font-semibold text-[#071739] dark:text-[#F8FAFC]">
                        {item.label}
                      </span>
                      <span className="mt-0.5 block text-xs text-[#4B6382] dark:text-[#A4B5C4]">
                        {item.description}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          <NavLink to="/proyectos" className={navLinkClass}>
            Proyectos
          </NavLink>
          <NavLink to="/academia" className={navLinkClass}>
            Academy
          </NavLink>
          <NavLink to="/nodos" className={navLinkClass}>
            Presencia
          </NavLink>
        </nav>

        {/* Acciones: Desplegable Ubicación/Alcance + Toggle Tema + Contacto */}
        <div className="flex shrink-0 items-center gap-2">
          {/* Botón compacto de Ubicación / Alcance */}
          <div ref={scopeRef} className="relative">
            <button
              type="button"
              aria-expanded={scopeOpen}
              aria-label="Ver ubicación y alcance regional (Chile y Bolivia)"
              onClick={() => setScopeOpen((prev) => !prev)}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[#CDD5DB] bg-white px-2.5 text-xs font-medium text-[#071739] transition-colors hover:border-[#071739] dark:border-[rgba(205,213,219,0.2)] dark:bg-[#0C214D] dark:text-[#E3C39D] dark:hover:border-[#E3C39D]"
            >
              <Globe className="h-4 w-4 text-[#A68868] dark:text-[#E3C39D]" />
              <span className="hidden xl:inline">CL · BO</span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform ${scopeOpen ? 'rotate-180' : ''}`}
              />
            </button>

            {scopeOpen && (
              <div className="absolute right-0 top-full z-50 w-80 pt-2">
                <div className="rounded-xl border border-[#CDD5DB] bg-white p-3 shadow-xl dark:border-[rgba(205,213,219,0.18)] dark:bg-[#0C214D]">
                  <p className="px-2 pb-2 text-xs font-semibold uppercase tracking-wider text-[#A68868] dark:text-[#E3C39D]">
                    Ubicación y Alcance
                  </p>

                  <div className="space-y-2">
                    <Link
                      to="/contacto?jurisdiccion=Chile%20(SII%20%2F%20IFRS%20%2F%20Ley%2021.719)"
                      className="block rounded-lg border border-[#CDD5DB]/70 bg-[#F8FAFC] p-3 transition-colors hover:border-[#A68868] dark:border-[rgba(205,213,219,0.14)] dark:bg-[#071739] dark:hover:border-[#E3C39D]/50"
                    >
                      <span className="flex items-center gap-1.5 text-xs font-semibold text-[#071739] dark:text-[#F8FAFC]">
                        <MapPin className="h-3.5 w-3.5 text-[#A68868] dark:text-[#E3C39D]" />
                        Calama, Chile
                      </span>
                      <span className="mt-1 block text-xs leading-relaxed text-[#4B6382] dark:text-[#CDD5DB]">
                        Base tecnológica, software, digitalización, infraestructura TI y control
                        interno.
                      </span>
                    </Link>

                    <Link
                      to="/contacto?jurisdiccion=Bolivia%20(SIN%20%2F%20NIIF%20%2F%20CAUB)"
                      className="block rounded-lg border border-[#CDD5DB]/70 bg-[#F8FAFC] p-3 transition-colors hover:border-[#A68868] dark:border-[rgba(205,213,219,0.14)] dark:bg-[#071739] dark:hover:border-[#E3C39D]/50"
                    >
                      <span className="flex items-center gap-1.5 text-xs font-semibold text-[#071739] dark:text-[#F8FAFC]">
                        <MapPin className="h-3.5 w-3.5 text-[#A68868] dark:text-[#E3C39D]" />
                        Bolivia (Atención Digital / La Paz)
                      </span>
                      <span className="mt-1 block text-xs leading-relaxed text-[#4B6382] dark:text-[#CDD5DB]">
                        Contabilidad formal y auditoría colegiada (CAUB/CAULP), con acceso rápido a
                        contacto.
                      </span>
                    </Link>
                  </div>

                  <div className="mt-2.5 border-t border-[#CDD5DB]/70 px-2 pt-2.5 dark:border-[rgba(205,213,219,0.12)]">
                    <Link
                      to="/nodos"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#071739] hover:text-[#A68868] dark:text-[#E3C39D] dark:hover:text-[#F8FAFC]"
                    >
                      Ver detalle de presencia regional
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={
              theme === 'dark' ? 'Cambiar a modo claro editorial' : 'Cambiar a modo oscuro Navy'
            }
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#CDD5DB] bg-white text-[#071739] transition-colors hover:border-[#071739] dark:border-[rgba(205,213,219,0.2)] dark:bg-[#0C214D] dark:text-[#E3C39D] dark:hover:border-[#E3C39D]"
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <Link
            to="/contacto"
            className="btn-copper-outline hidden whitespace-nowrap px-4 py-2 text-xs sm:inline-flex"
          >
            Contacto
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Abrir menú de navegación"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#CDD5DB] text-[#071739] dark:border-[rgba(205,213,219,0.2)] dark:text-[#F8FAFC] lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Menú Móvil */}
      {mobileOpen && (
        <div className="border-t border-[#CDD5DB] bg-white px-4 py-4 dark:border-[rgba(205,213,219,0.14)] dark:bg-[#0C214D] lg:hidden">
          <nav className="flex flex-col gap-1">
            <NavLink
              to="/"
              end
              className="rounded-lg px-3 py-2.5 text-sm font-medium text-[#071739] hover:bg-[#F8FAFC] dark:text-[#F8FAFC] dark:hover:bg-[#112B63]"
            >
              Inicio
            </NavLink>

            <div className="my-1 border-y border-[#CDD5DB]/70 py-2 dark:border-[rgba(205,213,219,0.12)]">
              <span className="block px-3 pb-1 text-xs font-semibold uppercase tracking-wider text-[#4B6382] dark:text-[#A4B5C4]">
                Soluciones
              </span>
              {SOLUTIONS_LINKS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className="block rounded-lg px-3 py-2 text-sm font-medium text-[#071739] hover:bg-[#F8FAFC] dark:text-[#F8FAFC] dark:hover:bg-[#112B63]"
                >
                  {item.label}
                </NavLink>
              ))}
            </div>

            <NavLink
              to="/proyectos"
              className="rounded-lg px-3 py-2.5 text-sm font-medium text-[#071739] hover:bg-[#F8FAFC] dark:text-[#F8FAFC] dark:hover:bg-[#112B63]"
            >
              Proyectos
            </NavLink>
            <NavLink
              to="/academia"
              className="rounded-lg px-3 py-2.5 text-sm font-medium text-[#071739] hover:bg-[#F8FAFC] dark:text-[#F8FAFC] dark:hover:bg-[#112B63]"
            >
              Academy
            </NavLink>
            <NavLink
              to="/nodos"
              className="rounded-lg px-3 py-2.5 text-sm font-medium text-[#071739] hover:bg-[#F8FAFC] dark:text-[#F8FAFC] dark:hover:bg-[#112B63]"
            >
              Presencia
            </NavLink>

            <div className="mt-3 flex flex-col gap-2 border-t border-[#CDD5DB] pt-3 dark:border-[rgba(205,213,219,0.12)]">
              <Link to="/contacto" className="btn-copper-outline w-full py-2.5 text-center text-xs">
                Contacto
              </Link>
              <Link
                to="/legales"
                className="py-1.5 text-center text-xs text-[#4B6382] hover:text-[#071739] dark:text-[#A4B5C4] dark:hover:text-[#E3C39D]"
              >
                Aviso Legal &amp; Ley N° 21.719
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};
