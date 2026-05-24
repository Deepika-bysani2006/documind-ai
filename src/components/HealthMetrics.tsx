import { motion } from "motion/react";
import { Activity, BookOpenCheck, Gauge, GraduationCap, ShieldCheck, type LucideIcon } from "lucide-react";
import { mockMetrics } from "@/lib/mock-data";

const icons = [Gauge, BookOpenCheck, GraduationCap, Activity];

export function HealthMetrics() {
  return (
    <section id="metrics" className="relative px-4 py-24 sm:px-6">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-[8%] top-20 h-80 w-80 rounded-full bg-cyan-400/12 blur-3xl" />
        <div className="absolute right-[4%] bottom-16 h-96 w-96 rounded-full bg-violet-500/16 blur-3xl" />
      </div>

      <div className="mx-auto max-w-7xl">
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
          <div>
            <div className="text-xs font-bold uppercase tracking-[0.34em] text-cyan-200">Repository Health Metrics</div>
            <h2 className="mt-4 font-display text-4xl font-bold leading-tight text-white md:text-6xl">
              See the repo the way a <span className="text-gradient">staff engineer</span> would.
            </h2>
            <p className="mt-5 max-w-xl text-base leading-7 text-slate-300">
              DocuMind scores maintainability, documentation quality, beginner friendliness, and complexity so teams know exactly where to improve.
            </p>
            <div className="mt-8 grid max-w-xl grid-cols-2 gap-3">
              {[
                ["Files analyzed", mockMetrics.files.toString()],
                ["Lines indexed", mockMetrics.lines.toLocaleString()],
                ["Pull requests", mockMetrics.pullRequests.toString()],
                ["Risk flags", mockMetrics.risks.toString()],
              ].map(([label, value]) => (
                <div key={label} className="glass rounded-2xl p-4">
                  <div className="font-display text-2xl font-bold text-white">{value}</div>
                  <div className="mt-1 text-xs uppercase tracking-[0.18em] text-slate-500">{label}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {mockMetrics.scores.map((score, index) => (
              <MetricRing
                key={score.label}
                label={score.label}
                value={score.value}
                hue={score.hue}
                icon={icons[index]}
                delay={index * 0.08}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function MetricRing({
  label,
  value,
  hue,
  icon: Icon,
  delay,
}: {
  label: string;
  value: number;
  hue: number;
  icon: LucideIcon;
  delay: number;
}) {
  const radius = 44;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (value / 100) * circumference;
  const gradientId = `health-gradient-${label.replace(/\s+/g, "-").toLowerCase()}`;

  return (
    <motion.div
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.55, delay }}
      whileHover={{ y: -8, scale: 1.015 }}
      className="glass group relative overflow-hidden rounded-2xl p-5"
    >
      <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-cyan-300/10 blur-2xl transition group-hover:bg-violet-400/20" />
      <div className="relative flex items-start justify-between">
        <div>
          <div className="grid h-11 w-11 place-items-center rounded-xl bg-white/[0.08] ring-1 ring-white/10">
            <Icon className="h-5 w-5 text-cyan-300" />
          </div>
          <h3 className="mt-5 font-display text-xl font-bold text-white">{label}</h3>
          <p className="mt-2 text-sm leading-6 text-slate-400">
            AI-derived signal based on structure, docs, tests, naming, and onboarding friction.
          </p>
        </div>
        <div className="relative h-32 w-32 shrink-0">
          <svg viewBox="0 0 110 110" className="h-full w-full -rotate-90">
            <defs>
              <linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor={`oklch(0.78 0.2 ${hue})`} />
                <stop offset="100%" stopColor={`oklch(0.74 0.18 ${hue + 45})`} />
              </linearGradient>
            </defs>
            <circle cx="55" cy="55" r={radius} stroke="rgb(255 255 255 / 0.08)" strokeWidth="9" fill="none" />
            <motion.circle
              cx="55"
              cy="55"
              r={radius}
              stroke={`url(#${gradientId})`}
              strokeWidth="9"
              strokeLinecap="round"
              fill="none"
              strokeDasharray={circumference}
              initial={{ strokeDashoffset: circumference }}
              whileInView={{ strokeDashoffset: offset }}
              viewport={{ once: true }}
              transition={{ duration: 1.25, delay: delay + 0.1, ease: "easeOut" }}
            />
          </svg>
          <div className="absolute inset-0 grid place-items-center">
            <div>
              <div className="font-display text-3xl font-bold text-white">{value}</div>
              <div className="text-center text-[10px] uppercase tracking-[0.2em] text-slate-500">Score</div>
            </div>
          </div>
        </div>
      </div>
      <div className="mt-5 flex items-center gap-2 text-xs text-emerald-200">
        <ShieldCheck className="h-4 w-4" />
        Suggested improvements generated
      </div>
    </motion.div>
  );
}
