import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, CheckCircle2, ShieldCheck } from 'lucide-react';
import { FOUNDER_PROFILE } from '../../data/credentials';
import { assetUrl } from '../../utils/assets';

export const HeroExecutive: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const media = window.matchMedia('(min-width: 768px)');
    const update = () => setIsDesktop(media.matches);
    update();
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, []);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const portraitY = useTransform(scrollYProgress, [0, 1], [0, -28]);
  const copyY = useTransform(scrollYProgress, [0, 1], [0, -10]);
  const enableParallax = isDesktop && !prefersReducedMotion;

  return (
    <section
      ref={sectionRef}
      className="border-b border-[#CDD5DB] bg-[#F8FAFC] py-16 transition-colors dark:border-[rgba(205,213,219,0.14)] dark:bg-[#071739] lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Narrativa Editorial B2B con leve desfase parallax en desktop */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            style={enableParallax ? { y: copyY } : undefined}
            className="lg:col-span-7"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#A68868] dark:text-[#E3C39D]">
              Consultoría Binacional · Chile &amp; Bolivia
            </p>

            <h1 className="mt-4 font-serif text-4xl font-medium leading-[1.08] tracking-tight text-[#071739] dark:text-[#F8FAFC] sm:text-5xl lg:text-[3.5rem]">
              Protegemos sus finanzas y su tecnología para que su operación{' '}
              <span className="italic text-[#A68868] dark:text-[#E3C39D]">
                nunca se detenga.
              </span>
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#4B6382] dark:text-[#CDD5DB] sm:text-lg">
              Acompañamos a empresas en Chile y Bolivia a cumplir con el SII y el SIN sin
              sobresaltos, blindar sus sistemas críticos y tomar decisiones con información real y
              auditable.
            </p>

            <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2.5 text-sm text-[#071739] dark:text-[#CDD5DB]">
              <span className="inline-flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-[#A68868] dark:text-[#E3C39D]" />
                Revisión completa de sus números
              </span>
              <span className="inline-flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-[#A68868] dark:text-[#E3C39D]" />
                Tranquilidad ante el SII, SIN y Ley N° 21.719
              </span>
              <span className="inline-flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-[#A68868] dark:text-[#E3C39D]" />
                Sistemas estables y soporte cercano
              </span>
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link
                to="/contacto"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#071739] px-6 py-3.5 font-sans text-sm font-semibold text-white shadow-md transition-all hover:bg-[#0C214D] focus:outline-none focus:ring-2 focus:ring-[#A68868] dark:bg-[#E3C39D] dark:text-[#071739] dark:hover:bg-[#A68868]"
              >
                Agendar una conversación
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a href="#diagnostico" className="btn-copper-outline px-5 py-3.5 text-sm">
                Evaluar mi caso ahora
              </a>
            </div>
          </motion.div>

          {/* Retrato Corporativo con Parallax Vertical Sutil (0px a -28px en desktop) */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            style={enableParallax ? { y: portraitY } : undefined}
            className="lg:col-span-5"
          >
            <div className="obsidian-card overflow-hidden rounded-2xl p-4 sm:p-5">
              <div className="overflow-hidden rounded-xl bg-[#F1F5F9] dark:bg-[#071739]">
                <img
                  src={assetUrl('img/miguel_traje_corporativo.png')}
                  alt="Miguel Angel Jorge C. — Socio Director INAUS Technologies"
                  className="h-[400px] w-full object-cover object-top"
                />
              </div>

              <div className="mt-4 flex items-start justify-between gap-4 border-t border-[#CDD5DB] pt-4 dark:border-[rgba(205,213,219,0.14)]">
                <div>
                  <p className="font-serif text-lg font-medium text-[#071739] dark:text-[#F8FAFC]">
                    {FOUNDER_PROFILE.fullName}
                  </p>
                  <p className="mt-0.5 text-xs text-[#4B6382] dark:text-[#A4B5C4]">
                    Socio Director · Auditoría Colegiada &amp; Arquitectura TI
                  </p>
                </div>
                <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[#CDD5DB] bg-[#F8FAFC] px-3 py-1 text-xs font-medium text-[#071739] dark:border-[rgba(205,213,219,0.2)] dark:bg-[#071739] dark:text-[#E3C39D]">
                  <ShieldCheck className="h-3.5 w-3.5 text-[#A68868] dark:text-[#E3C39D]" />
                  Fe Pública
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
