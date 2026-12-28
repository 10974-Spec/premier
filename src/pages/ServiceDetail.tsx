import { Link, useParams } from "react-router-dom";
import AnimatedSection from "@/components/AnimatedSection";
import { CtaBand, EmptyState, PageHero } from "@/components/shared";
import { usePageTitle } from "@/lib/usePageTitle";
import { ServiceArt } from "@/components/ServiceArt";
import { I, Icon } from "@/components/icons";
import { engagementSteps, serviceBySlug, services } from "@/data/services";

const ServiceDetail = () => {
  const { slug = "" } = useParams();
  const service = serviceBySlug(slug);
  usePageTitle(service ? service.title : "Service not found");

  if (!service) {
    return (
      <div className="pt-20">
        <section className="section-padding">
          <div className="wrap max-w-2xl">
            <EmptyState
              icon="compass"
              title="That service does not exist"
              text="The link may be old. Browse the five GLC services instead."
              action={<Link to="/services" className="btn-navy">All services</Link>}
            />
          </div>
        </section>
      </div>
    );
  }

  const related = services.filter((s) => s.slug !== service.slug).slice(0, 3);

  return (
    <div>
      <PageHero
        eyebrow="GLC service"
        title={service.title}
        description={service.description}
        art={<ServiceArt service={service} />}
      >
        <Link to={`/booking?service=${encodeURIComponent(service.title)}`} className="btn-gold">
          <Icon icon={I.calendarCheck} size={18} /> Book this service
        </Link>
        <Link to="/services" className="btn-outline-light">
          <Icon icon={I.arrowLeft} size={18} /> All services
        </Link>
      </PageHero>

      <section className="section-padding">
        <div className="wrap grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          <AnimatedSection>
            <Icon icon={I[service.icon]} size={20} className="text-gold-deep" />
            <h2 className="mt-4 font-heading text-3xl font-bold">What is included</h2>
            <div className="gold-rule mt-4" aria-hidden="true" />
            <div className="mt-7 grid gap-5 sm:grid-cols-2">
              {service.benefits.map((b) => (
                <div key={b} className="rounded-md border border-border bg-cream-dark/60 p-5">
                  <Icon icon={I.checkCircle} size={20} className="text-gold-deep" />
                  <h3 className="mt-2.5 font-heading text-base font-bold leading-snug">{b}</h3>
                </div>
              ))}
            </div>

            <h2 className="mt-12 font-heading text-3xl font-bold">How the engagement runs</h2>
            <div className="gold-rule mt-4" aria-hidden="true" />
            <ol className="mt-7 space-y-6">
              {engagementSteps.map((step, i) => (
                <li key={step.title} className="flex gap-4">
                  <Icon icon={I[step.icon]} size={20} className="mt-0.5 shrink-0 text-gold-deep" />
                  <div>
                    <h3 className="font-heading text-lg font-bold">{i + 1}. {step.title}</h3>
                    <p className="mt-1 font-body text-sm leading-relaxed text-muted-foreground">{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </AnimatedSection>

          <AnimatedSection delay={0.1}>
            <aside className="space-y-6 lg:sticky lg:top-28">
              <div className="rounded-md bg-navy-light p-7 text-cream">
                <h2 className="flex items-center gap-2.5 font-heading text-xl font-bold">
                  <Icon icon={I.users} size={18} className="text-gold" /> Who it is for
                </h2>
                <ul className="mt-4 space-y-2.5">
                  {service.whoFor.map((w) => (
                    <li key={w} className="flex items-center gap-2.5 font-body text-sm text-cream/85">
                      <Icon icon={I.tick} size={20} className="shrink-0 text-gold" /> {w}
                    </li>
                  ))}
                </ul>
                <h3 className="mt-7 flex items-center gap-2.5 font-heading text-lg font-bold">
                  <Icon icon={I.target} size={20} className="text-gold" /> Where we focus
                </h3>
                <ul className="mt-3 space-y-2.5">
                  {service.focus.map((f) => (
                    <li key={f} className="flex items-center gap-2.5 font-body text-sm text-cream/85">
                      <Icon icon={I.flag} size={20} className="shrink-0 text-gold" /> {f}
                    </li>
                  ))}
                </ul>
                <Link to={`/booking?service=${encodeURIComponent(service.title)}`} className="btn-gold mt-7 w-full">
                  Request a consultation
                </Link>
                <p className="mt-3 text-center font-body text-xs text-cream/65">
                  Choose a preferred date and time (EAT). GLC confirms the final appointment with you.
                </p>
              </div>
              <div className="rounded-md border border-border p-6">
                <h3 className="flex items-center gap-2.5 font-heading text-lg font-bold">
                  <Icon icon={I.help} size={20} className="text-gold-deep" /> Questions first?
                </h3>
                <p className="mt-2 font-body text-sm leading-relaxed text-muted-foreground">
                  How booking works, who GLC works with, and how book orders are handled.
                </p>
                <Link to="/faq" className="text-link mt-4">Read the FAQ <Icon icon={I.arrowRight} size={20} /></Link>
              </div>
            </aside>
          </AnimatedSection>
        </div>
      </section>

      <section className="section-padding bg-cream-dark">
        <div className="wrap">
          <AnimatedSection>
            <p className="eyebrow">Keep exploring</p>
            <h2 className="mt-3 font-heading text-3xl font-bold">Related services</h2>
            <div className="gold-rule mt-4" aria-hidden="true" />
          </AnimatedSection>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {related.map((s, i) => (
              <AnimatedSection key={s.slug} delay={i * 0.07} className="h-full">
                <article className="card p-7">
                  <Icon icon={I[s.icon]} size={18} className="text-gold-deep" />
                  <h3 className="mt-4 font-heading text-lg font-bold leading-snug">{s.title}</h3>
                  <p className="mt-2 flex-1 font-body text-sm leading-relaxed text-muted-foreground">{s.short}</p>
                  <Link to={`/services/${s.slug}`} className="text-link mt-5">
                    See this service <Icon icon={I.arrowRight} size={20} />
                  </Link>
                </article>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      <CtaBand title={`Start with ${service.title}`} />
    </div>
  );
};

export default ServiceDetail;
