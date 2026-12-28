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
  <div className="pt-20">
    <section className="relative py-24 md:py-32 navy-gradient">
      <div className="max-w-4xl mx-auto text-center px-6">
        <p className="text-gold font-body text-sm tracking-[0.3em] uppercase mb-4">Our Services</p>
        <h1 className="font-heading text-4xl md:text-5xl font-bold text-primary-foreground mb-6">What We Offer</h1>
        <p className="font-body text-primary-foreground/60 text-lg max-w-2xl mx-auto">
          Comprehensive consulting solutions designed to transform your organization and empower your leaders.
        </p>
      </div>
    </section>

    <section className="section-padding">
      <div className="max-w-5xl mx-auto space-y-20">
        {services.map((s, i) => (
          <AnimatedSection key={s.title}>
            <div className={`grid md:grid-cols-2 gap-12 items-center ${i % 2 === 1 ? "md:direction-rtl" : ""}`}>
              <div className={i % 2 === 1 ? "md:order-2" : ""}>
                <div className="w-14 h-14 rounded-lg gold-gradient flex items-center justify-center mb-6">
                  <s.icon className="h-8 w-8 text-navy-dark" aria-hidden="true" />
                </div>
                <h2 className="font-heading text-2xl md:text-3xl font-bold text-foreground mb-4">{s.title}</h2>
                <p className="font-body text-muted-foreground leading-relaxed mb-6">{s.desc}</p>
                <Link to={`/contact?service=${encodeURIComponent(s.title)}`} className="inline-flex items-center gap-2 text-gold font-body font-semibold text-sm uppercase tracking-wider hover:gap-3 transition-all">
                  Get Started <ArrowRight size={16} />
                </Link>
              </div>
              <div className={`bg-cream rounded-lg p-8 ${i % 2 === 1 ? "md:order-1" : ""}`}>
                <h4 className="font-heading text-sm font-semibold text-foreground uppercase tracking-wider mb-4">Key Benefits</h4>
                <ul className="space-y-3">
                  {s.benefits.map((b) => (
                    <li key={b} className="flex items-start gap-3 font-body text-sm text-muted-foreground">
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
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-primary-foreground mb-6">
            Need a <span className="gold-text">Tailored Solution?</span>
          </h2>
          <p className="font-body text-primary-foreground/60 text-lg mb-10">
            Every organization is unique. Let's discuss how we can craft a consulting engagement that fits your needs.
          </p>
          <Link to="/contact?service=General%20Consultation" className="inline-block px-10 py-4 gold-gradient text-navy-dark font-body font-semibold text-sm uppercase tracking-wider rounded hover:opacity-90 transition-opacity">
            Schedule a Consultation
          </Link>
        </div>
      </AnimatedSection>
    </section>
  </div>
);

export default Services;
