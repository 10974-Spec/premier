import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { I, Icon } from "@/components/icons";
import AnimatedSection from "@/components/AnimatedSection";

interface PageHeroProps {
  eyebrow: string;
  title: ReactNode;
  description?: string;
  art?: ReactNode;
  children?: ReactNode;
}

/** Consistent deep-green page header; illustration stands card-less on the right. */
export const PageHero = ({ eyebrow, title, description, art, children }: PageHeroProps) => (
  <section className="bg-forest pt-20 text-cream">
    <div className="wrap grid items-center gap-[52px] px-6 pb-14 pt-[72px] lg:grid-cols-[1.15fr_0.85fr]">
      <div>
        <p className="eyebrow-light hero-in">{eyebrow}</p>
        <h1 className="hero-in-1 mt-4 font-heading text-[clamp(32px,4.4vw,50px)] font-semibold leading-[1.2] tracking-[-0.025em]">{title}</h1>
        <div className="clay-rule hero-in-2 mt-6" aria-hidden="true" />
        {description && <p className="hero-in-2 mt-6 max-w-[520px] font-body text-[17.5px] leading-relaxed text-cream/80">{description}</p>}
        {children && <div className="hero-in-3 mt-8 flex flex-wrap gap-3">{children}</div>}
      </div>
      {art && <div className="hero-in-2 mx-auto w-full max-w-[420px] lg:max-w-[480px] [&>img]:h-auto [&>img]:w-full">{art}</div>}
    </div>
  </section>
);

export const CtaBand = ({
  title = "Start with a consultation",
  text = "Tell us what you are working on — a leadership team to build, a structure to redesign, a strategy to execute — and we will come back to confirm a time.",
}: { title?: string; text?: string }) => (
  <section className="section-padding bg-forest-light">
    <AnimatedSection className="wrap">
      <div className="mx-auto max-w-3xl text-center">
        <Icon icon={I.calendarCheck} size={20} className="mx-auto text-tan" />
        <h2 className="mt-5 font-heading text-3xl font-bold text-cream md:text-4xl">{title}</h2>
        <p className="mx-auto mt-4 max-w-2xl font-body text-base leading-relaxed text-cream/75">{text}</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link to="/booking" className="btn-tan">Book a consultation <Icon icon={I.arrowRight} size={18} /></Link>
          <Link to="/services" className="btn-outline-light">Explore services</Link>
        </div>
      </div>
    </AnimatedSection>
  </section>
);

export const EmptyState = ({ icon, title, text, action }: { icon: keyof typeof I; title: string; text: string; action?: ReactNode }) => (
  <div className="rounded-md border border-dashed border-border bg-cream-dark/60 px-6 py-14 text-center">
    <Icon icon={I[icon]} size={20} className="mx-auto text-clay-dark" />
    <h3 className="mt-4 font-heading text-xl font-bold text-foreground">{title}</h3>
    <p className="mx-auto mt-2 max-w-md font-body text-sm leading-relaxed text-muted-foreground">{text}</p>
    {action && <div className="mt-6">{action}</div>}
  </div>
);

export const LoadingState = ({ label }: { label: string }) => (
  <div className="py-16 text-center" role="status" aria-live="polite">
    <Icon icon={I.refresh} size={20} className="mx-auto animate-spin text-clay-dark" />
    <p className="mt-3 font-body text-sm text-muted-foreground">{label}</p>
  </div>
);
