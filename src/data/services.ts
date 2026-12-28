import type { IconName } from "@/components/icons";

/**
 * The five GLC services, consolidated from the copy that was previously
 * duplicated (and drifting) across the home and services pages.
 * `whoFor`, `focus` and `process` are derived from the audiences and
 * approach already stated on the site — no new claims added.
 */
export interface Service {
  slug: string;
  title: string;
  short: string;
  description: string;
  icon: IconName;
  art: "leadership" | "structure" | "strategy" | "team" | "coaching";
  benefits: string[];
  whoFor: string[];
  focus: string[];
}

export const services: Service[] = [
  {
    slug: "strategic-leadership-development",
    title: "Strategic Leadership Development",
    short: "Cultivating visionary leaders who drive organizational success and sustainable growth.",
    description:
      "Our leadership programs cultivate the skills, mindset, and capabilities needed to lead in today's complex world — from individual assessment through to succession planning for the whole leadership pipeline.",
    icon: "compass",
    art: "leadership",
    benefits: ["360° leadership assessments", "Custom development roadmaps", "Leadership pipeline design", "Succession planning"],
    whoFor: ["CEOs & Executives", "Enterprises", "Government Institutions", "Educational Institutions"],
    focus: ["Leadership capability", "Succession readiness", "Pipeline depth"],
  },
  {
    slug: "organizational-transformation",
    title: "Organizational Transformation",
    short: "Redesigning structures, processes, and cultures to achieve peak performance.",
    description:
      "We help organizations redesign their structures, processes, and cultures for optimal performance — operating model first, then the processes and performance systems that make the new model stick.",
    icon: "hierarchy",
    art: "structure",
    benefits: ["Operating model design", "Process optimization", "Digital transformation", "Performance management systems"],
    whoFor: ["Enterprises", "Government Institutions", "NGOs", "Startups & SMEs"],
    focus: ["Operating model", "Process performance", "Digital readiness"],
  },
  {
    slug: "business-strategy-execution",
    title: "Business Strategy & Execution",
    short: "Translating strategic vision into actionable plans with measurable outcomes.",
    description:
      "Turning strategic vision into reality with actionable plans and measurable outcomes — market positioning, growth choices, and the KPI framework that shows whether the strategy is working.",
    icon: "analytics",
    art: "strategy",
    benefits: ["Market analysis & positioning", "Growth strategy development", "Strategic planning workshops", "KPI frameworks"],
    whoFor: ["CEOs & Executives", "Enterprises", "Startups & SMEs"],
    focus: ["Market position", "Growth choices", "Measurable execution"],
  },
  {
    slug: "corporate-culture-change-management",
    title: "Corporate Culture & Change Management",
    short: "Building resilient cultures that embrace change and foster innovation.",
    description:
      "Building resilient, adaptive cultures that embrace change and foster continuous innovation — starting with an honest read of the culture you have, then the engagement and communication that move it.",
    icon: "users",
    art: "team",
    benefits: ["Culture diagnostics", "Change readiness assessments", "Stakeholder engagement", "Communication strategies"],
    whoFor: ["Enterprises", "Government Institutions", "NGOs", "Educational Institutions"],
    focus: ["Culture health", "Change readiness", "Stakeholder alignment"],
  },
  {
    slug: "executive-coaching-mentorship",
    title: "Executive Coaching & Mentorship",
    short: "One-on-one coaching for C-suite executives and senior leaders.",
    description:
      "Personalized coaching for C-suite executives and senior leaders — one-on-one and team coaching that develops executive presence and works through the conflicts that come with senior roles.",
    icon: "userStar",
    art: "coaching",
    benefits: ["One-on-one coaching", "Team coaching programs", "Executive presence development", "Conflict resolution"],
    whoFor: ["CEOs & Executives", "Enterprises"],
    focus: ["Executive presence", "Decision quality", "Team dynamics"],
  },
];

export const serviceBySlug = (slug: string) => services.find((s) => s.slug === slug);

/** How an engagement works — from the partnership approach stated on the About page. */
export const engagementSteps = [
  {
    title: "Listen first",
    text: "We start with deep engagement with your team — your context, your constraints, and the challenge as you actually experience it.",
    icon: "message" as IconName,
  },
  {
    title: "Diagnose honestly",
    text: "Assessments and diagnostics show where leadership, structure, culture or strategy is helping — and where it is holding you back.",
    icon: "search" as IconName,
  },
  {
    title: "Co-create the plan",
    text: "Solutions are built with your leaders, not handed to them, so the plan fits your organization and your people own it.",
    icon: "agreement" as IconName,
  },
  {
    title: "Deliver measurable outcomes",
    text: "Work is tracked against agreed measures, so progress is visible and the change is built to last beyond the engagement.",
    icon: "chartUp" as IconName,
  },
];

