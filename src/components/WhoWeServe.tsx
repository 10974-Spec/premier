import { Link } from "react-router-dom";
import AnimatedSection from "@/components/AnimatedSection";
import SectionHeading from "@/components/SectionHeading";
import { I, Icon } from "@/components/icons";
import {
  CeoArt,
  EducationArt,
  EnterpriseArt,
  GovernmentArt,
  NgoArt,
  StartupArt,
} from "@/components/Illustrations";
import { audiences, type Audience } from "@/data/services";

const artByAudience: Record<Audience["art"], typeof CeoArt> = {
  ceo: CeoArt,
  enterprise: EnterpriseArt,
  government: GovernmentArt,
  startup: StartupArt,
  ngo: NgoArt,
  education: EducationArt,
};

/**
 * "Who we serve" — detailed illustrated audience cards.
 * Storyset art stands directly on the card surface (no inner panel/frame);
 * each card links to the GLC service that fits that audience.
 */
const WhoWeServe = ({ className = "" }: { className?: string }) => (
  <section id="who-we-serve" className={`px-6 py-[70px] ${className}`}>
    <div className="wrap">
      <AnimatedSection>
        <SectionHeading
          label="Who we serve"
          title="Organizations we partner with"
          description="From chief executives to classrooms, GLC partners with leaders across sectors in Africa and beyond. The common thread is not size or sector — it is leaders who want their organization to perform at the level its strategy requires."
        />
      </AnimatedSection>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {audiences.map((a, i) => {
          const Art = artByAudience[a.art];
          return (
            <AnimatedSection key={a.label} delay={i * 0.06} className="h-full">
              <article className="card overflow-hidden transition duration-300 motion-safe:hover:-translate-y-1.5">
                <div className="flex h-[200px] items-end justify-center px-6 pt-6">
                  <Art className="h-full w-auto max-w-full object-contain" />
                </div>
                <div className="flex flex-1 flex-col px-7 pb-7 pt-2">
                  <h3 className="flex items-center gap-2.5 font-heading text-xl font-bold leading-snug tracking-normal">
                    <Icon icon={I[a.icon]} size={20} className="shrink-0 text-clay-dark" />
                    {a.label}
                  </h3>
                  <div className="clay-rule mt-4" aria-hidden="true" />
                  <p className="mt-4 font-body text-sm leading-relaxed text-muted-foreground">
                    {a.description}
                  </p>
                  <ul className="mt-5 space-y-2.5">
                    {a.focus.map((f) => (
                      <li
                        key={f.label}
                        className="flex items-start gap-2.5 font-body text-sm font-medium text-foreground/85"
                      >
                        <Icon icon={I[f.icon]} size={18} className="mt-0.5 shrink-0 text-clay-dark" />
                        {f.label}
                      </li>
                    ))}
                  </ul>
                  <Link
                    to={`/services/${a.serviceSlug}`}
                    className="text-link mt-auto pt-6"
                    aria-label={`${a.ctaLabel} for ${a.label}`}
                  >
                    {a.ctaLabel} <Icon icon={I.arrowRight} size={20} />
                  </Link>
                </div>
              </article>
            </AnimatedSection>
          );
        })}
      </div>
    </div>
  </section>
);

export default WhoWeServe;
