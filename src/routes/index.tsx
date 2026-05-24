import { createFileRoute } from "@tanstack/react-router";
import { Toaster } from "sonner";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Workflow } from "@/components/Workflow";
import { Dashboard } from "@/components/Dashboard";
import { ChatAssistant } from "@/components/ChatAssistant";
import { HealthMetrics } from "@/components/HealthMetrics";
import { Features } from "@/components/Features";
import { Footer } from "@/components/Footer";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "DocuMind AI - AI Documentation Generator for Any Repository" },
      {
        name: "description",
        content:
          "DocuMind AI analyzes repositories and generates README docs, API references, diagrams, onboarding guides, and codebase intelligence.",
      },
      { property: "og:title", content: "DocuMind AI - The Future of Developer Documentation" },
      {
        property: "og:description",
        content: "AI-powered technical documentation generator for modern engineering teams.",
      },
      { property: "og:type", content: "website" },
    ],
  }),
});

function Index() {
  return (
    <main className="relative min-h-screen overflow-hidden">
      <Toaster theme="dark" position="top-right" />
      <Navbar />
      <Hero />
      <Workflow />
      <Dashboard active />
      <ChatAssistant />
      <HealthMetrics />
      <Features />
      <Footer />
    </main>
  );
}
