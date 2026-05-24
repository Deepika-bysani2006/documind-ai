import { motion } from "motion/react";
import {
  BotMessageSquare,
  Download,
  FileCode2,
  FileText,
  FolderTree,
  GraduationCap,
  Network,
  Workflow,
} from "lucide-react";

const features = [
  {
    icon: FileText,
    title: "AI README Generator",
    desc: "Creates polished project docs with install steps, usage examples, architecture notes, and contributor context.",
  },
  {
    icon: Network,
    title: "API Documentation",
    desc: "Detects routes, handlers, payloads, auth boundaries, and response patterns across the repository.",
  },
  {
    icon: Workflow,
    title: "Architecture Visualization",
    desc: "Turns code paths into readable Mermaid diagrams for services, data flow, and request lifecycles.",
  },
  {
    icon: FileCode2,
    title: "AI Code Explanations",
    desc: "Explains complex files, functions, and modules in plain language for faster debugging and review.",
  },
  {
    icon: GraduationCap,
    title: "Onboarding Generator",
    desc: "Builds a guided first-week path for new engineers with the files and concepts they need first.",
  },
  {
    icon: Download,
    title: "Export PDF/Markdown",
    desc: "Ships generated documentation to Markdown, PDF, or team workflows without losing structure.",
  },
];

export function Features() {
  return (
    <section id="features" className="relative px-4 py-24 sm:px-6">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="grid-bg absolute inset-0 opacity-60" />
        <div className="absolute left-1/2 top-1/2 h-[32rem] w-[32rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet-500/13 blur-3xl" />
      </div>

      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-3xl text-center">
          <div className="glass mx-auto inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium text-slate-300">
            <BotMessageSquare className="h-3.5 w-3.5 text-cyan-300" />
            Built for teams that ship faster than docs can keep up
          </div>
          <h2 className="mt-5 font-display text-4xl font-bold leading-tight text-white md:text-6xl">
            Every missing doc artifact, <span className="text-gradient">generated in one pass</span>
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-slate-300">
            DocuMind AI gives engineering teams the documentation layer they wish every repository already had.
          </p>
        </div>

        <div className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: index * 0.06 }}
              whileHover={{ y: -8, scale: 1.012 }}
              className="glass group relative min-h-[245px] overflow-hidden rounded-2xl p-6"
            >
              <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-300/50 to-transparent opacity-0 transition group-hover:opacity-100" />
              <div className="absolute -right-14 -top-14 h-36 w-36 rounded-full bg-cyan-300/10 blur-2xl transition group-hover:bg-violet-400/20" />
              <div className="relative z-10">
                <div className="mb-7 inline-grid h-14 w-14 place-items-center rounded-2xl bg-gradient-primary shadow-glow">
                  <feature.icon className="h-6 w-6 text-white" />
                </div>
                <h3 className="font-display text-2xl font-bold text-white">{feature.title}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-300">{feature.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
