import { useEffect, useRef } from "react";
import mermaid from "mermaid";

mermaid.initialize({
  startOnLoad: false,
  theme: "dark",
  themeVariables: {
    background: "transparent",
    primaryColor: "#7c3aed",
    primaryTextColor: "#fafafa",
    primaryBorderColor: "#a78bfa",
    lineColor: "#a78bfa",
    secondaryColor: "#1e1b4b",
    tertiaryColor: "#0c0a1f",
    fontFamily: "Inter, system-ui, sans-serif",
  },
});

export function Mermaid({ chart }: { chart: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let active = true;
    const id = `m${Math.random().toString(36).slice(2, 9)}`;
    mermaid
      .render(id, chart)
      .then(({ svg }) => {
        if (active && ref.current) ref.current.innerHTML = svg;
      })
      .catch(() => {
        if (ref.current) ref.current.innerHTML = '<div class="text-sm text-muted-foreground">Diagram unavailable</div>';
      });
    return () => {
      active = false;
    };
  }, [chart]);

  return <div ref={ref} className="flex w-full justify-center overflow-x-auto" />;
}
