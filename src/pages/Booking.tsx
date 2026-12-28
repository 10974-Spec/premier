import { useMemo, useState, type FormEvent } from "react";
import { Link, useSearchParams } from "react-router-dom";
import AnimatedSection from "@/components/AnimatedSection";
import { PageHero } from "@/components/shared";
import { usePageTitle } from "@/lib/usePageTitle";
import { BookingArt } from "@/components/Illustrations";
import { I, Icon } from "@/components/icons";
import { services, siteContact } from "@/data/services";
import { submitConsultationBooking, isSupabaseConfigured, type ConsultationBooking } from "@/lib/siteContent";
import { bookingSummary, mailtoLink, todayInNairobi, validateBooking, type BookingErrors } from "@/lib/content";
import { toast } from "sonner";

const consultationServices = [...services.map((s) => s.title), "General Consultation"];
const timeSlots = ["09:00", "10:00", "11:00", "12:00", "14:00", "15:00", "16:00"];
const emptyForm: ConsultationBooking = {
  name: "", email: "", phone: "", organization: "", service: "",
  preferred_date: "", preferred_time: "", message: "",
};

const Booking = () => {
  usePageTitle("Book a consultation");
  const [searchParams] = useSearchParams();
  const requested = searchParams.get("service") ?? "";
  const [form, setForm] = useState<ConsultationBooking>({
    ...emptyForm,
    service: consultationServices.includes(requested) ? requested : "",
  });
  const [errors, setErrors] = useState<BookingErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<"supabase" | "local" | null>(null);
  const connected = isSupabaseConfigured();

  const set = (key: keyof ConsultationBooking, value: string) => {
    setForm((f) => ({ ...f, [key]: value }));
    setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const summary = useMemo(() => bookingSummary(form), [form]);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const found = validateBooking(form);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      toast.error("Please fix the highlighted fields.");
      document.querySelector<HTMLElement>("[aria-invalid='true']")?.focus();
      return;
    }
    setSubmitting(true);
    try {
      const res = await submitConsultationBooking(form);
      setResult(res.mode);
      if (res.mode === "supabase") toast.success("Consultation request received.");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Unable to send your request. Please email GLC directly.");
    } finally {
      setSubmitting(false);
    }
  };

  const fieldError = (key: keyof ConsultationBooking) =>
    errors[key] ? (
      <p className="field-error" role="alert"><Icon icon={I.alert} size={20} /> {errors[key]}</p>
    ) : null;

  return (
    <div>
      <PageHero
        eyebrow="Book a consultation"
        title="Tell us what you are working on"
        description="Choose the consultation type and a preferred date and time in East Africa Time. GLC will contact you to confirm the final appointment — this form is a request, not a confirmed booking."
        art={<BookingArt className="h-auto w-full" />}
      />

      <section className="section-padding">
        <div className="wrap grid items-start gap-12 lg:grid-cols-[1.25fr_0.75fr] lg:gap-16">
          <AnimatedSection>
            {result ? (
              <div className="rounded-md border border-border bg-cream-dark/70 p-7 md:p-10" role="status">
                <Icon icon={result === "supabase" ? I.checkCircle : I.info} size={20} className="text-clay-dark" />
                <h2 className="mt-4 font-heading text-3xl font-bold">
                  {result === "supabase" ? "Request received" : "One more step to send it"}
                </h2>
                {result === "supabase" ? (
                  <p className="mt-3 max-w-xl font-body leading-relaxed text-muted-foreground">
                    Thank you, {form.name.split(" ")[0]}. Your {form.service} request for{" "}
                    {form.preferred_date} at {form.preferred_time} EAT is with GLC. We will contact you at{" "}
                    {form.email} to confirm the final appointment time.
                  </p>
                ) : (
                  <>
                    <p className="mt-3 max-w-xl font-body leading-relaxed text-muted-foreground">
                      Online booking is not connected on this site yet, so your request has only been saved
                      on this device — <strong className="text-foreground">GLC has not received it.</strong>{" "}
                      Send it now by email with everything pre-filled, and GLC will reply to confirm.
                    </p>
                    <div className="mt-6 flex flex-wrap gap-3">
                      <a
                        href={mailtoLink(siteContact.email, `Consultation request — ${form.service}`, summary)}
                        className="btn-tan"
                      >
                        <Icon icon={I.mail} size={18} /> Email this request to GLC
                      </a>
                      <button
                        type="button"
                        className="btn-outline"
                        onClick={() => void navigator.clipboard.writeText(summary).then(
                          () => toast.success("Request copied"),
                          () => toast.error("Copy failed — select the summary text manually."),
                        )}
                      >
                        <Icon icon={I.copy} size={18} /> Copy request
                      </button>
                    </div>
                  </>
                )}
                <pre className="mt-7 whitespace-pre-wrap rounded-md border border-border bg-background p-5 font-body text-sm leading-relaxed text-foreground/85">{summary}</pre>
                <div className="mt-7 flex flex-wrap gap-3">
                  <button type="button" className="btn-outline" onClick={() => { setResult(null); setForm(emptyForm); }}>
                    Make another request
                  </button>
                  <Link to="/services" className="btn-forest">Explore services</Link>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="rounded-md border border-border bg-background p-6 shadow-sm md:p-9">
                <h2 className="flex items-center gap-2.5 font-heading text-2xl font-bold">
                  <Icon icon={I.calendarCheck} size={20} className="text-clay-dark" /> Consultation request
                </h2>
                {!connected && (
                  <p className="mt-4 flex items-start gap-2.5 rounded-md bg-cream-dark p-4 font-body text-sm leading-relaxed text-muted-foreground" role="note">
                    <Icon icon={I.info} size={20} className="mt-0.5 shrink-0 text-clay-dark" />
                    Online booking is being connected. Fill this in and you will get a pre-filled email to
                    send to GLC — nothing is submitted silently.
                  </p>
                )}
                <div className="mt-7 grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="bk-name" className="field-label">Full name *</label>
                    <input id="bk-name" className="field" autoComplete="name" maxLength={100} value={form.name}
                      aria-invalid={Boolean(errors.name)} onChange={(e) => set("name", e.target.value)} placeholder="Your name" />
                    {fieldError("name")}
                  </div>
                  <div>
                    <label htmlFor="bk-email" className="field-label">Email *</label>
                    <input id="bk-email" type="email" className="field" autoComplete="email" maxLength={255} value={form.email}
                      aria-invalid={Boolean(errors.email)} onChange={(e) => set("email", e.target.value)} placeholder="you@organization.com" />
                    {fieldError("email")}
                  </div>
                  <div>
                    <label htmlFor="bk-phone" className="field-label">Phone <span className="font-medium text-muted-foreground">(optional)</span></label>
                    <input id="bk-phone" type="tel" className="field" autoComplete="tel" maxLength={20} value={form.phone}
                      aria-invalid={Boolean(errors.phone)} onChange={(e) => set("phone", e.target.value)} placeholder="+254 …" />
                    {fieldError("phone")}
                  </div>
                  <div>
                    <label htmlFor="bk-org" className="field-label">Organization <span className="font-medium text-muted-foreground">(optional)</span></label>
                    <input id="bk-org" className="field" autoComplete="organization" maxLength={100} value={form.organization}
                      onChange={(e) => set("organization", e.target.value)} placeholder="Your organization" />
                  </div>
                  <div className="sm:col-span-2">
                    <label htmlFor="bk-service" className="field-label">Consultation type *</label>
                    <select id="bk-service" className="field" value={form.service}
                      aria-invalid={Boolean(errors.service)} onChange={(e) => set("service", e.target.value)}>
                      <option value="" disabled>Select a consultation type</option>
                      {consultationServices.map((s) => <option key={s} value={s}>{s}</option>)}
                    </select>
                    {fieldError("service")}
                  </div>
                  <div>
                    <label htmlFor="bk-date" className="field-label">Preferred date *</label>
                    <input id="bk-date" type="date" className="field" min={todayInNairobi()} value={form.preferred_date}
                      aria-invalid={Boolean(errors.preferred_date)} onChange={(e) => set("preferred_date", e.target.value)} />
                    {fieldError("preferred_date")}
                  </div>
                  <div>
                    <label htmlFor="bk-time" className="field-label">Preferred time (EAT) *</label>
                    <select id="bk-time" className="field" value={form.preferred_time}
                      aria-invalid={Boolean(errors.preferred_time)} onChange={(e) => set("preferred_time", e.target.value)}>
                      <option value="" disabled>Select a time</option>
                      {timeSlots.map((t) => <option key={t} value={t}>{t} EAT</option>)}
                    </select>
                    {fieldError("preferred_time")}
                  </div>
                  <div className="sm:col-span-2">
                    <label htmlFor="bk-message" className="field-label">What would you like to discuss? *</label>
                    <textarea id="bk-message" className="field resize-y" rows={5} maxLength={1000} value={form.message}
                      aria-invalid={Boolean(errors.message)} onChange={(e) => set("message", e.target.value)}
                      placeholder="Briefly describe your organization, the challenge, and what a good outcome looks like." />
                    <p className="mt-1.5 text-right font-body text-xs text-muted-foreground">{form.message.length}/1000</p>
                    {fieldError("message")}
                  </div>
                </div>
                <button type="submit" disabled={submitting} className="btn-tan mt-6 w-full py-3.5 sm:w-auto sm:px-9">
                  <Icon icon={I.send} size={18} /> {submitting ? "Sending…" : "Request consultation"}
                </button>
                <p className="mt-4 font-body text-xs leading-relaxed text-muted-foreground">
                  Preferred times are in East Africa Time and are confirmed by GLC before the appointment.
                  See our <Link to="/privacy" className="font-semibold text-clay-dark underline">privacy policy</Link> for
                  how your details are used.
                </p>
              </form>
            )}
          </AnimatedSection>

          <AnimatedSection delay={0.1}>
            <aside className="space-y-6 lg:sticky lg:top-28">
              <div className="rounded-md bg-forest-light p-7 text-cream">
                <h2 className="font-heading text-xl font-bold">What happens next</h2>
                <ol className="mt-5 space-y-5">
                  {[
                    { icon: I.send, title: "You send the request", text: "Consultation type, preferred date and time (EAT), and what you want to discuss." },
                    { icon: I.mail, title: "GLC confirms with you", text: "We reply to your email to confirm the final appointment time and format." },
                    { icon: I.message, title: "We meet and diagnose", text: "The consultation focuses on your context and where the real leverage is." },
                    { icon: I.agreement, title: "You get a clear next step", text: "A tailored engagement proposal — or an honest steer if GLC is not the right fit." },
                  ].map((step, i) => (
                    <li key={step.title} className="flex gap-3.5">
                      <Icon icon={step.icon} size={20} className="mt-0.5 shrink-0 text-tan" />
                      <div>
                        <h3 className="font-heading text-base font-bold">{i + 1}. {step.title}</h3>
                        <p className="mt-0.5 font-body text-sm leading-relaxed text-cream/75">{step.text}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
              <div className="rounded-md border border-border p-6">
                <h3 className="flex items-center gap-2.5 font-heading text-lg font-bold">
                  <Icon icon={I.mail} size={20} className="text-clay-dark" /> Prefer email?
                </h3>
                <p className="mt-2 font-body text-sm leading-relaxed text-muted-foreground">
                  Write to <a href={`mailto:${siteContact.email}`} className="font-semibold text-clay-dark underline">{siteContact.email}</a> —
                  GLC is based in {siteContact.location} and works across Africa and beyond.
                </p>
                <Link to="/faq" className="text-link mt-4">Booking FAQ <Icon icon={I.arrowRight} size={20} /></Link>
              </div>
            </aside>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
};

export default Booking;
