import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import AnimatedSection from "@/components/AnimatedSection";
import { CtaBand, EmptyState, PageHero } from "@/components/shared";
import { usePageTitle } from "@/lib/usePageTitle";
import { FaqArt } from "@/components/Illustrations";
import { I, Icon, type IconName } from "@/components/icons";
import { paymentConfigured } from "@/lib/content";

interface Faq { q: string; a: string; icon: IconName; group: string }

const faqs: Faq[] = [
  {
    group: "Consultations",
    icon: "calendarCheck",
    q: "How do I book a consultation?",
    a: "Use the booking page: choose a consultation type, a preferred date and time in East Africa Time, and briefly describe what you would like to discuss. GLC then contacts you by email to confirm the final appointment — the form is a request, not a confirmed booking.",
  },
  {
    group: "Consultations",
    icon: "clock",
    q: "Are the times on the booking form confirmed slots?",
    a: "No. They are your preferred times in East Africa Time (EAT). GLC confirms the actual appointment time with you directly, so pick what suits you best and mention any flexibility in your message.",
  },
  {
    group: "Consultations",
    icon: "compass",
    q: "I am not sure which service I need. Where do I start?",
    a: "Book a General Consultation. Most organizations arrive with a symptom rather than a diagnosis; the first conversation works out whether the leverage is in leadership development, structure, strategy, culture, coaching — or a combination.",
  },
  {
    group: "Working with GLC",
    icon: "users",
    q: "Who does GLC work with?",
    a: "CEOs and executives, enterprises, government institutions, startups and SMEs, NGOs, and educational institutions. The common thread is leaders who want their organization to perform at the level its strategy requires.",
  },
  {
    group: "Working with GLC",
    icon: "location",
    q: "Where is GLC based, and where do you work?",
    a: "GLC Consulting is based in Nairobi, Kenya, and works with clients across Africa and beyond. The exact meeting arrangement for your engagement is agreed when your consultation is confirmed.",
  },
  {
    group: "Working with GLC",
    icon: "agreement",
    q: "How does an engagement run?",
    a: "Four steps: listen first (deep engagement with your team), diagnose honestly (assessments and diagnostics), co-create the plan with your leaders, then deliver against agreed, measurable outcomes. Solutions are built with your people, not handed to them.",
  },
  {
    group: "Working with GLC",
    icon: "userStar",
    q: "What does executive coaching cover?",
    a: "One-on-one coaching for C-suite executives and senior leaders, team coaching programs, executive presence development, and conflict resolution. It sits within the Executive Coaching & Mentorship service — open that service page for the full detail.",
  },
  {
    group: "Books",
    icon: "book",
    q: "How do I order a book?",
    a: paymentConfigured()
      ? "Open the book, choose format and quantity, then pay by M-Pesa using the Paybill and account number shown in the order dialog. Send your M-Pesa confirmation by email or WhatsApp so GLC can deliver your copy."
      : "Open the book, choose format and quantity, then send the pre-filled order email. Online M-Pesa checkout is being set up, so GLC confirms availability, delivery and how to pay before anything is charged.",
  },
  {
    group: "Books",
    icon: "bag",
    q: "Can I order copies for my whole leadership team?",
    a: "Yes. Increase the quantity on the book page — the total updates as you go — and mention your team in the order email so GLC can confirm the full amount and delivery before payment.",
  },
  {
    group: "Books",
    icon: "phone",
    q: "Which formats are available?",
    a: "Each book lists its formats on its page — for example paperback and eBook. If you need a format that is not listed, email books@glcconsulting.com and ask.",
  },
  {
    group: "Insights",
    icon: "news",
    q: "How do I get new articles?",
    a: "Browse the Insights page, filter by category, or ask to join the GLC insights mailing list using the subscribe-by-email link in the footer. You can ask to be removed at any time.",
  },
  {
    group: "Insights",
    icon: "share",
    q: "Can I share an article with my team?",
    a: "Yes — every article page has a Share button that copies the link (or opens your device's share sheet), so you can send it to colleagues directly.",
  },
];

