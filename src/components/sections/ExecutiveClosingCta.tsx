import React from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

export const ExecutiveClosingCta: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="border-t border-[#CDD5DB] bg-[#071739] py-16 text-[#F8FAFC] dark:border-[rgba(205,213,219,0.16)] dark:bg-[#051029]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="flex flex-col justify-between gap-6 rounded-2xl border border-[#E3C39D]/25 bg-[#0C214D]/75 px-6 py-10 sm:px-10 sm:py-12 lg:flex-row lg:items-center"
        >
          <div className="max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#E3C39D]">
              Próximo Paso
            </p>
            <h2 className="mt-2 font-serif text-3xl font-medium leading-tight text-[#F8FAFC] sm:text-4xl">
              Conversemos sobre su operación
            </h2>
            <p className="editorial-copy mt-3 text-sm text-[#CDD5DB]">
              Elija por dónde empezar: Contabilidad y Análisis Tributario, Auditoría (Operativa,
              Forense o de Sistemas) o un sistema listo o a la medida para su negocio.
            </p>
          </div>

          <div className="shrink-0">
            <Link
              to="/contacto"
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#E3C39D] px-6 py-2.5 font-sans text-sm font-semibold text-[#071739] shadow-md transition-colors duration-200 hover:bg-[#A68868] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E3C39D] focus-visible:ring-offset-2 focus-visible:ring-offset-[#071739]"
            >
              Agendar conversación
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
