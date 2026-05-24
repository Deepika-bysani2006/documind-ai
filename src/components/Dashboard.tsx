import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import ReactMarkdown from "react-markdown";
import {
  BookOpen,
  Braces,
  Database,
  Download,
  File as FileIcon,
  FileDown,
  FileText,
  FolderTree,
  Gauge,
  Lightbulb,
  Network,
  Search,
  ShieldCheck,
  Workflow,
  Wrench,
} from "lucide-react";
import { toast } from "sonner";
import { mockDocs, mockFiles, mockMermaid, mockMetrics } from "@/lib/mock-data";
import { Mermaid } from "./Mermaid";

const tabs = [
  { id: "summary", label: "Brief", icon: BookOpen, content: mockDocs.summary },
  { id: "readme", label: "README", icon: FileText, content: mockDocs.readme },
  { id: "apis", label: "API Docs", icon: Network, content: mockDocs.apis },
  { id: "structure", label: "Folders", icon: FolderTree, content: mockDocs.structure },
  { id: "setup", label: "Setup", icon: Wrench, content: mockDocs.setup },
  { id: "architecture", label: "Diagram", icon: Workflow, content: mockDocs.architecture },
  { id: "insights", label: "Insights", icon: Lightbulb, content: mockDocs.insights },
] as const;

