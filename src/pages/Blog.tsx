import PageHeader from "@/components/PageHeader";
import { useEffect, useMemo, useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import AnimatedSection from "@/components/AnimatedSection";
import SectionHeading from "@/components/SectionHeading";
import { I, Icon } from "@/components/icons";
import { loadPublishedPosts } from "@/lib/siteContent";
import type { BlogPost } from "@/data/blog";
import { filterPosts, formatDate, mailtoLink, postKey, type PostSort } from "@/lib/content";
import { siteContact } from "@/data/services";
import { usePageTitle } from "@/lib/usePageTitle";
import { toast } from "sonner";

const Blog = () => {
  usePageTitle("Blog & Insights");
  const [articles, setArticles] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState<PostSort>("newest");
  const [newsletterEmail, setNewsletterEmail] = useState("");

  useEffect(() => {
    let active = true;
    void loadPublishedPosts()
      .then((posts) => { if (active) setArticles(posts); })
      .catch((error: unknown) => toast.error(error instanceof Error ? error.message : "Unable to load blog posts."))
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, []);

  const categories = useMemo(() => ["All", ...Array.from(new Set(articles.map((a) => a.category)))], [articles]);
  const shown = useMemo(() => filterPosts(articles, { query, category, sort }), [articles, query, category, sort]);

  const subscribe = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const email = newsletterEmail.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      toast.error("Enter a valid email address.");
      return;
    }
    window.location.href = mailtoLink(
      siteContact.email,
      "Subscribe to GLC insights",
      `Hello GLC team,\n\nPlease add ${email} to the GLC insights mailing list.\n\nThank you.`,
    );
    toast.message("Your email app should open — press send to confirm your subscription.");
  };

  return (
    <div>
      <PageHeader label="Blog & Insights" title={<>Thought <span className="text-gold">Leadership</span></>} intro="Insights, strategies, and perspectives on leadership, business transformation, and organizational growth." />

      <section className="section-padding">
        <div className="max-w-6xl mx-auto">
          <AnimatedSection>
            <div className="mb-10 grid gap-4 md:grid-cols-[1fr_auto] md:items-end">
              <div>
                <label htmlFor="blog-search" className="block font-body text-sm font-semibold text-foreground mb-2">Search articles</label>
                <div className="relative max-w-md">
                  <Icon icon={I.search} size={20} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground" />
                  <input id="blog-search" type="search" value={query} onChange={(e) => setQuery(e.target.value)}
                    placeholder="Title, topic or author"
                    className="w-full rounded-xl border border-border bg-background py-3.5 pl-11 pr-4 font-body text-sm focus:outline-none focus:ring-2 focus:ring-gold/40" />
                </div>
              </div>
              <div>
                <label htmlFor="blog-sort" className="block font-body text-sm font-semibold text-foreground mb-2">Sort</label>
                <select id="blog-sort" value={sort} onChange={(e) => setSort(e.target.value as PostSort)}
                  className="w-full rounded-xl border border-border bg-background px-4 py-3.5 font-body text-sm focus:outline-none focus:ring-2 focus:ring-gold/40">
                  <option value="newest">Newest first</option>
                  <option value="oldest">Oldest first</option>
                  <option value="title">Title A–Z</option>
                </select>
              </div>
            </div>
            <div className="mb-12 flex flex-wrap gap-2" role="group" aria-label="Filter by category">
              {categories.map((c) => (
                <button key={c} onClick={() => setCategory(c)} aria-pressed={category === c}
                  className={`rounded-full px-4 py-2 font-body text-sm font-semibold transition-colors ${category === c ? "gold-gradient text-navy-dark" : "border border-border text-muted-foreground hover:border-gold hover:text-foreground"}`}>
                  {c}
                </button>
              ))}
            </div>
          </AnimatedSection>

          {loading ? (
            <p className="py-10 text-center text-sm text-muted-foreground">Loading articles…</p>
          ) : shown.length === 0 ? (
            <div className="rounded-3xl border border-dashed border-border p-12 text-center">
              <Icon icon={I.news} size={40} className="mx-auto text-gold-dark" />
              <p className="mt-4 font-body text-muted-foreground">{articles.length === 0 ? "No published articles yet." : "No articles match that search."}</p>
              {articles.length > 0 && (
                <button onClick={() => { setQuery(""); setCategory("All"); }} className="mt-4 font-body text-sm font-semibold text-gold-dark hover:underline">
                  Clear search and filters
                </button>
              )}
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {shown.map((a, i) => (
                <AnimatedSection key={postKey(a)} delay={i * 0.08}>
                  <article className="bg-background border border-border rounded-3xl overflow-hidden hover:shadow-lg transition-shadow duration-300 group h-full flex flex-col">
                    {a.coverUrl ? (
                      <Link to={`/blog/${postKey(a)}`} className="photo block h-44 w-full">
                        <img src={a.coverUrl} alt="" className="kenburns h-full w-full object-cover" loading="lazy" />
                      </Link>
                    ) : <div className="h-2 gold-gradient" />}
                    <div className="p-7 flex flex-col flex-1">
                      <span className="text-gold-dark font-body text-xs font-semibold tracking-widest uppercase">{a.category}</span>
                      <h3 className="font-heading text-lg font-bold text-foreground mt-3 mb-3 group-hover:text-gold-dark transition-colors">
                        <Link to={`/blog/${postKey(a)}`}>{a.title}</Link>
                      </h3>
                      <p className="font-body text-sm text-muted-foreground leading-relaxed mb-5 flex-1">{a.excerpt}</p>
                      <div className="flex items-center justify-between text-xs text-muted-foreground font-body">
                        <span className="flex items-center gap-1.5"><Icon icon={I.user} size={14} />{a.author}</span>
                        <span className="flex items-center gap-1.5"><Icon icon={I.calendar} size={14} />{formatDate(a.date)}</span>
                      </div>
                      <Link to={`/blog/${postKey(a)}`} className="mt-5 inline-flex items-center gap-1 self-start text-sm font-semibold text-gold-dark hover:gap-2 transition-all">
                        Read article <Icon icon={I.arrowRight} size={14} />
                      </Link>
                    </div>
                  </article>
                </AnimatedSection>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="section-padding bg-cream">
        <AnimatedSection>
          <div className="max-w-xl mx-auto text-center">
            <SectionHeading label="Stay Updated" title="Subscribe to Our Newsletter" description="Get the latest insights on leadership and strategy delivered to your inbox. Subscribing opens a pre-filled email — press send to confirm." />
            <form onSubmit={subscribe} className="flex flex-col gap-3 mt-2 sm:flex-row">
              <label htmlFor="newsletter-email" className="sr-only">Your email address</label>
              <input
                id="newsletter-email"
                type="email"
                required
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                placeholder="Your email address"
                className="min-w-0 flex-1 px-4 py-3.5 rounded-xl bg-background border border-border font-body text-sm focus:outline-none focus:ring-2 focus:ring-gold/40"
              />
              <button className="px-6 py-3 gold-gradient text-navy-dark font-body font-semibold text-sm uppercase tracking-wider rounded-full hover:opacity-90 transition-opacity">
                Subscribe
              </button>
            </form>
          </div>
        </AnimatedSection>
      </section>
    </div>
  );
};

export default Blog;
