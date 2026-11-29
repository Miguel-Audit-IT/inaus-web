import React, { useState } from 'react';
import { BookOpen, CheckCircle2, X } from 'lucide-react';
import { SeoHead } from '../components/common/SeoHead';
import { PERSPECTIVE_ARTICLES, PerspectiveArticle } from '../data/perspectives';
import { FOUNDER_PROFILE } from '../data/credentials';
import { assetUrl } from '../utils/assets';

export const Perspectivas: React.FC = () => {
  const [activeArticle, setActiveArticle] = useState<PerspectiveArticle | null>(null);

  return (
    <div className="py-14">
      <SeoHead
        title="Perspectivas y Artículos Técnicos"
        description="Informes y análisis técnicos sobre auditoría algorítmica, Ley N° 21.719, controles ITGC, ISO 27001 y arquitecturas cloud en Chile y Bolivia."
        path="/perspectivas"
        ogImage="img/academy_boletin2.png"
      />
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <span className="copper-badge">THOUGHT LEADERSHIP // RESEARCH</span>
            <h1 className="mt-4 font-display text-4xl font-extrabold text-slate-900 dark:text-[#F5F5F7] sm:text-5xl">
              Perspectivas &amp; <span className="copper-accent-text">Informes Técnicos</span>
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-400">
              Análisis técnico sobre auditoría algorítmica, convergencia normativa en Chile y
              Bolivia, protección de datos personales y arquitecturas cloud inmutables.
            </p>
          </div>

          <div className="obsidian-card flex items-center gap-3 rounded-xl px-4 py-3">
            <img
              loading="lazy"
              src={assetUrl('img/miguel_perfil.jpg')}
              alt={FOUNDER_PROFILE.fullName}
              className="h-11 w-11 rounded-full object-cover"
            />
            <div>
              <p className="font-display text-xs font-bold text-slate-900 dark:text-[#F5F5F7]">
                Dirección Editorial: {FOUNDER_PROFILE.fullName}
              </p>
              <p className="font-mono text-[10px] text-slate-500 dark:text-slate-400">
                Auditor TI · Contador Auditor · Ing. Informática
              </p>
            </div>
          </div>
        </div>

        {/* Banner */}
        <div className="obsidian-card mt-10 overflow-hidden rounded-2xl p-3">
          <img
            loading="lazy"
            src={assetUrl('img/academy_boletin2.png')}
            alt="Boletín de Investigación INAUS"
            className="h-60 w-full rounded-xl object-cover"
          />
        </div>

        {/* Articles Grid */}
        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {PERSPECTIVE_ARTICLES.map((article) => (
            <article
              key={article.id}
              className="obsidian-card flex flex-col justify-between rounded-2xl p-6"
            >
              <div>
                <div className="flex items-center justify-between gap-2 font-mono text-[11px]">
                  <span className="font-bold text-copper-deep dark:text-copper-light">
                    {article.tag}
                  </span>
                  <span className="text-slate-500">
                    {article.date} · {article.readTime}
                  </span>
                </div>
                <h2 className="mt-3 font-display text-xl font-bold leading-snug text-slate-900 dark:text-[#F5F5F7]">
                  {article.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {article.summary}
                </p>
              </div>

              <div className="mt-6 border-t border-alabaster-border pt-4 dark:border-[rgba(227,195,157,0.12)]">
                <button
                  type="button"
                  onClick={() => setActiveArticle(article)}
                  className="btn-copper-outline w-full py-2.5 text-xs"
                >
                  <BookOpen className="h-3.5 w-3.5" />
                  Leer Informe Completo
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Article Reader Modal */}
      {activeArticle && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeArticle.title}
          onClick={() => setActiveArticle(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="obsidian-card relative max-h-[88vh] w-full max-w-3xl overflow-y-auto rounded-2xl p-6 sm:p-8"
          >
            <button
              type="button"
              onClick={() => setActiveArticle(null)}
              aria-label="Cerrar informe"
              className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-lg border border-alabaster-border text-slate-700 hover:border-copper-deep dark:border-[rgba(227,195,157,0.2)] dark:text-slate-200"
            >
              <X className="h-4 w-4" />
            </button>

            <span className="copper-badge">
              {activeArticle.tag} · {activeArticle.date}
            </span>
            <h2 className="mt-4 pr-8 font-display text-2xl font-extrabold text-slate-900 dark:text-[#F5F5F7] sm:text-3xl">
              {activeArticle.title}
            </h2>

            <div className="mt-5 rounded-xl border border-alabaster-border bg-alabaster-bg p-4 dark:border-[rgba(227,195,157,0.14)] dark:bg-obsidian-bg">
              <p className="font-mono text-xs font-bold uppercase text-copper-deep dark:text-copper-light">
                Puntos Clave del Informe
              </p>
              <ul className="mt-2.5 space-y-2 text-xs text-slate-700 dark:text-slate-300">
                {activeArticle.keyTakeaways.map((point) => (
                  <li key={point} className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-copper-deep dark:text-copper-light" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 space-y-4 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
              {activeArticle.body.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
