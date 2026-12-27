import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Building2,
  Calendar,
  CheckCircle2,
  ExternalLink,
  Github,
  Globe,
  Sparkles,
} from 'lucide-react';
import { PROJECT_FILTERS, PROJECTS } from '../data/portfolioData';
import SectionHeading from './SectionHeading';

const PROJECT_ICONS = {
  Building2,
  Sparkles,
};

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState('All');

  const filteredProjects =
    activeFilter === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.categories.includes(activeFilter));

  return (
    <section id="projects" className="relative py-20 sm:py-28">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-blue-500/25 to-transparent" />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Featured Projects"
          title="Practical software built end to end"
          subtitle="Showcasing verified full-stack engineering work with complete architecture, API design, database integration, and source code."
        />

        {/* Project Filter */}
        <div
          role="group"
          aria-label="Filter projects by technology"
          className="mb-10 flex flex-wrap justify-center gap-2"
        >
          {PROJECT_FILTERS.map((filter) => {
            const isActive = activeFilter === filter;
            return (
              <button
                key={filter}
                type="button"
                onClick={() => setActiveFilter(filter)}
                aria-pressed={isActive}
                className={`cursor-pointer rounded-full px-4 py-1.5 text-xs font-semibold transition-all ${
                  isActive
                    ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-md shadow-blue-500/25'
                    : 'border border-slate-200 bg-white/70 text-slate-700 hover:border-blue-500/40 hover:text-blue-600 dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-300 dark:hover:border-blue-500/40 dark:hover:text-blue-400'
                }`}
              >
                {filter}
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeFilter}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3 }}
            className="mx-auto max-w-4xl space-y-8"
          >
            {filteredProjects.length === 0 ? (
              <div className="glass-card rounded-2xl p-8 text-center text-sm text-slate-600 dark:text-slate-400">
                No verified projects match this filter yet. Select &ldquo;All&rdquo; to view all
                available work.
              </div>
            ) : (
              filteredProjects.map((project) => {
                const ProjectIcon = PROJECT_ICONS[project.icon] || Building2;
                return (
              <article
                key={project.id}
                className="glass-card gradient-border overflow-hidden rounded-3xl p-6 shadow-xl shadow-blue-950/5 sm:p-8 lg:p-10 dark:shadow-blue-950/30"
              >
                <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
                  <div className="flex items-start gap-4">
                    <div className="flex h-13 w-13 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-purple-600 text-white shadow-lg shadow-blue-500/25">
                      <ProjectIcon className="h-6 w-6" />
                    </div>
                    <div>
                      <span className="inline-block rounded-full border border-purple-500/25 bg-purple-500/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-purple-700 dark:text-purple-300">
                        {project.type}
                      </span>
                      <h3 className="mt-2 text-2xl font-bold text-slate-900 sm:text-3xl dark:text-white">
                        {project.title}
                      </h3>
                      {project.subtitle && (
                        <p className="mt-0.5 text-sm font-medium text-blue-600 dark:text-blue-400">
                          {project.subtitle}
                        </p>
                      )}
                    </div>
                  </div>

                  <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-slate-200 bg-slate-100/80 px-3 py-1 font-mono text-xs font-medium text-slate-600 dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-300">
                    <Calendar className="h-3.5 w-3.5 text-blue-500" />
                    {project.duration}
                  </span>
                </div>

                <p className="mt-6 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
                  {project.description}
                </p>

                <div className="mt-7">
                  <h4 className="font-mono text-xs font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                    Key Features
                  </h4>
                  <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                    {project.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2.5 rounded-xl border border-slate-200/70 bg-slate-50/70 px-3.5 py-2.5 text-xs font-medium text-slate-700 sm:text-sm dark:border-slate-800 dark:bg-slate-900/50 dark:text-slate-200"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-blue-500 dark:text-blue-400" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-blue-500/20 bg-blue-500/10 px-3 py-1 font-mono text-xs font-medium text-blue-700 dark:text-blue-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-slate-200/80 pt-6 dark:border-slate-800">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-blue-500/25 transition-all hover:-translate-y-0.5 hover:from-blue-500 hover:to-purple-500 hover:shadow-blue-500/40"
                    >
                      <Globe className="h-4 w-4" />
                      Live Demo
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  )}
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold transition-all hover:-translate-y-0.5 ${
                      project.liveUrl
                        ? 'border border-slate-300 bg-white/80 text-slate-800 hover:border-blue-500/50 hover:text-blue-600 dark:border-slate-700 dark:bg-slate-900/70 dark:text-slate-100 dark:hover:border-blue-500/50 dark:hover:text-blue-400'
                        : 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-md shadow-blue-500/25 hover:from-blue-500 hover:to-purple-500 hover:shadow-blue-500/40'
                    }`}
                  >
                    <Github className="h-4 w-4" />
                    View Source Code
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </article>
                );
              })
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
