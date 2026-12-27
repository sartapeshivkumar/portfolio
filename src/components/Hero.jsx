import { motion } from 'framer-motion';
import {
  ArrowRight,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Terminal,
} from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pt-24 pb-16 sm:pt-28"
    >
      {/* Ambient background grid and gradient orbs */}
      <div className="bg-grid-pattern pointer-events-none absolute inset-0 opacity-70" />
      <div className="animate-float-slow pointer-events-none absolute -top-24 -left-24 h-80 w-80 rounded-full bg-blue-600/20 blur-[110px] sm:h-[420px] sm:w-[420px]" />
      <div className="animate-float-reverse pointer-events-none absolute top-1/3 -right-24 h-80 w-80 rounded-full bg-purple-600/20 blur-[110px] sm:h-[420px] sm:w-[420px]" />

      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-8 lg:px-8">
        {/* Left copy */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="lg:col-span-7"
        >
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-500/25 bg-blue-500/10 px-3.5 py-1.5 text-xs font-medium text-blue-700 dark:text-blue-300">
            <MapPin className="h-3.5 w-3.5" />
            <span>{PERSONAL_INFO.location}</span>
          </div>

          <h1 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl dark:text-white">
            Hi, I&apos;m{' '}
            <span className="gradient-text">{PERSONAL_INFO.displayName}</span>
          </h1>

          <p className="mt-4 font-mono text-lg font-semibold text-blue-600 sm:text-xl dark:text-blue-400">
            {PERSONAL_INFO.title}
          </p>

          <p className="mt-4 max-w-2xl text-lg font-medium text-slate-700 sm:text-xl dark:text-slate-200">
            {PERSONAL_INFO.heroSubheading}
          </p>

          <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-600 dark:text-slate-400">
            {PERSONAL_INFO.heroDescription}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href={PERSONAL_INFO.resumePath}
              download="Shivkumar_Sartape_Resume.pdf"
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-500/25 transition-all hover:-translate-y-0.5 hover:from-blue-500 hover:to-purple-500 hover:shadow-blue-500/40"
            >
              <Download className="h-4 w-4" />
              Download Resume
            </a>
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white/80 px-5 py-3 text-sm font-semibold text-slate-800 backdrop-blur-md transition-all hover:-translate-y-0.5 hover:border-blue-500/50 hover:text-blue-600 dark:border-slate-700 dark:bg-slate-900/70 dark:text-slate-100 dark:hover:border-blue-500/50 dark:hover:text-blue-400"
            >
              Explore My Projects
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-xl border border-transparent px-4 py-3 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-200/70 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800/70 dark:hover:text-white"
            >
              <Mail className="h-4 w-4" />
              Contact Me
            </a>
          </div>

          <div className="mt-8 flex items-center gap-4">
            <span className="text-xs font-medium tracking-wider text-slate-500 uppercase dark:text-slate-500">
              Connect
            </span>
            <span className="h-px w-8 bg-slate-300 dark:bg-slate-700" />
            <a
              href={PERSONAL_INFO.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white/80 text-slate-700 transition-all hover:-translate-y-0.5 hover:border-blue-500/50 hover:text-blue-600 dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-300 dark:hover:border-blue-500/50 dark:hover:text-blue-400"
            >
              <Github className="h-5 w-5" />
            </a>
            <a
              href={PERSONAL_INFO.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white/80 text-slate-700 transition-all hover:-translate-y-0.5 hover:border-blue-500/50 hover:text-blue-600 dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-300 dark:hover:border-blue-500/50 dark:hover:text-blue-400"
            >
              <Linkedin className="h-5 w-5" />
            </a>
            <a
              href={PERSONAL_INFO.emailHref}
              aria-label="Send email"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white/80 text-slate-700 transition-all hover:-translate-y-0.5 hover:border-blue-500/50 hover:text-blue-600 dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-300 dark:hover:border-blue-500/50 dark:hover:text-blue-400"
            >
              <Mail className="h-5 w-5" />
            </a>
          </div>
        </motion.div>

        {/* Right developer-themed visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15, ease: 'easeOut' }}
          className="lg:col-span-5"
        >
          <div className="glass-card gradient-border relative overflow-hidden rounded-2xl p-6 shadow-2xl shadow-blue-950/10 dark:shadow-blue-950/40">
            <div className="mb-4 flex items-center justify-between border-b border-slate-200/80 pb-3 dark:border-slate-800">
              <div className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-full bg-rose-500/80" />
                <span className="h-3 w-3 rounded-full bg-amber-500/80" />
                <span className="h-3 w-3 rounded-full bg-emerald-500/80" />
              </div>
              <div className="flex items-center gap-1.5 font-mono text-xs text-slate-500 dark:text-slate-400">
                <Terminal className="h-3.5 w-3.5" />
                <span>DeveloperProfile.java</span>
              </div>
            </div>

            <pre className="overflow-x-auto font-mono text-xs leading-relaxed text-slate-700 sm:text-[13px] dark:text-slate-300">
              <code>
                <span className="text-purple-600 dark:text-purple-400">public class</span>{' '}
                <span className="text-blue-600 dark:text-blue-400">Developer</span> {'{\n'}
                {'  '}
                <span className="text-purple-600 dark:text-purple-400">String</span> name ={' '}
                <span className="text-emerald-600 dark:text-emerald-400">&quot;Shivkumar Sartape&quot;</span>;{'\n'}
                {'  '}
                <span className="text-purple-600 dark:text-purple-400">String</span> role ={' '}
                <span className="text-emerald-600 dark:text-emerald-400">&quot;Java Full Stack Dev&quot;</span>;{'\n'}
                {'  '}
                <span className="text-purple-600 dark:text-purple-400">String</span> location ={' '}
                <span className="text-emerald-600 dark:text-emerald-400">&quot;Pune, India&quot;</span>;{'\n\n'}
                {'  '}
                <span className="text-purple-600 dark:text-purple-400">String[]</span> backend = {'{\n'}
                {'    '}
                <span className="text-emerald-600 dark:text-emerald-400">&quot;Java&quot;</span>,{' '}
                <span className="text-emerald-600 dark:text-emerald-400">&quot;Spring Boot&quot;</span>,{'\n'}
                {'    '}
                <span className="text-emerald-600 dark:text-emerald-400">&quot;Spring Data JPA&quot;</span>,{' '}
                <span className="text-emerald-600 dark:text-emerald-400">&quot;Hibernate&quot;</span>
                {'\n  };\n'}
                {'  '}
                <span className="text-purple-600 dark:text-purple-400">String[]</span> frontend = {'{\n'}
                {'    '}
                <span className="text-emerald-600 dark:text-emerald-400">&quot;React.js&quot;</span>,{' '}
                <span className="text-emerald-600 dark:text-emerald-400">&quot;ES6+&quot;</span>,{' '}
                <span className="text-emerald-600 dark:text-emerald-400">&quot;CSS3&quot;</span>
                {'\n  };\n'}
                {'  '}
                <span className="text-purple-600 dark:text-purple-400">String[]</span> databases = {'{\n'}
                {'    '}
                <span className="text-emerald-600 dark:text-emerald-400">&quot;PostgreSQL&quot;</span>,{' '}
                <span className="text-emerald-600 dark:text-emerald-400">&quot;Oracle SQL&quot;</span>
                {'\n  };\n'}
                {'}'}
              </code>
            </pre>

            <div className="mt-5 flex flex-wrap gap-2 border-t border-slate-200/80 pt-4 dark:border-slate-800">
              {['REST APIs', 'RBAC & JWT', 'SDLC / Agile', 'Clean Code'].map((badge) => (
                <span
                  key={badge}
                  className="rounded-md border border-blue-500/20 bg-blue-500/10 px-2.5 py-1 font-mono text-[11px] font-medium text-blue-700 dark:text-blue-300"
                >
                  {badge}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
