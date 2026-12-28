import { Link } from "react-router-dom";
import AnimatedSection from "@/components/AnimatedSection";
import SectionHeading from "@/components/SectionHeading";
import { CtaBand, PageHero } from "@/components/shared";
import { usePageTitle } from "@/lib/usePageTitle";
import { I, Icon } from "@/components/icons";
import { LeadershipArt, TeamArt, SharedGoalsArt } from "@/components/Illustrations";
import WhoWeServe from "@/components/WhoWeServe";
import { engagementSteps, values } from "@/data/services";
import services1200 from "@/assets/services-1200.webp";

const About = () => {
  usePageTitle("About");
  return (
    <div>
      <PageHero
        eyebrow="About GLC"
        title="Founded on purpose: closing the leadership gap"
        description="Churchill Okore Global Leadership Consulting helps organizations across Africa and beyond build the leaders their strategy demands."
        art={<LeadershipArt className="h-auto w-full" />}
      >
        <Link to="/booking" className="btn-tan">Work with us <Icon icon={I.arrowRight} size={18} /></Link>
        <Link to="/services" className="btn-outline-light">Our services</Link>
      </PageHero>

      <section className="section-padding">
        <div className="wrap grid items-center gap-12 lg:grid-cols-2 lg:gap-[52px]">
          <AnimatedSection className="mx-auto w-full max-w-[440px] lg:max-w-[520px]">
            <SharedGoalsArt className="h-auto w-full" />
          </AnimatedSection>
          <AnimatedSection delay={0.12}>
            <p className="eyebrow">Our story</p>
            <h2 className="mt-3 font-heading text-3xl font-bold leading-tight md:text-4xl">Great organizations are built by great leaders</h2>
            <div className="clay-rule mt-5" aria-hidden="true" />
            <div className="mt-6 space-y-4 font-body leading-relaxed text-muted-foreground">
              <p>
                Churchill Okore GLC Consulting was founded with a clear purpose: to bridge the leadership
                gap in organizations across Africa and the global stage. The firm brings experience in
                strategic leadership, organizational development and business transformation to every engagement.
              </p>
              <p>
                Our approach combines proven methodologies with fresh thinking to help leaders and teams
                perform in rapidly changing environments — whether the work is developing a leadership
                pipeline, redesigning an operating model, or coaching a chief executive through a hard season.
              </p>
              <p>
                From startups and SMEs to enterprises, government institutions, NGOs and educational
                institutions, we partner with organizations that are serious about leadership excellence.
              </p>
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link to="/contact" className="btn-forest">
                Talk to GLC <Icon icon={I.arrowRight} size={20} />
              </Link>
              <Link to="/services" className="btn-outline">
                Explore services
              </Link>
              <Link to="/booking" className="text-link">
                Book a consultation <Icon icon={I.arrowRight} size={20} />
              </Link>
            </div>
          </AnimatedSection>
        </div>

        {/* Approach pillars — drawn from the story above, no new claims */}
        <div className="wrap mt-14 grid gap-6 md:grid-cols-3">
          {[
            {
              icon: "checklist" as const,
              title: "Proven methodologies",
              text: "Strategic leadership, organizational development and business transformation experience brought to every engagement — assessed honestly, tracked against measurable outcomes.",
            },
            {
              icon: "idea" as const,
              title: "Fresh thinking",
              text: "Leaders and teams perform in rapidly changing environments when the thinking is current. We combine established practice with a fresh read of your context.",
            },
            {
              icon: "handshake" as const,
              title: "Partnership, not hand-offs",
              text: "Whether it is a leadership pipeline, a redesigned operating model or a chief executive coached through a hard season, we partner with your leaders — we don't just consult.",
            },
          ].map((pillar, i) => (
            <AnimatedSection key={pillar.title} delay={i * 0.08} className="h-full">
              <article className="card p-7">
                <Icon icon={I[pillar.icon]} size={18} className="text-clay-dark" />
                <h3 className="mt-4 font-heading text-lg font-bold">{pillar.title}</h3>
                <p className="mt-2 font-body text-sm leading-relaxed text-muted-foreground">{pillar.text}</p>
              </article>
            </AnimatedSection>
          ))}
        </div>
      </section>

      <section className="section-padding bg-cream-dark">
        <div className="wrap grid gap-6 md:grid-cols-2">
          <AnimatedSection className="h-full">
            <article className="card p-8">
              <Icon icon={I.target} size={20} className="text-clay-dark" />
              <h2 className="mt-4 font-heading text-2xl font-bold">Our mission</h2>
              <p className="mt-3 font-body leading-relaxed text-muted-foreground">
                To empower leaders and transform organizations through innovative consulting solutions,
                strategic guidance, and transformational coaching that drives sustainable growth and
                creates lasting impact across industries and communities.
              </p>
            </article>
          </AnimatedSection>
          <AnimatedSection delay={0.1} className="h-full">
            <article className="card p-8">
              <Icon icon={I.eye} size={20} className="text-clay-dark" />
              <h2 className="mt-4 font-heading text-2xl font-bold">Our vision</h2>
              <p className="mt-3 font-body leading-relaxed text-muted-foreground">
                To be a leading consulting firm in Africa and beyond, recognized for excellence in
                leadership development, organizational transformation, and business strategy — setting a
                high standard for impactful consulting.
              </p>
            </article>
          </AnimatedSection>
        </div>
      </section>

      <section className="section-padding">
        <div className="wrap">
          <AnimatedSection>
            <SectionHeading label="Our values" title="How we show up" description="Five values shape how we assess, advise and stay accountable through an engagement." />
          </AnimatedSection>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
            {values.map((v, i) => (
              <AnimatedSection key={v.title} delay={i * 0.06}>
                <Icon icon={I[v.icon]} size={18} className="text-clay-dark" />
                <h3 className="mt-3 font-heading text-lg font-bold">{v.title}</h3>
                <p className="mt-1.5 font-body text-sm leading-relaxed text-muted-foreground">{v.text}</p>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-forest text-cream">
        <img src={services1200} alt="" width={1200} height={675} loading="lazy" className="absolute inset-0 h-full w-full object-cover opacity-30" aria-hidden="true" />
        <div className="wrap relative grid items-center gap-12 px-5 py-16 sm:px-8 md:px-12 lg:grid-cols-2 lg:px-16 lg:py-24">
          <AnimatedSection>
            <p className="eyebrow-light">Our approach</p>
            <h2 className="mt-3 font-heading text-3xl font-bold leading-tight md:text-4xl">We don't just consult — we partner</h2>
            <div className="clay-rule mt-5" aria-hidden="true" />
            <p className="mt-6 max-w-xl font-body leading-relaxed text-cream/85">
              Our immersive approach involves deep engagement with your team, understanding your unique
              challenges, and co-creating solutions that deliver measurable, sustainable outcomes.
            </p>
            <ol className="mt-8 space-y-5">
              {engagementSteps.map((step, i) => (
                <li key={step.title} className="flex gap-4">
                  <Icon icon={I[step.icon]} size={20} className="mt-0.5 shrink-0 text-tan" />
                  <div>
                    <h3 className="font-heading text-lg font-bold">{i + 1}. {step.title}</h3>
                    <p className="mt-1 font-body text-sm leading-relaxed text-cream/75">{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </AnimatedSection>
          <AnimatedSection delay={0.12} className="mx-auto w-full max-w-[440px] lg:max-w-[520px]">
            <div>
              <TeamArt className="h-auto w-full" />
            </div>
          </AnimatedSection>
        </div>
      </section>

      <WhoWeServe />

      <CtaBand title="Put GLC's approach to work" />
    </div>
  );
};

export default About;
