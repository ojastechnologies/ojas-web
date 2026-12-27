"use client";
import Link from "next/link";
import Image from "next/image";
import { useMemo, useState, type ReactNode } from "react";
import {
  HiChevronLeft, HiChevronRight, HiDesktopComputer,
  HiExternalLink, HiGlobeAlt, HiServer, HiSparkles,
} from "react-icons/hi";
import {
  SiBlazor, SiCss3, SiDotnet, SiHtml5, SiJavascript,
  SiNextdotjs, SiPostgresql, SiReact, SiSqlite, SiSupabase, SiTailwindcss, SiTypescript,
} from "react-icons/si";
import { FaAndroid, FaApple, FaWindows } from "react-icons/fa";
import { TbBrandAzure, TbBrandCSharp } from "react-icons/tb";
import { IconType } from "react-icons";
import { Navbar } from "../components/navbar";
import { Footer } from "../components/mainLayout/footer";
import { PhoneMockup } from "../components/phone-mockup";
import { BrowserMockup } from "../components/browser-mockup";
import { CountUp } from "@/app/components/motion";
import {
  SEARCHMED_ANDROID_APP_URL,
  SEARCHMED_DESKTOP_APP_URL,
  SEARCHMED_PATIENT_APP_URL,
  SEARCHMED_PROVIDER_APP_URL,
  SEARCHMED_URL,
} from "@/app/constants";

type Category = "All" | "Our Product" | "Healthcare" | "LegalTech" | "Web & Mobile";

interface ProjectLink { label: string; url: string; icon: IconType; }
interface Project {
  brandColor: string;
  category: Exclude<Category, "All">;
  title: string;
  client: string;
  location: string;
  description: string;
  services: string[];
  technologies: IconType[];
  techLabels?: string[];
  links: ProjectLink[];
  highlights: string[];
  outcomes?: { metric: string; label: string }[];
  apps: { name: string; platform: string; url?: string }[];
  logo: string;
  screenshots: { src: string; label: string }[];
  mockup?: { subtitle: string; features: { Icon: IconType; label: string }[] };
  site?: { url: string; tagline: string; monogram: string; logo?: string; surfaceClass?: string };
  logoTile?: string;
  featured: boolean;
}

