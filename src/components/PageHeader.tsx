import { ReactNode } from "react";
import Globe from "@/components/Globe";
import heroBg from "@/assets/hero-bg.jpg";

// Same opening screen as the home page.
const PageHeader = ({ label, title, intro }: { label: string; title: ReactNode; intro: string }) => (
  <header className="relative flex min-h-screen items-center overflow-hidden bg-navy-dark pb-12 pt-28">
    <div className="absolute inset-0">
      <img src={heroBg} alt="" className="kenburns h-full w-full object-cover opacity-25" />
      <div className="absolute inset-0 bg-gradient-to-r from-navy-dark via-navy-dark/80 to-transparent" />
    </div>
    <Globe className="pointer-events-none absolute -right-40 top-20 w-[30rem] opacity-40 lg:-right-24 lg:top-1/2 lg:w-[46rem] lg:-translate-y-1/2 lg:opacity-100" />
    <div className="wrap relative z-10 w-full px-6">
      <p className="mb-5 text-sm font-semibold uppercase tracking-[0.3em] text-gold">{label}</p>
      <h1 className="max-w-xl font-heading text-5xl font-normal leading-[0.98] tracking-tight text-white md:text-7xl lg:text-8xl">{title}</h1>
      <p className="mt-8 max-w-xl text-lg text-white/75">{intro}</p>
    </div>
  </header>
);

export default PageHeader;
