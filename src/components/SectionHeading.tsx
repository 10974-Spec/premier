interface Props {
  label?: string;
  title: string;
  description?: string;
  light?: boolean;
  center?: boolean;
}

const SectionHeading = ({ label, title, description, light, center = true }: Props) => (
  <div className={`max-w-2xl ${center ? "mx-auto text-center" : ""} mb-14`}>
    {label && (
      <p className="text-gold font-body text-sm font-semibold tracking-[0.2em] uppercase mb-3">{label}</p>
    )}
    <h2 className={`font-heading text-3xl md:text-4xl font-bold ${light ? "text-primary-foreground" : "text-foreground"} mb-4`}>
      {title}
    </h2>
    {description && (
      <p className={`font-body text-base leading-relaxed ${light ? "text-primary-foreground/70" : "text-muted-foreground"}`}>
        {description}
      </p>
    )}
  </div>
);

export default SectionHeading;