export function Dashboard({ active }: { active: boolean }) {
  const [tab, setTab] = useState<(typeof tabs)[number]["id"]>("summary");
  const [search, setSearch] = useState("");
  const current = tabs.find((item) => item.id === tab)!;
  const filteredFiles = useMemo(
    () => mockFiles.filter((file) => file.path.toLowerCase().includes(search.toLowerCase())),
    [search],
  );

  const exportMarkdown = () => {
    const blob = new Blob([current.content], { type: "text/markdown" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${current.id}.md`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success(`${current.label} exported`);
  };

  const exportPdf = () => {
    toast.info("PDF export queued for the demo workspace.");
  };

  return (
    <section id="dashboard" className="relative px-4 py-24 sm:px-6">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-1/3 h-[34rem] w-[34rem] -translate-x-1/2 rounded-full bg-blue-500/12 blur-3xl" />
        <div className="absolute inset-x-0 top-20 h-px bg-gradient-to-r from-transparent via-cyan-300/30 to-transparent" />
      </div>

      <div className="mx-auto max-w-7xl">
        <div className="mb-10 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <div className="text-xs font-bold uppercase tracking-[0.34em] text-violet-200">Documentation Dashboard Preview</div>
            <h2 className="mt-4 font-display text-4xl font-bold leading-tight text-white md:text-6xl">
              The command center for <span className="text-gradient">repository intelligence</span>
            </h2>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={exportMarkdown}
              className="glass inline-flex min-h-11 items-center gap-2 rounded-xl px-4 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              <Download className="h-4 w-4 text-cyan-300" />
              Markdown
            </button>
            <button
              onClick={exportPdf}
              className="glass inline-flex min-h-11 items-center gap-2 rounded-xl px-4 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              <FileDown className="h-4 w-4 text-violet-300" />
              PDF
            </button>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 34 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="neon-border glass-strong overflow-hidden rounded-[2rem]"
        >
          <div className="flex flex-col border-b border-white/10 bg-white/[0.035] px-5 py-4 md:flex-row md:items-center md:justify-between">
            <div className="flex items-center gap-3">
              <div className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-primary shadow-glow">
                <Gauge className="h-5 w-5 text-white" />
              </div>
              <div>
                <div className="font-display text-lg font-bold text-white">novacart / generated-docs</div>
                <div className="text-xs text-slate-400">142 files analyzed - 18,420 lines - 6 AI risk flags</div>
              </div>
            </div>
            <div className="mt-4 grid grid-cols-3 gap-2 text-center md:mt-0">
              {[
                ["Docs", "94%"],
                ["APIs", "18"],
                ["Diagrams", "7"],
              ].map(([label, value]) => (
                <div key={label} className="rounded-xl border border-white/10 bg-white/[0.04] px-4 py-2">
                  <div className="font-display text-lg font-bold text-white">{value}</div>
                  <div className="text-[10px] uppercase tracking-[0.18em] text-slate-500">{label}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="grid min-h-[720px] lg:grid-cols-[280px_1fr_310px]">
            <aside className="border-b border-white/10 bg-[#050814]/70 p-4 lg:border-b-0 lg:border-r">
              <div className="glass flex items-center gap-2 rounded-xl px-3 py-2">
                <Search className="h-4 w-4 text-slate-400" />
                <input
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="Search files"
                  className="w-full bg-transparent text-sm text-white outline-none placeholder:text-slate-500"
                />
              </div>

              <div className="mt-5 space-y-1">
                {tabs.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setTab(item.id)}
                    className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm transition ${
                      tab === item.id
                        ? "bg-gradient-primary font-semibold text-white shadow-glow"
                        : "text-slate-400 hover:bg-white/[0.07] hover:text-white"
                    }`}
                  >
                    <item.icon className="h-4 w-4" />
                    {item.label}
                  </button>
                ))}
              </div>

              <div className="mt-6 border-t border-white/10 pt-4">
                <div className="mb-3 text-xs font-bold uppercase tracking-[0.24em] text-slate-500">Repository Files</div>
                <div className="max-h-64 space-y-1 overflow-y-auto pr-1">
                  {filteredFiles.map((file) => (
                    <div
                      key={file.path}
                      className="group flex items-center justify-between gap-2 rounded-lg px-2 py-2 text-xs transition hover:bg-white/[0.07]"
                    >
                      <div className="flex min-w-0 items-center gap-2">
                        <FileIcon className="h-3.5 w-3.5 shrink-0 text-cyan-300/80" />
                        <span className="truncate font-mono text-slate-400 group-hover:text-white">{file.path}</span>
                      </div>
                      <span className="shrink-0 text-[10px] text-slate-600">{file.size}</span>
                    </div>
                  ))}
                </div>
              </div>
            </aside>

            <section className="min-w-0 bg-[#070b14]/54 p-4 sm:p-6">
              <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <div className="text-xs uppercase tracking-[0.24em] text-cyan-200">Markdown Preview</div>
                  <h3 className="mt-1 font-display text-2xl font-bold text-white">{current.label}</h3>
                </div>
                <div className="rounded-full border border-emerald-300/20 bg-emerald-300/10 px-3 py-1 text-xs text-emerald-200">
                  Live generated
                </div>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={tab}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.24 }}
                  className="rounded-2xl border border-white/10 bg-white/[0.035] p-5 sm:p-7"
                >
                  {!active ? (
                    <SkeletonDocs />
                  ) : tab === "architecture" ? (
                    <div className="space-y-6">
                      <div className="prose-doc">
                        <ReactMarkdown>{current.content}</ReactMarkdown>
                      </div>
                      <div className="rounded-2xl border border-cyan-300/20 bg-[#050814]/80 p-5">
                        <div className="mb-4 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.24em] text-cyan-200">
                          <Workflow className="h-4 w-4" />
                          Auto-generated Mermaid
                        </div>
                        <Mermaid chart={mockMermaid} />
                      </div>
                    </div>
                  ) : (
                    <div className="prose-doc">
                      <ReactMarkdown>{current.content}</ReactMarkdown>
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            </section>

            <aside className="border-t border-white/10 bg-[#050814]/70 p-4 lg:border-l lg:border-t-0">
              <div className="rounded-2xl border border-cyan-300/15 bg-cyan-300/[0.08] p-4">
                <div className="flex items-center gap-2 font-display text-lg font-bold text-white">
                  <Lightbulb className="h-5 w-5 text-cyan-300" />
                  AI Insights
                </div>
                <div className="mt-4 space-y-3">
                  {[
                    "Stripe webhook lacks end-to-end coverage.",
                    "Auth middleware is clean but role model is coarse.",
                    "Folder map is beginner-friendly after README generation.",
                  ].map((item) => (
                    <div key={item} className="rounded-xl border border-white/10 bg-white/[0.045] p-3 text-sm leading-6 text-slate-300">
                      {item}
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-4 rounded-2xl border border-white/10 bg-white/[0.04] p-4">
                <div className="flex items-center gap-2 font-display text-lg font-bold text-white">
                  <Database className="h-5 w-5 text-violet-300" />
                  Repo Metrics
                </div>
                <div className="mt-4 space-y-4">
                  {mockMetrics.languages.map((lang) => (
                    <div key={lang.name}>
                      <div className="mb-1 flex items-center justify-between text-xs text-slate-400">
                        <span>{lang.name}</span>
                        <span>{lang.pct}%</span>
                      </div>
                      <div className="h-2 overflow-hidden rounded-full bg-white/[0.08]">
                        <motion.div
                          className="h-full rounded-full"
                          style={{ background: lang.color }}
                          initial={{ width: 0 }}
                          whileInView={{ width: `${lang.pct}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.9, ease: "easeOut" }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-4 grid gap-3">
                {[
                  { icon: ShieldCheck, label: "Security notes", value: "4" },
                  { icon: Braces, label: "Code explanations", value: "216" },
                  { icon: FolderTree, label: "Folders mapped", value: "32" },
                ].map((item) => (
                  <div key={item.label} className="glass flex items-center justify-between rounded-2xl p-4">
                    <div className="flex items-center gap-3 text-sm text-slate-300">
                      <item.icon className="h-4 w-4 text-cyan-300" />
                      {item.label}
                    </div>
                    <div className="font-display text-xl font-bold text-white">{item.value}</div>
                  </div>
                ))}
              </div>
            </aside>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function SkeletonDocs() {
  return (
    <div className="space-y-3">
      {[82, 54, 93, 71, 88, 48, 64].map((width) => (
        <div key={width} className="relative h-4 overflow-hidden rounded-full bg-white/6" style={{ width: `${width}%` }}>
          <div className="absolute inset-0 animate-shimmer" />
        </div>
      ))}
    </div>
  );
}
