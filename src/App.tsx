import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import { Suspense, lazy, type ReactNode, useEffect } from "react";
import { Toaster as Sonner } from "@/components/ui/sonner";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const Index = lazy(() => import("./pages/Index"));
const About = lazy(() => import("./pages/About"));
const Services = lazy(() => import("./pages/Services"));
const ServiceDetail = lazy(() => import("./pages/ServiceDetail"));
const Contact = lazy(() => import("./pages/Contact"));
const Booking = lazy(() => import("./pages/Booking"));
const Blog = lazy(() => import("./pages/Blog"));
const BlogPost = lazy(() => import("./pages/BlogPost"));
const Books = lazy(() => import("./pages/Books"));
const BookDetail = lazy(() => import("./pages/BookDetail"));
const Faq = lazy(() => import("./pages/Faq"));
const Admin = lazy(() => import("./pages/Admin"));
const NotFound = lazy(() => import("./pages/NotFound"));
const Privacy = lazy(() => import("./pages/Legal").then((m) => ({ default: m.Privacy })));
const Terms = lazy(() => import("./pages/Legal").then((m) => ({ default: m.Terms })));

// Replays the page transition each time the address changes.
const Pages = ({ children }: { children: ReactNode }) => {
  const { pathname } = useLocation();
  return (
    <>
      <div key={`curtain-${pathname}`} aria-hidden className="curtain" />
      <div key={pathname} className="page-in">{children}</div>
    </>
  );
};

const ScrollTop = () => {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.slice(1));
      if (el) { el.scrollIntoView(); return; }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
};

const PageFallback = () => (
  <div className="flex min-h-screen items-center justify-center bg-navy-dark" role="status" aria-label="Loading page">
    <p className="font-body text-sm uppercase tracking-[0.3em] text-gold">GLC Consulting</p>
  </div>
);

const App = () => (
  <BrowserRouter>
    <ScrollTop />
    <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-gold focus:px-5 focus:py-2.5 focus:font-body focus:text-sm focus:font-semibold focus:text-navy-dark">
      Skip to content
    </a>
    <Navbar />
    <main id="main-content">
      <Pages>
        <Suspense fallback={<PageFallback />}>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<Services />} />
            <Route path="/services/:slug" element={<ServiceDetail />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/booking" element={<Booking />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/blog/:id" element={<BlogPost />} />
            <Route path="/books" element={<Books />} />
            <Route path="/books/:id" element={<BookDetail />} />
            <Route path="/faq" element={<Faq />} />
            <Route path="/privacy" element={<Privacy />} />
            <Route path="/terms" element={<Terms />} />
            <Route path="/admin" element={<Admin />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </Pages>
    </main>
    <Footer />
    <Sonner />
  </BrowserRouter>
);

export default App;
