---
title: "Agentic AI Workflows & Tool-Calling AI Assistants in .NET and Python: A Production Architecture Guide"
seoTitle: "Agentic AI Workflows in .NET: Production Guide"
description: "How to build reliable AI assistants and multi-step agentic workflows with Semantic Kernel, LangGraph, RAG, access controls and human approval steps."
date: "2026-11-18"
author: "Ojas Technologies"
tags: ["Agentic AI", "AI Assistants", "RAG", ".NET", "Semantic Kernel"]
readingTime: "9 min read"
---

Most first-generation business AI projects stopped at a single prompt-and-response chat box. That works for drafting emails, **but real business operations are multi-step**: an assistant needs to look up a customer's live contract in SQL, retrieve the relevant compliance clause via hybrid RAG, check calendar availability through an internal API, and draft an action for human approval — all while respecting the logged-in user's permissions.

That shift — from passive chat to **tool-calling AI assistants and bounded agentic workflows** — is where enterprise ROI actually lives in 2026. Here is how our Kathmandu engineering team designs and ships agentic systems in **.NET (Microsoft Semantic Kernel / `Microsoft.Extensions.AI`)** and **Python (LangGraph / FastAPI)** without sacrificing determinism, security, or cost control.

## Chatbot vs. RAG Assistant vs. Agentic Workflow

Before writing any orchestration code, pick the simplest tier that solves the business problem. Over-engineering an autonomous loop when a deterministic 3-step pipeline suffices adds latency, token cost, and failure modes.

