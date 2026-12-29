import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import PageHeader from "@/components/PageHeader";
import AnimatedSection from "@/components/AnimatedSection";
import { I, Icon, type IconName } from "@/components/icons";
import { paymentConfigured } from "@/lib/content";
import { usePageTitle } from "@/lib/usePageTitle";

interface Faq { q: string; a: string; icon: IconName; group: string }

const faqs: Faq[] = [
  { group: "Consultations", icon: "calendarCheck", q: "How do I book a consultation?",
    a: "Use the booking page: choose a consultation type, a preferred date and time in East Africa Time, and briefly describe what you would like to discuss. GLC then contacts you by email to confirm the final appointment — the form is a request, not a confirmed booking." },
  { group: "Consultations", icon: "clock", q: "Are the times on the booking form confirmed slots?",
    a: "No. They are your preferred times in East Africa Time (EAT). GLC confirms the actual appointment time with you directly, so pick what suits you best and mention any flexibility in your message." },
  { group: "Consultations", icon: "compass", q: "I am not sure which service I need. Where do I start?",
    a: "Book a General Consultation. Most organizations arrive with a symptom rather than a diagnosis; the first conversation works out whether the leverage is in leadership development, structure, strategy, culture, coaching — or a combination." },
  { group: "Working with GLC", icon: "users", q: "Who does GLC work with?",
    a: "CEOs and executives, enterprises, government institutions, startups and SMEs, NGOs, and educational institutions. The common thread is leaders who want their organization to perform at the level its strategy requires." },
  { group: "Working with GLC", icon: "location", q: "Where is GLC based, and where do you work?",
    a: "GLC Consulting is based in Nairobi, Kenya, and works with clients across Africa and beyond. The exact meeting arrangement for your engagement is agreed when your consultation is confirmed." },
  { group: "Working with GLC", icon: "agreement", q: "How does an engagement run?",
    a: "Four steps: listen first (deep engagement with your team), diagnose honestly (assessments and diagnostics), co-create the plan with your leaders, then deliver against agreed, measurable outcomes. Solutions are built with your people, not handed to them." },
  { group: "Working with GLC", icon: "userStar", q: "What does executive coaching cover?",
    a: "One-on-one coaching for C-suite executives and senior leaders, team coaching programs, executive presence development, and conflict resolution. It sits within the Executive Coaching & Mentorship service — open that service page for the full detail." },
  { group: "Books", icon: "book", q: "How do I order a book?",
    a: paymentConfigured()
      ? "Open the book, choose format and quantity, then pay by M-Pesa using the Paybill and account number shown in the order dialog. Send your M-Pesa confirmation by email or WhatsApp so GLC can deliver your copy."
      : "Open the book, choose format and quantity, then send the pre-filled order email. Online M-Pesa checkout is being set up, so GLC confirms availability, delivery and how to pay before anything is charged." },
  { group: "Books", icon: "bag", q: "Can I order copies for my whole leadership team?",
    a: "Yes. Increase the quantity on the book page — the total updates as you go — and mention your team in the order email so GLC can confirm the full amount and delivery before payment." },
  { group: "Books", icon: "phone", q: "Which formats are available?",
    a: "Each book lists its formats on its page — for example paperback and eBook. If you need a format that is not listed, email books@glcconsulting.com and ask." },
  { group: "Insights", icon: "news", q: "How do I get new articles?",
    a: "Browse the Blog page, filter by category, or ask to join the GLC insights mailing list using the subscribe-by-email form there. You can ask to be removed at any time." },
  { group: "Insights", icon: "share", q: "Can I share an article with my team?",
    a: "Yes — every article page has a Share button that copies the link (or opens your device's share sheet), so you can send it to colleagues directly." },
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
      (group === "All" || f.group === group) && (!q || `${f.q} ${f.a}`.toLowerCase().includes(q)));
  }, [group, query]);

  return (
    <div>
      <PageHeader
        label="FAQ"
        title={<>Questions, <span className="text-gold">Answered Plainly</span></>}
        intro="How consultations work, who GLC partners with, and how book orders are handled."
      />
      <section className="section-padding">
        <div className="wrap grid items-start gap-12 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16">
          <AnimatedSection>
            <div className="lg:sticky lg:top-28">
              <label htmlFor="faq-search" className="block font-body text-sm font-semibold text-foreground mb-2">Search questions</label>
              <div className="relative">
                <Icon icon={I.search} size={20} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground" />
                <input id="faq-search" type="search" value={query} onChange={(e) => setQuery(e.target.value)}
                  placeholder="e.g. book, coaching, delivery"
                  className="w-full rounded-xl border border-border bg-background py-3.5 pl-11 pr-4 font-body text-sm focus:outline-none focus:ring-2 focus:ring-gold/40" />
              </div>
              <div className="mt-6 flex flex-wrap gap-2" role="group" aria-label="Filter by topic">
                {groups.map((g) => (
                  <button key={g} onClick={() => setGroup(g)} aria-pressed={group === g}
                    className={`rounded-full px-4 py-2 font-body text-sm font-semibold transition-colors ${group === g ? "gold-gradient text-navy-dark" : "border border-border text-muted-foreground hover:border-gold hover:text-foreground"}`}>
                    {g}
                  </button>
                ))}
              </div>
              <p className="mt-8 font-body text-sm leading-relaxed text-muted-foreground">
                Anything else — <Link to="/contact" className="font-semibold text-gold-dark hover:underline">contact us</Link> or{" "}
                <Link to="/booking" className="font-semibold text-gold-dark hover:underline">book a consultation</Link>.
              </p>
            </div>
          </AnimatedSection>
          <AnimatedSection delay={0.08}>
            {shown.length === 0 ? (
              <div className="rounded-3xl border border-dashed border-border p-10 text-center">
                <Icon icon={I.help} size={36} className="mx-auto text-gold-dark" />
                <p className="mt-4 font-body text-muted-foreground">No questions match that search. Try another word, or ask us directly.</p>
              </div>
            ) : (
              <div className="space-y-4">
                {shown.map((faq, i) => {
                  const isOpen = open === i;
                  return (
                    <div key={faq.q} className="rounded-3xl border border-border bg-background">
                      <button onClick={() => setOpen(isOpen ? null : i)} aria-expanded={isOpen}
                        className="flex w-full items-center gap-4 p-6 text-left">
                        <Icon icon={I[faq.icon]} size={24} className="shrink-0 text-gold-dark" />
                        <span className="min-w-0 flex-1 font-heading text-xl font-normal text-foreground">{faq.q}</span>
                        <span className="hidden shrink-0 font-body text-xs font-semibold uppercase tracking-wider text-muted-foreground sm:block">{faq.group}</span>
                      </button>
                      {isOpen && <p className="px-6 pb-6 pl-[4.25rem] font-body leading-relaxed text-muted-foreground">{faq.a}</p>}
                    </div>
                  );
                })}
              </div>
            )}
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
};

export default Faq;
