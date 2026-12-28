import { Link } from "react-router-dom";
import { I, Icon } from "@/components/icons";
import { BooksArt } from "@/components/Illustrations";
import type { Book } from "@/data/books";
import { payment } from "@/data/payment";

export const BookCover = ({ book, className = "aspect-[3/4] w-full object-cover" }: { book: Book; className?: string }) =>
  book.cover ? (
    <img src={book.cover} alt={`Cover of ${book.title}`} width={480} height={640} loading="lazy" className={className} />
  ) : (
    <div className={`flex flex-col overflow-hidden bg-forest-light ${className}`} role="img" aria-label={`Cover illustration for ${book.title}`}>
      <BooksArt className="h-auto w-full shrink-0" title="" />
      <div className="flex flex-1 flex-col justify-end bg-forest p-4">
        <p className="font-heading text-base font-bold leading-snug text-cream">{book.title}</p>
        <p className="mt-0.5 font-body text-xs font-semibold uppercase tracking-wider text-tan">{book.author}</p>
      </div>
    </div>
  );

export const BookCard = ({ book, onOrder }: { book: Book; onOrder: (book: Book) => void }) => (
  <article className="card overflow-hidden">
    <Link to={`/books/${book.slug}`} aria-label={`View ${book.title}`} className="block">
      <BookCover book={book} />
    </Link>
    <div className="flex flex-1 flex-col p-6">
      <h3 className="font-heading text-lg font-bold leading-snug">
        <Link to={`/books/${book.slug}`} className="hover:text-clay-dark">{book.title}</Link>
      </h3>
      <p className="mt-1 font-body text-xs font-bold uppercase tracking-[0.16em] text-clay-dark">By {book.author}</p>
      <p className="mt-3 line-clamp-3 flex-1 font-body text-sm leading-relaxed text-muted-foreground">{book.description}</p>
      {(book.formats ?? []).length > 0 && (
        <div className="mt-4 flex flex-wrap gap-1.5">
          {book.formats!.map((f) => (
            <span key={f} className="inline-flex items-center gap-1 rounded-full border border-border px-2.5 py-1 font-body text-xs font-semibold text-muted-foreground">
              <Icon icon={f.toLowerCase().includes("ebook") ? I.phone : I.book} size={16} /> {f}
            </span>
          ))}
        </div>
      )}
      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-5">
        <span className="font-heading text-xl font-bold text-forest">
          {payment.currency} {book.price.toLocaleString()}
        </span>
        <div className="flex gap-2">
          <Link to={`/books/${book.slug}`} className="btn-outline">Details</Link>
          <button type="button" onClick={() => onOrder(book)} className="btn-tan">
            <Icon icon={I.bag} size={20} /> Order
          </button>
        </div>
      </div>
    </div>
  </article>
);
