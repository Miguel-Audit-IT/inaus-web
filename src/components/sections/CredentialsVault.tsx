import React, { useState } from 'react';
import { Eye, ShieldCheck, X } from 'lucide-react';
import { FOUNDER_PROFILE, OFFICIAL_CREDENTIALS, CredentialItem } from '../../data/credentials';
import { assetUrl } from '../../utils/assets';

export const CredentialsVault: React.FC = () => {
  const [selected, setSelected] = useState<CredentialItem | null>(null);

  return (
    <section className="border-b border-[#CDD5DB] bg-white py-20 transition-colors dark:border-[rgba(205,213,219,0.14)] dark:bg-[#071739]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Autoridad del Fundador */}
          <div className="lg:col-span-5">
            <div className="obsidian-card overflow-hidden rounded-2xl p-4 sm:p-5">
              <img
                loading="lazy"
                src={assetUrl('img/miguel_con_traje.png')}
                alt="Miguel Angel Jorge C. — Fe Pública Colegiada"
                className="h-80 w-full rounded-xl object-cover object-top"
              />
              <blockquote className="mt-5 rounded-xl border-l-4 border-[#A68868] bg-[#F8FAFC] p-4 dark:border-[#E3C39D] dark:bg-[#071739]">
                <p className="font-serif text-lg italic text-[#071739] dark:text-[#F8FAFC]">
                  &ldquo;{FOUNDER_PROFILE.quote}&rdquo;
                </p>
                <footer className="mt-2 text-xs font-semibold text-[#A68868] dark:text-[#E3C39D]">
                  — {FOUNDER_PROFILE.fullName}
                </footer>
              </blockquote>
            </div>
          </div>

          {/* Bóveda de Credenciales y Formación */}
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#A68868] dark:text-[#E3C39D]">
              Bóveda de Fe Pública &amp; Credenciales
            </p>
            <h2 className="mt-2 font-serif text-3xl font-medium text-[#071739] dark:text-[#F8FAFC] sm:text-4xl">
              Respaldo colegiado y formación híbrida verificable
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#4B6382] dark:text-[#CDD5DB]">
              Nuestros dictámenes, peritajes y arquitecturas combinan matrícula profesional vigente
              ante el Colegio de Auditores de Bolivia (CAUB) y el Colegio Departamental de La Paz
              (CAULP), con formación formal en Ingeniería en Informática en Chile (INACAP).
            </p>

            {/* Títulos y Stack Técnico movidos desde el Hero */}
            <ul className="mt-5 space-y-2 text-sm text-[#071739] dark:text-[#CDD5DB]">
              {FOUNDER_PROFILE.education.map((edu) => (
                <li key={edu} className="flex items-center gap-2.5">
                  <ShieldCheck className="h-4 w-4 shrink-0 text-[#A68868] dark:text-[#E3C39D]" />
                  <span>{edu}</span>
                </li>
              ))}
              <li className="flex items-center gap-2.5">
                <ShieldCheck className="h-4 w-4 shrink-0 text-[#A68868] dark:text-[#E3C39D]" />
                <span>
                  Stack principal:{' '}
                  <span className="font-mono text-xs text-[#4B6382] dark:text-[#E3C39D]">
                    Python · Django · PostgreSQL · AWS / Azure · ISO 27001
                  </span>
                </span>
              </li>
            </ul>

            <div className="mt-8 grid gap-5 sm:grid-cols-2">
              {OFFICIAL_CREDENTIALS.map((cred) => (
                <div
                  key={cred.id}
                  className="obsidian-card flex flex-col justify-between rounded-2xl p-5"
                >
                  <div>
                    <div className="mb-4 overflow-hidden rounded-xl border border-[#CDD5DB] bg-[#F8FAFC] dark:border-[rgba(205,213,219,0.14)] dark:bg-[#071739]">
                      <img
                        loading="lazy"
                        src={assetUrl(cred.image)}
                        alt={cred.title}
                        className="h-36 w-full object-cover"
                      />
                    </div>
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-mono font-semibold text-emerald-700 dark:text-emerald-400">
                        ● {cred.status}
                      </span>
                      <span className="text-[#4B6382] dark:text-[#A4B5C4]">
                        {cred.jurisdiction}
                      </span>
                    </div>
                    <h3 className="mt-2 font-serif text-lg font-medium text-[#071739] dark:text-[#F8FAFC]">
                      {cred.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#4B6382] dark:text-[#CDD5DB]">
                      {cred.description}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSelected(cred)}
                    className="btn-copper-outline mt-5 w-full py-2.5 text-xs"
                  >
                    <Eye className="h-3.5 w-3.5" />
                    Inspeccionar Credencial
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Modal de Inspección de Credencial (adaptado a Light y Dark Mode) */}
      {selected && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selected.title}
          onClick={() => setSelected(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#071739]/75 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="obsidian-card relative max-h-[90vh] w-full max-w-2xl overflow-auto rounded-2xl p-6"
          >
            <button
              type="button"
              onClick={() => setSelected(null)}
              aria-label="Cerrar visor de credencial"
              className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#CDD5DB] text-[#071739] hover:border-[#071739] dark:border-[rgba(205,213,219,0.2)] dark:text-[#F8FAFC]"
            >
              <X className="h-4 w-4" />
            </button>

            <span className="copper-badge">Verificación Oficial · {selected.status}</span>
            <h3 className="mt-3 font-serif text-2xl font-medium text-[#071739] dark:text-[#F8FAFC]">
              {selected.title}
            </h3>
            <p className="mt-1 text-xs text-[#4B6382] dark:text-[#A4B5C4]">{selected.issuer}</p>

            <div className="mt-4 overflow-hidden rounded-xl border border-[#CDD5DB] bg-[#F8FAFC] p-2 dark:border-[rgba(205,213,219,0.18)] dark:bg-[#071739]">
              <img
                src={assetUrl(selected.image)}
                alt={selected.title}
                className="max-h-[58vh] w-full rounded-lg object-contain"
              />
            </div>

            <p className="mt-4 text-sm leading-relaxed text-[#4B6382] dark:text-[#CDD5DB]">
              {selected.description}
            </p>
          </div>
        </div>
      )}
    </section>
  );
};
