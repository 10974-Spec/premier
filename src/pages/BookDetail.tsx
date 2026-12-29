import { Suspense, lazy, useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { toast } from "sonner";
import PageHeader from "@/components/PageHeader";
import AnimatedSection from "@/components/AnimatedSection";
import { Button } from "@/components/ui/button";
import { I, Icon } from "@/components/icons";
const OrderDialog = lazy(() => import("@/components/OrderDialog").then((m) => ({ default: m.OrderDialog })));
import type { Book } from "@/data/books";
import { payment } from "@/data/payment";
import { loadPublishedBooks } from "@/lib/siteContent";
import { usePageTitle } from "@/lib/usePageTitle";

const BookDetail = () => {
  const { id } = useParams();
  const [book, setBook] = useState<Book | null>(null);
  const [loading, setLoading] = useState(true);
  const [format, setFormat] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [open, setOpen] = useState(false);
  usePageTitle(book ? book.title : "Book");

  useEffect(() => {
    let active = true;
    void loadPublishedBooks()
      .then((items) => {
        if (!active) return;
        const found = items.find((b) => b.id === id) ?? null;
        setBook(found);
        if (found) setFormat(found.formats?.[0] ?? "");
      })
      .catch((error: unknown) => toast.error(error instanceof Error ? error.message : "Unable to load this book."))
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [id]);

  if (loading) {
    return (
      <div>
        <PageHeader label="Bookstore" title={<>Loading <span className="text-gold">Book…</span></>} intro="One moment." />
      </div>
    );
  }

  if (!book) {
    return (
      <div>
        <PageHeader label="Bookstore" title={<>Book <span className="text-gold">Not Found</span></>}
          intro="That book is not in the GLC library. Browse the featured titles instead." />
        <section className="section-padding text-center">
          <Link to="/books" className="inline-block px-10 py-4 gold-gradient text-navy-dark font-body font-semibold text-sm uppercase tracking-wider rounded-full hover:opacity-90 transition-opacity">
            View all books
          </Link>
        </section>
      </div>
    );
  }

  const total = book.price * quantity;

  return (
    <div>
      <PageHeader label="Bookstore" title={<>{book.title}</>} intro={`by ${book.author}`} />
      <section className="section-padding">
        <div className="wrap grid items-start gap-12 md:grid-cols-2 lg:gap-16">
          <AnimatedSection>
            <div className="flex aspect-[3/4] items-center justify-center overflow-hidden rounded-3xl border border-border bg-cream">
              {book.cover ? (
                <img src={book.cover} alt={book.title} className="h-full w-full object-cover" loading="lazy" />
              ) : (
                <div className="px-10 text-center">
                  <Icon icon={I.bookOpen} size={72} className="mx-auto text-gold-dark" />
                  <p className="mt-6 font-heading text-3xl font-normal text-foreground">{book.title}</p>
                  <p className="mt-2 font-body text-xs uppercase tracking-widest text-gold-dark">{book.author}</p>
                </div>
              )}
            </div>
          </AnimatedSection>
          <AnimatedSection delay={0.1}>
            <p className="font-body text-sm font-semibold uppercase tracking-[0.2em] text-gold-dark">About this book</p>
            <p className="mt-4 font-body text-lg leading-relaxed text-muted-foreground">{book.description}</p>

            <div className="mt-10 grid grid-cols-2 gap-4">
              {book.formats && book.formats.length > 0 && (
                <div>
                  <label htmlFor="book-format" className="block font-body text-sm font-semibold text-foreground mb-2">Format</label>
                  <select id="book-format" value={format} onChange={(e) => setFormat(e.target.value)}
                    className="w-full rounded-xl border border-border bg-background px-4 py-3.5 font-body text-sm focus:outline-none focus:ring-2 focus:ring-gold/40">
                    {book.formats.map((f) => <option key={f} value={f}>{f}</option>)}
                  </select>
                </div>
              )}
              <div>
                <label htmlFor="book-quantity" className="block font-body text-sm font-semibold text-foreground mb-2">Quantity</label>
                <input id="book-quantity" type="number" min={1} max={100} value={quantity}
                  onChange={(e) => setQuantity(Math.min(100, Math.max(1, Number(e.target.value) || 1)))}
                  className="w-full rounded-xl border border-border bg-background px-4 py-3.5 font-body text-sm focus:outline-none focus:ring-2 focus:ring-gold/40" />
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-gold/30 bg-gold/5 p-6">
              <div>
                <p className="text-xs uppercase tracking-wider text-muted-foreground font-body">Total</p>
                <p className="font-heading text-3xl font-bold text-navy">{payment.currency} {total.toLocaleString()}</p>
                <p className="mt-1 text-sm text-muted-foreground">{quantity} × {payment.currency} {book.price.toLocaleString()}{format ? ` · ${format}` : ""}</p>
              </div>
              <Button onClick={() => setOpen(true)} className="gold-gradient px-8 py-6 text-navy-dark hover:opacity-90">
                Order Now
              </Button>
            </div>
            <p className="mt-6 font-body text-sm leading-relaxed text-muted-foreground">
              Ordering for a whole leadership team? Increase the quantity and mention your team in the order
              email — GLC confirms the full amount and delivery before payment. Questions:{" "}
              <Link to="/faq" className="font-semibold text-gold-dark hover:underline">see the FAQ</Link>.
            </p>
            <Link to="/books" className="mt-8 inline-flex items-center gap-2 font-body text-sm font-semibold uppercase tracking-wider text-gold-dark hover:gap-3 transition-all">
              <Icon icon={I.arrowLeft} size={16} /> All books
            </Link>
          </AnimatedSection>
        </div>
      </section>
      {open && (<Suspense fallback={null}><OrderDialog book={book} open={open} onOpenChange={setOpen} initialFormat={format} initialQuantity={quantity} /></Suspense>)}
    </div>
  );
};

export default BookDetail;
