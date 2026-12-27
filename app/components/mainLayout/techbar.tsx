"use client";
import { IconType } from "react-icons";
import {
  SiAnthropic, SiBlazor, SiDocker, SiDotnet, SiFastapi, SiGithubactions,
  SiHuggingface, SiKubernetes, SiLangchain, SiNextdotjs, SiNodedotjs, SiOllama,
  SiOpenai, SiPostgresql, SiPython, SiReact, SiRedis, SiSupabase, SiTypescript,
} from "react-icons/si";
import { TbBrandAzure, TbBrandReactNative, TbVectorTriangle } from "react-icons/tb";

interface Tech { name: string; Icon: IconType; }

const engineeringStack: Tech[] = [
  { name: ".NET", Icon: SiDotnet }, { name: "Blazor", Icon: SiBlazor }, { name: ".NET MAUI (Mobile & Desktop)", Icon: SiDotnet },
  { name: "React", Icon: SiReact }, { name: "Next.js", Icon: SiNextdotjs }, { name: "React Native", Icon: TbBrandReactNative },
  { name: "TypeScript", Icon: SiTypescript }, { name: "Node.js", Icon: SiNodedotjs },
  { name: "Azure", Icon: TbBrandAzure }, { name: "PostgreSQL", Icon: SiPostgresql }, { name: "Supabase", Icon: SiSupabase },
  { name: "Redis", Icon: SiRedis }, { name: "Docker", Icon: SiDocker }, { name: "Kubernetes", Icon: SiKubernetes },
  { name: "GitHub Actions", Icon: SiGithubactions },
];

const aiStack: Tech[] = [
  { name: "Azure OpenAI", Icon: SiOpenai }, { name: "Claude", Icon: SiAnthropic }, { name: "LangChain", Icon: SiLangchain },
  { name: "Semantic Kernel", Icon: SiDotnet }, { name: "Azure AI Search", Icon: TbBrandAzure }, { name: "pgvector", Icon: TbVectorTriangle },
  { name: "Hugging Face", Icon: SiHuggingface }, { name: "Ollama", Icon: SiOllama }, { name: "Python", Icon: SiPython },
  { name: "FastAPI", Icon: SiFastapi },
];

function Row({ items, reverse = false, accent }: { items: Tech[]; reverse?: boolean; accent: string }) {
  const loop = [...items, ...items];
  return (
    <div className="marquee-mask overflow-hidden">
      <div className="flex w-max gap-3 animate-marquee hover:[animation-play-state:paused]" style={reverse ? { animationDirection: "reverse" } : undefined}>
        {loop.map((t, i) => (
          <div key={`${t.name}-${i}`} aria-hidden={i >= items.length} className="flex items-center gap-2 px-4 py-2.5 rounded-full border border-ink-950/[0.09] bg-white hover:border-apricot-500/40 transition-colors">
            <t.Icon className={`w-4 h-4 ${accent}`} />
            <span className="text-sm font-semibold text-ink-950 whitespace-nowrap">{t.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function TechBar() {
  return (
    <section className="bleed-band-peach !py-14 md:!py-16 overflow-hidden">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-10 mb-8 text-center">
        <p className="font-mono text-[11px] font-semibold text-ink-500 uppercase tracking-[0.16em]">
          Core engineering &amp; applied AI stack
        </p>
      </div>
      <div className="space-y-3">
        <Row items={engineeringStack} accent="text-navy-900" />
        <Row items={aiStack} reverse accent="text-apricot-500" />
      </div>
    </section>
  );
}
