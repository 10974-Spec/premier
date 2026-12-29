import PageHeader from "@/components/PageHeader";
import { Link } from "react-router-dom";
import { ArrowRight, Award, BarChart3, Building2, CheckCircle, Compass, Users } from "lucide-react";
import AnimatedSection from "@/components/AnimatedSection";

const services = [
  {
    icon: Compass,
    title: "Strategic Leadership Development",
    desc: "Our leadership programs cultivate the skills, mindset, and capabilities needed to lead in today's complex world.",
    benefits: ["360° leadership assessments", "Custom development roadmaps", "Leadership pipeline design", "Succession planning"],
  },
  {
    icon: Building2,
    title: "Organizational Transformation",
    desc: "We help organizations redesign their structures, processes, and cultures for optimal performance.",
    benefits: ["Operating model design", "Process optimization", "Digital transformation", "Performance management systems"],
  },
  {
    icon: BarChart3,
    title: "Business Strategy & Execution",
    desc: "Turning strategic vision into reality with actionable plans and measurable outcomes.",
    benefits: ["Market analysis & positioning", "Growth strategy development", "Strategic planning workshops", "KPI frameworks"],
  },
  {
    icon: Users,
    title: "Corporate Culture & Change Management",
    desc: "Building resilient, adaptive cultures that embrace change and foster continuous innovation.",
    benefits: ["Culture diagnostics", "Change readiness assessments", "Stakeholder engagement", "Communication strategies"],
  },
  {
    icon: Award,
    title: "Executive Coaching & Mentorship",
    desc: "Personalized coaching for C-suite executives and senior leaders to unlock their full potential.",
    benefits: ["One-on-one coaching", "Team coaching programs", "Executive presence development", "Conflict resolution"],
  },
];

const Services = () => (
  <div>
    <PageHeader label="Our Services" title={<>What <span className="text-gold">We Offer</span></>} intro="Comprehensive consulting solutions designed to transform your organization and empower your leaders." />

    <section className="section-padding">
      <div className="wrap space-y-8">
        {services.map((s) => (
          <AnimatedSection key={s.title}>
            <div className={"grid gap-10 rounded-3xl border border-border p-8 md:grid-cols-2 md:items-center md:p-12"}>
              <div>
                <div className="w-14 h-14 rounded-3xl gold-gradient flex items-center justify-center mb-6">
                  <s.icon className="h-8 w-8 text-navy-dark" aria-hidden="true" />
                </div>
                <h2 className="font-heading text-2xl md:text-4xl font-normal text-foreground mb-4">{s.title}</h2>
                <p className="font-body text-muted-foreground leading-relaxed mb-6">{s.desc}</p>
                <Link to={`/contact?service=${encodeURIComponent(s.title)}`} className="inline-flex items-center gap-2 text-gold-dark font-body font-semibold text-sm uppercase tracking-wider hover:gap-3 transition-all">
                  Get Started <ArrowRight size={16} />
                </Link>
              </div>
              <div className={"rounded-3xl bg-navy p-8 text-white"}>
                <h4 className="font-heading text-sm font-semibold text-gold uppercase tracking-wider mb-4">Key Benefits</h4>
                <ul className="space-y-3">
                  {s.benefits.map((b) => (
                    <li key={b} className="flex items-start gap-3 border-t border-white/15 pt-3 font-body text-white/85">
                      <CheckCircle size={16} className="text-gold mt-0.5 shrink-0" />
                      {b}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </AnimatedSection>
        ))}
      </div>
    </section>

    {/* CTA */}
    <section className="section-padding navy-gradient text-center">
      <AnimatedSection>
        <div className="max-w-3xl mx-auto">
          <h2 className="font-heading text-4xl md:text-5xl font-normal text-primary-foreground mb-6">
            Need a <span className="gold-text">Tailored Solution?</span>
          </h2>
          <p className="font-body text-primary-foreground/60 text-lg mb-10">
            Every organization is unique. Let's discuss how we can craft a consulting engagement that fits your needs.
          </p>
          <Link to="/contact?service=General%20Consultation" className="inline-block px-10 py-4 gold-gradient text-navy-dark font-body font-semibold text-sm uppercase tracking-wider rounded-full hover:opacity-90 transition-opacity">
            Schedule a Consultation
          </Link>
        </div>
      </AnimatedSection>
    </section>
  </div>
);

export default Services;
