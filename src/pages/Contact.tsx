import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import AnimatedSection from "@/components/AnimatedSection";
import { PageHero } from "@/components/shared";
import { usePageTitle } from "@/lib/usePageTitle";
import { ContactArt } from "@/components/Illustrations";
import { I, Icon } from "@/components/icons";
import { siteContact } from "@/data/services";
import { mailtoLink } from "@/lib/content";
import { toast } from "sonner";

const topics = ["General enquiry", "Consulting services", "Executive coaching", "Book order", "Speaking / workshops", "Partnership"];

const Contact = () => {
  usePageTitle("Contact");
  const [form, setForm] = useState({ name: "", email: "", topic: topics[0], message: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [composed, setComposed] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const found: Record<string, string> = {};
    if (form.name.trim().length < 2) found.name = "Enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) found.email = "Enter a valid email address.";
    if (form.message.trim().length < 10) found.message = "Write a short message (at least 10 characters).";
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    const to = form.topic === "Book order" ? siteContact.booksEmail : siteContact.email;
    const body = `${form.message}\n\n— ${form.name}\n${form.email}`;
    window.location.href = mailtoLink(to, `${form.topic} — GLC Consulting website`, body);
    setComposed(true);
    toast.success("Your email app should open with the message ready to send.");
  };

  const copyEmail = async (email: string) => {
    try {
      await navigator.clipboard.writeText(email);
      toast.success("Email address copied");
    } catch {
      toast.error("Copy failed — the address is shown on the page.");
    }
  };

  return (
    <div>
      <PageHero
        eyebrow="Contact"
        title="Get in touch with GLC"
        description="Questions about consulting, coaching or books — or ready to talk about your organization? Email us, send the form below, or book a consultation directly."
        art={<ContactArt className="h-auto w-full" />}
      >
        <Link to="/booking" className="btn-tan"><Icon icon={I.calendarCheck} size={18} /> Book a consultation</Link>
        <a href={`mailto:${siteContact.email}`} className="btn-outline-light"><Icon icon={I.mail} size={18} /> {siteContact.email}</a>
      </PageHero>

      <section className="section-padding">
        <div className="wrap grid items-start gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <AnimatedSection>
            <h2 className="font-heading text-3xl font-bold">Contact details</h2>
            <div className="clay-rule mt-4" aria-hidden="true" />
            <ul className="mt-8 space-y-7">
              <li className="flex gap-4">
                <Icon icon={I.mail} size={20} className="mt-0.5 shrink-0 text-clay-dark" />
                <div>
                  <h3 className="font-heading text-lg font-bold">Email</h3>
                  <a href={`mailto:${siteContact.email}`} className="font-body font-semibold text-clay-dark underline">{siteContact.email}</a>
                  <button type="button" onClick={() => void copyEmail(siteContact.email)} className="ml-3 inline-flex items-center gap-1 font-body text-sm font-semibold text-muted-foreground hover:text-forest">
                    <Icon icon={I.copy} size={18} /> Copy
                  </button>
                  <p className="mt-1 font-body text-sm text-muted-foreground">
                    Book orders: <a href={`mailto:${siteContact.booksEmail}`} className="font-semibold text-clay-dark underline">{siteContact.booksEmail}</a>
                  </p>
                </div>
              </li>
              <li className="flex gap-4">
                <Icon icon={I.location} size={20} className="mt-0.5 shrink-0 text-clay-dark" />
                <div>
                  <h3 className="font-heading text-lg font-bold">Office</h3>
                  <p className="font-body font-semibold">{siteContact.location}</p>
                  <p className="mt-1 font-body text-sm text-muted-foreground">Working with clients across Africa and beyond.</p>
                </div>
              </li>
              <li className="flex gap-4">
                <Icon icon={I.calendarCheck} size={20} className="mt-0.5 shrink-0 text-clay-dark" />
                <div>
                  <h3 className="font-heading text-lg font-bold">Consultations</h3>
                  <p className="font-body text-sm leading-relaxed text-muted-foreground">
                    By appointment. Choose a preferred date and time in East Africa Time and GLC will
                    confirm the final appointment with you.
                  </p>
                  <Link to="/booking" className="text-link mt-3">Book a consultation <Icon icon={I.arrowRight} size={20} /></Link>
                </div>
              </li>
              <li className="flex gap-4">
                <Icon icon={I.help} size={20} className="mt-0.5 shrink-0 text-clay-dark" />
                <div>
                  <h3 className="font-heading text-lg font-bold">Before you write</h3>
                  <p className="font-body text-sm leading-relaxed text-muted-foreground">
                    The FAQ covers how booking works, who GLC works with, and how book orders are handled.
                  </p>
                  <Link to="/faq" className="text-link mt-3">Read the FAQ <Icon icon={I.arrowRight} size={20} /></Link>
                </div>
              </li>
            </ul>

            <div className="mt-10 overflow-hidden rounded-md border border-border">
              <iframe
                title="Map of Nairobi, Kenya"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d255282.35853743!2d36.68218!3d-1.3028618!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x182f1172d84d49a7%3A0xf7cf0254b297924c!2sNairobi%2C%20Kenya!5e0!3m2!1sen!2sus!4v1"
                width="100%"
                height="260"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
            <p className="mt-2 font-body text-xs text-muted-foreground">Nairobi, Kenya — exact meeting location is confirmed with your appointment.</p>
          </AnimatedSection>

          <AnimatedSection delay={0.1}>
            <form onSubmit={handleSubmit} noValidate className="rounded-md border border-border bg-cream-dark/60 p-6 md:p-9">
              <h2 className="flex items-center gap-2.5 font-heading text-2xl font-bold">
                <Icon icon={I.send} size={18} className="text-clay-dark" /> Send a message
              </h2>
              <p className="mt-3 flex items-start gap-2.5 font-body text-sm leading-relaxed text-muted-foreground" role="note">
                <Icon icon={I.info} size={18} className="mt-0.5 shrink-0 text-clay-dark" />
                This form opens your own email app with the message addressed and ready — you press send
                there, so nothing is submitted behind your back.
              </p>
              <div className="mt-7 grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="ct-name" className="field-label">Your name *</label>
                  <input id="ct-name" className="field" autoComplete="name" maxLength={100} value={form.name}
                    aria-invalid={Boolean(errors.name)} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Your name" />
                  {errors.name && <p className="field-error" role="alert"><Icon icon={I.alert} size={20} /> {errors.name}</p>}
                </div>
                <div>
                  <label htmlFor="ct-email" className="field-label">Your email *</label>
                  <input id="ct-email" type="email" className="field" autoComplete="email" maxLength={255} value={form.email}
                    aria-invalid={Boolean(errors.email)} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="you@organization.com" />
                  {errors.email && <p className="field-error" role="alert"><Icon icon={I.alert} size={20} /> {errors.email}</p>}
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="ct-topic" className="field-label">Topic</label>
                  <select id="ct-topic" className="field" value={form.topic} onChange={(e) => setForm({ ...form, topic: e.target.value })}>
                    {topics.map((t) => <option key={t} value={t}>{t}</option>)}
                  </select>
                  {form.topic === "Book order" && (
                    <p className="mt-2 font-body text-sm text-muted-foreground">
                      Book orders go to {siteContact.booksEmail}. You can also order from the{" "}
                      <Link to="/books" className="font-semibold text-clay-dark underline">bookstore</Link>.
                    </p>
                  )}
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="ct-message" className="field-label">Message *</label>
                  <textarea id="ct-message" className="field resize-y" rows={6} maxLength={2000} value={form.message}
                    aria-invalid={Boolean(errors.message)} onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="How can GLC help?" />
                  {errors.message && <p className="field-error" role="alert"><Icon icon={I.alert} size={20} /> {errors.message}</p>}
                </div>
              </div>
              <button type="submit" className="btn-tan mt-6 px-8 py-3.5">
                <Icon icon={I.mail} size={18} /> Compose email to GLC
              </button>
              {composed && (
                <p className="mt-4 flex items-center gap-2 font-body text-sm font-semibold text-forest" role="status">
                  <Icon icon={I.checkCircle} size={18} className="text-clay-dark" />
                  Email composed — press send in your email app to deliver it.
                </p>
              )}
            </form>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
};

export default Contact;
