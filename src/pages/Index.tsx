import { Link } from "react-router-dom";
import AnimatedSection from "@/components/AnimatedSection";
import SectionHeading from "@/components/SectionHeading";
import Globe from "@/components/Globe";
import { I, Icon, type IconName } from "@/components/icons";
import { services, values } from "@/data/services";
import { usePageTitle } from "@/lib/usePageTitle";
import aboutImg from "@/assets/about-preview.webp";

const clients: { icon: IconName; label: string; serviceSlug: string }[] = [
  { icon: "briefcase", label: "CEOs & Executives", serviceSlug: "executive-coaching-mentorship" },
  { icon: "building", label: "Enterprises", serviceSlug: "organizational-transformation" },
  { icon: "bank", label: "Government Institutions", serviceSlug: "strategic-leadership-development" },
  { icon: "chartUp", label: "Startups & SMEs", serviceSlug: "business-strategy-execution" },
  { icon: "heart", label: "NGOs", serviceSlug: "corporate-culture-change-management" },
  { icon: "graduation", label: "Educational Institutions", serviceSlug: "strategic-leadership-development" },
];

const Index = () => {
  usePageTitle("Home");
  return (
  <div className="overflow-hidden">
    {/* Hero */}
    <section className="relative flex min-h-screen items-center overflow-hidden bg-navy-dark pb-12 pt-28">
      <div className="absolute inset-0">
        <img src="/images/hero.webp" alt="Corporate boardroom" className="kenburns h-full w-full object-cover opacity-25" width={1920} height={1080} fetchPriority="high" />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-dark via-navy-dark/80 to-transparent" />
      </div>
      <Globe className="pointer-events-none absolute -right-40 top-20 w-[30rem] opacity-40 lg:-right-24 lg:top-1/2 lg:w-[46rem] lg:-translate-y-1/2 lg:opacity-100" />
      <div className="wrap relative z-10 w-full px-6">
        <p className="text-gold font-body text-sm tracking-[0.3em] uppercase mb-6"
        >
          Churchill Okore Global Leadership Consulting
        </p>
        <h1 className="font-heading max-w-3xl text-5xl md:text-7xl lg:text-8xl font-normal tracking-tight text-primary-foreground leading-[0.98] mb-6"
        >
          Transforming Businesses,{" "}
          <span className="gold-text">Empowering Leaders.</span>
        </h1>
        <p className="text-primary-foreground/60 font-body text-lg md:text-xl tracking-wide mb-10"
        >
          Driving Strategy • Leadership • Growth
        </p>
        <div className="flex flex-col sm:flex-row gap-4"
        >
          <Link to="/services" className="px-8 py-4 gold-gradient text-navy-dark font-body font-semibold text-sm uppercase tracking-wider rounded-full text-center hover:opacity-90 transition-opacity">
            Get Started
          </Link>
          <Link to="/booking" className="px-8 py-4 border border-gold/40 text-gold font-body font-semibold text-sm uppercase tracking-wider rounded-full text-center hover:bg-gold/10 transition-colors">
            Book Consultation
          </Link>
        </div>
      </div>
    </section>

    {/* About Preview */}
    <section className="section-padding">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
        <AnimatedSection>
          <div className="photo aspect-[4/5] w-full rounded-t-full  shadow-2xl"><img src={aboutImg} alt="GLC Team" className="kenburns h-full w-full object-cover" loading="lazy" width={1280} height={720} /></div>
        </AnimatedSection>
        <AnimatedSection delay={0.2}>
          <p className="text-gold-dark font-body text-sm tracking-[0.2em] uppercase mb-3">About Us</p>
          <h2 className="font-heading text-4xl md:text-6xl font-normal tracking-tight text-foreground mb-6">
            A Premier Strategic Leadership Firm
          </h2>
          <p className="font-body text-muted-foreground leading-relaxed mb-4">
            Churchill Okore GLC Consulting is a premier strategic leadership and organizational transformation firm dedicated to empowering leaders, transforming businesses, and driving sustainable growth across Africa and beyond.
          </p>
          <p className="font-body text-muted-foreground leading-relaxed mb-8">
            With a deep understanding of corporate dynamics and a passion for excellence, we partner with organizations to navigate complexity and achieve extraordinary results.
          </p>
          <Link to="/about" className="inline-flex items-center gap-2 text-gold-dark font-body font-semibold text-sm uppercase tracking-wider hover:gap-3 transition-all">
            Learn More <Icon icon={I.arrowRight} size={16} />
          </Link>
        </AnimatedSection>
      </div>
    </section>

    {/* Services */}
    <section className="section-padding bg-cream">
      <div className="max-w-7xl mx-auto">
        <AnimatedSection>
          <SectionHeading label="What We Do" title="Our Core Services" description="Comprehensive consulting solutions tailored to drive your organization's success." />
        </AnimatedSection>
        <div className="grid gap-5 md:grid-cols-6">
          {services.map((s, i) => (
            <AnimatedSection key={s.title} className={i < 2 ? "md:col-span-3" : "md:col-span-2"}>
              <div className="group flex h-full flex-col items-start rounded-3xl bg-background p-8 transition-colors duration-300 hover:bg-navy">
                <Icon icon={I[s.icon]} size={36} className="mb-6 text-gold-dark transition-transform group-hover:scale-110 group-hover:text-gold" />
                <h3 className="font-heading text-2xl text-foreground mb-3 group-hover:text-white">{s.title}</h3>
                <p className="font-body flex-1 text-muted-foreground leading-relaxed mb-6 group-hover:text-white/75">{s.short}</p>
                <Link to={`/services/${s.slug}`} className="inline-flex items-center gap-1 text-gold-dark font-body text-sm font-semibold group-hover:text-gold hover:gap-2 transition-all">
                  Read More <Icon icon={I.arrowRight} size={14} />
                </Link>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>

    {/* Why Choose Us */}
    <section className="section-padding navy-gradient">
      <div className="max-w-7xl mx-auto">
        <AnimatedSection>
          <SectionHeading light label="Our Values" title="Why Choose GLC Consulting" description="Guided by values that set us apart in the industry." />
        </AnimatedSection>
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-8">
          {values.map((v, i) => (
            <AnimatedSection key={v.title} delay={i * 0.1}>
              <div className="group h-full border-t border-gold/40 pt-6">
                <Icon icon={I[v.icon]} size={36} className="mb-5 text-gold" />
                <h3 className="font-heading text-2xl text-primary-foreground mb-2">{v.title}</h3>
                <p className="font-body text-primary-foreground/60 text-sm">{v.text}</p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>

    {/* Target Clients */}
    <section className="section-padding">
      <div className="max-w-7xl mx-auto">
        <AnimatedSection>
          <SectionHeading label="Who We Serve" title="Our Target Clients" description="We partner with diverse organizations committed to leadership excellence." />
        </AnimatedSection>
        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl bg-border md:grid-cols-3">
          {clients.map((c, i) => (
            <AnimatedSection key={c.label} delay={i * 0.08}>
              <Link to={`/services/${c.serviceSlug}`} className="group flex h-full flex-col items-center gap-4 bg-background px-4 py-12 transition-colors hover:bg-cream">
                <Icon icon={I[c.icon]} size={40} className="text-gold-dark" />
                <p className="font-body font-semibold text-foreground text-sm text-center">{c.label}</p>
              </Link>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>

    {/* CTA */}
    <section className="section-padding navy-gradient text-center">
      <AnimatedSection>
        <div className="max-w-3xl mx-auto">
          <h2 className="font-heading text-4xl md:text-7xl font-normal tracking-tight text-primary-foreground mb-6">
            Ready to Transform{" "}
            <span className="gold-text">Your Organization?</span>
          </h2>
          <p className="font-body text-primary-foreground/60 text-lg mb-10">
            Let us help you unlock your leadership potential and drive sustainable growth.
          </p>
          <Link to="/booking" className="inline-block px-10 py-4 gold-gradient text-navy-dark font-body font-semibold text-sm uppercase tracking-wider rounded-full hover:opacity-90 transition-opacity">
            Schedule a Consultation
          </Link>
        </div>
      </AnimatedSection>
    </section>
  </div>
  );
};

export default Index;