const groups = ["All", ...Array.from(new Set(faqs.map((f) => f.group)))];

const Faq = () => {
  usePageTitle("FAQ");
  const [open, setOpen] = useState<number | null>(0);
  const [group, setGroup] = useState("All");
  const [query, setQuery] = useState("");

  const shown = useMemo(() => {
    const q = query.trim().toLowerCase();
    return faqs.filter((f) =>
      (group === "All" || f.group === group) &&
      (!q || `${f.q} ${f.a}`.toLowerCase().includes(q)),
    );
  }, [group, query]);

  return (
    <div>
      <PageHero
        eyebrow="FAQ"
        title="Questions, answered plainly"
        description="How consultations work, who GLC partners with, and how book orders are handled. Anything else — email us or book a consultation."
        art={<FaqArt className="h-auto w-full" />}
      />

      <section className="section-padding">
        <div className="wrap grid items-start gap-12 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16">
          <AnimatedSection>
            <div className="lg:sticky lg:top-28">
              <label htmlFor="faq-search" className="field-label">Search questions</label>
              <div className="relative">
                <Icon icon={I.search} size={20} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground" />
                <input
                  id="faq-search"
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Try “M-Pesa” or “coaching”…"
                  className="field pl-11"
                />
              </div>
              <div className="mt-5 flex flex-wrap gap-2" role="group" aria-label="Filter questions by topic">
                {groups.map((g) => (
                  <button
                    key={g}
                    type="button"
                    aria-pressed={group === g}
                    onClick={() => setGroup(g)}
                    className={`chip ${group === g ? "chip-active" : ""}`}
                  >
                    {g}
                  </button>
                ))}
              </div>
              <div className="mt-8 rounded-md bg-forest-light p-6 text-cream">
                <Icon icon={I.message} size={18} className="text-tan" />
                <h2 className="mt-3 font-heading text-xl font-bold">Still unsure?</h2>
                <p className="mt-2 font-body text-sm leading-relaxed text-cream/80">
                  A general consultation is the fastest way to get a straight answer for your situation.
                </p>
                <Link to="/booking?service=General%20Consultation" className="btn-tan mt-5 w-full">
                  Book a general consultation
                </Link>
                <Link to="/contact" className="mt-3 block text-center font-body text-sm font-semibold text-tan-light underline">
                  Or contact GLC
                </Link>
              </div>
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.08}>
            {shown.length === 0 ? (
              <EmptyState
                icon="help"
                title="No questions match that search"
                text="Try a shorter term, or clear the topic filter."
                action={<button type="button" className="btn-forest" onClick={() => { setQuery(""); setGroup("All"); }}>Clear search</button>}
              />
            ) : (
              <div className="divide-y divide-border border-y border-border">
                {shown.map((faq) => {
                  const index = faqs.indexOf(faq);
                  const isOpen = open === index;
                  return (
                    <div key={faq.q}>
                      <h3>
                        <button
                          type="button"
                          aria-expanded={isOpen}
                          aria-controls={`faq-panel-${index}`}
                          onClick={() => setOpen(isOpen ? null : index)}
                          className="flex w-full items-center gap-4 py-5 text-left"
                        >
                          <Icon icon={I[faq.icon]} size={20} className="shrink-0 text-clay-dark" />
                          <span className="flex-1">
                            <span className="block font-body text-xs font-bold uppercase tracking-wider text-muted-foreground">{faq.group}</span>
                            <span className="mt-0.5 block font-heading text-lg font-bold leading-snug">{faq.q}</span>
                          </span>
                          <Icon icon={isOpen ? I.cancel : I.plus} size={20} className="shrink-0 text-clay-dark" />
                        </button>
                      </h3>
                      {isOpen && (
                        <div id={`faq-panel-${index}`} className="pb-6 pl-[42px] pr-2">
                          <p className="max-w-2xl font-body leading-relaxed text-muted-foreground">{faq.a}</p>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </AnimatedSection>
        </div>
      </section>

      <CtaBand />
    </div>
  );
};

export default Faq;
