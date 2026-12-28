import { Link, useLocation } from "react-router-dom";
import { usePageTitle } from "@/lib/usePageTitle";
import { CompassArt } from "@/components/Illustrations";
import { I, Icon } from "@/components/icons";

const NotFound = () => {
  const location = useLocation();
  usePageTitle("Page not found");

  return (
    <div className="pt-20">
      <section className="section-padding">
        <div className="wrap grid items-center gap-12 lg:grid-cols-2">
          <div>
            <p className="eyebrow">404 — page not found</p>
            <h1 className="mt-4 font-heading text-4xl font-bold leading-tight md:text-5xl">
              This page has wandered off the map
            </h1>
            <div className="clay-rule mt-6" aria-hidden="true" />
            <p className="mt-6 max-w-lg font-body text-lg leading-relaxed text-muted-foreground">
              There is nothing at <span className="break-all font-semibold text-foreground">{location.pathname}</span>.
              The link may be old, or the page may have moved. Here are the routes that work:
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/" className="btn-tan"><Icon icon={I.home} size={18} /> Home</Link>
              <Link to="/services" className="btn-forest">Services</Link>
              <Link to="/blog" className="btn-outline">Insights</Link>
              <Link to="/books" className="btn-outline">Books</Link>
              <Link to="/booking" className="btn-outline">Book a consultation</Link>
            </div>
          </div>
          <div className="mx-auto w-full max-w-[480px]">
            <CompassArt className="h-auto w-full" />
          </div>
        </div>
      </section>
    </div>
  );
};

export default NotFound;
