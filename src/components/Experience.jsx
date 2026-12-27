import { motion } from 'framer-motion';
import { Briefcase, Calendar, CheckCircle, MapPin } from 'lucide-react';
import { EXPERIENCES } from '../data/portfolioData';
import SectionHeading from './SectionHeading';

export default function Experience() {
  return (
    <section id="experience" className="relative py-20 sm:py-28">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-purple-500/25 to-transparent" />

      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Experience"
          title="Professional Experience"
          subtitle="Hands-on industry training and full-stack software development internship experience."
        />

        <div className="relative border-l border-blue-500/30 pl-6 sm:pl-10">
          {EXPERIENCES.map((exp, idx) => (
            <motion.article
              key={`${exp.company}-${exp.position}`}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="relative pb-4"
            >
              <span
                aria-hidden="true"
                className="absolute -left-[33px] top-6 flex h-4 w-4 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-purple-600 ring-4 ring-slate-50 sm:-left-[49px] dark:ring-[#050816]"
              />

              <div className="glass-card gradient-border rounded-2xl p-6 sm:p-8">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <div className="inline-flex items-center gap-2 text-sm font-semibold text-blue-600 dark:text-blue-400">
                      <Briefcase className="h-4 w-4" />
                      <span>{exp.company}</span>
                    </div>
                    <h3 className="mt-1 text-xl font-bold text-slate-900 sm:text-2xl dark:text-white">
                      {exp.position}
                    </h3>
                  </div>

                  <div className="flex flex-col gap-1.5 text-xs text-slate-600 sm:items-end dark:text-slate-400">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-100/80 px-3 py-1 font-mono font-medium dark:border-slate-700 dark:bg-slate-800/70">
                      <Calendar className="h-3.5 w-3.5 text-blue-500" />
                      {exp.duration}
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-1">
                      <MapPin className="h-3.5 w-3.5 text-purple-500" />
                      {exp.location}
                    </span>
                  </div>
                </div>

                <ul className="mt-6 space-y-3">
                  {exp.responsibilities.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm leading-relaxed text-slate-700 sm:text-[15px] dark:text-slate-300"
                    >
                      <CheckCircle className="mt-1 h-4 w-4 shrink-0 text-blue-500 dark:text-blue-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap gap-2 border-t border-slate-200/80 pt-5 dark:border-slate-800">
                  {exp.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-blue-500/20 bg-blue-500/10 px-2.5 py-1 font-mono text-[11px] font-medium text-blue-700 dark:text-blue-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
