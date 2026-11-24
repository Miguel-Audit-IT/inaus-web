import React, { useState } from 'react';
import { Eye, ShieldCheck, X } from 'lucide-react';
import { FOUNDER_PROFILE, OFFICIAL_CREDENTIALS, CredentialItem } from '../../data/credentials';
import { assetUrl } from '../../utils/assets';

export const CredentialsVault: React.FC = () => {
  const [selected, setSelected] = useState<CredentialItem | null>(null);

  return (
    <section className="border-b border-alabaster-border py-20 dark:border-[rgba(227,195,157,0.12)]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Founder Authority Block */}
          <div className="lg:col-span-5">
            <div className="obsidian-card overflow-hidden rounded-2xl p-4">
              <img
                loading="lazy"
                src={assetUrl('img/miguel_con_traje.png')}
                alt="Miguel Angel Jorge C. — Fe Pública Colegiada"
                className="h-80 w-full rounded-xl object-cover object-top"
              />
              <blockquote className="mt-4 rounded-xl border-l-4 border-copper-deep bg-alabaster-bg p-4 dark:border-copper-metallic dark:bg-obsidian-bg">
                <p className="font-display text-base font-semibold italic text-slate-900 dark:text-[#F5F5F7]">
                  &ldquo;{FOUNDER_PROFILE.quote}&rdquo;
                </p>
                <footer className="mt-2 font-mono text-xs text-copper-deep dark:text-copper-light">
                  — {FOUNDER_PROFILE.fullName}
                </footer>
              </blockquote>
            </div>
          </div>

          {/* Credentials Vault Cards */}
          <div className="lg:col-span-7">
            <span className="font-mono text-xs font-semibold uppercase tracking-widest text-copper-deep dark:text-copper-light">
              // BÓVEDA DE FE PÚBLICA &amp; CREDENCIALES
            </span>
            <h2 className="mt-2 font-display text-3xl font-extrabold text-slate-900 dark:text-[#F5F5F7] sm:text-4xl">
              Respaldo colegiado verificable
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              Nuestros dictámenes, peritajes y certificaciones cuentan con matrícula profesional
              vigente ante el Colegio de Auditores de Bolivia (CAUB) y el Colegio Departamental de
              La Paz (CAULP), complementados con ingeniería informática titulada en Chile (INACAP).
            </p>

            <ul className="mt-4 space-y-1.5 font-mono text-xs text-slate-700 dark:text-slate-300">
              {FOUNDER_PROFILE.education.map((edu) => (
                <li key={edu} className="flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4 shrink-0 text-copper-deep dark:text-copper-light" />
                  <span>{edu}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 grid gap-5 sm:grid-cols-2">
              {OFFICIAL_CREDENTIALS.map((cred) => (
                <div
                  key={cred.id}
                  className="obsidian-card flex flex-col justify-between rounded-2xl p-5"
                >
                  <div>
                    <div className="mb-4 overflow-hidden rounded-xl border border-alabaster-border bg-slate-100 dark:border-[rgba(227,195,157,0.14)] dark:bg-obsidian-bg">
                      <img
                        loading="lazy"
                        src={assetUrl(cred.image)}
                        alt={cred.title}
                        className="h-36 w-full object-cover"
                      />
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[11px] font-bold text-emerald-600 dark:text-emerald-400">
                        ● {cred.status}
                      </span>
                      <span className="font-mono text-[10px] text-slate-500">
                        {cred.jurisdiction}
                      </span>
                    </div>
                    <h3 className="mt-2 font-display text-base font-bold text-slate-900 dark:text-[#F5F5F7]">
                      {cred.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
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

      {/* Credential Inspection Modal */}
      {selected && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selected.title}
          onClick={() => setSelected(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="obsidian-card relative max-h-[90vh] w-full max-w-2xl overflow-auto rounded-2xl p-6"
          >
            <button
              type="button"
              onClick={() => setSelected(null)}
              aria-label="Cerrar visor de credencial"
              className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-lg border border-alabaster-border text-slate-700 hover:border-copper-deep dark:border-[rgba(227,195,157,0.2)] dark:text-slate-200"
            >
              <X className="h-4 w-4" />
            </button>

            <span className="copper-badge">VERIFICACIÓN OFICIAL · {selected.status}</span>
            <h3 className="mt-3 font-display text-xl font-bold text-slate-900 dark:text-[#F5F5F7]">
              {selected.title}
            </h3>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{selected.issuer}</p>

            <div className="mt-4 overflow-hidden rounded-xl border border-alabaster-border bg-slate-950 dark:border-[rgba(227,195,157,0.18)]">
              <img
                src={assetUrl(selected.image)}
                alt={selected.title}
                className="max-h-[58vh] w-full object-contain"
              />
            </div>

            <p className="mt-4 text-sm text-slate-600 dark:text-slate-300">
              {selected.description}
            </p>
          </div>
        </div>
      )}
    </section>
  );
};
