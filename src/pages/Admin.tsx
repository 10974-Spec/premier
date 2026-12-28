import { useEffect, useState, type FormEvent } from "react";
import type { User } from "@supabase/supabase-js";
import { I, Icon } from "@/components/icons";
import { slugify } from "@/lib/content";
import { toast } from "sonner";
import type { BlogPost } from "@/data/blog";
import type { Book } from "@/data/books";
import { uploadPublicImage } from "@/lib/siteContent";
import { supabase } from "@/lib/supabase";

type AdminTab = "overview" | "bookings" | "blogs" | "books";
type BookingStatus = "new" | "confirmed" | "completed" | "cancelled";

type Booking = {
  id: string;
  name: string;
  email: string;
  phone: string;
  organization: string;
  service: string;
  preferred_date: string;
  preferred_time: string;
  message: string;
  status: BookingStatus;
  created_at: string;
};

type ManagedBlog = Omit<BlogPost, "date"> & { slug: string; cover_url: string | null; published_at: string };
type ManagedBook = Book & { cover_url: string | null; file_path: string | null; published: boolean };

type BlogDraft = {
  id: string;
  title: string;
  excerpt: string;
  body: string;
  category: string;
  author: string;
  cover_url: string;
  published: boolean;
  published_at: string;
};

type BookDraft = {
  id: string;
  title: string;
  author: string;
  price: string;
  description: string;
  formats: string;
  cover_url: string;
  file_path: string;
  published: boolean;
};

const emptyBlog = (): BlogDraft => ({
  id: "",
  title: "",
  excerpt: "",
  body: "",
  category: "Leadership",
  author: "Churchill Okore",
  cover_url: "",
  published: false,
  published_at: "",
});

const emptyBook = (): BookDraft => ({
  id: "",
  title: "",
  author: "Churchill Okore",
  price: "",
  description: "",
  formats: "Paperback, eBook",
  cover_url: "",
  file_path: "",
  published: false,
});

const slugify = (value: string) =>
  value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

