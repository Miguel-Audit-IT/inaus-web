import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, Moon, Sun, X, Globe, ArrowUpRight } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { assetUrl } from '../../utils/assets';

const NAV_ITEMS = [
  { label: 'Inicio', to: '/' },
  { label: 'Auditoría 4.0', to: '/auditoria' },
  { label: 'Ingeniería & Cloud', to: '/ingenieria-cloud' },
  { label: 'Academy', to: '/academia' },
  { label: 'Hardware Lab', to: '/laboratorio' },
  { label: 'Perspectivas', to: '/perspectivas' },
  { label: 'Nodos', to: '/nodos' },
];

export const Navbar: React.FC = () => {
  const { theme, toggleTheme } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-alabaster-border/90 bg-alabaster-bg/90 backdrop-blur-xl transition-colors dark:border-[rgba(227,195,157,0.14)] dark:bg-obsidian-bg/90">
      {/* Top executive status bar */}
      <div className="hidden border-b border-alabaster-border/70 bg-white/70 py-1.5 text-[11px] font-mono dark:border-[rgba(227,195,157,0.08)] dark:bg-obsidian-surface/80 lg:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 text-slate-600 dark:text-slate-400">
          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              OPERACIÓN BINACIONAL ACTIVA
            </span>
            <span className="text-slate-300 dark:text-slate-700">|</span>
            <Link to="/nodos" className="hover:text-copper-deep dark:hover:text-copper-light">
              BO // LA PAZ (CAUB · CAULP)
            </Link>
            <span className="text-slate-300 dark:text-slate-700">•</span>
            <Link to="/nodos" className="hover:text-copper-deep dark:hover:text-copper-light">
              CL // CALAMA - ANTOFAGASTA (IFRS · SII · LAB)
            </Link>
          </div>
          <div className="flex items-center gap-4">
            <span>ISO 27001 · ITGC · LEY N° 21.719</span>
            <Link
              to="/legales"
              className="text-copper-deep underline-offset-4 hover:underline dark:text-copper-light"
            >
              Gobernanza Legal
            </Link>
          </div>
        </div>
      </div>

      {/* Main Nav */}
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6">
        <Link to="/" className="flex items-center gap-3">
          <img
            src={assetUrl('img/logo_inaus.png')}
            alt="INAUS Technologies"
            className="h-9 w-auto object-contain"
          />
          <div className="hidden sm:block">
            <span className="block font-display text-sm font-extrabold tracking-tight text-slate-900 dark:text-[#F5F5F7]">
              INAUS <span className="copper-accent-text">TECHNOLOGIES</span>
            </span>
            <span className="block font-mono text-[10px] uppercase tracking-widest text-slate-500 dark:text-slate-400">
              Fe Pública & Ingeniería
            </span>
          </div>
        </Link>

        {/* Desktop Links */}
        <nav aria-label="Navegación principal" className="hidden items-center gap-1 xl:flex">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `rounded-md px-3 py-2 text-xs font-semibold uppercase tracking-wider transition-colors ${
                  isActive
                    ? 'bg-copper-deep/10 text-copper-deep dark:bg-copper-metallic/15 dark:text-copper-light'
                    : 'text-slate-700 hover:text-copper-deep dark:text-slate-300 dark:hover:text-copper-light'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2.5">
          <Link
            to="/nodos"
            title="Corredor Binacional Bolivia - Chile"
            className="hidden items-center gap-1.5 rounded-lg border border-alabaster-border px-2.5 py-2 font-mono text-[11px] font-semibold text-slate-700 transition-colors hover:border-copper-deep hover:text-copper-deep dark:border-[rgba(227,195,157,0.18)] dark:text-slate-300 dark:hover:border-copper-light dark:hover:text-copper-light md:inline-flex"
          >
            <Globe className="h-3.5 w-3.5 text-copper-deep dark:text-copper-light" />
            BO / CL
          </Link>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Cambiar a modo claro ejecutivo' : 'Cambiar a modo oscuro Obsidian'}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-alabaster-border bg-white text-slate-700 transition-colors hover:border-copper-deep hover:text-copper-deep dark:border-[rgba(227,195,157,0.2)] dark:bg-obsidian-surface dark:text-copper-light dark:hover:border-copper-light"
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <Link to="/contacto" className="btn-copper-primary hidden px-4 py-2 text-xs sm:inline-flex">
            Portal Clientes
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Abrir menú de navegación"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-alabaster-border text-slate-800 dark:border-[rgba(227,195,157,0.2)] dark:text-[#F5F5F7] xl:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="border-t border-alabaster-border bg-white px-4 py-4 dark:border-[rgba(227,195,157,0.14)] dark:bg-obsidian-surface xl:hidden">
          <nav className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `rounded-lg px-3 py-2.5 text-sm font-semibold transition-colors ${
                    isActive
                      ? 'bg-copper-deep/10 text-copper-deep dark:bg-copper-metallic/15 dark:text-copper-light'
                      : 'text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-obsidian-elevated'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <div className="mt-3 flex flex-col gap-2 border-t border-alabaster-border pt-3 dark:border-[rgba(227,195,157,0.12)]">
              <Link
                to="/contacto"
                onClick={() => setMobileOpen(false)}
                className="btn-copper-primary w-full py-2.5 text-center text-xs"
              >
                Agendar Consultoría / Portal Clientes
              </Link>
              <Link
                to="/legales"
                onClick={() => setMobileOpen(false)}
                className="py-1.5 text-center font-mono text-xs text-slate-500 hover:text-copper-deep dark:text-slate-400 dark:hover:text-copper-light"
              >
                Aviso Legal & Ley N° 21.719
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};
