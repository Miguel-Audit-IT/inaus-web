import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, Clock, X } from 'lucide-react';
import { SeoHead } from '../components/common/SeoHead';
import { PERSPECTIVE_ARTICLES, PerspectiveArticle } from '../data/perspectives';
import { FOUNDER_PROFILE } from '../data/credentials';
import { assetUrl } from '../utils/assets';

export const Perspectivas: React.FC = () => {
  const [activeArticle, setActiveArticle] = useState<PerspectiveArticle | null>(null);
  const [featuredArticle, ...secondaryArticles] = PERSPECTIVE_ARTICLES;

  return (
    <div className="editorial-section">
      <SeoHead
        title="Perspectivas y Artículos Técnicos"
        description="Informes y análisis técnicos sobre auditoría algorítmica, Ley N° 21.719, controles ITGC, ISO 27001 y arquitecturas cloud en Chile y Bolivia."
        path="/perspectivas"
        ogImage="img/academy_boletin2.png"
      />
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        {/* Encabezado Editorial */}
        <div className="flex flex-col justify-between gap-8 border-b border-[#CDD5DB] pb-12 dark:border-[rgba(205,213,219,0.14)] lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#A68868] dark:text-[#E3C39D]">
              Perspectivas &amp; Research
            </p>
            <h1 className="mt-3 font-serif text-4xl font-medium text-[#071739] dark:text-[#F8FAFC] sm:text-5xl">
              Análisis técnico y{' '}
              <span className="italic text-[#A68868] dark:text-[#E3C39D]">criterio normativo</span>
            </h1>
            <p className="editorial-copy mt-4 text-base text-[#4B6382] dark:text-[#CDD5DB]">
              Artículos ejecutivos sobre ingeniería de software, protección de datos (Ley N°
              21.719), controles ITGC y auditoría moderna para operaciones en Chile y Bolivia.
            </p>
          </div>

          <div className="obsidian-card flex items-center gap-3.5 rounded-xl px-4 py-3">
            <img
              loading="lazy"
              src={assetUrl('img/miguel_perfil.jpg')}
              alt={FOUNDER_PROFILE.fullName}
              className="h-12 w-12 rounded-full object-cover object-top"
            />
            <div>
              <p className="font-serif text-sm font-medium text-[#071739] dark:text-[#F8FAFC]">
                Dirección Editorial: {FOUNDER_PROFILE.fullName}
              </p>
              <p className="text-xs text-[#4B6382] dark:text-[#A4B5C4]">
                Contador Auditor Colegiado · Ingeniería en Informática
              </p>
            </div>
          </div>
        </div>

        {/* Artículo Principal Destacado (Lead Editorial) */}
        {featuredArticle && (
          <article className="obsidian-card group mt-12 rounded-2xl p-8 transition-all duration-200 hover:border-[#A68868] sm:p-10 dark:hover:border-[#E3C39D]/50">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#CDD5DB]/70 pb-4 text-xs dark:border-[rgba(205,213,219,0.12)]">
              <span className="font-semibold uppercase tracking-[0.14em] text-[#A68868] dark:text-[#E3C39D]">
                {featuredArticle.tag} · Destacado
              </span>
              <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[#4B6382] dark:text-[#A4B5C4]">
                <Clock className="h-3.5 w-3.5" />
                {featuredArticle.date} · {featuredArticle.readTime}
              </span>
            </div>

            <div className="mt-6 grid gap-8 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-8">
                <h2 className="font-serif text-3xl font-medium leading-tight text-[#071739] dark:text-[#F8FAFC] sm:text-4xl">
                  {featuredArticle.title}
                </h2>
                <p className="editorial-copy mt-4 line-clamp-3 text-base text-[#4B6382] dark:text-[#CDD5DB]">
                  {featuredArticle.summary}
                </p>
              </div>
              <div className="lg:col-span-4 lg:text-right">
                <button
                  type="button"
                  onClick={() => setActiveArticle(featuredArticle)}
                  className="btn-copper-primary"
                >
                  Leer informe
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </article>
        )}

        {/* Listado Editorial Secundario (2 columnas con bordes 1px) */}
        <div className="mt-8 grid gap-8 md:grid-cols-2">
          {secondaryArticles.map((article) => (
            <article
              key={article.id}
              className="obsidian-card group flex flex-col justify-between rounded-2xl p-8 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#A68868] hover:shadow-lg dark:hover:border-[#E3C39D]/45"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#CDD5DB]/70 pb-4 text-xs dark:border-[rgba(205,213,219,0.12)]">
                  <span className="font-semibold uppercase tracking-[0.14em] text-[#A68868] dark:text-[#E3C39D]">
                    {article.tag}
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[#4B6382] dark:text-[#A4B5C4]">
                    <Clock className="h-3.5 w-3.5" />
                    {article.date} · {article.readTime}
                  </span>
                </div>

                <h2 className="mt-5 font-serif text-2xl font-medium leading-snug text-[#071739] dark:text-[#F8FAFC]">
                  {article.title}
                </h2>
                <p className="editorial-copy mt-3 line-clamp-3 text-sm text-[#4B6382] dark:text-[#CDD5DB]">
                  {article.summary}
                </p>
              </div>

              <div className="mt-7 border-t border-[#CDD5DB]/70 pt-5 dark:border-[rgba(205,213,219,0.12)]">
                <button
                  type="button"
                  onClick={() => setActiveArticle(article)}
                  className="editorial-link"
                >
                  Leer artículo
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Modal Editorial de Lectura */}
      {activeArticle && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeArticle.title}
          onClick={() => setActiveArticle(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#071739]/75 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="obsidian-card relative max-h-[88vh] w-full max-w-3xl overflow-y-auto rounded-2xl p-6 sm:p-10"
          >
            <button
              type="button"
              onClick={() => setActiveArticle(null)}
              aria-label="Cerrar informe"
              className="absolute right-5 top-5 inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#CDD5DB] text-[#071739] hover:border-[#071739] dark:border-[rgba(205,213,219,0.2)] dark:text-[#F8FAFC]"
            >
              <X className="h-4 w-4" />
            </button>

            <span className="copper-badge">
              {activeArticle.tag} · {activeArticle.date}
            </span>
            <h2 className="mt-4 pr-10 font-serif text-2xl font-medium text-[#071739] dark:text-[#F8FAFC] sm:text-3xl">
              {activeArticle.title}
            </h2>

            <div className="mt-6 rounded-xl border border-[#CDD5DB] bg-[#F8FAFC] p-5 dark:border-[rgba(205,213,219,0.14)] dark:bg-[#071739]">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#A68868] dark:text-[#E3C39D]">
                Puntos Clave del Análisis
              </p>
              <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-[#071739] dark:text-[#CDD5DB]">
                {activeArticle.keyTakeaways.map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-[#A68868] dark:text-[#E3C39D]" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="editorial-copy mt-6 space-y-4 text-sm text-[#4B6382] dark:text-[#CDD5DB]">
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
