import { Link } from "react-router-dom";
import AnimatedSection from "@/components/AnimatedSection";
import { PageHero } from "@/components/shared";
import { usePageTitle } from "@/lib/usePageTitle";
import { I, Icon, type IconName } from "@/components/icons";
import { siteContact } from "@/data/services";

interface Section { icon: IconName; heading: string; paragraphs: string[] }

const privacySections: Section[] = [
  {
    icon: "user",
    heading: "What we collect",
    paragraphs: [
      "When you request a consultation, we collect the details you provide: your name, email address, optional phone number and organization, the consultation type, your preferred date and time, and your message.",
      "When you order a book by email, we receive the order details in that email. If you ask to join the insights mailing list, we keep your email address for that list.",
    ],
  },
  {
    icon: "target",
    heading: "How we use it",
    paragraphs: [
      "Consultation details are used only to respond to your request, confirm your appointment, and prepare for our conversation. Book order details are used to confirm and deliver your order. Mailing-list addresses are used to send GLC insights.",
      "We do not sell your personal information, and we do not use consultation or order details for unrelated marketing.",
    ],
  },
  {
    icon: "lock",
    heading: "Where it is stored",
    paragraphs: [
      "Consultation requests submitted through the website are stored in GLC's database with access restricted to authorized GLC administrators. Email correspondence is kept in GLC's mailbox.",
      "If online booking is not connected, the website tells you plainly and your request is sent by your own email instead — it is not stored by the website.",
    ],
  },
  {
    icon: "shield",
    heading: "Your choices",
    paragraphs: [
      `You can ask what information GLC holds about you, ask for it to be corrected, or ask for it to be deleted, by emailing ${siteContact.email}. You can leave the insights mailing list at any time by replying and asking to be removed.`,
    ],
  },
  {
    icon: "globe",
    heading: "Third-party services",
    paragraphs: [
      "The contact page embeds a Google map of Nairobi; Google may collect usage data under its own privacy policy when that map loads. Book payments, when online checkout is active, are made through M-Pesa under Safaricom's terms — GLC never sees your M-Pesa PIN.",
    ],
  },
];

const termsSections: Section[] = [
  {
    icon: "agreement",
    heading: "Using this website",
    paragraphs: [
      "This website is operated by Churchill Okore Global Leadership Consulting (GLC Consulting), Nairobi, Kenya. By using the site you agree to these terms. Content is provided for general information about GLC's services, books and insights.",
    ],
  },
  {
    icon: "calendarCheck",
    heading: "Consultation requests",
    paragraphs: [
      "Submitting the booking form is a request for a consultation, not a confirmed appointment. Preferred dates and times are in East Africa Time, and the appointment is confirmed only when GLC replies to you directly. Consulting engagements are agreed separately in writing.",
    ],
  },
  {
    icon: "book",
    heading: "Book orders",
    paragraphs: [
      "Book prices are shown in Kenyan shillings (KES). An order is confirmed only when GLC replies confirming availability, the total amount, delivery arrangements and how to pay. Please do not send payment to any number that GLC has not confirmed to you.",
      "If a book arrives damaged or an eBook cannot be delivered, contact GLC promptly and we will put it right or refund the amount paid for that item.",
    ],
  },
  {
    icon: "file",
    heading: "Intellectual property",
    paragraphs: [
      "Articles, book content, the GLC name and logo, and other material on this site belong to GLC Consulting or their respective authors. You may share links to articles; please do not republish full articles or book content without written permission.",
    ],
  },
  {
    icon: "alert",
    heading: "No professional advice by website alone",
    paragraphs: [
      "Insights articles are general commentary on leadership and management. They are not a substitute for advice tailored to your organization, which is what a consultation or engagement provides.",
    ],
  },
  {
    icon: "mail",
    heading: "Contact",
    paragraphs: [
      `Questions about these terms: ${siteContact.email}. GLC may update this page as services change; the version published here is the current one.`,
    ],
  },
];

const LegalPage = ({ kind }: { kind: "privacy" | "terms" }) => {
  const isPrivacy = kind === "privacy";
  usePageTitle(isPrivacy ? "Privacy policy" : "Terms of use");
  const sections = isPrivacy ? privacySections : termsSections;

  return (
    <div>
      <PageHero
        eyebrow={isPrivacy ? "Privacy policy" : "Terms of use"}
        title={isPrivacy ? "How GLC handles your information" : "The plain-English terms"}
        description={
          isPrivacy
            ? "What we collect when you book a consultation or order a book, how we use it, and the choices you have."
            : "How consultation requests, book orders and this website's content work."
        }
      />
      <section className="section-padding">
        <div className="wrap grid items-start gap-12 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16">
          <AnimatedSection>
            <nav className="rounded-md bg-cream-dark p-6 lg:sticky lg:top-28" aria-label="On this page">
              <h2 className="font-heading text-lg font-bold">On this page</h2>
              <ul className="mt-4 space-y-2.5">
                {sections.map((s) => (
                  <li key={s.heading}>
                    <a href={`#${s.heading.toLowerCase().replace(/[^a-z]+/g, "-")}`} className="flex items-center gap-2.5 font-body text-sm font-semibold text-forest hover:text-clay-dark">
                      <Icon icon={I[s.icon]} size={18} className="shrink-0 text-clay-dark" /> {s.heading}
                    </a>
                  </li>
                ))}
              </ul>
              <div className="mt-6 border-t border-border pt-5 font-body text-sm text-muted-foreground">
                {isPrivacy ? (
                  <p>See also our <Link to="/terms" className="font-semibold text-clay-dark underline">terms of use</Link>.</p>
                ) : (
                  <p>See also our <Link to="/privacy" className="font-semibold text-clay-dark underline">privacy policy</Link>.</p>
                )}
              </div>
            </nav>
          </AnimatedSection>
          <AnimatedSection delay={0.08}>
            <div className="space-y-10">
              {sections.map((s) => (
                <section key={s.heading} id={s.heading.toLowerCase().replace(/[^a-z]+/g, "-")} className="scroll-mt-28">
                  <h2 className="flex items-center gap-3 font-heading text-2xl font-bold">
                    <Icon icon={I[s.icon]} size={20} className="shrink-0 text-clay-dark" /> {s.heading}
                  </h2>
                  {s.paragraphs.map((p, i) => (
                    <p key={i} className="mt-3 max-w-3xl font-body leading-relaxed text-muted-foreground">{p}</p>
                  ))}
                </section>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
};

export const Privacy = () => <LegalPage kind="privacy" />;
export const Terms = () => <LegalPage kind="terms" />;
