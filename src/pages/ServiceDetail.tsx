import { Link, useParams } from "react-router-dom";
import PageHeader from "@/components/PageHeader";
import AnimatedSection from "@/components/AnimatedSection";
import SectionHeading from "@/components/SectionHeading";
import { I, Icon } from "@/components/icons";
import { engagementSteps, serviceBySlug, services } from "@/data/services";
import { usePageTitle } from "@/lib/usePageTitle";

const ServiceDetail = () => {
  const { slug } = useParams();
  const service = slug ? serviceBySlug(slug) : undefined;
  usePageTitle(service ? service.title : "Service not found");

  if (!service) {
    return (
      <div>
        <PageHeader label="Our Services" title={<>Service <span className="text-gold">Not Found</span></>}
          intro="That service page does not exist. Browse the five GLC services instead." />
        <section className="section-padding text-center">
          <Link to="/services" className="inline-block px-10 py-4 gold-gradient text-navy-dark font-body font-semibold text-sm uppercase tracking-wider rounded-full hover:opacity-90 transition-opacity">
            View all services
          </Link>
        </section>
      </div>
    );
  }

  const others = services.filter((s) => s.slug !== service.slug);

  return (
    <div>
      <PageHeader label="Our Services" title={<>{service.title}</>} intro={service.short} />

      <section className="section-padding">
        <div className="wrap grid items-start gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16">
          <AnimatedSection>
            <Icon icon={I[service.icon]} size={44} className="text-gold-dark" />
            <h2 className="mt-6 font-heading text-4xl font-normal tracking-tight text-foreground">What this service does</h2>
            <p className="mt-5 font-body text-lg leading-relaxed text-muted-foreground">{service.description}</p>

            <h3 className="mt-12 font-heading text-2xl font-normal text-foreground">Who it is for</h3>
            <div className="mt-4 flex flex-wrap gap-2">
              {service.whoFor.map((who) => (
                <span key={who} className="rounded-full border border-border px-4 py-2 font-body text-sm font-semibold text-foreground">{who}</span>
              ))}
            </div>

            <h3 className="mt-12 font-heading text-2xl font-normal text-foreground">Focus areas</h3>
            <ul className="mt-4 space-y-3">
              {service.focus.map((focus) => (
                <li key={focus} className="flex items-start gap-3 font-body text-muted-foreground">
                  <Icon icon={I.target} size={18} className="mt-0.5 shrink-0 text-gold-dark" /> {focus}
                </li>
              ))}
            </ul>
          </AnimatedSection>

          <AnimatedSection delay={0.1}>
            <div className="rounded-3xl bg-navy p-8 text-white lg:sticky lg:top-28">
              <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-gold">Key Benefits</h3>
              <ul className="mt-4 space-y-3">
                {service.benefits.map((benefit) => (
                  <li key={benefit} className="flex items-start gap-3 border-t border-white/15 pt-3 font-body text-white/85">
                    <Icon icon={I.checkCircle} size={18} className="mt-0.5 shrink-0 text-gold" /> {benefit}
                  </li>
                ))}
              </ul>
              <Link to={`/booking?service=${encodeURIComponent(service.title)}`}
                className="mt-8 block rounded-full gold-gradient px-8 py-4 text-center font-body text-sm font-semibold uppercase tracking-wider text-navy-dark transition-opacity hover:opacity-90">
                Book this consultation
              </Link>
              <p className="mt-4 text-center text-sm text-white/60">
                Not sure this is the right fit?{" "}
                <Link to="/booking?service=General%20Consultation" className="font-semibold text-gold hover:underline">Book a general consultation</Link>
              </p>
            </div>
          </AnimatedSection>
        </div>
      </section>

      <section className="section-padding bg-cream">
        <div className="max-w-7xl mx-auto">
          <AnimatedSection>
            <SectionHeading label="How We Work" title="How an Engagement Runs" description="Partnership-driven, from first conversation to measurable outcomes." />
          </AnimatedSection>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {engagementSteps.map((step, i) => (
              <AnimatedSection key={step.title} delay={i * 0.08}>
                <div className="h-full border-t-4 border-gold bg-background p-8 rounded-3xl">
                  <Icon icon={I[step.icon]} size={32} className="text-gold-dark" />
                  <h3 className="mt-5 font-heading text-2xl font-normal text-foreground">{step.title}</h3>
                  <p className="mt-2 font-body text-sm leading-relaxed text-muted-foreground">{step.text}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="wrap">
          <AnimatedSection>
            <SectionHeading label="Explore More" title="Other GLC Services" />
          </AnimatedSection>
          <div className="grid gap-5 md:grid-cols-2">
            {others.map((other) => (
              <AnimatedSection key={other.slug}>
                <Link to={`/services/${other.slug}`} className="group flex h-full items-start gap-5 rounded-3xl border border-border p-8 transition-colors hover:border-gold/50 hover:bg-cream">
                  <Icon icon={I[other.icon]} size={32} className="shrink-0 text-gold-dark" />
                  <span>
                    <span className="block font-heading text-2xl font-normal text-foreground">{other.title}</span>
                    <span className="mt-2 block font-body text-sm leading-relaxed text-muted-foreground">{other.short}</span>
                    <span className="mt-4 inline-flex items-center gap-1 font-body text-sm font-semibold text-gold-dark group-hover:gap-2 transition-all">
                      Read more <Icon icon={I.arrowRight} size={14} />
                    </span>
                  </span>
                </Link>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default ServiceDetail;
