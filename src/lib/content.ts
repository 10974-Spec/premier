import type { BlogPost } from "@/data/blog";
import type { Book } from "@/data/books";
import { payment } from "@/data/payment";
import type { ConsultationBooking } from "@/lib/siteContent";

export const slugify = (value: string) =>
  value.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-KE", { day: "numeric", month: "long", year: "numeric" });

export const readingMinutes = (text: string) =>
  Math.max(1, Math.round(text.trim().split(/\s+/).filter(Boolean).length / 200));

export type PostSort = "newest" | "oldest" | "title";

export const filterPosts = (
  posts: BlogPost[],
  { query = "", category = "All", sort = "newest" }: { query?: string; category?: string; sort?: PostSort } = {},
): BlogPost[] => {
  const q = query.trim().toLowerCase();
  const result = posts.filter((p) => {
    if (category !== "All" && p.category !== category) return false;
    if (!q) return true;
    return [p.title, p.excerpt, p.category, p.author].join(" ").toLowerCase().includes(q);
  });
  return [...result].sort((a, b) =>
    sort === "title" ? a.title.localeCompare(b.title)
    : sort === "oldest" ? +new Date(a.date) - +new Date(b.date)
    : +new Date(b.date) - +new Date(a.date),
  );
};

export type BookSort = "featured" | "price-asc" | "price-desc" | "title";

export const filterBooks = (
  books: Book[],
  { query = "", format = "All", sort = "featured" }: { query?: string; format?: string; sort?: BookSort } = {},
): Book[] => {
  const q = query.trim().toLowerCase();
  const result = books.filter((b) => {
    if (format !== "All" && !(b.formats ?? []).includes(format)) return false;
    if (!q) return true;
    return [b.title, b.author, b.description].join(" ").toLowerCase().includes(q);
  });
  return [...result].sort((a, b) =>
    sort === "price-asc" ? a.price - b.price
    : sort === "price-desc" ? b.price - a.price
    : sort === "title" ? a.title.localeCompare(b.title)
    : 0,
  );
};

export const postKey = (post: BlogPost) => post.slug || post.id;

export const relatedPosts = (posts: BlogPost[], current: BlogPost, count = 3): BlogPost[] => {
  const sameCategory = posts.filter((p) => postKey(p) !== postKey(current) && p.category === current.category);
  const rest = posts.filter((p) => postKey(p) !== postKey(current) && p.category !== current.category);
  return [...sameCategory, ...rest].slice(0, count);
};

/** True only when real M-Pesa details have replaced the repo placeholders. */
export const paymentConfigured = () =>
  !/x/i.test(payment.mpesa.paybillNumber) && payment.mpesa.paybillNumber.trim().length >= 5;

export const phoneConfigured = () => !/000 000/.test(payment.contact.phone);

export const todayInNairobi = () =>
  new Intl.DateTimeFormat("en-CA", { timeZone: "Africa/Nairobi" }).format(new Date());

export type BookingErrors = Partial<Record<keyof ConsultationBooking, string>>;

export const validateBooking = (form: ConsultationBooking): BookingErrors => {
  const errors: BookingErrors = {};
  if (form.name.trim().length < 2) errors.name = "Enter your full name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) errors.email = "Enter a valid email address.";
  if (form.phone.trim() && form.phone.replace(/\D/g, "").length < 9)
    errors.phone = "Enter a valid phone number, or leave it blank.";
  if (!form.service) errors.service = "Choose a consultation type.";
  if (!form.preferred_date) errors.preferred_date = "Choose a preferred date.";
  else if (form.preferred_date < todayInNairobi()) errors.preferred_date = "Choose a date from today onwards.";
  if (!form.preferred_time) errors.preferred_time = "Choose a preferred time (EAT).";
  if (form.message.trim().length < 10)
    errors.message = "Tell us a little about what you would like to discuss (at least 10 characters).";
  return errors;
};

export const bookingSummary = (form: ConsultationBooking) =>
  [
    `Consultation request — ${form.service}`,
    `Name: ${form.name}`,
    `Email: ${form.email}`,
    form.phone ? `Phone: ${form.phone}` : null,
    form.organization ? `Organization: ${form.organization}` : null,
    `Preferred: ${form.preferred_date} at ${form.preferred_time} EAT`,
    "",
    form.message,
  ].filter((line) => line !== null).join("\n");

export const mailtoLink = (to: string, subject: string, body: string) =>
  `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
