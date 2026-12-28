import { Link } from "react-router-dom";
import { Mail, Phone, MapPin, Linkedin, Twitter, Facebook } from "lucide-react";
import logo from "@/assets/glc-logo.png";

const Footer = () => (
  <footer className="bg-navy-dark text-primary-foreground/70">
    <div className="max-w-7xl mx-auto px-6 lg:px-12 py-16">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        {/* Brand */}
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <img src={logo} alt="GLC" className="h-20 object-contain rounded" />
            <div>
              <p className="font-heading text-primary-foreground text-lg font-semibold">GLC Consulting</p>
            </div>
          </div>
          <p className="text-sm leading-relaxed font-body">
            Transforming businesses and empowering leaders across Africa and beyond.
          </p>
          <div className="flex gap-4 pt-2">
            <a href="#" className="text-primary-foreground/50 hover:text-gold transition-colors"><Linkedin size={18} /></a>
            <a href="#" className="text-primary-foreground/50 hover:text-gold transition-colors"><Twitter size={18} /></a>
            <a href="#" className="text-primary-foreground/50 hover:text-gold transition-colors"><Facebook size={18} /></a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="font-heading text-primary-foreground text-sm font-semibold uppercase tracking-wider mb-6">Quick Links</h4>
          <div className="space-y-3 font-body text-sm">
            {[
              { label: "About Us", path: "/about" },
              { label: "Our Services", path: "/services" },
              { label: "Blog & Insights", path: "/blog" },
              { label: "Contact Us", path: "/contact" },
            ].map((l) => (
              <Link key={l.path} to={l.path} className="block hover:text-gold transition-colors">{l.label}</Link>
            ))}
          </div>
        </div>

        {/* Services */}
        <div>
          <h4 className="font-heading text-primary-foreground text-sm font-semibold uppercase tracking-wider mb-6">Services</h4>
          <div className="space-y-3 font-body text-sm">
            <p>Strategic Leadership</p>
            <p>Organizational Transformation</p>
            <p>Business Strategy</p>
            <p>Executive Coaching</p>
          </div>
        </div>

        {/* Contact */}
        <div>
          <h4 className="font-heading text-primary-foreground text-sm font-semibold uppercase tracking-wider mb-6">Contact</h4>
          <div className="space-y-3 font-body text-sm">
            <div className="flex items-center gap-3"><Mail size={14} className="text-gold" /><span>info@glcconsulting.com</span></div>
            <div className="flex items-center gap-3"><Phone size={14} className="text-gold" /><span>+254 700 000 000</span></div>
            <div className="flex items-center gap-3"><MapPin size={14} className="text-gold" /><span>Nairobi, Kenya</span></div>
          </div>
        </div>
      </div>

      <div className="border-t border-primary-foreground/10 mt-12 pt-8 text-center font-body text-xs">
        <p>© {new Date().getFullYear()} Churchill Okore GLC Consulting. All rights reserved.</p>
      </div>
    </div>
  </footer>
);

export default Footer;
