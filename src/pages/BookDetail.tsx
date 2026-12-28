import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import AnimatedSection from "@/components/AnimatedSection";
import { CtaBand, EmptyState, LoadingState } from "@/components/shared";
import { usePageTitle } from "@/lib/usePageTitle";
import { BookCard, BookCover } from "@/components/BookCard";
import { OrderDialog } from "@/components/OrderDialog";
import { I, Icon } from "@/components/icons";
import { loadPublishedBooks } from "@/lib/siteContent";
import { paymentConfigured } from "@/lib/content";
import { payment } from "@/data/payment";
import type { Book } from "@/data/books";
import { toast } from "sonner";

const BookDetail = () => {
  const { slug = "" } = useParams();
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [format, setFormat] = useState<string>("");
  const [open, setOpen] = useState(false);
  const [orderBook, setOrderBook] = useState<Book | null>(null);
  const book = books.find((b) => b.slug === slug);
  usePageTitle(book ? book.title : "Book");

  useEffect(() => {
    let active = true;
    void loadPublishedBooks()
      .then((items) => { if (active) setBooks(items); })
      .catch((error: unknown) => toast.error(error instanceof Error ? error.message : "Unable to load this book."))
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, []);

  useEffect(() => {
    if (book && !format) setFormat(book.formats?.[0] ?? "Standard");
  }, [book, format]);

  if (loading) {
    return <div className="pt-20"><section className="section-padding"><div className="wrap"><LoadingState label="Loading book…" /></div></section></div>;
  }
  if (!book) {
    return (
      <div className="pt-20">
        <section className="section-padding">
          <div className="wrap max-w-2xl">
            <EmptyState icon="bookOpen" title="That book does not exist" text="It may have been moved or unpublished. Browse the bookstore instead." action={<Link to="/books" className="btn-forest">All books</Link>} />
          </div>
        </section>
      </div>
    );
  }

  const total = book.price * quantity;
  const others = books.filter((b) => b.slug !== book.slug);

  return (
    <div>
      <section className="bg-forest pt-20 text-cream">
        <div className="wrap px-5 py-10 sm:px-8 md:px-12 lg:px-16">
          <Link to="/books" className="inline-flex items-center gap-2 font-body text-sm font-bold uppercase tracking-wider text-tan hover:text-cream">
            <Icon icon={I.arrowLeft} size={20} /> All books
          </Link>
        </div>
      </section>

      <section className="section-padding">
        <div className="wrap grid items-start gap-12 lg:grid-cols-[380px_1fr] lg:gap-16">
          <AnimatedSection>
            <div className="overflow-hidden rounded-md shadow-xl">
              <BookCover book={book} className="aspect-[3/4] w-full object-cover" />
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.1}>
            <p className="eyebrow">By {book.author}</p>
            <h1 className="mt-3 font-heading text-4xl font-bold leading-tight md:text-5xl">{book.title}</h1>
            <div className="clay-rule mt-5" aria-hidden="true" />
            <p className="mt-6 max-w-2xl font-body text-lg leading-relaxed text-muted-foreground">{book.description}</p>

            <div className="mt-8 grid gap-6 rounded-md bg-cream-dark p-6 sm:grid-cols-3">
              <div>
                <p className="flex items-center gap-2 font-body text-xs font-bold uppercase tracking-wider text-muted-foreground">
                  <Icon icon={I.money} size={18} className="text-clay-dark" /> Price
                </p>
                <p className="mt-1.5 font-heading text-2xl font-bold text-forest">{payment.currency} {book.price.toLocaleString()}</p>
              </div>
              <div>
                <p className="flex items-center gap-2 font-body text-xs font-bold uppercase tracking-wider text-muted-foreground">
                  <Icon icon={I.book} size={18} className="text-clay-dark" /> Formats
                </p>
                <p className="mt-1.5 font-body font-semibold">{(book.formats ?? ["Standard"]).join(" · ")}</p>
              </div>
              <div>
                <p className="flex items-center gap-2 font-body text-xs font-bold uppercase tracking-wider text-muted-foreground">
                  <Icon icon={I.user} size={18} className="text-clay-dark" /> Author
                </p>
                <p className="mt-1.5 font-body font-semibold">{book.author}</p>
              </div>
            </div>

            <div className="mt-8 grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="book-format" className="field-label">Format</label>
                <select id="book-format" value={format} onChange={(e) => setFormat(e.target.value)} className="field">
                  {(book.formats ?? ["Standard"]).map((f) => <option key={f} value={f}>{f}</option>)}
                </select>
              </div>
              <div>
                <span className="field-label" id="qty-label">Quantity</span>
                <div className="flex items-stretch" role="group" aria-labelledby="qty-label">
                  <button type="button" aria-label="Decrease quantity" disabled={quantity <= 1} onClick={() => setQuantity((q) => Math.max(1, q - 1))} className="rounded-l border border-input px-4 font-heading text-xl font-bold text-forest transition-colors hover:border-clay-dark disabled:opacity-40">−</button>
                  <output aria-live="polite" className="flex flex-1 items-center justify-center border-y border-input font-body text-base font-bold">{quantity}</output>
                  <button type="button" aria-label="Increase quantity" disabled={quantity >= 50} onClick={() => setQuantity((q) => Math.min(50, q + 1))} className="rounded-r border border-input px-4 font-heading text-xl font-bold text-forest transition-colors hover:border-clay-dark disabled:opacity-40">+</button>
                </div>
              </div>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-4">
              <button type="button" onClick={() => { setOrderBook(book); setOpen(true); }} className="btn-tan">
                <Icon icon={I.bag} size={18} /> Order — {payment.currency} {total.toLocaleString()}
              </button>
              <p className="flex max-w-sm items-start gap-2 font-body text-sm leading-relaxed text-muted-foreground">
                <Icon icon={I.info} size={18} className="mt-0.5 shrink-0 text-clay-dark" />
                {paymentConfigured()
                  ? "Pay by M-Pesa in the next step, then send your confirmation for delivery."
                  : "Online M-Pesa checkout is being set up. Send the order by email and GLC will confirm availability, delivery and payment."}
              </p>
            </div>

            <div className="mt-10 grid gap-6 border-t border-border pt-8 sm:grid-cols-3">
              {[
                { icon: I.bookOpen, title: "For working leaders", text: "Written for people leading teams and organizations now, not theory for its own sake." },
                { icon: I.users, title: "Team copies", text: "Ordering for a leadership team? Increase the quantity and GLC will confirm the total before payment." },
                { icon: I.message, title: "Questions", text: `Email ${payment.contact.email} about formats, delivery or bulk orders.` },
              ].map((item) => (
                <div key={item.title}>
                  <Icon icon={item.icon} size={20} className="text-clay-dark" />
                  <h3 className="mt-2.5 font-heading text-base font-bold">{item.title}</h3>
                  <p className="mt-1 font-body text-sm leading-relaxed text-muted-foreground">{item.text}</p>
                </div>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </section>

      {others.length > 0 && (
        <section className="section-padding bg-cream-dark">
          <div className="wrap">
            <AnimatedSection>
              <p className="eyebrow">Keep reading</p>
              <h2 className="mt-3 font-heading text-3xl font-bold">More from the bookstore</h2>
              <div className="clay-rule mt-4" aria-hidden="true" />
            </AnimatedSection>
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {others.slice(0, 3).map((item, i) => (
                <AnimatedSection key={item.slug} delay={i * 0.06} className="h-full">
                  <BookCard book={item} onOrder={(b) => { setOrderBook(b); setQuantity(1); setFormat(b.formats?.[0] ?? "Standard"); setOpen(true); }} />
                </AnimatedSection>
              ))}
            </div>
          </div>
        </section>
      )}

      <CtaBand title="Want the ideas applied to your team?" text="Book a consultation and work through the frameworks with GLC directly." />
      <OrderDialog book={orderBook ?? book} open={open} onOpenChange={setOpen} quantity={quantity} format={format} />
    </div>
  );
};

export default BookDetail;
