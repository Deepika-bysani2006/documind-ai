import { motion } from "motion/react";
import { BotMessageSquare, BrainCircuit, FileText, GitBranch, ScanLine, Share2 } from "lucide-react";

const steps = [
  {
    icon: GitBranch,
    title: "Upload Repo",
    desc: "Paste a GitHub URL or drop a ZIP. DocuMind indexes the codebase and dependency graph.",
  },
  {
    icon: ScanLine,
    title: "AI Scans Code",
    desc: "Language models inspect files, routes, schemas, services, and integration points.",
  },
  {
    icon: BrainCircuit,
    title: "Understands Architecture",
    desc: "The system infers modules, request lifecycles, ownership boundaries, and hidden risks.",
  },
  {
    icon: FileText,
    title: "Generates Docs",
    desc: "README, setup guides, API docs, folder maps, and code explanations are written automatically.",
  },
  {
    icon: Share2,
    title: "Creates Diagrams",
    desc: "Mermaid architecture diagrams and data flows render from the discovered code paths.",
  },
  {
    icon: BotMessageSquare,
    title: "AI Chat Assistant",
    desc: "Ask targeted questions and get answers grounded in files, functions, and repository context.",
  },
];

export function Workflow() {
  return (
    <section id="workflow" className="relative px-4 py-24 sm:px-6">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-[-8rem] top-16 h-80 w-80 rounded-full bg-violet-500/18 blur-3xl" />
        <div className="absolute bottom-10 right-[-10rem] h-96 w-96 rounded-full bg-cyan-400/14 blur-3xl" />
      </div>

      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-3xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-120px" }}
            className="text-xs font-bold uppercase tracking-[0.34em] text-cyan-200"
          >
            AI Workflow
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-120px" }}
            transition={{ delay: 0.08 }}
            className="mt-4 font-display text-4xl font-bold leading-tight text-white md:text-6xl"
          >
            A living pipeline from <span className="text-gradient">code to knowledge</span>
          </motion.h2>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-slate-300">
            Every pass feels like a technical lead reading the repository, mapping the system, and packaging the answer for the next engineer.
          </p>
        </div>

        <div className="relative mt-16">
          <div className="absolute left-8 right-8 top-12 hidden h-px overflow-hidden bg-white/10 lg:block">
            <motion.div
              className="h-full w-1/3 bg-gradient-to-r from-transparent via-cyan-300 to-transparent"
              animate={{ x: ["-120%", "320%"] }}
              transition={{ duration: 4.4, repeat: Infinity, ease: "easeInOut" }}
            />
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-6">
            {steps.map((step, i) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.5, delay: i * 0.07 }}
                whileHover={{ y: -8, scale: 1.015 }}
                className="glass group relative min-h-[250px] overflow-hidden rounded-2xl p-5"
              >
                <div className="absolute -right-12 -top-12 h-32 w-32 rounded-full bg-cyan-300/10 blur-2xl transition group-hover:bg-violet-400/20" />
                <div className="relative z-10">
                  <div className="mb-6 flex items-center justify-between">
                    <div className="grid h-14 w-14 place-items-center rounded-2xl bg-gradient-primary shadow-glow">
                      <step.icon className="h-6 w-6 text-white" />
                    </div>
                    <span className="font-mono text-xs text-slate-500">0{i + 1}</span>
                  </div>
                  <h3 className="font-display text-xl font-bold text-white">{step.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-slate-300">{step.desc}</p>
                </div>
                <div className="absolute inset-x-5 bottom-0 h-px bg-gradient-to-r from-transparent via-cyan-300/70 to-transparent opacity-0 transition group-hover:opacity-100" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
