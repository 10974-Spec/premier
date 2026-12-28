interface Props {
  label?: string;
  title: string;
  description?: string;
  light?: boolean;
  center?: boolean;
}

const SectionHeading = ({ label, title, description, light, center = true }: Props) => (
  <div className={`max-w-[680px] ${center ? "mx-auto text-center" : ""} mb-11`}>
    {label && <p className={`${light ? "eyebrow-light" : "eyebrow"} mb-3`}>{label}</p>}
    <h2 className={`font-heading text-[clamp(26px,3.2vw,36px)] font-bold leading-[1.2] tracking-[-0.02em] ${light ? "text-cream" : "text-foreground"}`}>{title}</h2>
    <div className={`gold-rule mt-5 ${center ? "mx-auto" : ""}`} aria-hidden="true" />
    {description && (
      <p className={`mt-5 font-body text-[16.5px] leading-relaxed ${light ? "text-cream/75" : "text-muted-foreground"}`}>{description}</p>
    )}
  </div>
);

export default SectionHeading;