const projects: Project[] = [
  {
    title: "easyShram",
    category: "Our Product",
    client: "Ojas Technologies Product",
    location: "Kathmandu, Nepal",
    description:
      "Compliance-first cloud platform built and operated by Ojas Technologies for licensed foreign-employment (manpower) agencies in Nepal — \"The worker's journey, managed.\" Streamlines candidate pipelines, job demands, interviews, documentation, visas, flights, fee collections, and post-departure welfare with bilingual English & Nepali support, dual Bikram Sambat (BS) / Gregorian (AD) calendars, audit-ready compliance workflows, and a public registered agency directory.",
    services: ["Product Engineering", "Full-Stack SaaS", "UI/UX Design", "Database & Auth", "Compliance Workflows"],
    technologies: [SiNextdotjs, SiReact, SiTypescript, SiPostgresql, SiTailwindcss],
    techLabels: ["Next.js", "React", "TypeScript", "PostgreSQL", "Tailwind CSS", "shadcn/ui", "Bilingual EN / नेपाली", "Dual BS / AD Calendar"],
    links: [
      { label: "Website", url: "https://easyshram.com", icon: HiGlobeAlt },
      { label: "Launch App", url: "https://app.easyshram.com", icon: HiExternalLink },
    ],
    highlights: [
      "End-to-end candidate pipeline from registration through interviews, visas, and flight departure",
      "Job demands, employer tracking, documentation, fee collections, and post-departure welfare",
      "Full bilingual interface in English and Nepali with dual Bikram Sambat (BS) & Gregorian (AD) dates",
      "Independent platform · Not affiliated with DoFE/FEIMS",
      "Public directory for looking up registered manpower agencies in Nepal",
      "Built in-house by Ojas Technologies on Next.js, React, TypeScript, and PostgreSQL",
    ],
    outcomes: [
      { metric: "EN / ने", label: "Bilingual interface" },
      { metric: "BS / AD", label: "Dual calendar tracking" },
      { metric: "Live", label: "Built & operated by Ojas" },
    ],
    apps: [{ name: "easyShram Web App", platform: "Web (Next.js)" }],
    logo: "/img/clients/easyshram.png",
    logoTile: "bg-ink-950",
    brandColor: "#1669B2",
    screenshots: [
      { src: "/img/portfolio/easyshram-web.png", label: "easyShram — Live Website Homepage" },
      { src: "/img/art/easyshram-3d.jpg", label: "easyShram — Product Visual" },
    ],
    featured: true,
  },
  {
    title: "SearchMED",
    category: "Healthcare",
    client: "SearchMED Inc.",
    location: "Fort Lauderdale, Florida",
    description:
      "A comprehensive, HIPAA-compliant healthcare ecosystem connecting patients with 4M+ verified US healthcare providers across web, Blazor provider portal, Windows desktop (.NET MAUI), and Android & iOS mobile apps. Features Dr. Find AI for personalized provider matching, real-time appointment scheduling, medication & vitals tracking, and secure private health reports.",
    services: ["Full-Stack Development", "Mobile App Development", "Desktop App Development", "Cloud Architecture", "Cloud Infrastructure Management", "AI Integration", "Security & Compliance"],
    technologies: [SiDotnet, TbBrandCSharp, SiBlazor, TbBrandAzure, SiSqlite, SiTypescript],
    techLabels: [".NET Core / C#", "Blazor", ".NET MVC", "Azure Cloud Services", ".NET MAUI (Mobile & Desktop)", "OpenIdDict Auth", "MSSQL & SQLite", "SignalR", "E2E Encryption", "GitHub Actions CI/CD"],
    links: [
      { label: "Website", url: SEARCHMED_URL, icon: HiGlobeAlt },
      { label: "Provider App", url: SEARCHMED_PROVIDER_APP_URL, icon: HiExternalLink },
      { label: "Desktop App (Microsoft Store)", url: SEARCHMED_DESKTOP_APP_URL, icon: FaWindows },
      { label: "Patient Portal (Android)", url: SEARCHMED_ANDROID_APP_URL, icon: FaAndroid },
      { label: "Patient Portal (iOS)", url: SEARCHMED_PATIENT_APP_URL, icon: FaApple },
    ],
    highlights: [
      "AI-powered healthcare provider search & matching (Dr. Find AI)",
      "HIPAA-compliant patient & provider ecosystem with end-to-end encrypted messaging",
      "Blazor-based SearchMED Provider App (provider.searchmed.com) for clinics & doctors",
      "Windows desktop SearchMED Scheduler app (.NET MAUI) live on Microsoft Store",
      "Cross-platform SearchMED Patient Portal (.NET MAUI) live on Google Play & App Store",
      "Real-time appointment scheduling, calendar sync, and integrated Stripe payments",
      "Centralized OpenIdDict SSO authentication server (auth.searchmed.net)",
      "Azure cloud infrastructure — App Services, Service Bus, Blob Storage, Notification Hubs, SignalR",
    ],
    apps: [
      { name: "SearchMED Web App", platform: "Web", url: SEARCHMED_URL },
      { name: "Auth Server", platform: "auth.searchmed.net (.NET MVC + OpenIdDict)" },
      { name: "SearchMED API", platform: ".NET Core Web API + MSSQL Database" },
    ],
    logo: "/img/clients/searchmed-mark.png",
    brandColor: "#1E3A8A",
    screenshots: [
      { src: "/img/portfolio/searchmed-web.png", label: "SearchMED — Latest Live Homepage (searchmed.com)" },
      { src: "/img/portfolio/searchmed-web-laptop.webp", label: "SearchMED — Provider Search on searchmed.com" },
      { src: "/img/portfolio/searchmed-provider-profile-laptop.webp", label: "SearchMED — Provider Profile & Online Booking" },
      { src: "/img/portfolio/searchmed-scheduler-imac.webp", label: "SearchMED Scheduler — Special Offers Workspace" },
      { src: "/img/portfolio/searchmed-patient-features.webp", label: "SearchMED — Booking, Vitals & Telemedicine Chat" },
    ],
    outcomes: [
      { metric: "4M+", label: "Verified US providers" },
      { metric: "50K+", label: "Monthly active patients" },
      { metric: "HIPAA", label: "Full compliance achieved" },
    ],
    featured: true,
  },
  {
    title: "SearchMED Provider App",
    category: "Healthcare",
    client: "SearchMED Inc.",
    location: "Fort Lauderdale, Florida",
    description:
      "Dedicated web portal (provider.searchmed.com) engineered with Blazor and .NET Core for doctors, clinics, and healthcare facilities on the SearchMED network. Enables providers to manage practice profiles, availability slots, patient appointments, billing workflows, and HIPAA-compliant encrypted messaging in real time.",
    services: ["Blazor Web Development", "Healthcare Portal", "Real-Time SignalR", "SSO Authentication", "HIPAA Security"],
    technologies: [SiDotnet, TbBrandCSharp, SiBlazor, TbBrandAzure],
    techLabels: ["Blazor", ".NET Core / C#", "OpenIdDict SSO", "SignalR Real-Time", "Azure App Services", "MSSQL", "Stripe Connect", "HIPAA Compliance"],
    links: [
      { label: "Provider App (provider.searchmed.com)", url: SEARCHMED_PROVIDER_APP_URL, icon: HiGlobeAlt },
      { label: "SearchMED Platform", url: SEARCHMED_URL, icon: HiExternalLink },
    ],
    highlights: [
      "Practice & specialist profile management synced with 4M+ provider directory",
      "Real-time appointment intake, approvals, rescheduling, and calendar availability",
      "End-to-end encrypted provider-to-patient messaging via Azure SignalR",
      "Unified single sign-on (SSO) backed by OpenIdDict & .NET Core identity",
      "Role-based clinic access for physicians, front-desk staff, and practice admins",
      "Seamless real-time sync with the Windows desktop SearchMED Scheduler & mobile Patient Portal",
    ],
    apps: [
      { name: "SearchMED Provider App", platform: "Web (Blazor)", url: SEARCHMED_PROVIDER_APP_URL },
    ],
    logo: "/img/clients/searchmed-mark.png",
    brandColor: "#1669B2",
    screenshots: [
      { src: "/img/portfolio/searchmed-provider-profile-laptop.webp", label: "SearchMED — Provider Profile & Online Booking" },
      { src: "/img/portfolio/searchmed-provider-web.png", label: "SearchMED Provider Portal — provider.searchmed.com" },
    ],
    featured: true,
  },
  {
    title: "SearchMED Scheduler (Desktop App)",
    category: "Healthcare",
    client: "SearchMED Inc.",
    location: "Fort Lauderdale, Florida",
    description:
      "Native Windows desktop scheduling and patient management application built with .NET MAUI and published on the Microsoft Store. Tailored for front-desk clinic teams and multi-provider healthcare facilities with drag-and-drop calendar scheduling, encrypted patient records, offline operation, and automatic cloud sync.",
    services: ["Desktop App Development", ".NET MAUI Multi-Platform", "Offline Sync Architecture", "Microsoft Store Release", "Security & Encryption"],
    technologies: [SiDotnet, TbBrandCSharp, TbBrandAzure, SiSqlite],
    techLabels: [".NET MAUI (Windows Desktop)", "C# / XAML", ".NET Desktop Runtime", "SQLite Offline Sync", "Azure Cloud Sync", "SignalR", "E2E Encryption", "Microsoft Store"],
    links: [
      { label: "Microsoft Store (Windows App)", url: SEARCHMED_DESKTOP_APP_URL, icon: FaWindows },
      { label: "Provider Web App", url: SEARCHMED_PROVIDER_APP_URL, icon: HiExternalLink },
    ],
    highlights: [
      "Published on Microsoft Store for Windows clinics & healthcare facilities",
      "Visual calendar with Day, Week, Month & Agenda views and block-time controls",
      "Encrypted patient profiles — medical history, insurance details & ID card images",
      "Offline-first SQLite storage that syncs automatically when connectivity returns",
      "Automated smart reminders for upcoming appointments, reschedules & cancellations",
      "Shared .NET MAUI C# domain & API client layer across desktop and mobile",
    ],
    apps: [
      { name: "SearchMED Scheduler", platform: "Windows Desktop (.NET MAUI)", url: SEARCHMED_DESKTOP_APP_URL },
    ],
    logo: "/img/clients/searchmed-mark.png",
    brandColor: "#1669B2",
    screenshots: [
      { src: "/img/portfolio/searchmed-scheduler-imac.webp", label: "SearchMED Scheduler — Special Offers Workspace" },
      { src: "/img/portfolio/searchmed-scheduler-desktop.png", label: "SearchMED Scheduler — Official Microsoft Store Windows App" },
    ],
    featured: true,
  },
  {
    title: "SearchMED Patient Portal",
    category: "Healthcare",
    client: "SearchMED Inc.",
    location: "Fort Lauderdale, Florida",
    description:
      "AI-powered patient record and healthcare management mobile app of the SearchMED platform, live on Google Play (Android) and the Apple App Store (iOS). Patients search doctors and specialists in seconds, chat with the AI health assistant, book or reschedule appointments, track medications, vitals & BMI, download health reports, and message providers over encrypted channels — built from a single .NET MAUI codebase.",
    services: ["Mobile App Development", ".NET MAUI (Android & iOS)", "AI Integration", "Security & Compliance", "Google Play & App Store Release"],
    technologies: [SiDotnet, TbBrandCSharp, TbBrandAzure, SiSqlite],
    techLabels: [".NET MAUI (Android & iOS)", "C#", "AI Health Assistant", "Azure App Services", "Azure Notification Hubs", "SignalR", "SQLite (Offline)", "OpenIdDict Auth", "E2E Encryption", "Stripe"],
    links: [
      { label: "Google Play (Android)", url: SEARCHMED_ANDROID_APP_URL, icon: FaAndroid },
      { label: "App Store (iOS)", url: SEARCHMED_PATIENT_APP_URL, icon: FaApple },
    ],
    highlights: [
      "Live on Google Play (Android) and Apple App Store (iOS) from one .NET MAUI codebase",
      "All-in-one patient dashboard: Appointments, Vitals, My Med Tracker, Symptoms & BMI",
      "AI-powered health assistant for symptom guidance and instant provider matching",
      "Quick provider search across doctors, hospitals & specialists with Provider Watchlist",
      "Downloadable private health reports plus parent/child family profile switching",
      "Encrypted in-transit communications & offline-capable SQLite local storage",
    ],
    apps: [
      { name: "SearchMED Patient Portal (Android)", platform: "Android (.NET MAUI)", url: SEARCHMED_ANDROID_APP_URL },
      { name: "SearchMED Patient Portal (iOS)", platform: "iOS (.NET MAUI)", url: SEARCHMED_PATIENT_APP_URL },
    ],
    logo: "/img/clients/searchmed-mark.png",
    brandColor: "#1D4ED8",
    screenshots: [
      { src: "/img/portfolio/searchmed-patient-mobile.png", label: "SearchMED Patient Portal — Official Android & iOS App Screens" },
      { src: "/img/portfolio/searchmed-patient-features.webp", label: "SearchMED — Booking, Vitals & Telemedicine Chat" },
    ],
    featured: true,
  },
  {
    title: "LeanLaw Billing Platform",
    category: "LegalTech",
    client: "LeanLaw",
    location: "Boise, Idaho",
    description:
      "Cloud-based legal billing and practice management platform built on a microservices architecture. Helps law firms manage trust accounting, time tracking, invoice generation, and QuickBooks Online integration across Azure and Digital Ocean with Kubernetes orchestration.",
    services: ["Full-Stack Development", "Mobile App Development", "Cloud Architecture", "Cloud Infrastructure Management", "API Development", "Microservices", "CI/CD"],
    technologies: [SiDotnet, TbBrandCSharp, SiReact, SiTypescript],
    techLabels: [".NET Core / C#", "Azure Cloud (AKS, Service Bus, Blob Storage, Functions)", "MSSQL / Azure SQL", "Vue.js", "React Native", "Kubernetes & Docker", "RabbitMQ", "Digital Ocean", "JavaScript / TypeScript", "GitHub Actions CI/CD", "Microservices", "Graph API / GraphQL"],
    links: [
      { label: "Product", url: "https://next.myleanlaw.co", icon: HiGlobeAlt },
      { label: "Company Website", url: "https://leanlaw.co", icon: HiExternalLink },
      { label: "Android App", url: "https://play.google.com/store/apps/details?id=co.leanlaw.mobile", icon: HiExternalLink },
      { label: "iOS App", url: "https://apps.apple.com/us/app/leanlaw-legal-billing-tool/id1128609356", icon: HiExternalLink },
    ],
    highlights: [
      "Legal-specific billing & invoicing system",
      "Cross-platform mobile apps (React Native — iOS & Android)",
      "Microservices architecture with Kubernetes orchestration",
      "Trust accounting with compliance & QuickBooks Online sync",
      "Payment processing via Maxio, Stripe & Confido Legal",
      "Azure & Digital Ocean hybrid cloud with RabbitMQ queues",
    ],
    apps: [
      { name: "LeanLaw Web App", platform: "Vue.js" },
      { name: "LeanLaw Mobile App", platform: "Android (React Native)" },
      { name: "LeanLaw Mobile App", platform: "iOS (React Native)" },
      { name: "LeanLaw REST API", platform: ".NET Core Web API + MSSQL" },
      { name: "GraphQL API", platform: ".NET Core + GraphQL" },
      { name: "QuickBooks Sync Service", platform: ".NET Core Microservice" },
      { name: "Invoicing Service", platform: ".NET Core Microservice" },
      { name: "Payment Service", platform: ".NET Core Microservice" },
      { name: "Webhooks Service", platform: ".NET Core Microservice" },
      { name: "Email Service", platform: ".NET Core Microservice" },
      { name: "Background Services", platform: ".NET Core Workers" },
    ],
    logo: "/img/clients/leanlaw.png",
    brandColor: "#1669B2",
    screenshots: [{ src: "/img/portfolio/leanlaw-web.png", label: "LeanLaw — Legal Billing" }],
    outcomes: [
      { metric: "$2B+", label: "Invoices processed annually" },
      { metric: "1,000+", label: "Law firms served" },
      { metric: "99.9%", label: "Platform uptime" },
    ],
    featured: true,
  },
  {
    title: "Custom Filler",
    category: "Web & Mobile",
    client: "AeroTechLabs",
    location: "Fort Lauderdale, Florida",
    description:
      "Custom web platform developed for AeroTechLabs featuring a Next.js frontend combined with a Supabase-powered backend for real-time data, authentication, and Stripe payment integration.",
    services: ["Web Development", "UI/UX Design", "Backend Development"],
    technologies: [SiNextdotjs, SiReact, SiTypescript, SiTailwindcss, SiSupabase],
    techLabels: ["Next.js", "Supabase", "React", "TypeScript", "Tailwind CSS"],
    links: [{ label: "Website", url: "https://customfiller.com", icon: HiGlobeAlt }],
    highlights: ["Server-side rendering with Next.js", "Supabase backend integration for auth and database", "E-commerce features with Stripe payment integration", "Responsive design optimized for Core Web Vitals"],
    apps: [{ name: "Custom Filler Web App", platform: "Next.js / Supabase" }],
    logo: "/img/clients/aerotechlabs.png",
    logoTile: "bg-ink-950",
    brandColor: "#111827",
    screenshots: [{ src: "/img/portfolio/customfiller-web.png", label: "Custom Filler — Homepage" }],
    featured: false,
  },
  {
    title: "Vision Sign Advertising",
    category: "Web & Mobile",
    client: "Vision Sign Advertising",
    location: "Lalitpur, Nepal",
    description:
      "Complete digital presence for a printing, advertising, and event management company in Nepal featuring service showcasing, portfolio gallery, and client engagement tools.",
    services: ["Web Development", "UI/UX Design", "SEO"],
    technologies: [SiHtml5, SiCss3, SiJavascript],
    techLabels: ["HTML5", "CSS3", "JavaScript"],
    links: [{ label: "Website", url: "https://visionsignadvertising.com.np", icon: HiGlobeAlt }],
    highlights: ["Full branding & digital presence", "Service catalog & portfolio", "SEO optimized & mobile-responsive"],
    apps: [],
    logo: "/img/clients/visionsign.png",
    brandColor: "#C2410C",
    screenshots: [{ src: "/img/portfolio/visionsign-web.png", label: "Vision Sign — Homepage" }],
    featured: false,
  },
  {
    title: "Tarangini Foundation Website",
    category: "Web & Mobile",
    client: "Tarangini Foundation",
    location: "Kathmandu, Nepal",
    description:
      "Website for Tarangini Foundation (Tarangini Mahila Adhikar Prashikshen Kendra), a Kathmandu-based women's rights organization documenting feminist movements and supporting women human rights defenders.",
    services: ["Web Development", "UI/UX Design"],
    technologies: [],
    links: [{ label: "Website", url: "https://tarangini.org.np/", icon: HiGlobeAlt }],
    highlights: ["Public website for a Kathmandu-based women's rights organization", "Presents the foundation's mission, programs, and work"],
    apps: [{ name: "Tarangini Foundation Website", platform: "Web" }],
    logo: "",
    brandColor: "#BE185D",
    screenshots: [],
    site: { url: "tarangini.org.np", tagline: "Women's rights and feminist movement documentation, Kathmandu", monogram: "T" },
    featured: false,
  },
];