const Admin = () => {
  const [user, setUser] = useState<User | null>(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [checkingAdmin, setCheckingAdmin] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [activeTab, setActiveTab] = useState<AdminTab>("overview");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState("");
  const [busy, setBusy] = useState(false);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [posts, setPosts] = useState<ManagedBlog[]>([]);
  const [books, setBooks] = useState<ManagedBook[]>([]);
  const [blogDraft, setBlogDraft] = useState<BlogDraft>(emptyBlog);
  const [bookDraft, setBookDraft] = useState<BookDraft>(emptyBook);
  const [blogImage, setBlogImage] = useState<File | null>(null);
  const [bookCover, setBookCover] = useState<File | null>(null);
  const [bookFile, setBookFile] = useState<File | null>(null);
  const [bookingQuery, setBookingQuery] = useState("");
  const [bookingStatus, setBookingStatus] = useState<"all" | BookingStatus>("all");
  const [postQuery, setPostQuery] = useState("");
  const [bookQuery, setBookQuery] = useState("");

  useEffect(() => {
    if (!supabase) {
      setAuthLoading(false);
      return;
    }

    void supabase.auth.getSession().then(({ data }) => {
      setUser(data.session?.user ?? null);
      setAuthLoading(false);
    });
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });
    return () => subscription.unsubscribe();
  }, []);

  useEffect(() => {
    if (!supabase || !user) {
      setIsAdmin(false);
      setCheckingAdmin(false);
      return;
    }

    let active = true;
    setCheckingAdmin(true);
    void supabase
      .from("site_admins")
      .select("user_id")
      .eq("user_id", user.id)
      .maybeSingle()
      .then(({ data, error }) => {
        if (!active) return;
        setIsAdmin(!error && Boolean(data));
        setCheckingAdmin(false);
        if (error) toast.error(error.message);
      });

    return () => {
      active = false;
    };
  }, [user]);

  useEffect(() => {
    if (!supabase || !isAdmin) return;

    let active = true;
    const load = async () => {
      const [bookingResult, postResult, bookResult] = await Promise.all([
        supabase.from("consultation_bookings").select("*").order("created_at", { ascending: false }),
        supabase.from("blog_posts").select("*").order("created_at", { ascending: false }),
        supabase.from("books").select("*").order("created_at", { ascending: false }),
      ]);
      if (!active) return;
      if (bookingResult.error) toast.error(bookingResult.error.message);
      else setBookings((bookingResult.data ?? []) as Booking[]);
      if (postResult.error) toast.error(postResult.error.message);
      else setPosts((postResult.data ?? []) as ManagedBlog[]);
      if (bookResult.error) toast.error(bookResult.error.message);
      else setBooks((bookResult.data ?? []) as ManagedBook[]);
    };

    void load();
    return () => {
      active = false;
    };
  }, [isAdmin]);

  const handleSignIn = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!supabase) return;
    setBusy(true);
    setAuthError("");
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) setAuthError(error.message);
    setBusy(false);
  };

  const handleSignOut = async () => {
    if (!supabase) return;
    await supabase.auth.signOut();
    setIsAdmin(false);
    setUser(null);
  };

  const updateBooking = async (id: string, status: BookingStatus) => {
    if (!supabase) return;
    const { error } = await supabase.from("consultation_bookings").update({ status }).eq("id", id);
    if (error) toast.error(error.message);
    else {
      setBookings((current) => current.map((booking) => booking.id === id ? { ...booking, status } : booking));
      toast.success("Booking status updated.");
    }
  };

  const deleteBooking = async (id: string) => {
    if (!supabase || !window.confirm("Delete this consultation request?")) return;
    const { error } = await supabase.from("consultation_bookings").delete().eq("id", id);
    if (error) toast.error(error.message);
    else setBookings((current) => current.filter((booking) => booking.id !== id));
  };

  const saveBlog = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!supabase) return;
    setBusy(true);
    try {
      const coverUrl = blogImage ? await uploadPublicImage(blogImage, "blogs") : blogDraft.cover_url || null;
      const payload = {
        title: blogDraft.title.trim(),
        slug: slugify(blogDraft.title),
        excerpt: blogDraft.excerpt.trim(),
        body: blogDraft.body.trim(),
        category: blogDraft.category.trim(),
        author: blogDraft.author.trim(),
        cover_url: coverUrl,
        published: blogDraft.published,
        published_at: blogDraft.published_at || new Date().toISOString(),
        updated_at: new Date().toISOString(),
      };
      const query = blogDraft.id
        ? supabase.from("blog_posts").update(payload).eq("id", blogDraft.id)
        : supabase.from("blog_posts").insert(payload);
      const { error } = await query;
      if (error) throw error;
      toast.success(blogDraft.published ? "Blog post published." : "Draft saved.");
      setBlogDraft(emptyBlog());
      setBlogImage(null);
      setActiveTab("blogs");
      const { data, error: refreshError } = await supabase.from("blog_posts").select("*").order("created_at", { ascending: false });
      if (refreshError) throw refreshError;
      setPosts((data ?? []) as ManagedBlog[]);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Unable to save this post.");
    } finally {
      setBusy(false);
    }
  };

  const saveBook = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!supabase) return;
    setBusy(true);
    try {
      const coverUrl = bookCover ? await uploadPublicImage(bookCover, "books") : bookDraft.cover_url || null;
      let filePath = bookDraft.file_path || null;
      if (bookFile) {
        if (bookFile.type !== "application/pdf") throw new Error("Choose a PDF file for the book.");
        if (bookFile.size > 50 * 1024 * 1024) throw new Error("Book files must be 50 MB or smaller.");
        const safeName = bookFile.name.replace(/[^a-zA-Z0-9._-]/g, "-");
        filePath = `${crypto.randomUUID()}-${safeName}`;
        const { error } = await supabase.storage.from("book-files").upload(filePath, bookFile, { contentType: "application/pdf" });
        if (error) throw error;
      }

      const payload = {
        title: bookDraft.title.trim(),
        author: bookDraft.author.trim(),
        price: Number(bookDraft.price),
        description: bookDraft.description.trim(),
        formats: bookDraft.formats.split(",").map((format) => format.trim()).filter(Boolean),
        cover_url: coverUrl,
        file_path: filePath,
        published: bookDraft.published,
        updated_at: new Date().toISOString(),
      };
      const query = bookDraft.id
        ? supabase.from("books").update(payload).eq("id", bookDraft.id)
        : supabase.from("books").insert(payload);
      const { error } = await query;
      if (error) throw error;
      toast.success(bookDraft.published ? "Book published." : "Book saved as a draft.");
      setBookDraft(emptyBook());
      setBookCover(null);
      setBookFile(null);
      setActiveTab("books");
      const { data, error: refreshError } = await supabase.from("books").select("*").order("created_at", { ascending: false });
      if (refreshError) throw refreshError;
      setBooks((data ?? []) as ManagedBook[]);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Unable to save this book.");
    } finally {
      setBusy(false);
    }
  };

  const deletePost = async (post: ManagedBlog) => {
    if (!supabase || !window.confirm(`Delete “${post.title}”?`)) return;
    const { error } = await supabase.from("blog_posts").delete().eq("id", post.id);
    if (error) toast.error(error.message);
    else setPosts((current) => current.filter((item) => item.id !== post.id));
  };

  const deleteBook = async (book: ManagedBook) => {
    if (!supabase || !window.confirm(`Delete “${book.title}”?`)) return;
    const { error } = await supabase.from("books").delete().eq("id", book.id);
    if (error) toast.error(error.message);
    else setBooks((current) => current.filter((item) => item.id !== book.id));
  };

  const openBookFile = async (path: string) => {
    if (!supabase) return;
    const { data, error } = await supabase.storage.from("book-files").createSignedUrl(path, 60);
    if (error) toast.error(error.message);
    else window.open(data.signedUrl, "_blank", "noopener,noreferrer");
  };

  const startEditBlog = (post: ManagedBlog) => {
    setBlogDraft({
      id: post.id,
      title: post.title,
      excerpt: post.excerpt,
      body: post.body,
      category: post.category,
      author: post.author,
      cover_url: post.cover_url ?? "",
      published: Boolean(post.published),
      published_at: post.published_at,
    });
    setBlogImage(null);
    setActiveTab("blogs");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const startEditBook = (book: ManagedBook) => {
    setBookDraft({
      id: book.id,
      title: book.title,
      author: book.author,
      price: String(book.price),
      description: book.description,
      formats: book.formats?.join(", ") ?? "",
      cover_url: book.cover_url ?? book.cover ?? "",
      file_path: book.file_path ?? "",
      published: Boolean(book.published),
    });
    setBookCover(null);
    setBookFile(null);
    setActiveTab("books");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (!supabase) {
    return (
      <main className="min-h-[70vh] bg-cream-dark px-6 pb-24 pt-32">
        <section className="mx-auto max-w-2xl border border-border bg-background p-8">
          <Icon icon={I.settings} size={20} className="text-gold-deep" />
          <h1 className="mt-4 font-heading text-3xl font-bold">Admin setup required</h1>
          <p className="mt-3 text-muted-foreground">Online bookings and admin sign-in need a Supabase project. Add <code>VITE_SUPABASE_URL</code> and <code>VITE_SUPABASE_ANON_KEY</code> to a root <code>.env.local</code> file, apply the migrations in <code>supabase/migrations</code>, then restart the dev server. See <code>SUPABASE_SETUP.md</code> for the full setup and admin account steps.</p>
        </section>
      </main>
    );
  }

  if (authLoading || checkingAdmin) {
    return <main className="min-h-[70vh] px-6 pb-24 pt-32 text-center text-muted-foreground">Checking admin access…</main>;
  }

  if (!user) {
    return (
      <main className="min-h-[75vh] bg-cream-dark px-6 pb-24 pt-32">
        <section className="mx-auto max-w-md bg-background p-8 shadow-sm">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">GLC content management</p>
          <Icon icon={I.lock} size={18} className="mt-3 text-gold-deep" />
          <h1 className="mt-3 font-heading text-3xl font-bold">Admin sign in</h1>
          <p className="mt-2 text-sm text-muted-foreground">Use the administrator account created in Supabase.</p>
          <form onSubmit={handleSignIn} className="mt-7 space-y-5">
            <label className="block text-sm font-medium">Email
              <input required type="email" autoComplete="username" value={email} onChange={(event) => setEmail(event.target.value)} className="mt-2 w-full rounded border border-border bg-background px-3 py-3" />
            </label>
            <label className="block text-sm font-medium">Password
              <input required type="password" autoComplete="current-password" value={password} onChange={(event) => setPassword(event.target.value)} className="mt-2 w-full rounded border border-border bg-background px-3 py-3" />
            </label>
            {authError && <p role="alert" className="text-sm text-destructive">{authError}</p>}
            <button disabled={busy} className="w-full px-5 py-3 bg-gold font-semibold text-navy disabled:opacity-60">{busy ? "Signing in…" : "Sign in"}</button>
          </form>
        </section>
      </main>
    );
  }

  if (!isAdmin) {
    return (
      <main className="min-h-[70vh] bg-cream-dark px-6 pb-24 pt-32">
        <section className="mx-auto max-w-xl border border-border bg-background p-8">
          <h1 className="font-heading text-3xl font-bold">Admin access not enabled</h1>
          <p className="mt-3 text-muted-foreground">This account is signed in, but it has not been added to the site administrator list.</p>
          <button onClick={handleSignOut} className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-gold"><Icon icon={I.logout} size={20} /> Sign out</button>
        </section>
      </main>
    );
  }

  const shownBookings = bookings.filter((b) =>
    (bookingStatus === "all" || b.status === bookingStatus) &&
    (!bookingQuery.trim() || [b.name, b.email, b.organization, b.service, b.message].join(" ").toLowerCase().includes(bookingQuery.trim().toLowerCase())));
  const shownPosts = posts.filter((p) => !postQuery.trim() || [p.title, p.category, p.author].join(" ").toLowerCase().includes(postQuery.trim().toLowerCase()));
  const shownBooks = books.filter((b) => !bookQuery.trim() || [b.title, b.author].join(" ").toLowerCase().includes(bookQuery.trim().toLowerCase()));

  const tabs: { id: AdminTab; label: string; icon: keyof typeof I; count?: number }[] = [
    { id: "overview", label: "Overview", icon: "dashboard" },
    { id: "bookings", label: "Consultations", icon: "calendar", count: bookings.filter((booking) => booking.status === "new").length },
    { id: "blogs", label: "Blog posts", icon: "file", count: posts.length },
    { id: "books", label: "Books", icon: "bookOpen", count: books.length },
  ];

  return (
    <main className="min-h-[75vh] bg-cream-dark px-4 pb-16 pt-28 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-[1160px]">
        <header className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">GLC Consulting</p>
            <h1 className="mt-2 font-heading text-3xl font-bold">Admin dashboard</h1>
            <p className="mt-1 text-sm text-muted-foreground">Signed in as {user.email}</p>
          </div>
          <button onClick={handleSignOut} className="inline-flex items-center gap-2 border border-border bg-background px-4 py-2 text-sm font-medium hover:border-gold"><Icon icon={I.logout} size={20} /> Sign out</button>
        </header>

        <div className="mb-8 flex flex-wrap gap-2 border-b border-border" role="tablist" aria-label="Admin sections">
          {tabs.map(({ id, label, icon, count }) => (
            <button key={id} role="tab" aria-selected={activeTab === id} onClick={() => setActiveTab(id)} className={`inline-flex items-center gap-2 border-b-2 px-4 py-3 text-sm font-semibold ${activeTab === id ? "border-gold text-navy" : "border-transparent text-muted-foreground hover:text-foreground"}`}>
              <Icon icon={I[icon]} size={18} /> {label}{count !== undefined && <span className="text-xs text-muted-foreground">{count}</span>}
            </button>
          ))}
        </div>


        {activeTab === "overview" && (
          <section aria-label="Overview">
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {[
                { icon: "calendar" as const, label: "New consultation requests", value: bookings.filter((b) => b.status === "new").length, tab: "bookings" as AdminTab },
                { icon: "calendarCheck" as const, label: "Confirmed consultations", value: bookings.filter((b) => b.status === "confirmed").length, tab: "bookings" as AdminTab },
                { icon: "file" as const, label: "Published articles", value: posts.filter((p) => p.published).length, tab: "blogs" as AdminTab },
                { icon: "bookOpen" as const, label: "Published books", value: books.filter((b) => b.published).length, tab: "books" as AdminTab },
              ].map((card) => (
                <button key={card.label} type="button" onClick={() => setActiveTab(card.tab)} className="border border-border bg-background p-6 text-left transition-colors hover:border-gold">
                  <Icon icon={I[card.icon]} size={18} className="text-gold-deep" />
                  <p className="mt-3 font-heading text-4xl font-bold text-navy">{card.value}</p>
                  <p className="mt-1 text-sm text-muted-foreground">{card.label}</p>
                </button>
              ))}
            </div>
            <div className="mt-8 grid items-start gap-6 lg:grid-cols-2">
              <div className="border border-border bg-background p-6">
                <h2 className="font-heading text-xl font-bold">Latest consultation requests</h2>
                {bookings.length === 0 ? (
                  <p className="mt-3 text-sm text-muted-foreground">No consultation requests yet. New requests from the booking page will appear here.</p>
                ) : (
                  <ul className="mt-4 divide-y divide-border">
                    {bookings.slice(0, 5).map((b) => (
                      <li key={b.id} className="flex flex-wrap items-center justify-between gap-2 py-3">
                        <div className="min-w-0">
                          <p className="truncate font-semibold">{b.name}</p>
                          <p className="text-xs text-muted-foreground">{b.service || "General Consultation"} · {b.preferred_date} {b.preferred_time} EAT</p>
                        </div>
                        <span className="text-xs font-bold uppercase tracking-wider text-gold-deep">{b.status}</span>
                      </li>
                    ))}
                  </ul>
                )}
                <button type="button" onClick={() => setActiveTab("bookings")} className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold uppercase tracking-wider text-gold-deep hover:text-navy">
                  Manage consultations <Icon icon={I.arrowRight} size={18} />
                </button>
              </div>
              <div className="border border-border bg-background p-6">
                <h2 className="font-heading text-xl font-bold">Quick actions</h2>
                <div className="mt-4 grid gap-3">
                  <button type="button" onClick={() => { setBlogDraft(emptyBlog()); setBlogImage(null); setActiveTab("blogs"); }} className="inline-flex items-center gap-2 border border-border px-4 py-3 text-left text-sm font-semibold hover:border-gold">
                    <Icon icon={I.plus} size={18} className="text-gold-deep" /> Write a new article
                  </button>
                  <button type="button" onClick={() => { setBookDraft(emptyBook()); setBookCover(null); setBookFile(null); setActiveTab("books"); }} className="inline-flex items-center gap-2 border border-border px-4 py-3 text-left text-sm font-semibold hover:border-gold">
                    <Icon icon={I.plus} size={18} className="text-gold-deep" /> Add a new book
                  </button>
                  <a href="/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 border border-border px-4 py-3 text-sm font-semibold hover:border-gold">
                    <Icon icon={I.view} size={18} className="text-gold-deep" /> View the public website
                  </a>
                </div>
                <p className="mt-5 flex items-start gap-2 text-sm leading-relaxed text-muted-foreground">
                  <Icon icon={I.info} size={18} className="mt-0.5 shrink-0 text-gold-deep" />
                  Drafts stay hidden from visitors. Only published articles and books appear on the public site.
                </p>
              </div>
            </div>
          </section>
        )}

        {activeTab === "bookings" && (
          <section aria-label="Consultation requests">
            <div className="mb-5 flex items-center justify-between gap-4">
              <div><h2 className="font-heading text-2xl font-bold">Consultation requests</h2><p className="mt-1 text-sm text-muted-foreground">Preferred times are submitted in East Africa Time. Confirm details directly with each client.</p></div>
              <button onClick={() => window.location.reload()} className="inline-flex items-center gap-1.5 border border-border bg-background px-3 py-2 text-sm hover:border-gold"><Icon icon={I.refresh} size={18} /> Refresh</button>
            </div>
            <div className="mb-5 grid gap-3 sm:grid-cols-[1fr_220px]">
              <div className="relative">
                <Icon icon={I.search} size={18} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                <input type="search" value={bookingQuery} onChange={(e) => setBookingQuery(e.target.value)} placeholder="Search name, email, organization or service…" aria-label="Search consultation requests" className="w-full rounded border border-border bg-background py-2.5 pl-10 pr-3 text-sm" />
              </div>
              <select value={bookingStatus} onChange={(e) => setBookingStatus(e.target.value as "all" | BookingStatus)} aria-label="Filter by status" className="rounded border border-border bg-background px-3 py-2.5 text-sm">
                <option value="all">All statuses</option>
                <option value="new">New</option><option value="confirmed">Confirmed</option>
                <option value="completed">Completed</option><option value="cancelled">Cancelled</option>
              </select>
            </div>
            {shownBookings.length === 0 ? <p className="border border-dashed border-border bg-background p-8 text-center text-muted-foreground">{bookings.length === 0 ? "No consultation requests yet." : "No requests match that search or filter."}</p> : (
              <div className="space-y-4">
                {shownBookings.map((booking) => (
                  <article key={booking.id} className="border border-border bg-background p-5 sm:p-6">
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div><h3 className="font-heading text-lg font-bold">{booking.name}</h3><p className="mt-1 text-sm text-muted-foreground">{booking.organization || "Independent"} · <a className="text-gold hover:underline" href={`mailto:${booking.email}`}>{booking.email}</a>{booking.phone && <> · <a className="text-gold hover:underline" href={`tel:${booking.phone}`}>{booking.phone}</a></>}</p></div>
                      <div className="flex items-center gap-2">
                        <select aria-label={`Status for ${booking.name}`} value={booking.status} onChange={(event) => void updateBooking(booking.id, event.target.value as BookingStatus)} className="rounded border border-border bg-background px-3 py-2 text-sm">
                          <option value="new">New</option><option value="confirmed">Confirmed</option><option value="completed">Completed</option><option value="cancelled">Cancelled</option>
                        </select>
                        <button aria-label={`Delete request from ${booking.name}`} onClick={() => void deleteBooking(booking.id)} className="p-2 text-muted-foreground hover:text-destructive"><Icon icon={I.trash} size={20} /></button>
                      </div>
                    </div>
                    <p className="mt-4 text-sm font-semibold">Preferred: {new Date(`${booking.preferred_date}T00:00:00Z`).toLocaleDateString("en-KE", { dateStyle: "medium", timeZone: "UTC" })} at {booking.preferred_time} EAT</p>
                    <p className="mt-2 text-sm"><span className="font-semibold">Consultation type:</span> {booking.service || "General Consultation"}</p>
                    {booking.message && <p className="mt-3 whitespace-pre-wrap text-sm leading-relaxed text-muted-foreground">{booking.message}</p>}
                    <p className="mt-4 text-xs text-muted-foreground">Received {new Date(booking.created_at).toLocaleString()}</p>
                  </article>
                ))}
              </div>
            )}
          </section>
        )}

        {activeTab === "blogs" && (
          <section className="grid items-start gap-8 xl:grid-cols-[minmax(0,1.1fr)_minmax(380px,0.9fr)]">
            <div>
              <div className="mb-5 flex items-center justify-between gap-3"><div><h2 className="font-heading text-2xl font-bold">Blog posts</h2><p className="mt-1 text-sm text-muted-foreground">Edit articles, save drafts, or publish them to the website.</p></div><button onClick={() => { setBlogDraft(emptyBlog()); setBlogImage(null); }} className="inline-flex items-center gap-2 bg-gold px-4 py-2 text-sm font-semibold text-navy"><Icon icon={I.plus} size={20} /> New post</button></div>
              <div className="relative mb-4">
                <Icon icon={I.search} size={18} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                <input type="search" value={postQuery} onChange={(e) => setPostQuery(e.target.value)} placeholder="Search articles…" aria-label="Search blog posts" className="w-full rounded border border-border bg-background py-2.5 pl-10 pr-3 text-sm" />
              </div>
              <div className="space-y-3">
                {shownPosts.map((post) => (
                  <article key={post.id} className="flex flex-wrap items-center justify-between gap-4 border border-border bg-background p-4">
                    <div className="min-w-0"><h3 className="truncate font-semibold">{post.title}</h3><p className="mt-1 text-xs text-muted-foreground">{post.category} · {post.published ? "Published" : "Draft"}</p></div>
                    <div className="flex items-center gap-2"><button onClick={() => startEditBlog(post)} className="border border-border px-3 py-2 text-sm hover:border-gold">Edit</button><button aria-label={`Delete ${post.title}`} onClick={() => void deletePost(post)} className="p-2 text-muted-foreground hover:text-destructive"><Icon icon={I.trash} size={20} /></button></div>
                  </article>
                ))}
                {shownPosts.length === 0 && <p className="border border-dashed border-border bg-background p-6 text-center text-muted-foreground">{posts.length === 0 ? "No posts in the database yet." : "No articles match that search."}</p>}
              </div>
            </div>
            <form onSubmit={saveBlog} className="space-y-4 border border-border bg-background p-5 sm:p-6">
              <div className="flex items-center justify-between"><h2 className="font-heading text-xl font-bold">{blogDraft.id ? "Edit post" : "Create post"}</h2>{blogDraft.id && <button type="button" aria-label="Cancel editing post" onClick={() => { setBlogDraft(emptyBlog()); setBlogImage(null); }} className="p-2 text-muted-foreground hover:text-foreground"><Icon icon={I.cancel} size={18} /></button>}</div>
              <label className="block text-sm font-medium">Title<input required maxLength={180} value={blogDraft.title} onChange={(event) => setBlogDraft({ ...blogDraft, title: event.target.value })} className="mt-1.5 w-full rounded border border-border px-3 py-2.5" /></label>
              <div className="grid gap-4 sm:grid-cols-2"><label className="block text-sm font-medium">Category<input required maxLength={80} value={blogDraft.category} onChange={(event) => setBlogDraft({ ...blogDraft, category: event.target.value })} className="mt-1.5 w-full rounded border border-border px-3 py-2.5" /></label><label className="block text-sm font-medium">Author<input required maxLength={100} value={blogDraft.author} onChange={(event) => setBlogDraft({ ...blogDraft, author: event.target.value })} className="mt-1.5 w-full rounded border border-border px-3 py-2.5" /></label></div>
              <label className="block text-sm font-medium">Short summary<textarea required maxLength={400} rows={3} value={blogDraft.excerpt} onChange={(event) => setBlogDraft({ ...blogDraft, excerpt: event.target.value })} className="mt-1.5 w-full rounded border border-border px-3 py-2.5" /></label>
              <label className="block text-sm font-medium">Article text<textarea required maxLength={20000} rows={8} value={blogDraft.body} onChange={(event) => setBlogDraft({ ...blogDraft, body: event.target.value })} className="mt-1.5 w-full rounded border border-border px-3 py-2.5" /></label>
              <label className="block text-sm font-medium">Cover image<input type="file" accept="image/jpeg,image/png,image/webp" onChange={(event) => setBlogImage(event.target.files?.[0] ?? null)} className="mt-1.5 block w-full text-sm file:mr-3 file:border-0 file:bg-cream-dark file:px-3 file:py-2" /></label>
              {blogDraft.cover_url && <img src={blogDraft.cover_url} alt="Current post cover" className="h-28 w-full object-cover" />}
              <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={blogDraft.published} onChange={(event) => setBlogDraft({ ...blogDraft, published: event.target.checked })} /> Publish this post</label>
              <button disabled={busy} className="inline-flex w-full items-center justify-center gap-2 bg-gold px-5 py-3 font-semibold text-navy disabled:opacity-60"><Icon icon={I.save} size={20} />{busy ? "Saving…" : blogDraft.published ? "Save and publish" : "Save draft"}</button>
            </form>
          </section>
        )}

        {activeTab === "books" && (
          <section className="grid items-start gap-8 xl:grid-cols-[minmax(0,1.1fr)_minmax(380px,0.9fr)]">
            <div>
              <div className="mb-5 flex items-center justify-between gap-3"><div><h2 className="font-heading text-2xl font-bold">Books</h2><p className="mt-1 text-sm text-muted-foreground">Manage store listings, cover art, and private PDF files.</p></div><button onClick={() => { setBookDraft(emptyBook()); setBookCover(null); setBookFile(null); }} className="inline-flex items-center gap-2 bg-gold px-4 py-2 text-sm font-semibold text-navy"><Icon icon={I.plus} size={20} /> New book</button></div>
              <div className="relative mb-4">
                <Icon icon={I.search} size={18} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                <input type="search" value={bookQuery} onChange={(e) => setBookQuery(e.target.value)} placeholder="Search books…" aria-label="Search books" className="w-full rounded border border-border bg-background py-2.5 pl-10 pr-3 text-sm" />
              </div>
              <div className="space-y-3">
                {shownBooks.map((book) => (
                  <article key={book.id} className="flex flex-wrap items-center justify-between gap-4 border border-border bg-background p-4">
                    <div className="flex min-w-0 items-center gap-3">{(book.cover_url || book.cover) && <img src={book.cover_url || book.cover} alt="" className="h-14 w-11 object-cover" />}<div className="min-w-0"><h3 className="truncate font-semibold">{book.title}</h3><p className="mt-1 text-xs text-muted-foreground">KES {Number(book.price).toLocaleString()} · {book.published ? "Published" : "Draft"}</p></div></div>
                    <div className="flex items-center gap-2">{book.file_path && <button onClick={() => void openBookFile(book.file_path!)} className="inline-flex items-center gap-1 border border-border px-3 py-2 text-sm hover:border-gold">PDF</button>}<button onClick={() => startEditBook(book)} className="border border-border px-3 py-2 text-sm hover:border-gold">Edit</button><button aria-label={`Delete ${book.title}`} onClick={() => void deleteBook(book)} className="p-2 text-muted-foreground hover:text-destructive"><Icon icon={I.trash} size={20} /></button></div>
                  </article>
                ))}
                {shownBooks.length === 0 && <p className="border border-dashed border-border bg-background p-6 text-center text-muted-foreground">{books.length === 0 ? "No books in the database yet." : "No books match that search."}</p>}
              </div>
            </div>
            <form onSubmit={saveBook} className="space-y-4 border border-border bg-background p-5 sm:p-6">
              <div className="flex items-center justify-between"><h2 className="font-heading text-xl font-bold">{bookDraft.id ? "Edit book" : "Add book"}</h2>{bookDraft.id && <button type="button" aria-label="Cancel editing book" onClick={() => { setBookDraft(emptyBook()); setBookCover(null); setBookFile(null); }} className="p-2 text-muted-foreground hover:text-foreground"><Icon icon={I.cancel} size={18} /></button>}</div>
              <label className="block text-sm font-medium">Book title<input required maxLength={180} value={bookDraft.title} onChange={(event) => setBookDraft({ ...bookDraft, title: event.target.value })} className="mt-1.5 w-full rounded border border-border px-3 py-2.5" /></label>
              <div className="grid gap-4 sm:grid-cols-2"><label className="block text-sm font-medium">Author<input required maxLength={100} value={bookDraft.author} onChange={(event) => setBookDraft({ ...bookDraft, author: event.target.value })} className="mt-1.5 w-full rounded border border-border px-3 py-2.5" /></label><label className="block text-sm font-medium">Price (KES)<input required type="number" min="0" step="1" value={bookDraft.price} onChange={(event) => setBookDraft({ ...bookDraft, price: event.target.value })} className="mt-1.5 w-full rounded border border-border px-3 py-2.5" /></label></div>
              <label className="block text-sm font-medium">Description<textarea required maxLength={3000} rows={4} value={bookDraft.description} onChange={(event) => setBookDraft({ ...bookDraft, description: event.target.value })} className="mt-1.5 w-full rounded border border-border px-3 py-2.5" /></label>
              <label className="block text-sm font-medium">Formats<input value={bookDraft.formats} onChange={(event) => setBookDraft({ ...bookDraft, formats: event.target.value })} placeholder="Paperback, eBook" className="mt-1.5 w-full rounded border border-border px-3 py-2.5" /></label>
              <label className="block text-sm font-medium">Cover image<input type="file" accept="image/jpeg,image/png,image/webp" onChange={(event) => setBookCover(event.target.files?.[0] ?? null)} className="mt-1.5 block w-full text-sm file:mr-3 file:border-0 file:bg-cream-dark file:px-3 file:py-2" /></label>
              {bookDraft.cover_url && <img src={bookDraft.cover_url} alt="Current book cover" className="h-28 w-20 object-cover" />}
              <label className="block text-sm font-medium">Optional PDF file<input type="file" accept="application/pdf,.pdf" onChange={(event) => setBookFile(event.target.files?.[0] ?? null)} className="mt-1.5 block w-full text-sm file:mr-3 file:border-0 file:bg-cream-dark file:px-3 file:py-2" /></label>
              {bookDraft.file_path && <p className="text-xs text-muted-foreground">A private PDF is attached. Leave this blank to keep it.</p>}
              <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={bookDraft.published} onChange={(event) => setBookDraft({ ...bookDraft, published: event.target.checked })} /> Publish this book</label>
              <button disabled={busy} className="inline-flex w-full items-center justify-center gap-2 bg-gold px-5 py-3 font-semibold text-navy disabled:opacity-60"><Icon icon={I.upload} size={20} />{busy ? "Saving…" : bookDraft.published ? "Save and publish" : "Save draft"}</button>
            </form>
          </section>
        )}
      </div>
    </main>
  );
};

export default Admin;
