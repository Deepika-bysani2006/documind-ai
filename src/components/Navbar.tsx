import { motion } from "motion/react";
import { ArrowRight, Github } from "lucide-react";

const links = [
  { href: "#features", label: "Features" },
  { href: "#workflow", label: "AI Workflow" },
  { href: "#dashboard", label: "Docs" },
  { href: "#metrics", label: "Dashboard" },
];

export function Navbar() {
  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.55, ease: "easeOut" }}
      className="fixed left-0 right-0 top-0 z-50"
    >
      <div className="mx-auto max-w-7xl px-4 pt-4 sm:px-6">
        <nav className="glass-strong flex items-center justify-between rounded-2xl px-4 py-3 shadow-elevated sm:px-5">
          <a href="#top" className="group flex items-center">
            <img
              src="/documind-logo-cropped.png"
              alt="DocuMind AI"
              className="h-12 w-[155px] rounded-xl object-cover object-center shadow-glow ring-1 ring-white/15 transition group-hover:scale-[1.02] sm:w-[205px]"
            />
          </a>

          <div className="hidden items-center gap-1 rounded-full border border-white/10 bg-white/[0.03] p-1 md:flex">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="rounded-full px-4 py-2 text-sm text-slate-300 transition hover:bg-white/[0.08] hover:text-white"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <a
              href="https://github.com"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="hidden h-10 w-10 items-center justify-center rounded-xl border border-white/10 text-slate-300 transition hover:border-cyan-300/40 hover:text-white sm:flex"
            >
              <Github className="h-4 w-4" />
            </a>
            <a
              href="#dashboard"
              className="group inline-flex h-10 items-center gap-2 rounded-xl bg-gradient-primary px-4 text-sm font-semibold text-white shadow-glow transition hover:scale-[1.02]"
            >
              <span className="hidden sm:inline">Start Analyzing</span>
              <span className="sm:hidden">Start</span>
              <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
            </a>
          </div>
        </nav>
      </div>
    </motion.header>
  );
}