const clients = [
  {
    name: "SearchMED Inc.",
    contact: "Rafael Morel, CTO",
    location: "Fort Lauderdale, Florida",
    flag: "🇺🇸",
    logo: "/img/clients/searchmed-mark.png",
    products: [
      { name: "SearchMED Platform", url: SEARCHMED_URL },
      { name: "SearchMED Provider App", url: SEARCHMED_PROVIDER_APP_URL },
      { name: "SearchMED Scheduler (Windows)", url: SEARCHMED_DESKTOP_APP_URL },
      { name: "Patient Portal (Android)", url: SEARCHMED_ANDROID_APP_URL },
      { name: "Patient Portal (iOS)", url: SEARCHMED_PATIENT_APP_URL },
    ],
  },
  { name: "LeanLaw", contact: "Fred Willerup, CTO", location: "Boise, Idaho", flag: "🇺🇸", logo: "/img/clients/leanlaw.png", products: [{ name: "LeanLaw Billing Platform", url: "https://leanlaw.co" }] },
  { name: "AeroTechLabs", contact: "Scott Hofman, CEO", location: "Fort Lauderdale, Florida", flag: "🇺🇸", logo: "/img/clients/aerotechlabs.png", logoTile: "bg-ink-950 border-ink-950", products: [{ name: "Custom Filler", url: "https://customfiller.com" }] },
  { name: "Vision Sign Advertising", contact: "Basudev Adhikari, CEO", location: "Lalitpur, Nepal", flag: "🇳🇵", logo: "/img/clients/visionsign.png", products: [{ name: "Company website", url: "https://visionsignadvertising.com.np" }] },
  { name: "Tarangini Foundation", contact: "", location: "Kathmandu, Nepal", flag: "🇳🇵", logo: "", monogram: "T", products: [{ name: "Foundation website", url: "https://tarangini.org.np/" }] },
];

