import { motion } from 'framer-motion';
import { CheckCircle2, Compass, Cpu, Sparkles } from 'lucide-react';
import { TECH_EXPERIENCE_LIST, TECH_EXPLORING_LIST } from '../data/portfolioData';
import SectionHeading from './SectionHeading';

export default function TechnologyInterests() {
  return (
    <section id="interests" className="relative py-20 sm:py-28">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-blue-500/25 to-transparent" />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Continuous Learning"
          title="Exploring the Future of Technology"
          subtitle="A transparent distinction between technologies I have hands-on experience using and modern engineering topics I am actively exploring."
        />

        <div className="grid gap-6 lg:grid-cols-2">
          {/* Hands-on Experience */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
            className="glass-card rounded-2xl p-6 sm:p-8"
          >
            <div className="mb-6 flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-500/15 text-blue-600 ring-1 ring-blue-500/25 dark:text-blue-400">
                <Cpu className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                  Hands-On Experience
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Applied in internship and full-stack project work
                </p>
              </div>
            </div>

            <div className="space-y-4">
              {TECH_EXPERIENCE_LIST.map((item) => (
                <div
                  key={item.name}
                  className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-900/50"
                >
                  <div className="flex items-center gap-2 font-semibold text-slate-900 dark:text-white">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-blue-500 dark:text-blue-400" />
                    <span className="text-sm">{item.name}</span>
                  </div>
                  <p className="mt-1.5 pl-6 text-xs leading-relaxed text-slate-600 sm:text-sm dark:text-slate-400">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Currently Exploring */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
            className="glass-card rounded-2xl p-6 sm:p-8"
          >
            <div className="mb-6 flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-purple-500/15 text-purple-600 ring-1 ring-purple-500/25 dark:text-purple-400">
                <Compass className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                  Currently Exploring
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Learning &amp; interest areas (non-production experience)
                </p>
              </div>
            </div>

            <div className="space-y-4">
              {TECH_EXPLORING_LIST.map((item) => (
                <div
                  key={item.name}
                  className="rounded-xl border border-purple-500/15 bg-purple-500/5 p-4 dark:border-purple-500/20 dark:bg-purple-950/20"
                >
                  <div className="flex items-center gap-2 font-semibold text-slate-900 dark:text-white">
                    <Sparkles className="h-4 w-4 shrink-0 text-purple-500 dark:text-purple-400" />
                    <span className="text-sm">{item.name}</span>
                  </div>
                  <p className="mt-1.5 pl-6 text-xs leading-relaxed text-slate-600 sm:text-sm dark:text-slate-400">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
