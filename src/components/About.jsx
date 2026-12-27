import { motion } from 'framer-motion';
import { Code2, Database, Layers, Sparkles } from 'lucide-react';
import { ABOUT_HIGHLIGHTS, PERSONAL_INFO } from '../data/portfolioData';
import SectionHeading from './SectionHeading';

const ICONS = [Code2, Database, Layers, Sparkles];

export default function About() {
  return (
    <section id="about" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="About Me"
          title="Crafting reliable full-stack software with clarity and purpose"
          subtitle="A closer look at my engineering background, technical focus, and approach to building maintainable web applications."
        />

        <div className="grid items-start gap-8 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
            className="glass-card rounded-2xl p-6 sm:p-8 lg:col-span-6"
          >
            <h3 className="text-xl font-semibold text-slate-900 dark:text-white">
              Professional Profile
            </h3>
            <p className="mt-4 text-sm leading-7 text-slate-600 sm:text-base dark:text-slate-300">
              {PERSONAL_INFO.summary}
            </p>
            <p className="mt-4 text-sm leading-7 text-slate-600 sm:text-base dark:text-slate-300">
              I focus on pairing clean backend architecture using{' '}
              <strong className="font-semibold text-slate-900 dark:text-white">
                Spring Boot, Spring Data JPA, Hibernate
              </strong>{' '}
              and relational databases (
              <strong className="font-semibold text-slate-900 dark:text-white">
                PostgreSQL &amp; Oracle SQL
              </strong>
              ) with responsive{' '}
              <strong className="font-semibold text-slate-900 dark:text-white">
                React.js
              </strong>{' '}
              frontends. I care deeply about object-oriented design, data structures and algorithms,
              thorough debugging, constructive code reviews, and staying current with AI-assisted
              development workflows.
            </p>

            <dl className="mt-6 grid grid-cols-1 gap-4 border-t border-slate-200/80 pt-6 sm:grid-cols-2 dark:border-slate-800">
              <div>
                <dt className="font-mono text-xs tracking-wider text-slate-500 uppercase">
                  Location
                </dt>
                <dd className="mt-1 text-sm font-medium text-slate-900 dark:text-slate-100">
                  {PERSONAL_INFO.location}
                </dd>
              </div>
              <div>
                <dt className="font-mono text-xs tracking-wider text-slate-500 uppercase">
                  Focus
                </dt>
                <dd className="mt-1 text-sm font-medium text-slate-900 dark:text-slate-100">
                  Java Full Stack Development
                </dd>
              </div>
              <div>
                <dt className="font-mono text-xs tracking-wider text-slate-500 uppercase">
                  Methodologies
                </dt>
                <dd className="mt-1 text-sm font-medium text-slate-900 dark:text-slate-100">
                  SDLC, Agile &amp; Scrum
                </dd>
              </div>
              <div>
                <dt className="font-mono text-xs tracking-wider text-slate-500 uppercase">
                  Education
                </dt>
                <dd className="mt-1 text-sm font-medium text-slate-900 dark:text-slate-100">
                  B.E. Information Technology (SPPU)
                </dd>
              </div>
            </dl>
          </motion.div>

          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-6">
            {ABOUT_HIGHLIGHTS.map((item, idx) => {
              const Icon = ICONS[idx % ICONS.length];
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                  className="glass-card rounded-2xl p-6 transition-transform duration-200 hover:-translate-y-1"
                >
                  <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500/20 to-purple-500/20 text-blue-600 ring-1 ring-blue-500/25 dark:text-blue-400">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-base font-semibold text-slate-900 dark:text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {item.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
