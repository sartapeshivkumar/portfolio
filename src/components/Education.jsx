import { motion } from 'framer-motion';
import { Calendar, GraduationCap, MapPin } from 'lucide-react';
import { EDUCATION } from '../data/portfolioData';
import SectionHeading from './SectionHeading';

export default function Education() {
  return (
    <section id="education" className="relative py-20 sm:py-28">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-purple-500/25 to-transparent" />

      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Education"
          title="Academic Background"
          subtitle="Strong computer science and information technology foundations built in Pune, Maharashtra."
        />

        <div className="relative space-y-6 border-l border-purple-500/30 pl-6 sm:pl-10">
          {EDUCATION.map((edu, idx) => (
            <motion.article
              key={edu.degree}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, delay: idx * 0.1 }}
              className="relative"
            >
              <span
                aria-hidden="true"
                className="absolute -left-[33px] top-6 flex h-4 w-4 items-center justify-center rounded-full bg-gradient-to-br from-purple-500 to-blue-500 ring-4 ring-slate-50 sm:-left-[49px] dark:ring-[#050816]"
              />

              <div className="glass-card rounded-2xl p-6 sm:p-7">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-purple-600 uppercase dark:text-purple-400">
                      <GraduationCap className="h-4 w-4" />
                      <span>{edu.affiliation}</span>
                    </div>
                    <h3 className="mt-1.5 text-lg font-bold text-slate-900 sm:text-xl dark:text-white">
                      {edu.degree}
                      {edu.field !== edu.affiliation && (
                        <span className="font-normal text-slate-600 dark:text-slate-300">
                          {' '}
                          — {edu.field}
                        </span>
                      )}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-slate-700 dark:text-slate-300">
                      {edu.institution}
                    </p>
                  </div>

                  <div className="flex flex-col gap-1.5 text-xs text-slate-600 sm:items-end dark:text-slate-400">
                    {edu.duration && (
                      <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-slate-200 bg-slate-100/80 px-3 py-1 font-mono font-medium dark:border-slate-700 dark:bg-slate-800/70">
                        <Calendar className="h-3.5 w-3.5 text-purple-500" />
                        {edu.duration}
                      </span>
                    )}
                    <span className="inline-flex items-center gap-1.5 px-1">
                      <MapPin className="h-3.5 w-3.5 text-blue-500" />
                      {edu.location}
                    </span>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
