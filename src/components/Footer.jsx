import { Github, Linkedin, Mail } from 'lucide-react';
import { NAV_LINKS, PERSONAL_INFO } from '../data/portfolioData';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-200/80 bg-white/50 py-10 dark:border-slate-800/80 dark:bg-[#050816]/80">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-4 sm:px-6 md:flex-row lg:px-8">
        <div className="text-center md:text-left">
          <a
            href="#home"
            className="text-sm font-bold tracking-tight text-slate-900 dark:text-white"
          >
            {PERSONAL_INFO.fullName}
          </a>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            {PERSONAL_INFO.title} · {PERSONAL_INFO.location}
          </p>
        </div>

        <nav aria-label="Footer Navigation" className="flex flex-wrap justify-center gap-4">
          {NAV_LINKS.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className="text-xs font-medium text-slate-600 transition-colors hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={PERSONAL_INFO.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition-colors hover:border-blue-500/50 hover:text-blue-600 dark:border-slate-800 dark:text-slate-400 dark:hover:border-blue-500/50 dark:hover:text-blue-400"
          >
            <Github className="h-4 w-4" />
          </a>
          <a
            href={PERSONAL_INFO.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition-colors hover:border-blue-500/50 hover:text-blue-600 dark:border-slate-800 dark:text-slate-400 dark:hover:border-blue-500/50 dark:hover:text-blue-400"
          >
            <Linkedin className="h-4 w-4" />
          </a>
          <a
            href={PERSONAL_INFO.emailHref}
            aria-label="Email"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition-colors hover:border-blue-500/50 hover:text-blue-600 dark:border-slate-800 dark:text-slate-400 dark:hover:border-blue-500/50 dark:hover:text-blue-400"
          >
            <Mail className="h-4 w-4" />
          </a>
        </div>
      </div>

      <div className="mx-auto mt-6 max-w-6xl px-4 text-center text-xs text-slate-500 sm:px-6 lg:px-8 dark:text-slate-500">
        © {year} {PERSONAL_INFO.displayName}. Built with React.js, Tailwind CSS, and Framer Motion.
      </div>
    </footer>
  );
}
