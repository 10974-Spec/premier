import { Link } from "react-router-dom";
import PageHeader from "@/components/PageHeader";
import { I, Icon } from "@/components/icons";
import { usePageTitle } from "@/lib/usePageTitle";

const NotFound = () => {
  usePageTitle("Page not found");
  return (
    <div>
      <PageHeader label="404" title={<>Page <span className="text-gold">Not Found</span></>}
        intro="That page does not exist — it may have moved, or the link may be incomplete." />
      <section className="section-padding">
        <div className="mx-auto max-w-2xl text-center">
          <Icon icon={I.compass} size={48} className="mx-auto text-gold-dark" />
          <h2 className="mt-6 font-heading text-4xl font-normal tracking-tight text-foreground">Where would you like to go?</h2>
          <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
            <Link to="/" className="px-8 py-4 gold-gradient text-navy-dark font-body font-semibold text-sm uppercase tracking-wider rounded-full hover:opacity-90 transition-opacity">
              Return Home
            </Link>
            <Link to="/services" className="px-8 py-4 border border-gold/60 text-gold-dark font-body font-semibold text-sm uppercase tracking-wider rounded-full hover:bg-gold/10 transition-colors">
              Explore Services
            </Link>
            <Link to="/booking" className="px-8 py-4 border border-gold/60 text-gold-dark font-body font-semibold text-sm uppercase tracking-wider rounded-full hover:bg-gold/10 transition-colors">
              Book Consultation
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default NotFound;
