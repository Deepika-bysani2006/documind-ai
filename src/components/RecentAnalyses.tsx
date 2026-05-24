import { motion } from "motion/react";
import { GitBranch, Star, Clock } from "lucide-react";

const recent = [
  { name: "vercel/next.js", lang: "TypeScript", score: 92, when: "2m ago", stars: "120k" },
  { name: "supabase/supabase", lang: "TypeScript", score: 88, when: "12m ago", stars: "72k" },
  { name: "tiangolo/fastapi", lang: "Python", score: 95, when: "1h ago", stars: "76k" },
  { name: "shadcn/ui", lang: "TypeScript", score: 90, when: "3h ago", stars: "78k" },
];

export function RecentAnalyses() {
  return (
    <section className="relative py-20">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex items-end justify-between">
          <div>
            <div className="text-xs uppercase tracking-widest text-primary">Live feed</div>
            <h2 className="font-display mt-2 text-3xl font-bold tracking-tight md:text-4xl">Recent analyses</h2>
          </div>
        </div>
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {recent.map((r, i) => (
            <motion.div
              key={r.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
              className="glass rounded-2xl p-5 transition hover:-translate-y-1 hover:shadow-elevated"
            >
              <div className="flex items-center gap-2 text-sm">
                <GitBranch className="h-4 w-4 text-primary" />
                <span className="font-mono font-medium">{r.name}</span>
              </div>
              <div className="mt-3 flex items-center justify-between text-xs text-muted-foreground">
                <span>{r.lang}</span>
                <span className="flex items-center gap-1"><Star className="h-3 w-3" /> {r.stars}</span>
              </div>
              <div className="mt-4 flex items-end justify-between">
                <div>
                  <div className="text-[11px] text-muted-foreground">Health</div>
                  <div className="text-gradient font-display text-2xl font-bold">{r.score}</div>
                </div>
                <div className="flex items-center gap-1 text-[11px] text-muted-foreground">
                  <Clock className="h-3 w-3" /> {r.when}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
