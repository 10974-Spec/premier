import { Link } from "react-router-dom";
import AnimatedSection from "@/components/AnimatedSection";
import SectionHeading from "@/components/SectionHeading";
import { CtaBand } from "@/components/shared";
import { usePageTitle } from "@/lib/usePageTitle";
import { I, Icon } from "@/components/icons";
import { LeadershipArt, BooksArt, PartnershipArt } from "@/components/Illustrations";
import WhoWeServe from "@/components/WhoWeServe";
import { engagementSteps, services, values } from "@/data/services";
import { blogPosts } from "@/data/blog";
import { books } from "@/data/books";
import { formatDate, paymentConfigured } from "@/lib/content";
// Hero photo lives in public/ so index.html can preload it before JS runs (LCP).
const hero1600 = "/images/hero-1600.webp";
const hero960 = "/images/hero-960.webp";

const Index = () => {
  usePageTitle("Home");
  const featuredBook = books[0];
  const latest = [...blogPosts].sort((a, b) => +new Date(b.date) - +new Date(a.date)).slice(0, 3);

  return (
    <div className="overflow-x-clip">
      {/* Hero */}
      <section className="relative bg-forest pt-20 text-cream">
        <div className="absolute inset-0" aria-hidden="true">
          <img
            src={hero1600}
            srcSet={`${hero960} 960w, ${hero1600} 1600w`}
            sizes="100vw"
            alt=""
            width={1600}
            height={900}
            fetchPriority="high"
            className="h-full w-full object-cover opacity-45"
          />
          <div className="absolute inset-0 bg-forest/55" />
        </div>
        <div className="wrap relative grid items-center gap-[52px] px-6 pb-14 pt-[72px] lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p className="eyebrow-light hero-in">Churchill Okore Global Leadership Consulting</p>
            <h1 className="hero-in-1 mt-5 font-heading text-[clamp(32px,4.4vw,50px)] font-semibold leading-[1.2] tracking-[-0.025em]">
              Transforming businesses.
              <span className="block text-tan">Empowering leaders.</span>
            </h1>
            <p className="hero-in-2 mt-6 max-w-[520px] font-body text-[17.5px] leading-relaxed text-cream/85">
              Strategic leadership development, organizational transformation, business strategy,
              culture and change, and executive coaching — for organizations across Africa and beyond.
            </p>
            <div className="hero-in-3 mt-9 flex flex-wrap gap-3">
              <Link to="/booking" className="btn-tan">
                <Icon icon={I.calendarCheck} size={18} /> Book a consultation
              </Link>
              <Link to="/services" className="btn-outline-light">
                Explore services <Icon icon={I.arrowRight} size={18} />
              </Link>
            </div>
            <ul className="hero-in-3 mt-10 flex flex-wrap gap-x-6 gap-y-2 font-body text-sm text-cream/75">
              <li className="flex items-center gap-2"><Icon icon={I.location} size={18} className="text-tan" /> Nairobi, Kenya</li>
              <li className="flex items-center gap-2"><Icon icon={I.globe} size={18} className="text-tan" /> Africa and beyond</li>
              <li className="flex items-center gap-2"><Icon icon={I.users} size={18} className="text-tan" /> Executives to institutions</li>
            </ul>
          </div>
          <div className="hero-in-2 mx-auto w-full max-w-[440px] lg:max-w-[520px]">
            <LeadershipArt className="h-auto w-full" />
          </div>
        </div>
      </section>

      {/* Who we serve — detailed illustrated cards (replaces the old slim strip) */}
      <WhoWeServe className="bg-cream-dark" />

      {/* About preview */}
      <section className="section-padding">
        <div className="wrap grid items-center gap-12 lg:grid-cols-2 lg:gap-[52px]">
          <AnimatedSection className="mx-auto w-full max-w-[440px] lg:max-w-[520px]">
            <PartnershipArt className="h-auto w-full" />
          </AnimatedSection>
          <AnimatedSection delay={0.12}>
            <p className="eyebrow">About GLC</p>
            <h2 className="mt-3 font-heading text-3xl font-bold leading-tight md:text-4xl">
              A strategic leadership firm built on partnership
            </h2>
            <div className="clay-rule mt-5" aria-hidden="true" />
            <p className="mt-6 font-body leading-relaxed text-muted-foreground">
              Churchill Okore GLC Consulting was founded to bridge the leadership gap in organizations
              across Africa and the global stage. We believe great organizations are built by great
              leaders — so our work starts with the people who carry the strategy.
            </p>
            <p className="mt-4 font-body leading-relaxed text-muted-foreground">
              We don't just consult — we partner. Deep engagement with your team, an honest read of your
              challenges, and solutions co-created with your leaders, tracked against measurable outcomes.
            </p>
            <div className="mt-8 grid gap-5 sm:grid-cols-2">
              <div>
                <Icon icon={I.target} size={20} className="text-clay-dark" />
                <h3 className="mt-2 font-heading text-lg font-bold">Our mission</h3>
                <p className="mt-1 font-body text-sm leading-relaxed text-muted-foreground">
                  To empower leaders and transform organizations through strategic guidance and
                  transformational coaching that drives sustainable growth.
                </p>
              </div>
              <div>
                <Icon icon={I.eye} size={20} className="text-clay-dark" />
                <h3 className="mt-2 font-heading text-lg font-bold">Our vision</h3>
                <p className="mt-1 font-body text-sm leading-relaxed text-muted-foreground">
                  To be a leading consulting firm in Africa and beyond, recognized for excellence in
                  leadership development, transformation and business strategy.
                </p>
              </div>
            </div>
            <Link to="/about" className="text-link mt-8">
              More about GLC <Icon icon={I.arrowRight} size={20} />
            </Link>
          </AnimatedSection>
        </div>
      </section>

      {/* Services */}
      <section className="section-padding bg-cream-dark">
        <div className="wrap">
          <AnimatedSection>
            <SectionHeading
              label="What we do"
              title="Five ways we work with you"
              description="Each engagement is tailored, but the work falls into five disciplines. Open any service to see who it is for, what is included, and how it runs."
            />
          </AnimatedSection>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s, i) => (
              <AnimatedSection key={s.slug} delay={i * 0.06} className="h-full">
                <article className="card p-7">
                  <Icon icon={I[s.icon]} size={20} className="text-clay-dark" />
                  <h3 className="mt-4 font-heading text-xl font-bold leading-snug">{s.title}</h3>
                  <p className="mt-2 flex-1 font-body text-sm leading-relaxed text-muted-foreground">{s.short}</p>
                  <ul className="mt-4 space-y-1.5">
                    {s.benefits.slice(0, 3).map((b) => (
                      <li key={b} className="flex items-start gap-2 font-body text-sm text-foreground/80">
                        <Icon icon={I.tick} size={20} className="mt-0.5 shrink-0 text-clay-dark" /> {b}
                      </li>
                    ))}
                  </ul>
                  <Link to={`/services/${s.slug}`} className="text-link mt-6">
                    See this service <Icon icon={I.arrowRight} size={20} />
                  </Link>
                </article>
              </AnimatedSection>
            ))}
            <AnimatedSection delay={0.3} className="h-full">
              <article className="flex h-full flex-col rounded-md bg-forest-light p-7 text-cream">
                <Icon icon={I.message} size={20} className="text-tan" />
                <h3 className="mt-4 font-heading text-xl font-bold leading-snug">Not sure which fits?</h3>
                <p className="mt-2 flex-1 font-body text-sm leading-relaxed text-cream/80">
                  Most organizations arrive with a symptom, not a diagnosis. Book a general consultation
                  and we will work out together where the real leverage is.
                </p>
                <Link to="/booking?service=General%20Consultation" className="btn-tan mt-6 self-start px-5 py-2.5">
                  General consultation
                </Link>
              </article>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* How an engagement works */}
      <section className="section-padding">
        <div className="wrap">
          <AnimatedSection>
            <SectionHeading
              label="How we work"
              title="Partnership-driven, outcome-measured"
              description="The same discipline runs through every engagement, whether it is a coaching relationship or an organization-wide transformation."
            />
          </AnimatedSection>
          <ol className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {engagementSteps.map((step, i) => (
              <AnimatedSection key={step.title} delay={i * 0.08}>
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

      {/* Values */}
      <section className="section-padding bg-forest-light">
        <div className="wrap">
          <AnimatedSection>
            <SectionHeading light label="Our values" title="What guides every engagement" />
          </AnimatedSection>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
            {values.map((v, i) => (
              <AnimatedSection key={v.title} delay={i * 0.06}>
                <div>
                  <Icon icon={I[v.icon]} size={18} className="text-tan" />
                  <h3 className="mt-3 font-heading text-lg font-bold text-cream">{v.title}</h3>
                  <p className="mt-1.5 font-body text-sm leading-relaxed text-cream/75">{v.text}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Featured book + insights */}
      <section className="section-padding">
        <div className="wrap grid items-start gap-14 lg:grid-cols-2">
          {featuredBook && (
            <AnimatedSection>
              <p className="eyebrow">From the bookstore</p>
              <h2 className="mt-3 font-heading text-3xl font-bold">{featuredBook.title}</h2>
              <div className="clay-rule mt-5" aria-hidden="true" />
              <div className="mt-7 grid gap-6 sm:grid-cols-[120px_1fr]">
                <div>
                  <BooksArt className="h-auto w-full" title={`Illustration for ${featuredBook.title}`} />
                </div>
                <div>
                  <p className="font-body text-xs font-bold uppercase tracking-[0.18em] text-clay-dark">
                    By {featuredBook.author}
                  </p>
                  <p className="mt-2 font-body text-sm leading-relaxed text-muted-foreground">{featuredBook.description}</p>
                  <p className="mt-4 font-heading text-2xl font-bold text-forest">
                    KES {featuredBook.price.toLocaleString()}
                    <span className="ml-2 align-middle font-body text-sm font-medium text-muted-foreground">
                      {(featuredBook.formats ?? []).join(" · ")}
                    </span>
                  </p>
                  <p className="mt-1 font-body text-sm text-muted-foreground">
                    {paymentConfigured() ? "Pay by M-Pesa and send your confirmation." : "Order by email — GLC confirms availability and payment."}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-3">
                    <Link to={`/books/${featuredBook.slug}`} className="btn-forest">View the book</Link>
                    <Link to="/books" className="btn-outline">All books</Link>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          )}

          <AnimatedSection delay={0.12}>
            <p className="eyebrow">Insights</p>
            <h2 className="mt-3 font-heading text-3xl font-bold">Latest thinking</h2>
            <div className="clay-rule mt-5" aria-hidden="true" />
            <div className="mt-7 divide-y divide-border">
              {latest.map((post) => (
                <article key={post.slug} className="py-5 first:pt-0">
                  <p className="flex flex-wrap items-center gap-x-3 gap-y-1 font-body text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    <span className="text-clay-dark">{post.category}</span>
                    <span className="flex items-center gap-1"><Icon icon={I.calendar} size={16} /> {formatDate(post.date)}</span>
                    <span className="flex items-center gap-1"><Icon icon={I.user} size={16} /> {post.author}</span>
                  </p>
                  <h3 className="mt-2 font-heading text-lg font-bold leading-snug">
                    <Link to={`/blog/${post.slug}`} className="hover:text-clay-dark">{post.title}</Link>
                  </h3>
                  <p className="mt-1.5 font-body text-sm leading-relaxed text-muted-foreground">{post.excerpt}</p>
                </article>
              ))}
            </div>
            <Link to="/blog" className="text-link mt-2">
              All insights <Icon icon={I.arrowRight} size={20} />
            </Link>
          </AnimatedSection>
        </div>
      </section>

      <CtaBand />
    </div>
  );
};

export default Index;
