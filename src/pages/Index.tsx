import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Compass, Building2, BarChart3, Users, Award, Lightbulb,
  Shield, Handshake, TrendingUp, Landmark, GraduationCap,
  Briefcase, Target, Heart, ArrowRight
} from "lucide-react";
import AnimatedSection from "@/components/AnimatedSection";
import SectionHeading from "@/components/SectionHeading";
import Globe from "@/components/Globe";
import heroBg from "@/assets/hero-bg.jpg";
import aboutImg from "@/assets/about-preview.jpg";

const services = [
  { icon: Compass, title: "Strategic Leadership Development", desc: "Cultivating visionary leaders who drive organizational success and sustainable growth." },
  { icon: Building2, title: "Organizational Transformation", desc: "Redesigning structures, processes, and cultures to achieve peak performance." },
  { icon: BarChart3, title: "Business Strategy & Execution", desc: "Translating strategic vision into actionable plans with measurable outcomes." },
  { icon: Users, title: "Corporate Culture & Change Management", desc: "Building resilient cultures that embrace change and foster innovation." },
  { icon: Award, title: "Executive Coaching & Mentorship", desc: "One-on-one coaching for C-suite executives to unlock their full potential." },
];

const values = [
  { icon: Lightbulb, title: "Innovation", desc: "Pioneering fresh approaches to complex challenges." },
  { icon: Target, title: "Excellence", desc: "Delivering world-class results in every engagement." },
  { icon: Shield, title: "Integrity", desc: "Operating with transparency, honesty, and ethical standards." },
  { icon: Handshake, title: "Collaboration", desc: "Partnering with clients to co-create transformative solutions." },
  { icon: TrendingUp, title: "Resilience", desc: "Building organizations that thrive through adversity." },
];

const clients = [
  { icon: Briefcase, label: "CEOs & Executives" },
  { icon: Building2, label: "Enterprises" },
  { icon: Landmark, label: "Government Institutions" },
  { icon: TrendingUp, label: "Startups & SMEs" },
  { icon: Heart, label: "NGOs" },
  { icon: GraduationCap, label: "Educational Institutions" },
];

const Index = () => (
  <div className="overflow-hidden">
    {/* Hero */}
    <section className="relative flex min-h-screen items-center overflow-hidden bg-navy-dark pb-12 pt-28">
      <div className="absolute inset-0">
        <img src={heroBg} alt="Corporate boardroom" className="kenburns h-full w-full object-cover opacity-25" width={1920} height={1080} />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-dark via-navy-dark/80 to-transparent" />
      </div>
      <Globe className="pointer-events-none absolute -right-40 top-20 w-[30rem] opacity-40 lg:-right-24 lg:top-1/2 lg:w-[46rem] lg:-translate-y-1/2 lg:opacity-100" />
      <div className="wrap relative z-10 w-full px-6">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-gold font-body text-sm tracking-[0.3em] uppercase mb-6"
        >
          Churchill Okore Global Leadership Consulting
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="font-heading max-w-3xl text-5xl md:text-7xl lg:text-8xl font-normal tracking-tight text-primary-foreground leading-[0.98] mb-6"
        >
          Transforming Businesses,{" "}
          <span className="gold-text">Empowering Leaders.</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="text-primary-foreground/60 font-body text-lg md:text-xl tracking-wide mb-10"
        >
          Driving Strategy • Leadership • Growth
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="flex flex-col sm:flex-row gap-4"
        >
          <Link to="/services" className="px-8 py-4 gold-gradient text-navy-dark font-body font-semibold text-sm uppercase tracking-wider rounded-full text-center hover:opacity-90 transition-opacity">
            Get Started
          </Link>
          <Link to="/contact" className="px-8 py-4 border border-gold/40 text-gold font-body font-semibold text-sm uppercase tracking-wider rounded-full text-center hover:bg-gold/10 transition-colors">
            Book Consultation
          </Link>
        </motion.div>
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
            Learn More <ArrowRight size={16} />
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
                <div className="w-12 h-12 rounded-lg gold-gradient flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <s.icon className="h-7 w-7 text-navy-dark" aria-hidden="true" />
                </div>
                <h3 className="font-heading text-2xl text-foreground mb-3 group-hover:text-white">{s.title}</h3>
                <p className="font-body flex-1 text-muted-foreground leading-relaxed mb-6 group-hover:text-white/75">{s.desc}</p>
                <Link to="/services" className="inline-flex items-center gap-1 text-gold-dark font-body text-sm font-semibold group-hover:text-gold hover:gap-2 transition-all">
                  Read More <ArrowRight size={14} />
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
                <div className="w-16 h-16 rounded-full border border-gold/30 flex items-center justify-center mb-5 group-hover:border-gold transition-colors">
                  <v.icon className="h-7 w-7 text-gold" aria-hidden="true" />
                </div>
                <h3 className="font-heading text-2xl text-primary-foreground mb-2">{v.title}</h3>
                <p className="font-body text-primary-foreground/60 text-sm">{v.desc}</p>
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
              <div className="group flex h-full flex-col items-center gap-4 bg-background px-4 py-12 transition-colors hover:bg-cream">
                <c.icon className="h-10 w-10 text-gold" aria-hidden="true" />
                <p className="font-body font-semibold text-foreground text-sm text-center">{c.label}</p>
              </div>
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
          <Link to="/contact" className="inline-block px-10 py-4 gold-gradient text-navy-dark font-body font-semibold text-sm uppercase tracking-wider rounded-full hover:opacity-90 transition-opacity">
            Schedule a Consultation
          </Link>
        </div>
      </AnimatedSection>
    </section>
  </div>
);

export default Index;
