import PageHeader from "@/components/PageHeader";
import { useState, type FormEvent } from "react";
import { useSearchParams } from "react-router-dom";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import AnimatedSection from "@/components/AnimatedSection";
import { toast } from "sonner";
import { submitConsultationBooking } from "@/lib/siteContent";

const todayInNairobi = () => new Intl.DateTimeFormat("en-CA", { timeZone: "Africa/Nairobi" }).format(new Date());
const consultationServices = [
  "Strategic Leadership Development",
  "Organizational Transformation",
  "Business Strategy & Execution",
  "Corporate Culture & Change Management",
  "Executive Coaching & Mentorship",
  "General Consultation",
];

const Contact = () => {
  const [searchParams] = useSearchParams();
  const requestedService = searchParams.get("service");
  const initialService = consultationServices.includes(requestedService ?? "") ? requestedService ?? "" : "";
  const [form, setForm] = useState({ name: "", email: "", phone: "", organization: "", service: initialService, preferred_date: "", preferred_time: "", message: "" });
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await submitConsultationBooking(form);
      toast.success("Your consultation request has been received. We will contact you to confirm the time.");
      setForm({ name: "", email: "", phone: "", organization: "", service: "", preferred_date: "", preferred_time: "", message: "" });
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Unable to send your request. Please contact us directly.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      <PageHeader label="Contact Us" title={<>Get <span className="text-gold">In Touch</span></>} intro="Ready to transform your organization? We'd love to hear from you." />

      <section className="section-padding">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-5 gap-12">
          {/* Contact Info */}
          <div className="lg:col-span-2 space-y-8">
            <AnimatedSection>
              <h2 className="font-heading text-3xl font-normal text-foreground mb-6">Contact Information</h2>
              <div className="space-y-6">
                {[
                  { icon: Mail, label: "Email", value: "info@glcconsulting.com" },
                  { icon: Phone, label: "Phone", value: "+254 700 000 000" },
                  { icon: MapPin, label: "Office", value: "Nairobi, Kenya" },
                ].map((item) => (
                  <div key={item.label} className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-3xl gold-gradient flex items-center justify-center shrink-0">
                      <item.icon size={18} className="text-navy-dark" />
                    </div>
                    <div>
                      <p className="font-body text-sm text-muted-foreground">{item.label}</p>
                      <p className="font-body font-semibold text-foreground">{item.value}</p>
                    </div>
                  </div>
                ))}
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.2}>
              <div className="rounded-3xl overflow-hidden shadow-lg h-48 bg-muted">
                <iframe
                  title="GLC Office Location"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d255282.35853743!2d36.68218!3d-1.3028618!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x182f1172d84d49a7%3A0xf7cf0254b297924c!2sNairobi%2C%20Kenya!5e0!3m2!1sen!2sus!4v1"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                />
              </div>
            </AnimatedSection>
          </div>

          {/* Form */}
          <AnimatedSection delay={0.1} className="lg:col-span-3">
            <form onSubmit={handleSubmit} className="space-y-6 rounded-3xl border-t-4 border-gold bg-cream p-6 shadow-xl md:p-10">
              <h3 className="font-heading text-xl font-bold text-foreground mb-2">Request a Consultation</h3>
              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block font-body text-sm font-semibold text-foreground mb-2">Full Name *</label>
                  <input
                    id="name"
                    required
                    maxLength={100}
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full px-4 py-3.5 rounded-xl bg-background border border-border font-body text-sm focus:outline-none focus:ring-2 focus:ring-gold/40"
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block font-body text-sm font-semibold text-foreground mb-2">Email *</label>
                  <input
                    id="email"
                    required
                    type="email"
                    maxLength={255}
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full px-4 py-3.5 rounded-xl bg-background border border-border font-body text-sm focus:outline-none focus:ring-2 focus:ring-gold/40"
                    placeholder="john@company.com"
                  />
                </div>
                <div>
                  <label htmlFor="phone" className="block font-body text-sm font-semibold text-foreground mb-2">Phone</label>
                  <input
                    id="phone"
                    value={form.phone}
                    maxLength={20}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className="w-full px-4 py-3.5 rounded-xl bg-background border border-border font-body text-sm focus:outline-none focus:ring-2 focus:ring-gold/40"
                    required
                    placeholder="+254 700 000 000"
                  />
                </div>
                <div>
                  <label htmlFor="organization" className="block font-body text-sm font-semibold text-foreground mb-2">Organization</label>
                  <input
                    id="organization"
                    value={form.organization}
                    maxLength={100}
                    onChange={(e) => setForm({ ...form, organization: e.target.value })}
                    className="w-full px-4 py-3.5 rounded-xl bg-background border border-border font-body text-sm focus:outline-none focus:ring-2 focus:ring-gold/40"
                    placeholder="Your Company"
                  />
                </div>
                <div>
                  <label htmlFor="service" className="block font-body text-sm font-semibold text-foreground mb-2">Consultation type *</label>
                  <select
                    id="service"
                    required
                    value={form.service}
                    onChange={(e) => setForm({ ...form, service: e.target.value })}
                    className="w-full px-4 py-3.5 rounded-xl bg-background border border-border font-body text-sm focus:outline-none focus:ring-2 focus:ring-gold/40"
                  >
                    <option value="" disabled>Select a service</option>
                    {consultationServices.map((service) => <option key={service} value={service}>{service}</option>)}
                  </select>
                </div>
                <div>
                  <label htmlFor="date" className="block font-body text-sm font-semibold text-foreground mb-2">Preferred date *</label>
                  <input
                    id="date"
                    required
                    type="date"
                    min={todayInNairobi()}
                    value={form.preferred_date}
                    onChange={(e) => setForm({ ...form, preferred_date: e.target.value })}
                    className="w-full px-4 py-3.5 rounded-xl bg-background border border-border font-body text-sm focus:outline-none focus:ring-2 focus:ring-gold/40"
                  />
                </div>
                <div>
                  <label htmlFor="time" className="block font-body text-sm font-semibold text-foreground mb-2">Preferred time (EAT) *</label>
                  <input
                    id="time"
                    required
                    type="time"
                    value={form.preferred_time}
                    onChange={(e) => setForm({ ...form, preferred_time: e.target.value })}
                    className="w-full px-4 py-3.5 rounded-xl bg-background border border-border font-body text-sm focus:outline-none focus:ring-2 focus:ring-gold/40"
                  />
                </div>
              </div>
              <div>
                <label htmlFor="message" className="block font-body text-sm font-semibold text-foreground mb-2">Message *</label>
                <textarea
                  id="message"
                  required
                  maxLength={1000}
                  rows={5}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="w-full px-4 py-3.5 rounded-xl bg-background border border-border font-body text-sm focus:outline-none focus:ring-2 focus:ring-gold/40 resize-none"
                  placeholder="Tell us briefly what you would like to discuss."
                />
              </div>
              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center gap-2 px-8 py-3 gold-gradient text-navy-dark font-body font-semibold text-sm uppercase tracking-wider rounded-full hover:opacity-90 transition-opacity disabled:cursor-wait disabled:opacity-60"
              >
                <Send size={16} /> {submitting ? "Sending…" : "Request Consultation"}
              </button>
            </form>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
};

export default Contact;
