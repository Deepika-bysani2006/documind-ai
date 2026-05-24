import { motion } from "motion/react";
import type { ReactNode } from "react";
import {
  ArrowRight,
  Braces,
  CheckCircle2,
  FileText,
  Layers3,
  Play,
  Sparkles,
  Terminal,
  Zap,
} from "lucide-react";

const particles = Array.from({ length: 26 }, (_, i) => ({
  id: i,
  left: `${(i * 37) % 100}%`,
  top: `${(i * 53) % 100}%`,
  delay: (i % 8) * 0.28,
  duration: 4 + (i % 5) * 0.65,
}));

const terminalLines = [
  { text: "$ documind analyze github.com/acme/novacart", tone: "text-cyan-200" },
  { text: "scanning 142 files across 18,420 LOC", tone: "text-slate-300" },
  { text: "detected Next.js, Drizzle, Stripe, Auth.js", tone: "text-violet-200" },
  { text: "generated README, API docs, diagrams, onboarding", tone: "text-emerald-200" },
];

export function Hero() {
  return (
    <section id="top" className="relative min-h-screen overflow-hidden px-4 pb-20 pt-28 sm:px-6">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="mesh-bg absolute inset-x-[-12%] top-[-18%] h-[640px] opacity-90" />
        <div className="grid-bg absolute inset-0 opacity-70" />
        <motion.div
          className="absolute left-1/2 top-28 h-[38rem] w-[38rem] -translate-x-1/2 rounded-full border border-cyan-300/10"
          animate={{ rotate: 360 }}
          transition={{ duration: 42, repeat: Infinity, ease: "linear" }}
        />
        <motion.div
          className="absolute left-[12%] top-[22%] h-44 w-px rotate-45 bg-gradient-to-b from-transparent via-cyan-300/60 to-transparent blur-[0.5px]"
          animate={{ x: [0, 70, -20, 0], opacity: [0.1, 0.8, 0.3, 0.1] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute right-[16%] top-[28%] h-56 w-px -rotate-45 bg-gradient-to-b from-transparent via-violet-300/70 to-transparent"
          animate={{ x: [0, -80, 20, 0], opacity: [0.15, 0.75, 0.25, 0.15] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
        {particles.map((p) => (
          <motion.span
            key={p.id}
            className="absolute h-1 w-1 rounded-full bg-cyan-200/70 shadow-[0_0_18px_rgba(34,211,238,0.9)]"
            style={{ left: p.left, top: p.top }}
            animate={{ y: [0, -18, 0], opacity: [0.08, 0.85, 0.08], scale: [0.6, 1.15, 0.6] }}
            transition={{ duration: p.duration, repeat: Infinity, delay: p.delay, ease: "easeInOut" }}
          />
        ))}
      </div>

      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-5xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="glass mx-auto inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium text-slate-300"
          >
            <Sparkles className="h-3.5 w-3.5 text-cyan-300" />
            Neural documentation engine for production repositories
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.08, ease: "easeOut" }}
            className="mt-6 text-balance font-display text-5xl font-bold leading-[0.98] text-white sm:text-6xl md:text-7xl"
          >
            Turn Any Repository Into{" "}
            <span className="text-gradient">Beautiful Documentation</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.2 }}
            className="mx-auto mt-6 max-w-3xl text-pretty text-base leading-8 text-slate-300 sm:text-lg"
          >
            DocuMind AI automatically analyzes your codebase and generates professional technical documentation, architecture diagrams, onboarding guides, and developer insights.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.34 }}
            className="mt-9 flex flex-wrap items-center justify-center gap-3"
          >
            <a
              href="#dashboard"
              className="group inline-flex min-h-12 items-center gap-2 rounded-2xl bg-gradient-primary px-6 py-3 text-sm font-bold text-white shadow-glow transition hover:scale-[1.03]"
            >
              Analyze Repository
              <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
            </a>
            <a
              href="#chat"
              className="glass inline-flex min-h-12 items-center gap-2 rounded-2xl px-6 py-3 text-sm font-semibold text-white transition hover:border-cyan-300/35 hover:bg-white/10"
            >
              <Play className="h-4 w-4 text-cyan-300" />
              Watch Demo
            </a>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 36, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.48, ease: "easeOut" }}
          className="relative mx-auto mt-10 max-w-6xl"
        >
          <FloatingCard className="-left-2 top-8 hidden w-64 rotate-[-4deg] lg:block" delay={0.2}>
            <div className="flex items-center gap-2 text-sm font-semibold text-white">
              <FileText className="h-4 w-4 text-cyan-300" />
              README.md
            </div>
            <p className="mt-3 text-xs leading-5 text-slate-300">
              Generated setup, API map, architecture notes, and contributor guide.
            </p>
            <div className="mt-4 h-2 w-full rounded-full bg-white/[0.08]">
              <div className="h-full w-[86%] rounded-full bg-gradient-primary" />
            </div>
          </FloatingCard>

          <FloatingCard className="-right-2 top-20 hidden w-64 rotate-[4deg] lg:block" delay={0.6}>
            <div className="flex items-center gap-2 text-sm font-semibold text-white">
              <Layers3 className="h-4 w-4 text-violet-300" />
              Architecture
            </div>
            <div className="mt-4 space-y-2">
              {["Browser -> Edge", "Server Actions -> DB", "Stripe -> Webhook"].map((item) => (
                <div key={item} className="flex items-center gap-2 text-xs text-slate-300">
                  <CheckCircle2 className="h-3.5 w-3.5 text-cyan-300" />
                  {item}
                </div>
              ))}
            </div>
          </FloatingCard>

          <div className="neon-border glass-strong scan-line relative overflow-hidden rounded-[2rem] p-3 shadow-elevated">
            <div className="absolute inset-x-12 top-0 h-px bg-gradient-to-r from-transparent via-cyan-300/80 to-transparent" />
            <div className="grid gap-3 lg:grid-cols-[1.1fr_0.9fr]">
              <div className="rounded-[1.4rem] border border-white/10 bg-[#050814]/80 p-5 sm:p-6">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <span className="h-3 w-3 rounded-full bg-rose-400" />
                    <span className="h-3 w-3 rounded-full bg-amber-300" />
                    <span className="h-3 w-3 rounded-full bg-emerald-300" />
                  </div>
                  <div className="rounded-full border border-cyan-300/20 bg-cyan-300/10 px-3 py-1 text-[11px] font-medium text-cyan-200">
                    AI scan live
                  </div>
                </div>

                <div className="mt-6 flex items-center gap-3 border-b border-white/10 pb-4">
                  <div className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-primary shadow-glow">
                    <Terminal className="h-5 w-5 text-white" />
                  </div>
                  <div className="text-left">
                    <div className="font-display text-lg font-bold text-white">Neural repo terminal</div>
                    <div className="text-xs text-slate-400">Streaming codebase intelligence</div>
                  </div>
                </div>

                <div className="mt-6 space-y-4 font-mono text-xs sm:text-sm">
                  {terminalLines.map((line, i) => (
                    <motion.div
                      key={line.text}
                      initial={{ opacity: 0, x: -12 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.45, delay: 0.75 + i * 0.18 }}
                      className={line.tone}
                    >
                      {line.text}
                    </motion.div>
                  ))}
                  <motion.div
                    className="h-2 rounded-full bg-gradient-primary"
                    initial={{ width: "8%" }}
                    animate={{ width: ["8%", "72%", "94%"] }}
                    transition={{ duration: 3.2, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }}
                  />
                </div>
              </div>

              <div className="rounded-[1.4rem] border border-white/10 bg-white/[0.035] p-5 sm:p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-xs uppercase tracking-[0.28em] text-cyan-200">Generated output</div>
                    <div className="mt-2 font-display text-2xl font-bold text-white">Doc suite ready</div>
                  </div>
                  <Zap className="h-6 w-6 text-violet-300" />
                </div>

                <div className="mt-7 grid gap-3">
                  {[
                    ["README", "98%", "bg-cyan-300"],
                    ["API reference", "91%", "bg-violet-300"],
                    ["Folder guide", "87%", "bg-blue-300"],
                    ["Mermaid diagram", "94%", "bg-emerald-300"],
                  ].map(([label, value, color], i) => (
                    <motion.div
                      key={label}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.45, delay: 1.1 + i * 0.12 }}
                      className="rounded-2xl border border-white/10 bg-white/[0.045] p-4"
                    >
                      <div className="flex items-center justify-between text-sm">
                        <span className="flex items-center gap-2 font-semibold text-white">
                          <span className={`h-2.5 w-2.5 rounded-full ${color}`} />
                          {label}
                        </span>
                        <span className="text-slate-300">{value}</span>
                      </div>
                    </motion.div>
                  ))}
                </div>

                <div className="mt-5 rounded-2xl border border-cyan-300/15 bg-cyan-300/[0.08] p-4">
                  <div className="flex items-start gap-3">
                    <Braces className="mt-0.5 h-4 w-4 text-cyan-300" />
                    <p className="text-left text-xs leading-5 text-slate-300">
                      Identified auth middleware, payment webhook risk, and three onboarding gaps.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function FloatingCard({
  children,
  className,
  delay,
}: {
  children: ReactNode;
  className: string;
  delay: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.65, delay }}
      className={`glass absolute z-10 rounded-2xl p-5 shadow-elevated animate-float ${className}`}
    >
      {children}
    </motion.div>
  );
}
