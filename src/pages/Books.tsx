import PageHeader from "@/components/PageHeader";
import { Suspense, lazy, useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import AnimatedSection from "@/components/AnimatedSection";
import SectionHeading from "@/components/SectionHeading";
import { I, Icon } from "@/components/icons";
import type { Book } from "@/data/books";
import { payment } from "@/data/payment";
const OrderDialog = lazy(() => import("@/components/OrderDialog").then((m) => ({ default: m.OrderDialog })));
import { loadPublishedBooks } from "@/lib/siteContent";
import { filterBooks, paymentConfigured, type BookSort } from "@/lib/content";
import { usePageTitle } from "@/lib/usePageTitle";
import { toast } from "sonner";

const Books = () => {
  usePageTitle("Books");
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState<Book | null>(null);
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [format, setFormat] = useState("All");
  const [sort, setSort] = useState<BookSort>("featured");

  useEffect(() => {
    let active = true;
    void loadPublishedBooks()
      .then((items) => { if (active) setBooks(items); })
      .catch((error: unknown) => toast.error(error instanceof Error ? error.message : "Unable to load books."))
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, []);

  const formats = useMemo(() => ["All", ...Array.from(new Set(books.flatMap((b) => b.formats ?? [])))], [books]);
  const shown = useMemo(() => filterBooks(books, { query, format, sort }), [books, query, format, sort]);

  const openOrder = (book: Book) => {
    setSelected(book);
    setOpen(true);
  };

  return (
    <div>
      <PageHeader label="Bookstore" title={<>Books by <span className="text-gold">Churchill Okore</span></>}
        intro={paymentConfigured()
          ? "Insights on leadership, strategy, and organizational transformation — pay easily via M-Pesa."
          : "Insights on leadership, strategy, and organizational transformation — order by email and GLC confirms delivery and payment."} />

      <section className="section-padding">
        <div className="max-w-7xl mx-auto">
          <AnimatedSection>
            <SectionHeading label="Our Library" title="Featured Titles" description="Premium reads for leaders ready to grow." />
          </AnimatedSection>

          <AnimatedSection>
            <div className="mb-12 grid gap-4 md:grid-cols-[1fr_auto_auto] md:items-end">
              <div>
                <label htmlFor="book-search" className="block font-body text-sm font-semibold text-foreground mb-2">Search books</label>
                <div className="relative max-w-md">
                  <Icon icon={I.search} size={20} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground" />
                  <input id="book-search" type="search" value={query} onChange={(e) => setQuery(e.target.value)}
                    placeholder="Title, author or topic"
                    className="w-full rounded-xl border border-border bg-background py-3.5 pl-11 pr-4 font-body text-sm focus:outline-none focus:ring-2 focus:ring-gold/40" />
                </div>
              </div>
              <div>
                <label htmlFor="book-format" className="block font-body text-sm font-semibold text-foreground mb-2">Format</label>
                <select id="book-format" value={format} onChange={(e) => setFormat(e.target.value)}
                  className="w-full rounded-xl border border-border bg-background px-4 py-3.5 font-body text-sm focus:outline-none focus:ring-2 focus:ring-gold/40">
                  {formats.map((f) => <option key={f} value={f}>{f === "All" ? "All formats" : f}</option>)}
                </select>
              </div>
              <div>
                <label htmlFor="book-sort" className="block font-body text-sm font-semibold text-foreground mb-2">Sort</label>
                <select id="book-sort" value={sort} onChange={(e) => setSort(e.target.value as BookSort)}
                  className="w-full rounded-xl border border-border bg-background px-4 py-3.5 font-body text-sm focus:outline-none focus:ring-2 focus:ring-gold/40">
                  <option value="featured">Featured</option>
                  <option value="price-asc">Price: low to high</option>
                  <option value="price-desc">Price: high to low</option>
                  <option value="title">Title A–Z</option>
                </select>
              </div>
            </div>
          </AnimatedSection>

          {loading ? (
            <p className="py-16 text-center text-muted-foreground">Loading books…</p>
          ) : shown.length === 0 ? (
            <div className="text-center py-20 border border-dashed border-border rounded-3xl">
              <Icon icon={I.bookOpen} size={48} className="mx-auto mb-4 text-gold-dark" />
              <h3 className="font-heading text-xl font-semibold mb-2">{books.length === 0 ? "No books available yet" : "No books match that search"}</h3>
              {books.length > 0 && (
                <button onClick={() => { setQuery(""); setFormat("All"); }} className="mt-4 font-body text-sm font-semibold text-gold-dark hover:underline">
                  Clear search and filters
                </button>
              )}
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {shown.map((book) => (
                <AnimatedSection key={book.id}>
                  <div className="group bg-background border border-border rounded-3xl overflow-hidden hover:shadow-xl hover:border-gold/30 transition-all duration-300 h-full flex flex-col">
                    <Link to={`/books/${book.id}`} className="aspect-[3/4] bg-cream overflow-hidden flex items-center justify-center" aria-label={`View ${book.title}`}>
                      {book.cover ? (
                        <div className="photo w-full h-full group-hover:scale-105 transition-transform duration-500"><img src={book.cover} alt={book.title} className="kenburns h-full w-full object-cover" loading="lazy" /></div>
                      ) : (
                        <div className="px-8 text-center">
                          <Icon icon={I.bookOpen} size={72} className="mx-auto text-gold-dark" />
                          <p className="mt-5 font-heading text-2xl font-normal text-foreground">{book.title}</p>
                          <p className="mt-2 font-body text-xs uppercase tracking-widest text-gold-dark">{book.author}</p>
                        </div>
                      )}
                    </Link>
                    <div className="p-6 flex flex-col flex-1">
                      <h3 className="font-heading text-lg font-semibold text-foreground mb-1">
                        <Link to={`/books/${book.id}`} className="hover:text-gold-dark transition-colors">{book.title}</Link>
                      </h3>
                      <p className="font-body text-xs uppercase tracking-wider text-gold-dark mb-3">by {book.author}</p>
                      <p className="font-body text-sm text-muted-foreground line-clamp-3 mb-4 flex-1">{book.description}</p>
                      {book.formats && (
                        <div className="flex flex-wrap gap-1 mb-4">
                          {book.formats.map((f) => (
                            <span key={f} className="text-xs px-2 py-0.5 rounded border border-border text-muted-foreground">{f}</span>
                          ))}
                        </div>
                      )}
                      <div className="flex items-center justify-between mt-auto">
                        <span className="font-heading text-xl font-bold text-navy">
                          {payment.currency} {book.price.toLocaleString()}
                        </span>
                        <Button onClick={() => openOrder(book)} className="gold-gradient text-navy-dark hover:opacity-90">
                          Order Now
                        </Button>
                      </div>
                    </div>
                  </div>
                </AnimatedSection>
              ))}
            </div>
          )}
        </div>
      </section>

      {open && (<Suspense fallback={null}><OrderDialog book={selected} open={open} onOpenChange={setOpen} /></Suspense>)}
    </div>
  );
};

export default Books;
