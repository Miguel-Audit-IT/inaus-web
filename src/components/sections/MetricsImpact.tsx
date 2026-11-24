import React from 'react';
import { motion } from 'framer-motion';
import { IMPACT_METRICS, EXECUTIVE_MILESTONES } from '../../data/credentials';

export const MetricsImpact: React.FC = () => {
  return (
    <section className="border-b border-alabaster-border py-16 dark:border-[rgba(227,195,157,0.12)]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="font-mono text-xs font-semibold uppercase tracking-widest text-copper-deep dark:text-copper-light">
              // TRACK RECORD VERIFICABLE
            </span>
            <h2 className="mt-2 font-display text-3xl font-bold text-slate-900 dark:text-[#F5F5F7]">
              Resultados medibles en minería y firmas internacionales
            </h2>
          </div>
          <p className="max-w-md text-sm text-slate-600 dark:text-slate-400">
            Experiencia ejecutiva directa en automatización industrial FANUC, auditoría interna en
            HLB Bolivia y cumplimiento tributario masivo en PwC.
          </p>
        </div>

        {/* KPI Grid */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {IMPACT_METRICS.map((metric, idx) => (
            <motion.div
              key={metric.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="obsidian-card rounded-xl p-6"
            >
              <span className="font-mono text-3xl font-bold tracking-tight text-copper-deep dark:text-copper-light sm:text-4xl">
                {metric.value}
              </span>
              <h3 className="mt-2 font-display text-base font-bold text-slate-900 dark:text-[#F5F5F7]">
                {metric.label}
              </h3>
              <p className="mt-1 font-mono text-[11px] font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">
                {metric.organization}
              </p>
              <p className="mt-3 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                {metric.detail}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Executive Trajectory Strip */}
        <div className="mt-8 grid gap-5 lg:grid-cols-3">
          {EXECUTIVE_MILESTONES.map((item) => (
            <div
              key={item.organization}
              className="rounded-xl border border-alabaster-border bg-white/70 p-5 dark:border-[rgba(227,195,157,0.1)] dark:bg-obsidian-surface/60"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[11px] font-semibold text-copper-deep dark:text-copper-light">
                  {item.period}
                </span>
                <span className="font-mono text-[10px] text-slate-500">{item.organization}</span>
              </div>
              <h4 className="mt-2 font-display text-sm font-bold text-slate-900 dark:text-[#F5F5F7]">
                {item.role}
              </h4>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                {item.impact}
              </p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {item.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded bg-slate-100 px-2 py-0.5 font-mono text-[10px] font-medium text-slate-700 dark:bg-obsidian-elevated dark:text-slate-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
