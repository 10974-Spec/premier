import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { I, Icon } from "@/components/icons";
import { siteContact } from "@/data/services";
import logoMark from "@/assets/logo-mark-160.webp";

const navLinks = [
  { label: "Home", path: "/" },
  { label: "About", path: "/about" },
  { label: "Services", path: "/services" },
  { label: "Books", path: "/books" },
  { label: "Insights", path: "/blog" },
  { label: "FAQ", path: "/faq" },
  { label: "Contact", path: "/contact" },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => { setIsOpen(false); }, [location.pathname]);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [isOpen]);

  return (
    <header className={`fixed inset-x-0 top-0 z-50 bg-navy text-cream transition-shadow ${scrolled ? "shadow-[0_10px_30px_-12px_rgba(0,0,0,0.55)]" : ""}`}>
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded focus:bg-gold focus:px-4 focus:py-2 focus:font-semibold focus:text-navy">
        Skip to content
      </a>
      <div className="wrap flex items-center justify-between gap-4 px-6 py-[14px]">
        <Link to="/" className="flex min-w-0 items-center gap-3" aria-label="GLC Consulting — home">
          <img src={logoMark} alt="" width={52} height={52} className="h-[52px] w-[52px] shrink-0 object-contain" />
          <span className="min-w-0 leading-tight">
            <span className="block truncate font-heading text-[17px] font-bold tracking-[-0.03em] sm:text-[19px]">Churchill Okore</span>
            <span className="block font-body text-[8px] font-medium uppercase leading-snug tracking-[0.24em] text-gold sm:text-[9px]">
              Global Leadership Consulting
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-[26px] xl:flex" aria-label="Main">
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              end={link.path === "/"}
              className={({ isActive }) =>
                `border-b-2 pb-1 font-body text-[14.5px] font-[550] tracking-wide transition-colors ${
                  isActive ? "border-gold text-gold" : "border-transparent text-cream/75 hover:text-gold"
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
          <Link to="/booking" className="btn-gold ml-1">
            Book consultation
          </Link>
        </nav>

        <button
          type="button"
          onClick={() => setIsOpen((v) => !v)}
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
          aria-label={isOpen ? "Close menu" : "Open menu"}
          className="rounded p-2 text-cream hover:text-gold xl:hidden"
        >
          <Icon icon={isOpen ? I.cancel : I.menu} size={24} />
        </button>
      </div>

      {isOpen && (
        <nav id="mobile-menu" className="h-[calc(100dvh/.9-5rem)] overflow-y-auto border-t border-cream/10 bg-navy xl:hidden" aria-label="Mobile">
          <div className="wrap space-y-1 px-6 py-5">
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                end={link.path === "/"}
                className={({ isActive }) =>
                  `flex items-center justify-between rounded px-3 py-2.5 font-body text-[14px] font-medium ${
                    isActive ? "bg-cream/10 text-gold" : "text-cream/85 hover:bg-cream/5"
                  }`
                }
              >
                {link.label}
                <Icon icon={I.arrowRight} size={18} className="text-gold" />
              </NavLink>
            ))}
            <Link to="/booking" className="btn-gold mt-4 w-full">
              <Icon icon={I.calendarCheck} size={18} /> Book a consultation
            </Link>
            <a href={`mailto:${siteContact.email}`} className="flex items-center gap-2 px-3 pt-4 font-body text-sm text-cream/70">
              <Icon icon={I.mail} size={18} className="text-gold" /> {siteContact.email}
            </a>
            <p className="flex items-center gap-2 px-3 pb-2 pt-1 font-body text-sm text-cream/70">
              <Icon icon={I.location} size={18} className="text-gold" /> {siteContact.location}
            </p>
          </div>
        </nav>
      )}
    </header>
  );
};

export default Navbar;