const CATEGORIES: Category[] = ["All", "Our Product", "Healthcare", "LegalTech", "Web & Mobile"];

function PlatformIcon({ platform }: { platform: string }) {
  const p = platform.toLowerCase();
  if (p.includes("ios")) return <FaApple className="w-3.5 h-3.5" />;
  if (p.includes("android")) return <FaAndroid className="w-3.5 h-3.5" />;
  if (p.includes("windows") || p.includes("desktop")) return <FaWindows className="w-3.5 h-3.5" />;
  if (p.includes("web") || p.includes("blazor") || p.includes("vue") || p.includes("next") || p.includes("html")) return <HiGlobeAlt className="w-3.5 h-3.5" />;
  if (p.includes("api") || p.includes("microservice") || p.includes("worker") || p.includes("graphql")) return <HiServer className="w-3.5 h-3.5" />;
  return <HiDesktopComputer className="w-3.5 h-3.5" />;
}
function PlatformLabel({ platform }: { platform: string }) {
  const p = platform.toLowerCase();
  if (p.includes("ios")) return "iOS";
  if (p.includes("android")) return "Android";
  if (p.includes("windows") || p.includes("desktop")) return "Desktop";
  if (p.includes("web") || p.includes("blazor") || p.includes("vue") || p.includes("next") || p.includes("html")) return "Web";
  if (p.includes("api") || p.includes("microservice") || p.includes("worker") || p.includes("graphql")) return "API";
  return "Web";
}
function hasMatchingLink(app: { name: string; platform: string; url?: string }, links: { label: string; url: string }[]): string | null {
  if (app.url) return app.url;
  const name = app.name.toLowerCase(); const platform = app.platform.toLowerCase();
  if (platform.includes("android")) for (const l of links) if (l.label.toLowerCase().includes("android")) return l.url;
  if (platform.includes("ios")) for (const l of links) if (l.label.toLowerCase().includes("ios")) return l.url;
  for (const l of links) {
    const label = l.label.toLowerCase();
    const nw = new Set(name.split(/\s+/)); const lw = new Set(label.split(/\s+/));
    if ([...nw].filter((w) => w.length > 2 && lw.has(w)).length >= 2) return l.url;
  }
  if (name.includes("web app") || name.includes("website")) for (const l of links) { const lbl = l.label.toLowerCase(); if (lbl === "website" || lbl === "product" || lbl === "company website") return l.url; }
  if (name.includes("portal")) { const isPatient = name.includes("patient"); for (const l of links) { const lbl = l.label.toLowerCase(); if (lbl.includes("portal")) { if (isPatient && lbl.includes("provider")) continue; return l.url; } } }
  if (name.includes("scheduler") || name.includes("desktop") || name.includes("windows") || platform.includes("windows")) for (const l of links) { const lbl = l.label.toLowerCase(); if (lbl.includes("scheduler") || lbl.includes("desktop") || lbl.includes("windows")) return l.url; }
  return null;
}
function computeAppsAndServices(items: Project[]) {
  const linkedApps: { name: string; platform: string; projectName: string; url: string }[] = [];
  const serviceGroups: { projectName: string; services: { name: string; platform: string }[] }[] = [];
  let totalAppCount = 0;
  for (const project of items) {
    totalAppCount += project.apps.length;
    const services: { name: string; platform: string }[] = [];
    for (const app of project.apps) {
      const url = hasMatchingLink(app, project.links);
      if (url) linkedApps.push({ name: app.name, platform: app.platform, projectName: project.title, url });
      else services.push({ name: app.name, platform: app.platform });
    }
    if (services.length > 0) serviceGroups.push({ projectName: project.title, services });
  }
  return { linkedApps, serviceGroups, totalAppCount };
}

