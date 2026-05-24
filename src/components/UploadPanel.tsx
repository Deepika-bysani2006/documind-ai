import { useCallback, useRef, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Upload, Link2, FileArchive, Loader2, CheckCircle2 } from "lucide-react";

const STEPS = [
  "Scanning repository",
  "Understanding code structure",
  "Detecting frameworks",
  "Generating documentation",
  "Building architecture summary",
];

export function UploadPanel({ onComplete }: { onComplete: () => void }) {
  const [mode, setMode] = useState<"upload" | "url">("upload");
  const [file, setFile] = useState<File | null>(null);
  const [url, setUrl] = useState("");
  const [progress, setProgress] = useState(0);
  const [step, setStep] = useState(-1);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [done, setDone] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const [drag, setDrag] = useState(false);

  const onDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setDrag(false);
    const f = e.dataTransfer.files?.[0];
    if (f) setFile(f);
  }, []);

  const start = () => {
    if (mode === "upload" && !file) return;
    if (mode === "url" && !url.trim()) return;
    setIsAnalyzing(true);
    setProgress(0);
    setStep(0);
    setDone(false);

    let p = 0;
    let s = 0;
    const tick = setInterval(() => {
      p += Math.random() * 8 + 4;
      if (p >= 100) {
        p = 100;
        clearInterval(tick);
        setProgress(100);
        setStep(STEPS.length - 1);
        setTimeout(() => {
          setDone(true);
          setIsAnalyzing(false);
          onComplete();
        }, 600);
        return;
      }
      const nextStep = Math.min(STEPS.length - 1, Math.floor((p / 100) * STEPS.length));
      if (nextStep !== s) {
        s = nextStep;
        setStep(s);
      }
      setProgress(p);
    }, 350);
  };

  return (
    <section id="analyze" className="relative py-24">
      <div className="mx-auto max-w-5xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-4xl font-bold tracking-tight md:text-5xl">
            Drop a repo, get <span className="text-gradient">instant docs</span>
          </h2>
          <p className="mt-4 text-muted-foreground">Upload a ZIP or paste a GitHub URL. We&rsquo;ll do the rest.</p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass-strong mt-10 rounded-3xl p-6 shadow-elevated md:p-8"
        >
          {/* Tabs */}
          <div className="glass mb-6 inline-flex rounded-xl p-1">
            <button
              onClick={() => setMode("upload")}
              className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition ${
                mode === "upload" ? "bg-gradient-primary text-primary-foreground shadow-glow" : "text-muted-foreground"
              }`}
            >
              <FileArchive className="h-4 w-4" /> ZIP upload
            </button>
            <button
              onClick={() => setMode("url")}
              className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition ${
                mode === "url" ? "bg-gradient-primary text-primary-foreground shadow-glow" : "text-muted-foreground"
              }`}
            >
              <Link2 className="h-4 w-4" /> GitHub URL
            </button>
          </div>

          {mode === "upload" ? (
            <div
              onDragOver={(e) => { e.preventDefault(); setDrag(true); }}
              onDragLeave={() => setDrag(false)}
              onDrop={onDrop}
              onClick={() => inputRef.current?.click()}
              className={`relative grid cursor-pointer place-items-center rounded-2xl border-2 border-dashed p-12 text-center transition ${
                drag ? "border-primary bg-primary/5" : "border-border hover:border-primary/60"
              }`}
            >
              <input
                ref={inputRef}
                type="file"
                accept=".zip"
                className="hidden"
                onChange={(e) => setFile(e.target.files?.[0] ?? null)}
              />
              <div className="bg-gradient-primary/20 mb-4 grid h-14 w-14 place-items-center rounded-2xl bg-primary/10 ring-1 ring-primary/30 animate-pulse-glow">
                <Upload className="h-6 w-6 text-primary" />
              </div>
              <div className="font-display text-lg font-semibold">
                {file ? file.name : "Drop your repository ZIP here"}
              </div>
              <div className="mt-1 text-sm text-muted-foreground">
                {file ? `${(file.size / 1024).toFixed(1)} KB · ready to analyze` : "or click to browse"}
              </div>
            </div>
          ) : (
            <div className="space-y-3">
              <label className="text-sm text-muted-foreground">GitHub repository URL</label>
              <div className="glass flex items-center gap-2 rounded-xl px-4 py-3 focus-within:ring-2 focus-within:ring-primary/60">
                <Link2 className="h-4 w-4 text-muted-foreground" />
                <input
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  placeholder="https://github.com/vercel/next.js"
                  className="w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground"
                />
              </div>
            </div>
          )}

          <button
            onClick={start}
            disabled={isAnalyzing || (mode === "upload" ? !file : !url.trim())}
            className="bg-gradient-primary mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-sm font-semibold text-primary-foreground shadow-glow transition hover:opacity-95 disabled:opacity-50"
          >
            {isAnalyzing ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" /> AI analyzing repository…
              </>
            ) : done ? (
              <>
                <CheckCircle2 className="h-4 w-4" /> Analysis complete · scroll down
              </>
            ) : (
              <>Run analysis</>
            )}
          </button>

          {/* Progress + steps */}
          <AnimatePresence>
            {(isAnalyzing || done) && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="mt-6 overflow-hidden"
              >
                <div className="relative h-2 w-full overflow-hidden rounded-full bg-white/5">
                  <motion.div
                    className="bg-gradient-primary h-full"
                    animate={{ width: `${progress}%` }}
                    transition={{ ease: "easeOut", duration: 0.3 }}
                  />
                  <div className="pointer-events-none absolute inset-0 animate-shimmer" />
                </div>

                <ul className="mt-5 grid gap-2">
                  {STEPS.map((s, i) => {
                    const state = i < step ? "done" : i === step ? "active" : "pending";
                    return (
                      <li key={s} className="flex items-center gap-3 text-sm">
                        <span
                          className={`grid h-6 w-6 place-items-center rounded-full text-[11px] ${
                            state === "done"
                              ? "bg-primary/20 text-primary"
                              : state === "active"
                              ? "bg-gradient-primary text-primary-foreground"
                              : "bg-white/5 text-muted-foreground"
                          }`}
                        >
                          {state === "done" ? <CheckCircle2 className="h-3.5 w-3.5" /> : state === "active" ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : i + 1}
                        </span>
                        <span className={state === "pending" ? "text-muted-foreground" : "text-foreground"}>{s}</span>
                      </li>
                    );
                  })}
                </ul>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
