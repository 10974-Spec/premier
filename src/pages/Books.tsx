import { useEffect, useState } from "react";
import { BookOpen } from "lucide-react";
import { Button } from "@/components/ui/button";
import AnimatedSection from "@/components/AnimatedSection";
import SectionHeading from "@/components/SectionHeading";
import type { Book } from "@/data/books";
import { payment } from "@/data/payment";
import { OrderDialog } from "@/components/OrderDialog";
import { loadPublishedBooks } from "@/lib/siteContent";
import { toast } from "sonner";

const Books = () => {
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState<Book | null>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    let active = true;
    void loadPublishedBooks()
      .then((items) => { if (active) setBooks(items); })
      .catch((error: unknown) => toast.error(error instanceof Error ? error.message : "Unable to load books."))
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, []);

  const openOrder = (book: Book) => {
    setSelected(book);
    setOpen(true);
  };

  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="navy-gradient py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <p className="text-gold font-body text-sm tracking-[0.3em] uppercase mb-4">Bookstore</p>
          <h1 className="font-heading text-4xl md:text-6xl font-bold text-primary-foreground mb-6">
            Books by <span className="gold-text">Churchill Okore</span>
          </h1>
          <p className="font-body text-primary-foreground/70 text-lg max-w-2xl mx-auto">
            Insights on leadership, strategy, and organizational transformation — pay easily via M-Pesa.
          </p>
        </div>
      </section>

      {/* Books */}
      <section className="section-padding">
        <div className="max-w-7xl mx-auto">
          <AnimatedSection>
            <SectionHeading label="Our Library" title="Featured Titles" description="Premium reads for leaders ready to grow." />
          </AnimatedSection>

          {loading ? (
            <p className="py-16 text-center text-muted-foreground">Loading books…</p>
          ) : books.length === 0 ? (
            <div className="text-center py-20 border border-dashed border-border rounded-lg">
              <BookOpen className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="font-heading text-xl font-semibold mb-2">No books available yet</h3>
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {books.map((book) => (
                <AnimatedSection key={book.id}>
                  <div className="group bg-background border border-border rounded-lg overflow-hidden hover:shadow-xl hover:border-gold/30 transition-all duration-300 h-full flex flex-col">
                    <div className="aspect-[3/4] bg-muted overflow-hidden flex items-center justify-center">
                      {book.cover ? (
                        <img src={book.cover} alt={book.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" />
                      ) : (
                        <BookOpen className="h-20 w-20 text-muted-foreground" />
                      )}
                    </div>
                    <div className="p-6 flex flex-col flex-1">
                      <h3 className="font-heading text-lg font-semibold text-foreground mb-1">{book.title}</h3>
                      <p className="font-body text-xs uppercase tracking-wider text-gold mb-3">by {book.author}</p>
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

      <OrderDialog book={selected} open={open} onOpenChange={setOpen} />
    </div>
  );
};

export default Books;
