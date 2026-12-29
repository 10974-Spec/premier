import { ReactNode } from "react";

const AnimatedSection = ({ children, className = "" }: { children: ReactNode; className?: string; delay?: number }) => (
  <div className={className}>{children}</div>
);

export default AnimatedSection;
