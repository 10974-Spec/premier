import { useState } from "react";
import { Link } from "react-router-dom";
import AnimatedSection from "@/components/AnimatedSection";
import { CtaBand, PageHero } from "@/components/shared";
import { usePageTitle } from "@/lib/usePageTitle";
import { ServiceArt } from "@/components/ServiceArt";
import { StrategyArt } from "@/components/Illustrations";
import { I, Icon } from "@/components/icons";
import { engagementSteps, services } from "@/data/services";

const Services = () => {
  usePageTitle("Services");
  const [active, setActive] = useState<string>("all");
  const shown = active === "all" ? services : services.filter((s) => s.slug === active);

  return (
    <div>
      <PageHero
        eyebrow="Our services"
        title="Consulting that starts with leadership"
        description="Five disciplines, one goal: leaders and organizations performing at the level their strategy demands. Filter by discipline, or open a service for the full detail."
        art={<StrategyArt className="h-auto w-full" />}
      >
        <Link to="/booking" className="btn-tan">Book a consultation <Icon icon={I.arrowRight} size={18} /></Link>
        <Link to="/faq" className="btn-outline-light">Read the FAQ</Link>
      </PageHero>

      <section className="section-padding">
        <div className="wrap">
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter services">
            <button
              type="button"
              role="tab"
              aria-selected={active === "all"}
              onClick={() => setActive("all")}
              className={`chip ${active === "all" ? "chip-active" : ""}`}
            >
              <Icon icon={I.library} size={20} /> All services
            </button>
            {services.map((s) => (
              <button
                key={s.slug}
                type="button"
                role="tab"
                aria-selected={active === s.slug}
                onClick={() => setActive(s.slug)}
                className={`chip ${active === s.slug ? "chip-active" : ""}`}
              >
                <Icon icon={I[s.icon]} size={20} /> {s.title}
              </button>
            ))}
          </div>

          <div className="mt-12 space-y-16">
            {shown.map((s, i) => (
              <AnimatedSection key={s.slug}>
                <article className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
                  <div className={i % 2 === 1 ? "lg:order-2" : ""}>
                    <Icon icon={I[s.icon]} size={20} className="text-clay-dark" />
                    <h2 className="mt-4 font-heading text-3xl font-bold leading-tight">{s.title}</h2>
                    <div className="clay-rule mt-4" aria-hidden="true" />
                    <p className="mt-5 font-body leading-relaxed text-muted-foreground">{s.description}</p>
                    <p className="mt-5 font-body text-sm">
                      <span className="font-bold text-foreground">Who it is for: </span>
                      <span className="text-muted-foreground">{s.whoFor.join(" · ")}</span>
                    </p>
                    <div className="mt-7 flex flex-wrap gap-3">
                      <Link to={`/services/${s.slug}`} className="btn-forest">
                        Full detail <Icon icon={I.arrowRight} size={20} />
                      </Link>
                      <Link to={`/booking?service=${encodeURIComponent(s.title)}`} className="btn-outline">
                        Book this service
                      </Link>
                    </div>
                  </div>
                  <div className={i % 2 === 1 ? "lg:order-1" : ""}>
                    <div className="mx-auto w-full max-w-[480px]">
                      <ServiceArt service={s} />
                    </div>
                    <div className="mt-5 rounded-md bg-cream-dark p-6">
                      <h3 className="flex items-center gap-2 font-heading text-sm font-bold uppercase tracking-wider">
                        <Icon icon={I.checklist} size={20} className="text-clay-dark" /> What is included
                      </h3>
                      <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                        {s.benefits.map((b) => (
                          <li key={b} className="flex items-start gap-2 font-body text-sm text-foreground/85">
                            <Icon icon={I.checkCircle} size={18} className="mt-0.5 shrink-0 text-clay-dark" /> {b}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </article>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-cream-dark">
        <div className="wrap">
          <AnimatedSection>
            <p className="eyebrow text-center">Every engagement</p>
            <h2 className="mt-3 text-center font-heading text-3xl font-bold md:text-4xl">How the work runs</h2>
            <div className="clay-rule mx-auto mt-5" aria-hidden="true" />
          </AnimatedSection>
          <ol className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {engagementSteps.map((step, i) => (
              <AnimatedSection key={step.title} delay={i * 0.07}>
                <li>
                  <div className="flex items-center gap-3">
                    <Icon icon={I[step.icon]} size={18} className="text-clay-dark" />
                    <span className="font-heading text-4xl font-bold text-forest/15" aria-hidden="true">{i + 1}</span>
                  </div>
                  <h3 className="mt-3 font-heading text-lg font-bold">{step.title}</h3>
                  <p className="mt-2 font-body text-sm leading-relaxed text-muted-foreground">{step.text}</p>
                </li>
              </AnimatedSection>
            ))}
          </ol>
        </div>
      </section>

      <CtaBand
        title="Need a tailored solution?"
        text="Every organization is unique. Tell us about yours and we will shape an engagement that fits — starting with a consultation at a time that suits you (EAT)."
      />
    </div>
  );
};

export default Services;
