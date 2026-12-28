import { FaWhatsapp, FaLinkedinIn, FaGithub } from "react-icons/fa";
import { HiLocationMarker, HiMail } from "react-icons/hi";

// ─── Company Stats (single source of truth) ────────────────────────
export const COMPANY_STATS = {
    projectsDelivered: "30+",
    clientSatisfaction: "98%",
    yearsExperience: "5+",
    clients: "50+",
    teamSize: "20+",
    countries: "10+",
};

// ─── Social Links ──────────────────────────────────────────────────
export const SOCIAL_LINKS = [
    {
        name: "LinkedIn",
        Icon: FaLinkedinIn,
        href: "https://linkedin.com/company/ojastech",
        color: "#0A66C2",
    },
    {
        name: "GitHub",
        Icon: FaGithub,
        href: "https://github.com/ojastechnologies",
        color: "#333",
    },
    {
        name: "WhatsApp",
        Icon: FaWhatsapp,
        href: "https://wa.me/+9779841185541",
        color: "#25D366",
    },
];

// ─── Contact Info ──────────────────────────────────────────────────
export const CONTACT_INFO = [
    {
        icon: HiLocationMarker,
        title: "Our Office Location",
        content: "Tokha - 03, Kathmandu, Nepal",
        href: "https://www.google.com/maps/search/?api=1&query=27.7664155,85.3339263",
    },
    {
        icon: HiMail,
        title: "Mail Us",
        content: "contact@ojastech.io",
        link: "mailto:contact@ojastech.io",
    },
];

// ─── Company Legal Registration (Official Docs) ────────────────────
export const COMPANY_LEGAL = {
    name: "Ojas Technologies Pvt. Ltd.",
    regNo: "285810/078/079",
    pan: "610234394",
    address: "Tokha - 03, Kathmandu, Nepal",
};

// ─── Company Email (used for contact form) ─────────────────────────
export const COMPANY_EMAIL = "contact@ojastech.io";

// ─── Navigation Items ──────────────────────────────────────────────
export const NAV_ITEMS = [
    { name: "Home", href: "/" },
    { name: "Capabilities", href: "/#ai" },
    { name: "Hire Developers", href: "/hire-developers" },
    { name: "Website Designs", href: "/website-designs" },
    { name: "Portfolio", href: "/portfolio" },
    { name: "Blog", href: "/blog" },
    { name: "About", href: "/about" },
    { name: "Contact", href: "/contact" },
];

// ─── Services List ─────────────────────────────────────────────────
export const SERVICES_LIST = [
    "Web Development",
    "Mobile Application",
    "Desktop Application",
    "Cloud & DevOps",
    "IT Outstaffing",
    "AI Automation",
    "RAG & LLM Integration",
];

// ─── Featured SearchMED Product Suite ──────────────────────────────
export const SEARCHMED_URL = "https://searchmed.com";
export const SEARCHMED_PROVIDER_APP_URL = "https://provider.searchmed.com";
export const SEARCHMED_DESKTOP_APP_URL =
    "https://apps.microsoft.com/detail/9pfdtw1mmhz6?hl=en-US&gl=US&ocid=pdpshare";
export const SEARCHMED_ANDROID_APP_URL =
    "https://play.google.com/store/apps/details?id=com.searchmed.portal&pli=1";
export const SEARCHMED_PATIENT_APP_URL =
    "https://apps.apple.com/us/app/searchmed-patient-portal/id6745996128";

// ─── Ojas Products ─────────────────────────────────────────────────
export const EASYSHRAM_URL = "https://easyshram.com";
export const EASYSHRAM_APP_URL = "https://app.easyshram.com";
