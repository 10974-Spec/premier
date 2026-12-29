import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { I, Icon } from "@/components/icons";
import logo from "@/assets/glc-logo.webp";

const navLinks = [
  { label: "Home", path: "/" },
  { label: "About", path: "/about" },
  { label: "Services", path: "/services" },
  { label: "Books", path: "/books" },
  { label: "Blog", path: "/blog" },
  { label: "Contact", path: "/contact" },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const isActive = (path: string) => path === "/" ? location.pathname === "/" : location.pathname.startsWith(path);

  useEffect(() => { setIsOpen(false); }, [location.pathname]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setIsOpen(false); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-navy-dark/95 backdrop-blur-md border-b border-gold/10">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex items-center justify-between h-20">
          <Link to="/" className="flex items-center">
            <img src={logo} alt="GLC Consulting" className="logo-live h-20 object-contain rounded" width={160} height={160} />
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`font-body text-sm tracking-wide uppercase transition-colors duration-200 ${
                  isActive(link.path)
                    ? "text-gold"
                    : "text-primary-foreground/70 hover:text-gold"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <Link
              to="/booking"
              className="ml-2 px-5 py-2.5 gold-gradient text-navy-dark font-body text-sm font-semibold tracking-wide uppercase rounded-full transition-all duration-200 hover:opacity-90"
            >
              Book Consultation
            </Link>
          </div>

          {/* Mobile Toggle */}
          <div className="lg:hidden flex items-center gap-2">

            <button onClick={() => setIsOpen(!isOpen)} aria-label="Menu" aria-expanded={isOpen} className="text-primary-foreground">
              <Icon icon={isOpen ? I.cancel : I.menu} size={24} />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
          <div className="lg:hidden bg-navy border-t border-gold/10">
            <div className="px-6 py-6 space-y-4">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className={`block font-body text-sm tracking-wide uppercase ${
                    isActive(link.path)
                      ? "text-gold"
                      : "text-primary-foreground/70"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <Link
                to="/booking"
                onClick={() => setIsOpen(false)}
                className="block text-center mt-4 px-5 py-2.5 gold-gradient text-navy-dark font-body text-sm font-semibold tracking-wide uppercase rounded"
              >
                Book Consultation
              </Link>
            </div>
          </div>
        )}
    </nav>
  );
};

export default Navbar;
