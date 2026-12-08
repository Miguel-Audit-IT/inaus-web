import React from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Calculator, Code2, ShieldCheck } from 'lucide-react';
import { buildProfileContactUrl, CLIENT_PROFILES } from '../../data/pillars';

const ICONS = [Calculator, ShieldCheck, Code2];

export const ClientProfilesSelector: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="editorial-section border-b border-[#CDD5DB] bg-[#F8FAFC] transition-colors dark:border-[rgba(205,213,219,0.14)] dark:bg-[#071739]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#A68868] dark:text-[#E3C39D]">
            Elija Según Su Necesidad
          </p>
          <h2 className="mt-2 font-serif text-3xl font-medium text-[#071739] dark:text-[#F8FAFC] sm:text-4xl">
            Tres caminos claros para trabajar con nosotros
          </h2>
          <p className="editorial-copy mt-3 text-sm text-[#4B6382] dark:text-[#CDD5DB]">
            Identifique el frente prioritario de su empresa y avance directamente a una evaluación
            enfocada en su caso.
          </p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {CLIENT_PROFILES.map((profile, idx) => {
            const Icon = ICONS[idx] ?? ShieldCheck;
            return (
              <motion.article
                key={profile.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                className="obsidian-card group flex flex-col justify-between rounded-2xl p-7 transition-all duration-200 hover:-translate-y-1 hover:border-[#A68868] hover:shadow-lg dark:hover:border-[#E3C39D]/50"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-mono text-xs font-semibold text-[#A68868] dark:text-[#E3C39D]">
                      PERFIL {profile.code}
                    </span>
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#CDD5DB] bg-[#F8FAFC] text-[#071739] dark:border-[rgba(205,213,219,0.18)] dark:bg-[#071739] dark:text-[#E3C39D]">
                      <Icon className="h-5 w-5" />
                    </span>
                  </div>

                  <h3 className="mt-4 font-serif text-2xl font-medium leading-snug text-[#071739] dark:text-[#F8FAFC]">
                    {profile.title}
                  </h3>
                  <p className="mt-1 text-xs font-semibold text-[#A68868] dark:text-[#E3C39D]">
                    {profile.subtitle}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[#4B6382] dark:text-[#CDD5DB]">
                    {profile.description}
                  </p>
                  <p className="mt-4 rounded-lg border border-[#CDD5DB]/70 bg-[#F8FAFC] px-3 py-2 text-xs text-[#4B6382] dark:border-[rgba(205,213,219,0.12)] dark:bg-[#071739] dark:text-[#A4B5C4]">
                    {profile.scopeNote}
                  </p>
                </div>

                <div className="mt-6 border-t border-[#CDD5DB]/70 pt-5 dark:border-[rgba(205,213,219,0.12)]">
                  <Link
                    to={buildProfileContactUrl(profile)}
                    className="btn-copper-primary w-full text-xs"
                  >
                    {profile.ctaLabel}
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
