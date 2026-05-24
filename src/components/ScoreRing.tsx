import { motion } from "motion/react";

export function ScoreRing({ label, value, hue }: { label: string; value: number; hue: number }) {
  const radius = 42;
  const circ = 2 * Math.PI * radius;
  const offset = circ - (value / 100) * circ;
  const grad = `score-grad-${hue}`;

  return (
    <div className="glass flex flex-col items-center rounded-2xl p-5">
      <div className="relative h-28 w-28">
        <svg viewBox="0 0 100 100" className="h-full w-full -rotate-90">
          <defs>
            <linearGradient id={grad} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor={`oklch(0.78 0.20 ${hue})`} />
              <stop offset="100%" stopColor={`oklch(0.62 0.22 ${hue + 40})`} />
            </linearGradient>
          </defs>
          <circle cx="50" cy="50" r={radius} stroke="oklch(1 0 0 / 8%)" strokeWidth="8" fill="none" />
          <motion.circle
            cx="50"
            cy="50"
            r={radius}
            stroke={`url(#${grad})`}
            strokeWidth="8"
            strokeLinecap="round"
            fill="none"
            strokeDasharray={circ}
            initial={{ strokeDashoffset: circ }}
            whileInView={{ strokeDashoffset: offset }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: "easeOut" }}
          />
        </svg>
        <div className="absolute inset-0 grid place-items-center">
          <span className="font-display text-2xl font-bold">{value}</span>
        </div>
      </div>
      <div className="mt-3 text-center text-sm text-muted-foreground">{label}</div>
    </div>
  );
}