| Architecture Tier | What It Does | Best Use Cases | Typical Latency |
| :--- | :--- | :--- | :--- |
| **1. Grounded RAG Assistant** | Retrieves permission-filtered passages from documents/DBs and answers with inline source citations. | Policy Q&A, clinical or legal reference search, internal knowledge copilots. | `1.2s – 3.0s` |
| **2. Tool-Calling AI Assistant** | Combines RAG with typed function calls (`getOrderStatus`, `bookAppointment`, `draftInvoice`). | Patient portals (like SearchMED's AI assistant), customer operations copilots, SaaS onboarding. | `2.0s – 5.5s` |
| **3. Multi-Step Agentic Workflow** | Plans, executes tools across systems, validates intermediate outputs, retries on schema errors, and pauses for human approval on state-changing writes. | Automated document compliance audits, claims triage, multi-source research & ERP reconciliation. | `5s – 45s` (async) |

## Core Reference Architecture for Production Agentic Systems

Every reliable agentic system we deploy on **Azure** or hybrid cloud separates **reasoning** from **enforcement**:

1. **Identity & ACL Context Propagation:** The user's OAuth2 / OpenIdDict JWT claims travel with every tool call and vector query. The LLM *never* decides what data a user is allowed to see — your `.NET` API and Azure AI Search / `pgvector` security filters enforce access at the data layer.
2. **Typed Tool Contracts (Strict JSON Schema):** Keep each tool narrow, strongly typed, and idempotent where possible. Read tools execute automatically; write or financial tools emit a **structured proposal** that requires user confirmation in the UI.
3. **Hybrid RAG as a Tool (Not Hardcoded Stuffing):** Instead of dumping 20 PDF chunks into every turn, expose your hybrid vector + BM25 + cross-encoder reranker as a callable retrieval tool so the agent fetches evidence only when needed and returns verifiable document citations.
4. **Step Budgets, Timeouts & Loop Breakers:** Cap every agentic run (`maxToolCalls = 6`, strict token and wall-clock budgets) so a malformed upstream API response can never trigger an infinite retry bill.

## Implementing Typed Tool-Calling in .NET 10 with Semantic Kernel

For companies running on the **Microsoft stack (`.NET 10`, ASP.NET Core, Blazor, Azure OpenAI)**, you don't need to bolt on a separate Python microservice just to ship an AI assistant. Using **Microsoft Semantic Kernel** alongside `Microsoft.Extensions.AI`, your existing C# domain services become strongly typed agent tools with dependency injection, OpenTelemetry tracing, and compile-time safety:

```csharp
using System.ComponentModel;
using Microsoft.SemanticKernel;

public sealed class SchedulingPlugin(IAppointmentService appointments, ICurrentUser user)
{
    [KernelFunction("find_available_slots")]
    [Description("Finds open appointment slots for a verified healthcare specialty and date range.")]
    public async Task<IReadOnlyList<SlotDto>> FindAvailableSlotsAsync(
        [Description("Medical specialty, e.g. Cardiology or Dermatology")] string specialty,
        [Description("ISO-8601 start date (YYYY-MM-DD)")] DateOnly fromDate,
        CancellationToken ct = default)
    {
        // Enforces tenant & HIPAA/ACL rules in C#, never in the prompt
        return await appointments.SearchOpenSlotsAsync(user.TenantId, specialty, fromDate, days: 7, ct);
    }

    [KernelFunction("propose_booking")]
    [Description("Creates a pending booking confirmation card for the user to approve in the UI.")]
    public BookingProposalDto ProposeBooking(
        [Description("Selected slot identifier")] Guid slotId,
        [Description("Short reason for visit supplied by the patient")] string reason)
    {
        // State-mutating actions return a pending proposal requiring explicit UI click confirmation
        return new BookingProposalDto(slotId, user.UserId, reason, RequiresHumanConfirmation: true);
    }
}
```

Notice the critical design pattern in `ProposeBooking`: **the agent prepares the transaction, while deterministic C# code and a human click commit it.** That single boundary eliminates prompt-injection write risks in healthcare, legal billing, and compliance software.

## Five Guardrails Every Agentic Workflow Needs Before Launch

When our team audits or rescues stalled AI pilots for US and European clients, the root cause is almost never the base model — it's missing engineering around the model:

- **1. Golden-Set Trajectory Evaluation:** Just like unit tests for C# APIs, maintain 50–150 real user scenarios testing *both* final answer faithfulness and whether the agent selected the right tool with valid arguments. (See our guide on [evaluating RAG systems before launch](/blog/how-to-evaluate-rag-system).)
- **2. Model-Agnostic Routing:** Route fast classification, intent extraction, and query rewriting to compact, low-latency models while reserving frontier reasoning models (Azure OpenAI GPT-4.1 / o-series or Anthropic Claude Sonnet) for synthesis and complex multi-tool planning.
- **3. Permission-Aware Retrieval:** Filter vector + keyword indexes *before* reranking so restricted HR, legal, or patient chunks never enter the prompt context. (Read more in [Permission-Aware RAG](/blog/permission-aware-rag-enterprise-ai).)
- **4. Streaming UX with Transparent Step Indicators:** Users tolerate a 4-second agentic turn effortlessly when the UI streams subtle status chips (*"Searching policy clauses…"*, *"Checking provider schedule…"*) and clickable citation badges.
- **5. Full OpenTelemetry Observability:** Log every tool call latency, token count, retrieval score, and thumbs-up/down signal per tenant so you know exact cost-per-resolution in production.

## When to Use Python (LangGraph + FastAPI) Alongside .NET

While `.NET` + Semantic Kernel is ideal when your core platform, auth, and business logic already live in C#, we pair **Python (`FastAPI` + `LangGraph`)** microservices when a workflow relies heavily on specialized document-layout OCR pipelines, custom open-weight model serving (`vLLM`), or graph-state checkpointing across long-running background research jobs. Communicating over internal gRPC or Azure Service Bus queues gives you the best of both ecosystems.

## Ship Production AI Assistants & Agentic Workflows With Ojas

At **Ojas Technologies**, we don't build throwaway AI demos. We integrate cited **RAG pipelines**, **domain AI assistants**, and **bounded agentic workflows** directly into production `.NET`, `Blazor`, `Next.js`, and `.NET MAUI` / `React Native` platforms.

→ [Explore our RAG & Agentic AI architecture](/#rag)  
→ [Hire dedicated .NET & Applied AI engineers](/hire-developers)  
→ [Talk to our Kathmandu engineering team](/contact)
