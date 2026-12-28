import { Link } from "react-router-dom";
import { I, Icon } from "@/components/icons";
import { services, siteContact } from "@/data/services";
import { mailtoLink } from "@/lib/content";
import logoMark from "@/assets/logo-mark-160.webp";

const explore = [
  { label: "About GLC", path: "/about" },
  { label: "Services", path: "/services" },
  { label: "Books", path: "/books" },
  { label: "Insights", path: "/blog" },
  { label: "Book a consultation", path: "/booking" },
  { label: "FAQ", path: "/faq" },
  { label: "Contact", path: "/contact" },
];

const Footer = () => (
  <footer className="bg-navy text-cream/75">
    <div className="wrap grid gap-12 px-5 py-16 sm:px-8 md:grid-cols-2 md:px-12 lg:grid-cols-[1.3fr_1fr_1.2fr_1.1fr] lg:px-16">
      <div>
        <Link to="/" className="flex items-center gap-3" aria-label="GLC Consulting — home">
          <img src={logoMark} alt="" width={56} height={56} loading="lazy" className="h-14 w-14 object-contain" />
          <span className="leading-tight">
            <span className="block font-heading text-lg font-bold text-cream">Churchill Okore</span>
            <span className="block font-body text-[10px] font-bold uppercase tracking-[0.22em] text-gold">
              Global Leadership Consulting
            </span>
          </span>
        </Link>
        <p className="mt-5 max-w-sm font-body text-sm leading-relaxed">
          Strategic leadership and organizational transformation consulting for executives, enterprises,
          government institutions, NGOs and educational institutions — from Nairobi, across Africa and beyond.
        </p>
        <a
          href={mailtoLink(siteContact.email, "Subscribe to GLC insights", "Hello GLC team,\n\nPlease add me to the GLC insights mailing list.\n\nName: ")}
          className="mt-6 inline-flex items-center gap-2 font-body text-sm font-bold uppercase tracking-wider text-gold hover:text-gold"
        >
          <Icon icon={I.news} size={18} /> Get insights by email
        </a>
      </div>

      <nav aria-label="Explore">
        <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-cream">Explore</h3>
        <div className="gold-rule mt-3" aria-hidden="true" />
        <ul className="mt-5 space-y-2.5 font-body text-sm">
          {explore.map((l) => (
            <li key={l.path}><Link to={l.path} className="hover:text-gold">{l.label}</Link></li>
          ))}
        </ul>
      </nav>

      <nav aria-label="Services">
        <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-cream">Services</h3>
        <div className="gold-rule mt-3" aria-hidden="true" />
        <ul className="mt-5 space-y-2.5 font-body text-sm">
          {services.map((s) => (
            <li key={s.slug}>
              <Link to={`/services/${s.slug}`} className="inline-flex items-start gap-2 hover:text-gold">
                <Icon icon={I[s.icon]} size={20} className="mt-0.5 shrink-0 text-gold" />
                {s.title}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <div>
        <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-cream">Contact</h3>
        <div className="gold-rule mt-3" aria-hidden="true" />
        <ul className="mt-5 space-y-3.5 font-body text-sm">
          <li>
            <a href={`mailto:${siteContact.email}`} className="flex items-center gap-2.5 hover:text-gold">
              <Icon icon={I.mail} size={18} className="shrink-0 text-gold" /> {siteContact.email}
            </a>
          </li>
          <li>
            <a href={`mailto:${siteContact.booksEmail}`} className="flex items-center gap-2.5 hover:text-gold">
              <Icon icon={I.book} size={18} className="shrink-0 text-gold" /> {siteContact.booksEmail} (book orders)
            </a>
          </li>
          <li className="flex items-center gap-2.5">
            <Icon icon={I.location} size={18} className="shrink-0 text-gold" /> {siteContact.location}
          </li>
          <li className="flex items-center gap-2.5">
            <Icon icon={I.calendarCheck} size={18} className="shrink-0 text-gold" /> Consultations by appointment (EAT)
          </li>
        </ul>
        <Link to="/booking" className="btn-gold mt-6 px-5 py-2.5">Book a consultation</Link>
      </div>
    </div>

    <div className="border-t border-cream/10">
      <div className="wrap flex flex-wrap items-center justify-between gap-3 px-5 py-6 font-body text-xs text-cream/75 sm:px-8 md:px-12 lg:px-16">
        <p>© {new Date().getFullYear()} Churchill Okore Global Leadership Consulting. All rights reserved. Illustrations by{" "}<a href="https://storyset.com" target="_blank" rel="noreferrer" className="underline decoration-cream/30 underline-offset-2 hover:text-gold">Storyset</a>.</p>
        <nav className="flex flex-wrap gap-x-5 gap-y-2" aria-label="Legal">
          <Link to="/privacy" className="hover:text-gold">Privacy policy</Link>
          <Link to="/terms" className="hover:text-gold">Terms of use</Link>
          <Link to="/admin" className="inline-flex items-center gap-1.5 hover:text-gold">
            <Icon icon={I.lock} size={16} /> Admin
          </Link>
        </nav>
      </div>
    </div>
  </footer>
);

export default Footer;
