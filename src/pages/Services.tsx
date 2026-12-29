import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import PageHeader from "@/components/PageHeader";
import AnimatedSection from "@/components/AnimatedSection";
import { I, Icon } from "@/components/icons";
import { services } from "@/data/services";
import { usePageTitle } from "@/lib/usePageTitle";

const audiences = ["All", "CEOs & Executives", "Enterprises", "Government Institutions", "Startups & SMEs", "NGOs", "Educational Institutions"];

const Services = () => {
  usePageTitle("Services");
  const [query, setQuery] = useState("");
  const [audience, setAudience] = useState("All");

  const shown = useMemo(() => {
    const q = query.trim().toLowerCase();
    return services.filter((s) =>
      (audience === "All" || s.whoFor.includes(audience)) &&
      (!q || [s.title, s.description, ...s.benefits, ...s.focus].join(" ").toLowerCase().includes(q)));
  }, [query, audience]);

  return (
    <div>
      <PageHeader label="Our Services" title={<>What <span className="text-gold">We Offer</span></>} intro="Comprehensive consulting solutions designed to transform your organization and empower your leaders." />

      <section className="section-padding">
        <div className="wrap">
          <AnimatedSection>
            <div className="mb-12 grid items-end gap-6 md:grid-cols-[1fr_auto]">
              <div>
                <label htmlFor="service-search" className="block font-body text-sm font-semibold text-foreground mb-2">Search services</label>
                <div className="relative max-w-md">
                  <Icon icon={I.search} size={20} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground" />
                  <input id="service-search" type="search" value={query} onChange={(e) => setQuery(e.target.value)}
                    placeholder="e.g. coaching, culture, succession"
                    className="w-full rounded-xl border border-border bg-background py-3.5 pl-11 pr-4 font-body text-sm focus:outline-none focus:ring-2 focus:ring-gold/40" />
                </div>
              </div>
              <p className="font-body text-sm text-muted-foreground" role="status">
                {shown.length} of {services.length} services
              </p>
            </div>
            <div className="mb-12 flex flex-wrap gap-2" role="group" aria-label="Filter by who it is for">
              {audiences.map((a) => (
                <button key={a} onClick={() => setAudience(a)} aria-pressed={audience === a}
                  className={`rounded-full px-4 py-2 font-body text-sm font-semibold transition-colors ${audience === a ? "gold-gradient text-navy-dark" : "border border-border text-muted-foreground hover:border-gold hover:text-foreground"}`}>
                  {a}
                </button>
              ))}
            </div>
          </AnimatedSection>

          {shown.length === 0 ? (
            <div className="rounded-3xl border border-dashed border-border p-12 text-center">
              <Icon icon={I.search} size={40} className="mx-auto text-gold-dark" />
              <p className="mt-4 font-body text-muted-foreground">No services match that search. Try another word, or book a general consultation.</p>
              <Link to="/booking?service=General%20Consultation" className="mt-6 inline-block px-8 py-3 gold-gradient text-navy-dark font-body font-semibold text-sm uppercase tracking-wider rounded-full hover:opacity-90 transition-opacity">
                General Consultation
              </Link>
            </div>
          ) : (
            <div className="space-y-8">
              {shown.map((s) => (
                <AnimatedSection key={s.slug}>
                  <div className="grid gap-10 rounded-3xl border border-border p-8 md:grid-cols-2 md:items-center md:p-12">
                    <div>
                      <Icon icon={I[s.icon]} size={40} className="mb-6 text-gold-dark" />
                      <h2 className="font-heading text-2xl md:text-4xl font-normal text-foreground mb-4">{s.title}</h2>
                      <p className="font-body text-muted-foreground leading-relaxed mb-6">{s.description}</p>
                      <div className="flex flex-wrap items-center gap-x-8 gap-y-3">
                        <Link to={`/services/${s.slug}`} className="inline-flex items-center gap-2 text-gold-dark font-body font-semibold text-sm uppercase tracking-wider hover:gap-3 transition-all">
                          Read More <Icon icon={I.arrowRight} size={16} />
                        </Link>
                        <Link to={`/booking?service=${encodeURIComponent(s.title)}`} className="inline-flex items-center gap-2 text-gold-dark font-body font-semibold text-sm uppercase tracking-wider hover:gap-3 transition-all">
                          Book Consultation <Icon icon={I.arrowRight} size={16} />
                        </Link>
                      </div>
                    </div>
                    <div className="rounded-3xl bg-navy p-8 text-white">
                      <h4 className="font-heading text-sm font-semibold text-gold uppercase tracking-wider mb-4">Key Benefits</h4>
                      <ul className="space-y-3">
                        {s.benefits.map((b) => (
                          <li key={b} className="flex items-start gap-3 border-t border-white/15 pt-3 font-body text-white/85">
                            <Icon icon={I.checkCircle} size={18} className="mt-0.5 shrink-0 text-gold" />
                            {b}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </AnimatedSection>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="section-padding navy-gradient text-center">
        <AnimatedSection>
          <div className="max-w-3xl mx-auto">
            <h2 className="font-heading text-4xl md:text-5xl font-normal text-primary-foreground mb-6">
              Need a <span className="gold-text">Tailored Solution?</span>
            </h2>
            <p className="font-body text-primary-foreground/60 text-lg mb-10">
              Every organization is unique. Let's discuss how we can craft a consulting engagement that fits your needs.
            </p>
            <Link to="/booking?service=General%20Consultation" className="inline-block px-10 py-4 gold-gradient text-navy-dark font-body font-semibold text-sm uppercase tracking-wider rounded-full hover:opacity-90 transition-opacity">
              Schedule a Consultation
            </Link>
          </div>
        </AnimatedSection>
      </section>
    </div>
  );
};

export default Services;
