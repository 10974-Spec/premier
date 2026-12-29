import { Link, useSearchParams } from "react-router-dom";
import { toast } from "sonner";
import PageHeader from "@/components/PageHeader";
import AnimatedSection from "@/components/AnimatedSection";
import ConsultationForm from "@/components/ConsultationForm";
import { I, Icon } from "@/components/icons";
import { siteContact } from "@/data/services";
import { payment } from "@/data/payment";
import { phoneConfigured } from "@/lib/content";
import { usePageTitle } from "@/lib/usePageTitle";

const Contact = () => {
  usePageTitle("Contact");
  const [searchParams] = useSearchParams();

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(siteContact.email);
      toast.success("Email address copied");
    } catch {
      toast.error("Copy failed — the address is " + siteContact.email);
    }
  };

  return (
    <div>
      <PageHeader label="Contact Us" title={<>Get <span className="text-gold">In Touch</span></>} intro="Ready to transform your organization? We'd love to hear from you." />

      <section className="section-padding">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-5 gap-12">
          <div className="lg:col-span-2 space-y-8">
            <AnimatedSection>
              <h2 className="font-heading text-3xl font-normal text-foreground mb-6">Contact Information</h2>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <Icon icon={I.mail} size={24} className="mt-0.5 shrink-0 text-gold-dark" />
                  <div>
                    <p className="font-body text-sm text-muted-foreground">Email</p>
                    <p className="font-body font-semibold text-foreground">
                      <a href={`mailto:${siteContact.email}`} className="hover:text-gold-dark transition-colors">{siteContact.email}</a>
                    </p>
                    <button onClick={() => void copyEmail()} className="mt-1 inline-flex items-center gap-1.5 font-body text-sm font-semibold text-gold-dark hover:underline">
                      <Icon icon={I.copy} size={14} /> Copy email address
                    </button>
                  </div>
                </div>
                {phoneConfigured() && (
                  <div className="flex items-start gap-4">
                    <Icon icon={I.phone} size={24} className="mt-0.5 shrink-0 text-gold-dark" />
                    <div>
                      <p className="font-body text-sm text-muted-foreground">Phone</p>
                      <p className="font-body font-semibold text-foreground">
                        <a href={`tel:${payment.contact.phone.replace(/\s/g, "")}`} className="hover:text-gold-dark transition-colors">{payment.contact.phone}</a>
                      </p>
                    </div>
                  </div>
                )}
                <div className="flex items-start gap-4">
                  <Icon icon={I.location} size={24} className="mt-0.5 shrink-0 text-gold-dark" />
                  <div>
                    <p className="font-body text-sm text-muted-foreground">Office</p>
                    <p className="font-body font-semibold text-foreground">{siteContact.location}</p>
                    <p className="mt-1 font-body text-sm text-muted-foreground">Working with clients across Africa and beyond.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Icon icon={I.help} size={24} className="mt-0.5 shrink-0 text-gold-dark" />
                  <div>
                    <p className="font-body text-sm text-muted-foreground">Before you write</p>
                    <p className="font-body font-semibold text-foreground">
                      <Link to="/faq" className="hover:text-gold-dark transition-colors">Read the FAQ</Link>
                    </p>
                    <p className="mt-1 font-body text-sm text-muted-foreground">How consultations, engagements and book orders work.</p>
                  </div>
                </div>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.2}>
              <div className="rounded-3xl overflow-hidden shadow-lg h-48 bg-muted">
                <iframe
                  title="GLC Office Location — Nairobi, Kenya"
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

          <AnimatedSection delay={0.1} className="lg:col-span-3">
            <ConsultationForm initialService={searchParams.get("service") ?? ""} />
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
};

export default Contact;
