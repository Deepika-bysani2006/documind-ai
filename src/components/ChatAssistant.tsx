import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import ReactMarkdown from "react-markdown";
import { Bot, Braces, FileSearch, Send, Sparkles, User } from "lucide-react";
import { mockChat, mockChatReplies } from "@/lib/mock-data";

type Msg = { role: "user" | "assistant"; content: string };

const suggestions = [
  "Explain auth.py",
  "How does authentication work?",
  "Explain backend architecture",
  "Where is checkout risk?",
  "How is the project tested?",
];

function pickReply(question: string): string {
  const value = question.toLowerCase();
  if (value.includes("auth")) return mockChatReplies.auth;
  if (value.includes("architecture") || value.includes("backend")) return mockChatReplies.framework;
  if (value.includes("database") || value.includes("data")) return mockChatReplies.database;
  if (value.includes("checkout") || value.includes("risk") || value.includes("stripe")) return mockChatReplies.checkout;
  if (value.includes("test")) return mockChatReplies.test;
  return `I found the strongest signal near \`lib/\` and the matching route handler under \`app/api\`. The short version: **${question.trim()}** is connected to shared services, server actions, and the generated architecture map.`;
}

export function ChatAssistant() {
  const [messages, setMessages] = useState<Msg[]>(mockChat);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, typing]);

  const send = (text: string) => {
    const question = text.trim();
    if (!question || typing) return;

    setMessages((existing) => [...existing, { role: "user", content: question }]);
    setInput("");
    setTyping(true);

    const reply = pickReply(question);
    window.setTimeout(() => {
      setMessages((existing) => [...existing, { role: "assistant", content: "" }]);
      let index = 0;
      const tokens = reply.split(/(\s+)/);
      const interval = window.setInterval(() => {
        index += 1;
        setMessages((existing) => {
          const copy = [...existing];
          copy[copy.length - 1] = { role: "assistant", content: tokens.slice(0, index).join("") };
          return copy;
        });
        if (index >= tokens.length) {
          window.clearInterval(interval);
          setTyping(false);
        }
      }, 22);
    }, 420);
  };

  return (
    <section id="chat" className="relative px-4 py-24 sm:px-6">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-[-6rem] top-28 h-80 w-80 rounded-full bg-blue-500/12 blur-3xl" />
        <div className="absolute right-[-8rem] top-40 h-96 w-96 rounded-full bg-violet-500/16 blur-3xl" />
      </div>

      <div className="mx-auto max-w-6xl">
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
          <div>
            <div className="glass inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium text-slate-300">
              <Sparkles className="h-3.5 w-3.5 text-cyan-300" />
              Repo-aware AI assistant
            </div>
            <h2 className="mt-5 font-display text-4xl font-bold leading-tight text-white md:text-6xl">
              Ask your codebase and get <span className="text-gradient">technical answers</span>
            </h2>
            <p className="mt-5 max-w-xl text-base leading-7 text-slate-300">
              DocuMind explains files, traces authentication, summarizes backend architecture, and turns repository context into answers engineers can trust.
            </p>

            <div className="mt-8 grid gap-3">
              {[
                ["Context window", "142 files indexed"],
                ["Answer grounding", "Routes, schemas, services"],
                ["Latency", "Streaming response"],
              ].map(([label, value]) => (
                <div key={label} className="glass flex items-center justify-between rounded-2xl p-4">
                  <div className="flex items-center gap-3 text-sm text-slate-300">
                    <FileSearch className="h-4 w-4 text-cyan-300" />
                    {label}
                  </div>
                  <div className="font-display text-sm font-bold text-white">{value}</div>
                </div>
              ))}
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.65 }}
            className="neon-border glass-strong overflow-hidden rounded-[2rem]"
          >
            <div className="flex items-center justify-between border-b border-white/10 bg-white/[0.04] px-5 py-4">
              <div className="flex items-center gap-3">
                <div className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-primary shadow-glow">
                  <Bot className="h-5 w-5 text-white" />
                </div>
                <div>
                  <div className="font-display text-lg font-bold text-white">DocuMind Assistant</div>
                  <div className="text-xs text-slate-400">Grounded in generated docs and repo files</div>
                </div>
              </div>
              <div className="hidden rounded-full border border-emerald-300/20 bg-emerald-300/10 px-3 py-1 text-xs text-emerald-200 sm:block">
                online
              </div>
            </div>

            <div ref={scrollRef} className="h-[470px] space-y-4 overflow-y-auto bg-[#050814]/70 p-5">
              <AnimatePresence initial={false}>
                {messages.map((message, index) => (
                  <motion.div
                    key={`${message.role}-${index}`}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`flex items-start gap-3 ${message.role === "user" ? "flex-row-reverse" : ""}`}
                  >
                    <div
                      className={`grid h-9 w-9 shrink-0 place-items-center rounded-xl ${
                        message.role === "user" ? "bg-white/10 text-white" : "bg-gradient-primary text-white shadow-glow"
                      }`}
                    >
                      {message.role === "user" ? <User className="h-4 w-4" /> : <Bot className="h-4 w-4" />}
                    </div>
                    <div
                      className={`prose-doc max-w-[82%] rounded-2xl px-4 py-3 text-sm ${
                        message.role === "user"
                          ? "bg-gradient-primary text-white"
                          : "border border-white/10 bg-white/[0.055]"
                      }`}
                    >
                      <ReactMarkdown>{message.content || "`streaming...`"}</ReactMarkdown>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>

              {typing && messages[messages.length - 1]?.role === "user" && (
                <div className="flex items-start gap-3">
                  <div className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-primary text-white shadow-glow">
                    <Bot className="h-4 w-4" />
                  </div>
                  <div className="flex items-center gap-1 rounded-2xl border border-white/10 bg-white/[0.055] px-4 py-3">
                    {[0, 1, 2].map((dot) => (
                      <motion.span
                        key={dot}
                        className="h-1.5 w-1.5 rounded-full bg-cyan-300"
                        animate={{ y: [0, -4, 0], opacity: [0.45, 1, 0.45] }}
                        transition={{ duration: 0.8, repeat: Infinity, delay: dot * 0.14 }}
                      />
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="border-t border-white/10 bg-white/[0.035] p-4">
              <div className="mb-3 flex flex-wrap gap-2">
                {suggestions.map((suggestion) => (
                  <button
                    key={suggestion}
                    onClick={() => send(suggestion)}
                    className="rounded-full border border-white/10 bg-white/[0.045] px-3 py-1.5 text-xs text-slate-300 transition hover:border-cyan-300/40 hover:text-white"
                  >
                    {suggestion}
                  </button>
                ))}
              </div>
              <form
                onSubmit={(event) => {
                  event.preventDefault();
                  send(input);
                }}
                className="flex items-center gap-2 rounded-2xl border border-cyan-300/20 bg-[#050814]/85 px-4 py-2 shadow-[0_0_34px_rgba(34,211,238,0.12)] focus-within:border-cyan-300/50"
              >
                <Braces className="h-4 w-4 shrink-0 text-cyan-300" />
                <input
                  value={input}
                  onChange={(event) => setInput(event.target.value)}
                  placeholder="Explain auth.py, backend architecture, or checkout risk"
                  className="min-w-0 flex-1 bg-transparent py-2 text-sm text-white outline-none placeholder:text-slate-500"
                />
                <button
                  type="submit"
                  disabled={!input.trim() || typing}
                  className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-gradient-primary text-white shadow-glow transition hover:scale-105 disabled:cursor-not-allowed disabled:opacity-45"
                  aria-label="Send message"
                >
                  <Send className="h-4 w-4" />
                </button>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