function ScreenshotCarousel({ screenshots }: { screenshots: { src: string; label: string }[] }) {
  const [current, setCurrent] = useState(0);
  if (screenshots.length === 0) return null;
  return (
    <div className="relative">
      <div className="relative aspect-[16/10] rounded-2xl overflow-hidden bg-white border border-ink-950/10 shadow-sm">
        <Image src={screenshots[current].src} alt={screenshots[current].label} fill className="object-cover object-top" sizes="(max-width: 768px) 100vw, 50vw" />
      </div>
      <div className="mt-3 flex items-center justify-between gap-2">
        <p className="text-xs text-ink-500 font-mono truncate">{screenshots[current].label}</p>
        {screenshots.length > 1 && (
          <div className="flex items-center gap-1.5 shrink-0">
            <button type="button" aria-label="Previous screenshot" onClick={() => setCurrent((c) => (c - 1 + screenshots.length) % screenshots.length)} className="w-8 h-8 rounded-full bg-white border border-ink-950/15 flex items-center justify-center hover:border-apricot-500 transition-colors">
              <HiChevronLeft className="w-4 h-4" />
            </button>
            <button type="button" aria-label="Next screenshot" onClick={() => setCurrent((c) => (c + 1) % screenshots.length)} className="w-8 h-8 rounded-full bg-white border border-ink-950/15 flex items-center justify-center hover:border-apricot-500 transition-colors">
              <HiChevronRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

function Eyebrow({ children }: { children: ReactNode }) {
  return <h4 className="font-mono text-[10px] font-semibold text-ink-400 uppercase tracking-[0.14em] mb-2.5">{children}</h4>;
}

export default function PortfolioPage() {
  const [filter, setFilter] = useState<Category>("All");
  const { linkedApps, serviceGroups, totalAppCount } = useMemo(() => computeAppsAndServices(projects), []);
  const uniqueCountries = useMemo(() => new Set(clients.map((c) => c.location.split(",").pop()?.trim())).size, []);
  const visibleProjects = useMemo(() => (filter === "All" ? projects : projects.filter((p) => p.category === filter)), [filter]);

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://ojastech.io" },
      { "@type": "ListItem", position: 2, name: "Portfolio", item: "https://ojastech.io/portfolio" },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <main className="min-h-screen bg-pearl text-ink-950 overflow-x-clip">
        <Navbar />

        <section className="pt-[116px] md:pt-[132px] pb-12">
          <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-10">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-10">
              <div>
                <span className="bleed-eyebrow mb-3">Products, Portfolio &amp; Case Studies</span>
                <h1 className="font-display text-4xl sm:text-5xl lg:text-[60px] font-extrabold tracking-[-0.03em] leading-[1.0] text-ink-950 mb-4 max-w-3xl">
                  {totalAppCount}+ Apps Built for{" "}
                  <span className="text-navy-900">Global Clients.</span>
                </h1>
                <p className="bleed-sub">
                  Owned SaaS products like easyShram, HIPAA-compliant healthcare platforms, legal billing microservices, and modern web applications.
                </p>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 shrink-0">
                {[
                  { v: `${totalAppCount}+`, l: "Apps Built" },
                  { v: "4", l: "Platforms" },
                  { v: `${clients.length}`, l: "Clients" },
                  { v: `${uniqueCountries}`, l: "Countries" },
                ].map((s) => (
                  <div key={s.l} className="rounded-[18px] bg-peach border border-apricot-500/20 px-4 py-3.5 text-center">
                    <CountUp value={s.v} className="block font-display text-2xl font-extrabold text-navy-900" />
                    <div className="text-[11px] text-ink-500 mt-0.5">{s.l}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setFilter(cat)}
                  className={`px-4 py-2 rounded-full text-sm font-semibold border transition-all ${
                    filter === cat ? "bg-apricot-500 border-apricot-500 text-white shadow-sm" : "bg-white border-ink-950/15 text-ink-700 hover:border-navy-900/40"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </section>

        <section className="pb-16">
          <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-10 space-y-8">
            {visibleProjects.map((project) => (
              <article key={project.title} className="bleed-panel overflow-hidden">
                <div className="px-6 sm:px-8 py-4 flex flex-wrap items-center justify-between gap-3 bg-peach/70 border-b border-ink-950/[0.08]">
                  <div className="flex items-center gap-3 min-w-0">
                    {project.logo && (
                      <div className={`w-10 h-10 rounded-xl ${project.logoTile ?? "bg-white"} border border-ink-950/10 p-1.5 flex items-center justify-center shrink-0`}>
                        <Image src={project.logo} alt={project.title} width={28} height={28} className="object-contain" />
                      </div>
                    )}
                    <div className="min-w-0">
                      <h2 className="font-display text-lg sm:text-xl font-extrabold text-ink-950 leading-tight">{project.title}</h2>
                      <p className="text-xs text-ink-500 mt-0.5">{project.client} · {project.location}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="chip-bleed bg-white">{project.category}</span>
                    {project.featured && (
                      <span className="chip-navy inline-flex items-center gap-1"><HiSparkles className="w-3 h-3" /> Featured</span>
                    )}
                  </div>
                </div>

                <div className="grid lg:grid-cols-2">
                  <div className="p-6 sm:p-8 bg-pearl border-b lg:border-b-0 lg:border-r border-ink-950/[0.08] flex flex-col justify-center">
                    <ScreenshotCarousel screenshots={project.screenshots} />
                    {project.screenshots.length === 0 && project.site && (
                      <div className="py-4">
                        <BrowserMockup url={project.site.url} name={project.site.logo ? project.title : project.client} tagline={project.site.tagline} monogram={project.site.monogram} logo={project.site.logo} surfaceClass={project.site.surfaceClass} />
                      </div>
                    )}
                    {project.screenshots.length === 0 && project.mockup && (
                      <div className="py-4">
                        <PhoneMockup icon={project.logo} name={project.title} subtitle={project.mockup.subtitle} features={project.mockup.features} />
                      </div>
                    )}
                  </div>

                  <div className="p-6 sm:p-8 flex flex-col gap-5">
                    <p className="text-[15px] text-ink-700 leading-relaxed">{project.description}</p>
                    {project.outcomes && (
                      <div>
                        <Eyebrow>Business Impact</Eyebrow>
                        <div className="grid grid-cols-3 gap-2.5">
                          {project.outcomes.map((o, i) => (
                            <div key={i} className="text-center p-3 rounded-2xl bg-peach border border-apricot-500/15">
                              <CountUp value={o.metric} className="block font-display text-lg sm:text-2xl font-extrabold text-navy-900" />
                              <div className="text-[11px] text-ink-500 mt-0.5 leading-tight">{o.label}</div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                    <div className="flex flex-wrap gap-2">
                      {project.links.map((link, i) => (
                        <a key={i} href={link.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-full bg-white border border-ink-950/15 text-ink-950 hover:bg-navy-900 hover:border-navy-900 hover:text-white transition-colors">
                          <link.icon className="w-3.5 h-3.5" /> {link.label}
                        </a>
                      ))}
                    </div>
                    <div className="pt-4 border-t border-ink-950/[0.08]">
                      <Eyebrow>Highlights</Eyebrow>
                      <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-1.5">
                        {project.highlights.map((h, i) => (
                          <li key={i} className="flex items-start gap-2 text-xs text-ink-700">
                            <span className="mt-[6px] w-1.5 h-1.5 rounded-full bg-apricot-500 shrink-0" />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="flex flex-wrap gap-1.5 pt-2">
                      {(project.techLabels ?? []).map((t) => (<span key={t} className="chip-bleed font-mono">{t}</span>))}
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="bleed-band-peach">
          <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-10">
            <div className="mb-10">
              <span className="bleed-eyebrow mb-2.5">Application Portfolio</span>
              <h2 className="bleed-title text-3xl sm:text-5xl mb-3">Every app we&apos;ve built.</h2>
              <p className="text-ink-500">{totalAppCount} individual applications across web, mobile, desktop, and backend microservices.</p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {linkedApps.map((app, i) => (
                <div key={`app-${app.projectName}-${i}`} className="bleed-card p-5 flex flex-col">
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <h3 className="font-display text-[15px] font-extrabold text-ink-950 leading-snug">{app.name}</h3>
                    <a href={app.url} target="_blank" rel="noopener noreferrer" aria-label={`Open ${app.name}`} className="w-7 h-7 rounded-lg border border-ink-950/10 flex items-center justify-center text-ink-500 hover:text-white hover:bg-navy-900 transition-colors shrink-0">
                      <HiExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                  <div className="flex flex-wrap gap-1.5 mb-3">
                    <span className="chip-navy !text-[10px]"><PlatformIcon platform={app.platform} /> <PlatformLabel platform={app.platform} /></span>
                    <span className="chip-bleed !text-[10px] max-w-[150px] truncate">{app.projectName}</span>
                  </div>
                  <p className="text-[11px] font-mono text-ink-400 mt-auto">{app.platform}</p>
                </div>
              ))}
              {serviceGroups.map((group, i) => (
                <div key={`svc-${group.projectName}-${i}`} className={`rounded-[22px] border border-dashed border-navy-900/30 bg-white/90 p-5 flex flex-col ${group.projectName === "LeanLaw Billing Platform" ? "lg:col-span-2" : ""}`}>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="w-7 h-7 rounded-lg bg-navy-100 text-navy-900 flex items-center justify-center"><HiServer className="w-4 h-4" /></span>
                    <h3 className="font-display text-[15px] font-extrabold text-ink-950">Infrastructure &amp; Services</h3>
                  </div>
                  <span className="chip-bleed self-start !text-[10px] mb-3">{group.projectName}</span>
                  <div className={`space-y-1.5 ${group.projectName === "LeanLaw Billing Platform" ? "sm:columns-2 sm:gap-6 sm:space-y-0 [&>*]:sm:mb-1.5 [&>*]:break-inside-avoid" : ""}`}>
                    {group.services.map((svc, j) => (
                      <div key={j} className="text-xs text-ink-700 flex items-start gap-2">
                        <span className="mt-[6px] w-1 h-1 rounded-full bg-apricot-500 shrink-0" />
                        <span><strong className="text-ink-950">{svc.name}</strong> — {svc.platform}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bleed-section">
          <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-10">
            <div className="mb-10">
              <span className="bleed-eyebrow mb-2.5">Partnerships</span>
              <h2 className="bleed-title text-3xl sm:text-5xl">Our clients.</h2>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4 mb-16">
              {clients.map((client) => (
                <div key={client.name} className="bleed-panel p-6 text-center flex flex-col">
                  {client.logo ? (
                    <div className={`w-16 h-16 mx-auto mb-4 rounded-2xl border p-2.5 flex items-center justify-center ${"logoTile" in client ? client.logoTile : "bg-pearl border-ink-950/[0.08]"}`}>
                      <Image src={client.logo} alt={client.name} width={44} height={44} className="object-contain" />
                    </div>
                  ) : (
                    <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-rose-500 to-apricot-500 text-white font-display text-2xl font-extrabold flex items-center justify-center">
                      {client.monogram}
                    </div>
                  )}
                  <h3 className="font-display text-base font-extrabold text-ink-950 mb-1">{client.name}</h3>
                  {client.contact && <p className="text-xs text-ink-500 mb-0.5">{client.contact}</p>}
                  <p className="text-xs text-ink-400">{client.flag} {client.location}</p>
                  <div className="mt-auto pt-4 border-t border-ink-950/[0.08] flex flex-col items-center gap-1.5">
                    {client.products.map((product) => (
                      <a key={product.url} href={product.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-xs font-semibold text-navy-900 hover:text-apricot-600 transition-colors">
                        {product.name} <HiExternalLink className="w-3 h-3 shrink-0" />
                      </a>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="navy-surface rounded-[28px] px-6 py-14 md:py-16 text-center">
              <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-white mb-4">Ready to build something great?</h2>
              <p className="text-white/80 text-base md:text-lg mb-8 max-w-xl mx-auto">Let&apos;s discuss how we can bring your next platform, product, or squad to life.</p>
              <Link href="/#contact" className="btn-apricot !px-7 !py-3.5">
                Start a Conversation <HiExternalLink className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
