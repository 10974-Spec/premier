import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import AnimatedSection from "@/components/AnimatedSection";
import { EmptyState, LoadingState, PageHero } from "@/components/shared";
import { usePageTitle } from "@/lib/usePageTitle";
import { BookCard } from "@/components/BookCard";
import { OrderDialog } from "@/components/OrderDialog";
import { BooksArt } from "@/components/Illustrations";
import { I, Icon } from "@/components/icons";
import { loadPublishedBooks } from "@/lib/siteContent";
import { filterBooks, paymentConfigured, type BookSort } from "@/lib/content";
import type { Book } from "@/data/books";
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

  const formats = useMemo(
    () => ["All", ...Array.from(new Set(books.flatMap((b) => b.formats ?? []))).sort()],
    [books],
  );
  const shown = useMemo(() => filterBooks(books, { query, format, sort }), [books, query, format, sort]);

  return (
    <div>
      <PageHero
        eyebrow="Bookstore"
        title="Books by Churchill Okore"
        description="Practical writing on leadership, strategy and organizational transformation — for leaders who want frameworks they can use on Monday morning."
        art={<BooksArt className="h-auto w-full" />}
      >
        <span className="inline-flex items-center gap-2 font-body text-sm text-cream/80">
          <Icon icon={I.money} size={20} className="text-tan" />
          {paymentConfigured() ? "Pay by M-Pesa, then send your confirmation." : "Order by email — GLC confirms availability and payment."}
        </span>
      </PageHero>

      <section className="section-padding">
        <div className="wrap">
          <div className="grid gap-4 lg:grid-cols-[1fr_auto] lg:items-end">
            <div>
              <label htmlFor="book-search" className="field-label">Search books</label>
              <div className="relative">
                <Icon icon={I.search} size={20} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground" />
                <input
                  id="book-search"
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search by title, author or topic…"
                  className="field pl-11"
                />
              </div>
            </div>
            <div>
              <label htmlFor="book-sort" className="field-label">Sort</label>
              <select id="book-sort" value={sort} onChange={(e) => setSort(e.target.value as BookSort)} className="field lg:w-52">
                <option value="featured">Featured</option>
                <option value="price-asc">Price: low to high</option>
                <option value="price-desc">Price: high to low</option>
                <option value="title">Title A–Z</option>
              </select>
            </div>
          </div>

          <div className="mt-5 flex flex-wrap gap-2" role="group" aria-label="Filter by format">
            {formats.map((f) => (
              <button
                key={f}
                type="button"
                aria-pressed={format === f}
                onClick={() => setFormat(f)}
                className={`chip ${format === f ? "chip-active" : ""}`}
              >
                <Icon icon={f === "All" ? I.library : f.toLowerCase().includes("ebook") ? I.phone : I.book} size={18} />
                {f === "All" ? "All formats" : f}
              </button>
            ))}
          </div>

          {loading ? (
            <LoadingState label="Loading books…" />
          ) : books.length === 0 ? (
            <div className="mt-12">
              <EmptyState icon="bookOpen" title="No books available yet" text="New titles will appear here as they are published. Meanwhile, explore GLC's services and insights." action={<Link to="/services" className="btn-forest">Explore services</Link>} />
            </div>
          ) : shown.length === 0 ? (
            <div className="mt-12">
              <EmptyState
                icon="search"
                title="No books match that search"
                text="Try a shorter search term, or clear the format filter."
                action={<button type="button" className="btn-forest" onClick={() => { setQuery(""); setFormat("All"); }}>Clear search and filters</button>}
              />
            </div>
          ) : (
            <>
              <p className="mt-8 font-body text-sm text-muted-foreground" role="status">
                Showing {shown.length} of {books.length} title{books.length === 1 ? "" : "s"}{format !== "All" ? ` in ${format}` : ""}.
              </p>
              <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {shown.map((book, i) => (
                  <AnimatedSection key={book.slug} delay={i * 0.06} className="h-full">
                    <BookCard book={book} onOrder={(b) => { setSelected(b); setOpen(true); }} />
                  </AnimatedSection>
                ))}
              </div>
            </>
          )}

          <AnimatedSection className="mt-16">
            <div className="grid gap-8 rounded-md bg-cream-dark p-7 md:grid-cols-3 md:p-10">
              {[
                { icon: I.bag, title: "1. Choose your book", text: "Pick a title and format — paperback or eBook where available — then open the order dialog." },
                { icon: I.money, title: paymentConfigured() ? "2. Pay by M-Pesa" : "2. Send your order", text: paymentConfigured() ? "Pay the exact amount to the Paybill shown, using the account number provided." : "Email the pre-filled order to GLC. Nothing is charged until GLC confirms availability and how to pay." },
                { icon: I.checkCircle, title: "3. Confirm and receive", text: paymentConfigured() ? "Send your M-Pesa confirmation by email or WhatsApp so GLC can deliver your copy." : "GLC replies to confirm your order, delivery for paperback, or email delivery for eBook." },
              ].map((step) => (
                <div key={step.title}>
                  <Icon icon={step.icon} size={18} className="text-clay-dark" />
                  <h3 className="mt-3 font-heading text-lg font-bold">{step.title}</h3>
                  <p className="mt-1.5 font-body text-sm leading-relaxed text-muted-foreground">{step.text}</p>
                </div>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </section>

      <OrderDialog book={selected} open={open} onOpenChange={setOpen} />
    </div>
  );
};

export default Books;
