import { cn } from "@/lib/utils";
import logo from "@/assets/glc-logo.png";

interface Props {
  className?: string;
  alt?: string;
}

const LogoTag = ({ className, alt = "GLC logo" }: Props) => (
  <img src={logo} alt={alt} className={cn("object-contain", className)} />
);

export default LogoTag;
