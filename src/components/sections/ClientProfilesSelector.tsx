import React from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Calculator, Code2, ShieldCheck } from 'lucide-react';
import { buildProfileContactUrl, CLIENT_PROFILES } from '../../data/pillars';

const ICONS = [Calculator, ShieldCheck, Code2];
const EXECUTIVE_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
const REVEAL_VIEWPORT = { once: true, amount: 'some' as const };

export const ClientProfilesSelector: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="editorial-section hyphens-none break-normal border-b border-[#CDD5DB] bg-[#F8FAFC] transition-colors dark:border-[rgba(205,213,219,0.14)] dark:bg-[#071739]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={REVEAL_VIEWPORT}
          transition={{ duration: 0.45, ease: EXECUTIVE_EASE }}
          className="max-w-3xl"
        >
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
        </motion.div>

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {CLIENT_PROFILES.map((profile, idx) => {
            const Icon = ICONS[idx] ?? ShieldCheck;
            return (
              <motion.article
                key={profile.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={REVEAL_VIEWPORT}
                transition={{ duration: 0.45, delay: idx * 0.06, ease: EXECUTIVE_EASE }}
                className="obsidian-card group relative flex flex-col justify-between overflow-hidden rounded-2xl p-7 transition-all duration-200 hover:-translate-y-1 hover:border-[#E3C39D] hover:shadow-lg dark:hover:border-[#E3C39D]/70"
              >
                {/* Acento superior sutil en Sand Copper al hover */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-[#E3C39D] transition-transform duration-300 ease-out group-hover:scale-x-100"
                />

                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-mono text-xs font-semibold tracking-wider text-[#A68868] dark:text-[#E3C39D]">
                      PERFIL {profile.code}
                    </span>
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#E3C39D]/25 bg-[#071739]/70 text-[#E3C39D] transition-colors duration-200 group-hover:border-[#E3C39D]/60">
                      <Icon className="h-5 w-5" strokeWidth={1.6} />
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
                  <p className="mt-4 rounded-lg border border-[#CDD5DB]/70 bg-[#F8FAFC] px-3 py-2 text-xs font-medium text-[#4B6382] dark:border-[rgba(205,213,219,0.12)] dark:bg-[#071739] dark:text-[#A4B5C4]">
                    {profile.scopeNote}
                  </p>
                </div>

                <div className="mt-6 border-t border-[#CDD5DB]/70 pt-5 dark:border-[rgba(205,213,219,0.12)]">
                  <Link
                    to={buildProfileContactUrl(profile)}
                    className="btn-copper-primary group/btn w-full text-xs"
                  >
                    {profile.ctaLabel}
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-200 group-hover/btn:translate-x-1"
                      strokeWidth={1.6}
                    />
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
