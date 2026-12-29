import { Link } from "react-router-dom";
import { I, Icon } from "@/components/icons";
import { services, siteContact } from "@/data/services";
import { payment } from "@/data/payment";
import { phoneConfigured } from "@/lib/content";
import logo from "@/assets/glc-logo.webp";

const Footer = () => (
  <footer className="bg-navy-dark text-primary-foreground/70">
    <div className="max-w-7xl mx-auto px-6 lg:px-12 py-20">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <img src={logo} alt="GLC" className="logo-live h-20 object-contain rounded" width={160} height={160} loading="lazy" />
            <div>
              <p className="font-heading text-primary-foreground text-lg font-semibold">GLC Consulting</p>
            </div>
          </div>
          <p className="text-sm leading-relaxed font-body">
            Transforming businesses and empowering leaders across Africa and beyond.
          </p>
        </div>

        <div>
          <h4 className="font-heading text-primary-foreground text-sm font-semibold uppercase tracking-wider mb-6">Quick Links</h4>
          <div className="space-y-3 font-body text-sm">
            {[
              { label: "About Us", path: "/about" },
              { label: "Our Services", path: "/services" },
              { label: "Books", path: "/books" },
              { label: "Blog & Insights", path: "/blog" },
              { label: "Book a Consultation", path: "/booking" },
              { label: "FAQ", path: "/faq" },
              { label: "Contact Us", path: "/contact" },
            ].map((l) => (
              <Link key={l.path} to={l.path} className="block hover:text-gold transition-colors">{l.label}</Link>
            ))}
          </div>
        </div>

        <div>
          <h4 className="font-heading text-primary-foreground text-sm font-semibold uppercase tracking-wider mb-6">Services</h4>
          <div className="space-y-3 font-body text-sm">
            {services.map((s) => (
              <Link key={s.slug} to={`/services/${s.slug}`} className="block hover:text-gold transition-colors">{s.title}</Link>
            ))}
          </div>
        </div>

        <div>
          <h4 className="font-heading text-primary-foreground text-sm font-semibold uppercase tracking-wider mb-6">Contact</h4>
          <div className="space-y-3 font-body text-sm">
            <div className="flex items-center gap-3">
              <Icon icon={I.mail} size={16} className="shrink-0 text-gold" />
              <a href={`mailto:${siteContact.email}`} className="hover:text-gold transition-colors">{siteContact.email}</a>
            </div>
            {phoneConfigured() && (
              <div className="flex items-center gap-3">
                <Icon icon={I.phone} size={16} className="shrink-0 text-gold" />
                <a href={`tel:${payment.contact.phone.replace(/\s/g, "")}`} className="hover:text-gold transition-colors">{payment.contact.phone}</a>
              </div>
            )}
            <div className="flex items-center gap-3">
              <Icon icon={I.location} size={16} className="shrink-0 text-gold" />
              <span>{siteContact.location}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-gold/30 mt-12 pt-8 flex flex-col items-center justify-between gap-4 text-center font-body text-xs sm:flex-row sm:text-left">
        <p>© {new Date().getFullYear()} Churchill Okore GLC Consulting. All rights reserved.</p>
        <div className="flex gap-6">
          <Link to="/privacy" className="hover:text-gold transition-colors">Privacy Policy</Link>
          <Link to="/terms" className="hover:text-gold transition-colors">Terms of Use</Link>
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;