export const values = [
  { icon: "idea" as IconName, title: "Innovation", text: "Pioneering fresh approaches to complex challenges." },
  { icon: "target" as IconName, title: "Excellence", text: "Delivering world-class results in every engagement." },
  { icon: "shield" as IconName, title: "Integrity", text: "Operating with transparency, honesty, and ethical standards." },
  { icon: "handshake" as IconName, title: "Collaboration", text: "Partnering with clients to co-create transformative solutions." },
  { icon: "chartUp" as IconName, title: "Resilience", text: "Building organizations that thrive through adversity." },
];

/**
 * Who GLC serves. Card detail is derived from the five services above —
 * each audience points at the service GLC already describes for them.
 */
export interface Audience {
  icon: IconName;
  label: string;
  art: "ceo" | "enterprise" | "government" | "startup" | "ngo" | "education";
  description: string;
  focus: { icon: IconName; label: string }[];
  serviceSlug: string;
  ctaLabel: string;
}

export const audiences: Audience[] = [
  {
    icon: "briefcase",
    label: "CEOs & Executives",
    art: "ceo",
    description:
      "Senior roles carry decisions nobody else can make. We coach chief executives and senior leaders one-on-one and in teams, building the presence, judgement and pipeline depth the top job demands.",
    focus: [
      { icon: "userStar", label: "One-on-one executive coaching" },
      { icon: "compass", label: "Executive presence & decision quality" },
      { icon: "hierarchy", label: "Succession & leadership pipeline" },
    ],
    serviceSlug: "executive-coaching-mentorship",
    ctaLabel: "Executive coaching",
  },
  {
    icon: "building",
    label: "Enterprises",
    art: "enterprise",
    description:
      "When structure, process or culture starts holding performance back, we help enterprises redesign how work actually flows — operating model first, then the systems that make the new model stick.",
    focus: [
      { icon: "hierarchy", label: "Operating model design" },
      { icon: "analytics", label: "Process & performance systems" },
      { icon: "users", label: "Culture & change readiness" },
    ],
    serviceSlug: "organizational-transformation",
    ctaLabel: "Organizational transformation",
  },
  {
    icon: "bank",
    label: "Government Institutions",
    art: "government",
    description:
      "Public institutions need leaders who can deliver through complexity and change. We develop strategic leadership capability, succession readiness and stakeholder alignment across the institution.",
    focus: [
      { icon: "compass", label: "Strategic leadership capability" },
      { icon: "hierarchy", label: "Pipeline design & succession planning" },
      { icon: "handshake", label: "Stakeholder engagement" },
    ],
    serviceSlug: "strategic-leadership-development",
    ctaLabel: "Strategic leadership",
  },
  {
    icon: "chartUp",
    label: "Startups & SMEs",
    art: "startup",
    description:
      "Growth exposes every weak system. We help founders and SME leaders turn vision into an actionable plan — market position, growth choices and the measures that show whether the strategy is working.",
    focus: [
      { icon: "search", label: "Market analysis & positioning" },
      { icon: "chartUp", label: "Growth strategy development" },
      { icon: "checklist", label: "KPI frameworks & execution" },
    ],
    serviceSlug: "business-strategy-execution",
    ctaLabel: "Strategy & execution",
  },
  {
    icon: "heart",
    label: "NGOs",
    art: "ngo",
    description:
      "Mission-driven teams still need resilient cultures and leaders who can carry change. We diagnose culture honestly, assess change readiness and align stakeholders around the work.",
    focus: [
      { icon: "heart", label: "Culture diagnostics" },
      { icon: "route", label: "Change readiness assessments" },
      { icon: "message", label: "Engagement & communication" },
    ],
    serviceSlug: "corporate-culture-change-management",
    ctaLabel: "Culture & change",
  },
  {
    icon: "graduation",
    label: "Educational Institutions",
    art: "education",
    description:
      "Schools and institutions rise with their leadership. We build leadership capability and pipeline depth so heads, deans and senior teams can lead learning communities through change.",
    focus: [
      { icon: "graduation", label: "Leadership capability development" },
      { icon: "hierarchy", label: "Pipeline & succession readiness" },
      { icon: "users", label: "Culture & change management" },
    ],
    serviceSlug: "strategic-leadership-development",
    ctaLabel: "Strategic leadership",
  },
];

/** Contact facts as published in the repo. Phone in payment.ts is still a placeholder — see lib/content. */
export const siteContact = {
  email: "info@glcconsulting.com",
  booksEmail: "books@glcconsulting.com",
  location: "Nairobi, Kenya",
};
