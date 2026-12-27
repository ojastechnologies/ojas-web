"use client";
import { Fragment } from "react";
import { IconType } from "react-icons";
import {
  HiAdjustments,
  HiChartBar,
  HiChatAlt,
  HiCollection,
  HiDatabase,
  HiDocumentDuplicate,
  HiEye,
  HiFilter,
  HiKey,
  HiLockClosed,
  HiRefresh,
  HiScissors,
  HiSearch,
  HiShieldCheck,
  HiSparkles,
} from "react-icons/hi";

interface Step { icon: IconType; title: string; detail: string; }

const ingest: Step[] = [
  { icon: HiDocumentDuplicate, title: "Your sources", detail: "PDFs, SharePoint, SQL, tickets" },
  { icon: HiScissors, title: "Parse & chunk", detail: "Layout-aware, tables & headings" },
  { icon: HiSparkles, title: "Embed", detail: "Tested for your domain" },
  { icon: HiDatabase, title: "Index", detail: "Azure AI Search or pgvector" },
];

const query: Step[] = [
  { icon: HiChatAlt, title: "Question", detail: "From your app, Teams, or API" },
  { icon: HiSearch, title: "Hybrid retrieval", detail: "Vector + keyword + ACL filter" },
  { icon: HiFilter, title: "Rerank", detail: "Keep only relevant passages" },
  { icon: HiShieldCheck, title: "Generate + guard", detail: "Cited answer & safety checks" },
];

const checks = [
  { icon: HiChartBar, title: "Evaluated before launch", desc: "Real-question test sets scored for accuracy and faithfulness." },
  { icon: HiLockClosed, title: "Your data stays yours", desc: "Deployed in your Azure tenant or VPC — no training on your data." },
  { icon: HiKey, title: "Permission-aware", desc: "Users only retrieve records they are authorized to see." },
  { icon: HiEye, title: "Observable", desc: "Traces, cost per answer, latency, and feedback in one view." },
  { icon: HiRefresh, title: "Always current", desc: "Incremental re-indexing when source documents update." },
  { icon: HiAdjustments, title: "Model-agnostic", desc: "Swap Azure OpenAI, Claude, or open models without a rewrite." },
];

function Connector({ vertical = false, delay = 0 }: { vertical?: boolean; delay?: number }) {
  const style = { animationDelay: `${delay}s` };
  return vertical ? (
    <div aria-hidden className="relative mx-auto w-px h-6 bg-white/25"><span className="packet packet-y" style={style} /></div>
  ) : (
    <div aria-hidden className="relative hidden lg:block flex-1 min-w-5 h-px self-center bg-white/25"><span className="packet packet-x" style={style} /></div>
  );
}

function Lane({ label, steps, dot }: { label: string; steps: Step[]; dot: string }) {
  return (
    <div className="rounded-2xl border border-white/15 bg-white/[0.08] p-5">
      <div className="flex items-center gap-2 mb-4">
        <span className={`w-2 h-2 rounded-full ${dot}`} />
        <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-white/80">{label}</span>
      </div>
      <div className="flex flex-col lg:flex-row lg:items-stretch">
        {steps.map((s, i) => (
          <Fragment key={s.title}>
            <div className="lg:w-44 xl:w-52 shrink-0 rounded-xl border border-white/15 bg-white/[0.09] p-4">
              <div className="flex items-center gap-2 mb-2">
                <span className="w-8 h-8 rounded-lg bg-white/15 flex items-center justify-center text-apricot-200"><s.icon className="w-4 h-4" /></span>
                <span className="font-mono text-[10px] text-white/70">0{i + 1}</span>
              </div>
              <div className="text-sm font-bold text-white">{s.title}</div>
              <div className="text-xs text-white/80 mt-1 leading-relaxed">{s.detail}</div>
            </div>
            {i < steps.length - 1 && (<><Connector delay={i * 0.7} /><div className="lg:hidden"><Connector vertical delay={i * 0.7} /></div></>)}
          </Fragment>
        ))}
      </div>
    </div>
  );
}

export function RagPipeline() {
  return (
    <section className="bleed-section !pt-0">
      <div id="rag" aria-hidden className="absolute -top-px scroll-mt-24" />
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-10">
        <div className="navy-surface rounded-[28px] p-7 sm:p-10 lg:p-14">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div>
              <span className="inline-block font-mono text-[11px] uppercase tracking-[0.14em] text-apricot-200 mb-2.5">
                Applied AI · RAG Pipelines, AI Assistants &amp; Agentic Workflows
              </span>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-[1.04]">
                Answers you can trace to the source.
              </h2>
            </div>
            <p className="text-[15px] text-white/80 max-w-md leading-relaxed">
              From domain AI assistants and enterprise copilots to multi-step agentic workflows, we engineer grounded ingestion, tool-calling agents, and evaluated retrieval.
            </p>
          </div>

          <div className="space-y-3">
            <Lane label="Ingestion · runs on document changes" steps={ingest} dot="bg-apricot-200" />
            <div className="flex justify-center" aria-hidden>
              <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-white/20 bg-navy-950/70 font-mono text-[10px] text-white/80">
                <HiCollection className="w-3 h-3 text-apricot-200" /> shared vector + keyword index
              </span>
            </div>
            <Lane label="Query · runs on every question" steps={query} dot="bg-emerald-300" />
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3.5 mt-8">
            {checks.map((c) => (
              <div key={c.title} className="rounded-2xl border border-white/15 bg-white/[0.07] p-4 flex gap-3.5">
                <c.icon className="w-5 h-5 text-apricot-200 shrink-0 mt-0.5" />
                <div>
                  <div className="text-sm font-bold text-white mb-0.5">{c.title}</div>
                  <div className="text-xs text-white/80 leading-relaxed">{c.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
