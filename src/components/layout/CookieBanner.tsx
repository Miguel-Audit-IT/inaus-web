import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Cookie, ShieldCheck, SlidersHorizontal, X } from 'lucide-react';
import { useCookieConsent } from '../../context/CookieConsentContext';

export const CookieBanner: React.FC = () => {
  const {
    preferences,
    hasDecided,
    isSettingsOpen,
    acceptAll,
    rejectAll,
    savePreferences,
    openSettings,
    closeSettings,
  } = useCookieConsent();

  const [analyticsDraft, setAnalyticsDraft] = useState<boolean>(preferences?.analytics ?? false);

  useEffect(() => {
    if (isSettingsOpen) {
      setAnalyticsDraft(preferences?.analytics ?? false);
    }
  }, [isSettingsOpen, preferences]);

  // 3 botones con exactamente el mismo tamaño, peso visual y contraste WCAG AAA (Cero Dark Patterns)
  const equalActionButtonClass =
    'inline-flex w-full items-center justify-center rounded-lg border-2 border-[#071739] bg-[#071739] px-4 py-3 font-sans text-xs font-semibold tracking-wide text-white transition-colors hover:border-[#0C214D] hover:bg-[#0C214D] focus:outline-none focus:ring-2 focus:ring-[#A68868] dark:border-[#E3C39D] dark:bg-[#0C214D] dark:text-[#F8FAFC] dark:hover:bg-[#E3C39D] dark:hover:text-[#071739] dark:focus:ring-[#E3C39D]';

  return (
    <>
      {/* Primera capa: Banner de consentimiento sin Dark Patterns */}
      {!hasDecided && !isSettingsOpen && (
        <aside
          role="dialog"
          aria-live="polite"
          aria-label="Preferencias de privacidad y cookies"
          className="fixed inset-x-0 bottom-0 z-50 border-t-2 border-[#CDD5DB] bg-white/95 p-4 shadow-2xl backdrop-blur-xl dark:border-[#E3C39D]/30 dark:bg-[#071739]/95 sm:p-6"
        >
          <div className="mx-auto max-w-6xl">
            <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-2xl">
                <div className="flex items-center gap-2 font-sans text-xs font-semibold uppercase tracking-wider text-[#A68868] dark:text-[#E3C39D]">
                  <Cookie className="h-4 w-4" />
                  Privacidad desde el Diseño · Ley N° 21.719 (Chile)
                </div>
                <p className="mt-2 text-sm leading-relaxed text-[#071739] dark:text-[#F8FAFC]">
                  Por defecto <strong>no activamos ninguna cookie de analítica ni rastreo</strong>.
                  Solo cargaremos Google Analytics 4 si nos otorgas tu consentimiento expreso.
                  Consulta nuestra{' '}
                  <Link
                    to="/legales"
                    className="font-semibold text-[#071739] underline decoration-[#A68868] underline-offset-4 dark:text-[#E3C39D]"
                  >
                    Política de Privacidad
                  </Link>
                  .
                </p>
              </div>

              <div className="grid shrink-0 grid-cols-1 gap-2.5 sm:grid-cols-3 lg:w-[460px]">
                <button type="button" onClick={acceptAll} className={equalActionButtonClass}>
                  Aceptar todo
                </button>
                <button type="button" onClick={rejectAll} className={equalActionButtonClass}>
                  Rechazar todo
                </button>
                <button type="button" onClick={openSettings} className={equalActionButtonClass}>
                  Configurar
                </button>
              </div>
            </div>
          </div>
        </aside>
      )}

      {/* Segunda capa: Modal de Configuración Granular */}
      {isSettingsOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="cookie-settings-title"
          onClick={closeSettings}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#071739]/75 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="obsidian-card relative w-full max-w-xl rounded-2xl p-6 sm:p-7"
          >
            <button
              type="button"
              onClick={closeSettings}
              aria-label="Cerrar configuración de cookies"
              className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#CDD5DB] text-[#071739] hover:border-[#071739] dark:border-[rgba(205,213,219,0.2)] dark:text-[#F8FAFC]"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="flex items-center gap-2 font-sans text-xs font-semibold uppercase tracking-wider text-[#A68868] dark:text-[#E3C39D]">
              <SlidersHorizontal className="h-4 w-4" />
              Centro de Preferencias de Privacidad
            </div>

            <h2
              id="cookie-settings-title"
              className="mt-2 font-serif text-2xl font-medium text-[#071739] dark:text-[#F8FAFC]"
            >
              Configuración de Cookies y Almacenamiento
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-[#4B6382] dark:text-[#CDD5DB]">
              Administra tu consentimiento en cualquier momento conforme a la Ley N° 21.719. Puedes
              activar o revocar la analítica con efecto inmediato.
            </p>

            <div className="mt-5 space-y-4">
              <div className="rounded-xl border border-[#CDD5DB] bg-[#F8FAFC] p-4 dark:border-[rgba(205,213,219,0.14)] dark:bg-[#071739]">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <h3 className="flex items-center gap-2 font-sans text-sm font-semibold text-[#071739] dark:text-[#F8FAFC]">
                      <ShieldCheck className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                      Esenciales / Técnicas
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#4B6382] dark:text-[#CDD5DB]">
                      Utilizamos exclusivamente <code className="font-mono">localStorage</code> del
                      navegador para recordar tu modo visual (Claro/Oscuro) y tu preferencia de
                      privacidad. No realiza seguimiento ni envía datos a terceros.
                    </p>
                  </div>
                  <span className="shrink-0 rounded-full border border-emerald-600/30 bg-emerald-600/10 px-2.5 py-1 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                    Siempre activas
                  </span>
                </div>
              </div>

              <div className="rounded-xl border border-[#CDD5DB] bg-[#F8FAFC] p-4 dark:border-[rgba(205,213,219,0.14)] dark:bg-[#071739]">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="font-sans text-sm font-semibold text-[#071739] dark:text-[#F8FAFC]">
                      Analítica (Google Analytics 4)
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#4B6382] dark:text-[#CDD5DB]">
                      Permite medir tráfico agregado mediante Google LLC (EE. UU., ID{' '}
                      <code className="font-mono">G-5CMP6FFY3T</code>). Desactivada por defecto; al
                      desactivarla se limpian las cookies <code className="font-mono">_ga</code> y
                      se bloquea el envío.
                    </p>
                  </div>

                  <button
                    type="button"
                    role="switch"
                    aria-checked={analyticsDraft}
                    aria-label="Activar o desactivar cookies de Analítica (Google Analytics 4)"
                    onClick={() => setAnalyticsDraft((prev) => !prev)}
                    className={`relative mt-1 inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-[#A68868] ${
                      analyticsDraft
                        ? 'bg-[#071739] dark:bg-[#E3C39D]'
                        : 'bg-[#CDD5DB] dark:bg-[#1E3A6E]'
                    }`}
                  >
                    <span
                      className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform dark:bg-[#071739] ${
                        analyticsDraft ? 'translate-x-6' : 'translate-x-1'
                      }`}
                    />
                  </button>
                </div>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
              <button type="button" onClick={rejectAll} className={equalActionButtonClass}>
                Rechazar todo
              </button>
              <button
                type="button"
                onClick={() => savePreferences(analyticsDraft)}
                className={equalActionButtonClass}
              >
                Guardar selección
              </button>
              <button type="button" onClick={acceptAll} className={equalActionButtonClass}>
                Aceptar todo
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
