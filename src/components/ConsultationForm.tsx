import { useState, type FormEvent } from "react";
import { toast } from "sonner";
import { I, Icon } from "@/components/icons";
import { bookingSummary, mailtoLink, todayInNairobi, validateBooking, type BookingErrors } from "@/lib/content";
import { submitConsultationBooking, type ConsultationBooking } from "@/lib/siteContent";
import { supabaseConfigured } from "@/lib/supabase";
import { consultationServices, siteContact } from "@/data/services";

const empty: ConsultationBooking = {
  name: "", email: "", phone: "", organization: "", service: "",
  preferred_date: "", preferred_time: "", message: "",
};

const inputClass = "w-full px-4 py-3.5 rounded-xl bg-background border border-border font-body text-sm focus:outline-none focus:ring-2 focus:ring-gold/40";
const labelClass = "block font-body text-sm font-semibold text-foreground mb-2";

/**
 * Consultation request form in the GLC 3.0 design. With Supabase connected it
 * saves the request; without it, it says so plainly, keeps a copy on the
 * visitor's device, and offers a pre-filled email — never a fake success.
 */
const ConsultationForm = ({ initialService = "", heading = "Request a Consultation" }: { initialService?: string; heading?: string }) => {
  const [form, setForm] = useState<ConsultationBooking>({
    ...empty,
    service: consultationServices.includes(initialService) ? initialService : "",
  });
  const [errors, setErrors] = useState<BookingErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [fallback, setFallback] = useState<string | null>(null);

  const set = (key: keyof ConsultationBooking, value: string) => {
    setForm((f) => ({ ...f, [key]: value }));
    setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const found = validateBooking(form);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      toast.error("Please check the highlighted fields.");
      return;
    }
    if (!supabaseConfigured) {
      try { localStorage.setItem("glc-booking-request", JSON.stringify(form)); } catch { /* private mode */ }
      setFallback(mailtoLink(siteContact.email, `Consultation request — ${form.service}`, bookingSummary(form)));
      toast.message("Online booking is being connected — send your request by email below.");
      return;
    }
    setSubmitting(true);
    try {
      await submitConsultationBooking(form);
      toast.success("Your consultation request has been received. We will contact you to confirm the time.");
      setForm(empty);
      setFallback(null);
    } catch (error) {
      setFallback(mailtoLink(siteContact.email, `Consultation request — ${form.service}`, bookingSummary(form)));
      toast.error(error instanceof Error ? error.message : "Unable to send your request. Please use the email option below.");
    } finally {
      setSubmitting(false);
    }
  };

  const fieldError = (key: keyof ConsultationBooking) =>
    errors[key] ? <p role="alert" className="mt-1.5 text-sm text-destructive">{errors[key]}</p> : null;

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-6 rounded-3xl border-t-4 border-gold bg-cream p-6 shadow-xl md:p-10">
      <h3 className="font-heading text-xl font-bold text-foreground mb-2">{heading}</h3>
      <div className="grid sm:grid-cols-2 gap-6">
        <div>
          <label htmlFor="name" className={labelClass}>Full Name *</label>
          <input id="name" required maxLength={100} autoComplete="name" value={form.name}
            onChange={(e) => set("name", e.target.value)} className={inputClass} placeholder="John Doe" />
          {fieldError("name")}
        </div>
        <div>
          <label htmlFor="email" className={labelClass}>Email *</label>
          <input id="email" required type="email" maxLength={255} autoComplete="email" value={form.email}
            onChange={(e) => set("email", e.target.value)} className={inputClass} placeholder="john@company.com" />
          {fieldError("email")}
        </div>
        <div>
          <label htmlFor="phone" className={labelClass}>Phone</label>
          <input id="phone" type="tel" autoComplete="tel" value={form.phone} maxLength={20}
            onChange={(e) => set("phone", e.target.value)} className={inputClass} placeholder="+254 7XX XXX XXX" />
          {fieldError("phone")}
        </div>
        <div>
          <label htmlFor="organization" className={labelClass}>Organization</label>
          <input id="organization" autoComplete="organization" value={form.organization} maxLength={100}
            onChange={(e) => set("organization", e.target.value)} className={inputClass} placeholder="Your Company" />
        </div>
        <div>
          <label htmlFor="service" className={labelClass}>Consultation type *</label>
          <select id="service" required value={form.service} onChange={(e) => set("service", e.target.value)} className={inputClass}>
            <option value="" disabled>Select a service</option>
            {consultationServices.map((service) => <option key={service} value={service}>{service}</option>)}
          </select>
          {fieldError("service")}
        </div>
        <div>
          <label htmlFor="date" className={labelClass}>Preferred date *</label>
          <input id="date" required type="date" min={todayInNairobi()} value={form.preferred_date}
            onChange={(e) => set("preferred_date", e.target.value)} className={inputClass} />
          {fieldError("preferred_date")}
        </div>
        <div>
          <label htmlFor="time" className={labelClass}>Preferred time (EAT) *</label>
          <input id="time" required type="time" value={form.preferred_time}
            onChange={(e) => set("preferred_time", e.target.value)} className={inputClass} />
          {fieldError("preferred_time")}
        </div>
      </div>
      <div>
        <label htmlFor="message" className={labelClass}>Message *</label>
        <textarea id="message" required maxLength={1000} rows={5} value={form.message}
          onChange={(e) => set("message", e.target.value)} className={`${inputClass} resize-none`}
          placeholder="Tell us briefly what you would like to discuss." />
        {fieldError("message")}
      </div>
      <button type="submit" disabled={submitting}
        className="inline-flex items-center gap-2 px-8 py-3 gold-gradient text-navy-dark font-body font-semibold text-sm uppercase tracking-wider rounded-full hover:opacity-90 transition-opacity disabled:cursor-wait disabled:opacity-60">
        <Icon icon={I.send} size={16} /> {submitting ? "Sending…" : "Request Consultation"}
      </button>
      <p className="text-sm text-muted-foreground">
        This is a request, not a confirmed appointment — GLC replies by email to confirm the final time (East Africa Time).
      </p>
      {fallback && (
        <div className="rounded-2xl border border-gold/40 bg-background p-5" role="status">
          <p className="font-body text-sm text-foreground">
            <strong>GLC has not received this yet.</strong> Online booking is being connected, so please send
            your request by email — it is pre-filled with everything you entered, and a copy is saved on this device.
          </p>
          <a href={fallback} className="mt-4 inline-flex items-center gap-2 px-6 py-3 gold-gradient text-navy-dark font-body font-semibold text-sm uppercase tracking-wider rounded-full hover:opacity-90 transition-opacity">
            <Icon icon={I.mail} size={16} /> Send request by email
          </a>
        </div>
      )}
    </form>
  );
};

export default ConsultationForm;
