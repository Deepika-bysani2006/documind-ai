import { Github, Linkedin, Mail, Twitter } from "lucide-react";

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/10 px-4 py-12 sm:px-6">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-300/50 to-transparent" />
      <div className="pointer-events-none absolute bottom-[-10rem] left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-violet-500/16 blur-3xl" />

      <div className="mx-auto flex max-w-7xl flex-col gap-8 md:flex-row md:items-center md:justify-between">
        <a href="#top" className="flex items-center">
          <img
            src="/documind-logo-cropped.png"
            alt="DocuMind AI"
            className="h-14 w-[220px] rounded-xl object-cover object-center shadow-glow ring-1 ring-white/15 transition hover:scale-[1.02]"
          />
        </a>

        <div className="flex flex-wrap gap-x-6 gap-y-3 text-sm text-slate-400">
          <a href="#features" className="transition hover:text-white">Features</a>
          <a href="#workflow" className="transition hover:text-white">AI Workflow</a>
          <a href="#dashboard" className="transition hover:text-white">Docs</a>
          <a href="#metrics" className="transition hover:text-white">Dashboard</a>
        </div>

        <div className="flex items-center gap-2">
          {[
            { icon: Github, label: "GitHub" },
            { icon: Twitter, label: "Twitter" },
            { icon: Linkedin, label: "LinkedIn" },
            { icon: Mail, label: "Email" },
          ].map((item) => (
            <a
              key={item.label}
              href="#top"
              aria-label={item.label}
              className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-white/[0.035] text-slate-400 transition hover:border-cyan-300/40 hover:text-white"
            >
              <item.icon className="h-4 w-4" />
            </a>
          ))}
        </div>
      </div>

      <div className="mx-auto mt-8 max-w-7xl border-t border-white/10 pt-6 text-xs text-slate-500">
        Copyright {new Date().getFullYear()} DocuMind AI. Built for the future of developer tooling.
      </div>
    </footer>
  );
}
