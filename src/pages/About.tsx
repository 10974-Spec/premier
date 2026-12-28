import { Link } from "react-router-dom";
import { ArrowRight, Eye, Target } from "lucide-react";
import AnimatedSection from "@/components/AnimatedSection";
import SectionHeading from "@/components/SectionHeading";
import aboutImg from "@/assets/about-preview.jpg";
import servicesBg from "@/assets/services-bg.jpg";

const About = () => (
  <div className="pt-20">
    {/* Hero Banner */}
    <section className="relative py-24 md:py-32 navy-gradient">
      <div className="max-w-4xl mx-auto text-center px-6">
        <p className="text-gold font-body text-sm tracking-[0.3em] uppercase mb-4">About Us</p>
        <h1 className="font-heading text-4xl md:text-5xl font-bold text-primary-foreground mb-6">Our Story & Mission</h1>
        <p className="font-body text-primary-foreground/60 text-lg max-w-2xl mx-auto">
          Building the next generation of transformational leaders across Africa and beyond.
        </p>
      </div>
    </section>

    {/* Story */}
    <section className="section-padding">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
        <AnimatedSection>
          <img src={aboutImg} alt="GLC Team" className="rounded-lg shadow-2xl w-full" loading="lazy" width={1280} height={720} />
        </AnimatedSection>
        <AnimatedSection delay={0.2}>
          <p className="text-gold font-body text-sm tracking-[0.2em] uppercase mb-3">Our Story</p>
          <h2 className="font-heading text-3xl font-bold text-foreground mb-6">Founded on Purpose</h2>
          <div className="space-y-4 font-body text-muted-foreground leading-relaxed">
            <p>Churchill Okore GLC Consulting was founded with a clear purpose: to bridge the leadership gap in organizations across Africa and the global stage. With decades of combined experience in strategic leadership, organizational development, and business transformation, our team brings unmatched expertise to every engagement.</p>
            <p>We believe that great organizations are built by great leaders. Our approach combines proven methodologies with innovative thinking to help leaders and teams achieve extraordinary results in rapidly changing environments.</p>
            <p>From startups to multinational enterprises, from government institutions to NGOs, we have partnered with diverse organizations to drive meaningful change and create lasting impact.</p>
          </div>
        </AnimatedSection>
      </div>
    </section>

    {/* Mission & Vision */}
    <section className="section-padding bg-cream">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12">
        <AnimatedSection>
          <div className="bg-background p-10 rounded-lg shadow-sm h-full">
            <div className="w-14 h-14 rounded-lg gold-gradient flex items-center justify-center mb-6">
              <Target className="h-8 w-8 text-navy-dark" aria-hidden="true" />
            </div>
            <h3 className="font-heading text-2xl font-bold text-foreground mb-4">Our Mission</h3>
            <p className="font-body text-muted-foreground leading-relaxed">
              To empower leaders and transform organizations through innovative consulting solutions, strategic guidance, and transformational coaching that drives sustainable growth and creates lasting impact across industries and communities.
            </p>
          </div>
        </AnimatedSection>
        <AnimatedSection delay={0.15}>
          <div className="bg-background p-10 rounded-lg shadow-sm h-full">
            <div className="w-14 h-14 rounded-lg gold-gradient flex items-center justify-center mb-6">
              <Eye className="h-8 w-8 text-navy-dark" aria-hidden="true" />
            </div>
            <h3 className="font-heading text-2xl font-bold text-foreground mb-4">Our Vision</h3>
            <p className="font-body text-muted-foreground leading-relaxed">
              To be the leading consulting firm in Africa and beyond, recognized for excellence in leadership development, organizational transformation, and business strategy — setting the global standard for impactful consulting.
            </p>
          </div>
        </AnimatedSection>
      </div>
    </section>

    {/* Approach */}
    <section className="relative py-24">
      <div className="absolute inset-0">
        <img src={servicesBg} alt="" className="w-full h-full object-cover" loading="lazy" />
        <div className="absolute inset-0 bg-navy-dark/90" />
      </div>
      <div className="relative z-10 max-w-3xl mx-auto text-center px-6">
        <AnimatedSection>
          <p className="text-gold font-body text-sm tracking-[0.2em] uppercase mb-4">Our Approach</p>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-primary-foreground mb-6">Partnership-Driven Results</h2>
          <p className="font-body text-primary-foreground/70 leading-relaxed mb-8">
            We don't just consult — we partner. Our immersive approach involves deep engagement with your team, understanding your unique challenges, and co-creating solutions that deliver measurable, sustainable outcomes.
          </p>
          <Link to="/contact" className="inline-flex items-center gap-2 text-gold font-body font-semibold text-sm uppercase tracking-wider hover:gap-3 transition-all">
            Work With Us <ArrowRight size={16} />
          </Link>
        </AnimatedSection>
      </div>
    </section>
  </div>
);

export default About;
