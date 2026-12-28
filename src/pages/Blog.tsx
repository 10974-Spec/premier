import { useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import AnimatedSection from "@/components/AnimatedSection";
import { EmptyState, LoadingState, PageHero } from "@/components/shared";
import { usePageTitle } from "@/lib/usePageTitle";
import { PostCard, PostMeta } from "@/components/PostCard";
import { ReadingArt } from "@/components/Illustrations";
import { I, Icon } from "@/components/icons";
import { loadPublishedPosts } from "@/lib/siteContent";
import { filterPosts, mailtoLink, type PostSort } from "@/lib/content";
import { siteContact } from "@/data/services";
import type { BlogPost } from "@/data/blog";
import { toast } from "sonner";

const Blog = () => {
  usePageTitle("Insights");
  const [searchParams, setSearchParams] = useSearchParams();
  const [articles, setArticles] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState(searchParams.get("q") ?? "");
  const [category, setCategory] = useState(searchParams.get("category") ?? "All");
  const [sort, setSort] = useState<PostSort>("newest");

  useEffect(() => {
    let active = true;
    void loadPublishedPosts()
      .then((posts) => { if (active) setArticles(posts); })
      .catch((error: unknown) => toast.error(error instanceof Error ? error.message : "Unable to load articles."))
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, []);

  const categories = useMemo(
    () => ["All", ...Array.from(new Set(articles.map((a) => a.category))).sort()],
    [articles],
  );
  const shown = useMemo(() => filterPosts(articles, { query, category, sort }), [articles, query, category, sort]);
  const featured = !query && category === "All" && sort === "newest" ? shown[0] : undefined;
  const grid = featured ? shown.slice(1) : shown;

  const updateParams = (q: string, c: string) => {
    const params = new URLSearchParams();
    if (q) params.set("q", q);
    if (c !== "All") params.set("category", c);
    setSearchParams(params, { replace: true });
  };

  return (
    <div>
      <PageHero
        eyebrow="Blog & insights"
        title="Thinking on leadership, strategy and change"
        description="Perspectives from GLC on leading organizations through growth, transformation and uncertainty. Search by topic, or filter by category."
        art={<ReadingArt className="h-auto w-full" />}
      />

      <section className="section-padding">
        <div className="wrap">
          <div className="grid gap-4 lg:grid-cols-[1fr_auto] lg:items-end">
            <div>
              <label htmlFor="blog-search" className="field-label">Search articles</label>
              <div className="relative">
                <Icon icon={I.search} size={20} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground" />
                <input
                  id="blog-search"
                  type="search"
                  value={query}
                  onChange={(e) => { setQuery(e.target.value); updateParams(e.target.value, category); }}
                  placeholder="Try “culture”, “coaching” or “government”…"
                  className="field pl-11"
                />
              </div>
            </div>
            <div>
              <label htmlFor="blog-sort" className="field-label">Sort</label>
              <select id="blog-sort" value={sort} onChange={(e) => setSort(e.target.value as PostSort)} className="field lg:w-52">
                <option value="newest">Newest first</option>
                <option value="oldest">Oldest first</option>
                <option value="title">Title A–Z</option>
              </select>
            </div>
          </div>

          <div className="mt-5 flex flex-wrap gap-2" role="group" aria-label="Filter by category">
            {categories.map((c) => (
              <button
                key={c}
                type="button"
                aria-pressed={category === c}
                onClick={() => { setCategory(c); updateParams(query, c); }}
                className={`chip ${category === c ? "chip-active" : ""}`}
              >
                <Icon icon={c === "All" ? I.library : I.tag} size={18} /> {c}
              </button>
            ))}
          </div>

          {loading ? (
            <LoadingState label="Loading articles…" />
          ) : shown.length === 0 ? (
            <div className="mt-12">
              <EmptyState
                icon="search"
                title="No articles match that search"
                text="Try a shorter search term, or clear the category filter to see every article."
                action={
                  <button
                    type="button"
                    className="btn-forest"
                    onClick={() => { setQuery(""); setCategory("All"); updateParams("", "All"); }}
                  >
                    Clear search and filters
                  </button>
                }
              />
            </div>
          ) : (
            <>
              <p className="mt-8 font-body text-sm text-muted-foreground" role="status">
                Showing {shown.length} of {articles.length} article{articles.length === 1 ? "" : "s"}
                {category !== "All" ? ` in ${category}` : ""}{query ? ` matching “${query}”` : ""}.
              </p>

              {featured && (
                <AnimatedSection className="mt-8">
                  <article className="grid overflow-hidden rounded-md border border-border bg-cream-dark/70 lg:grid-cols-2">
                    <Link to={`/blog/${featured.slug}`} aria-label={`Read: ${featured.title}`} className="block">
                      {featured.coverUrl ? (
                        <img src={featured.coverUrl} alt="" width={800} height={520} className="h-full min-h-64 w-full object-cover" />
                      ) : (
                        <ReadingArt className="h-full min-h-64 w-full object-contain" title="" />
                      )}
                    </Link>
                    <div className="flex flex-col p-7 md:p-10">
                      <p className="eyebrow">Featured article</p>
                      <h2 className="mt-3 font-heading text-2xl font-bold leading-snug md:text-3xl">
                        <Link to={`/blog/${featured.slug}`} className="hover:text-clay-dark">{featured.title}</Link>
                      </h2>
                      <div className="mt-4"><PostMeta post={featured} /></div>
                      <p className="mt-4 flex-1 font-body leading-relaxed text-muted-foreground">{featured.excerpt}</p>
                      <Link to={`/blog/${featured.slug}`} className="btn-forest mt-7 self-start">
                        Read the article <Icon icon={I.arrowRight} size={20} />
                      </Link>
                    </div>
                  </article>
                </AnimatedSection>
              )}

              <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {grid.map((post, i) => (
                  <AnimatedSection key={post.slug} delay={i * 0.05} className="h-full">
                    <PostCard post={post} />
                  </AnimatedSection>
                ))}
              </div>
            </>
          )}
        </div>
      </section>

      <section className="section-padding bg-cream-dark">
        <AnimatedSection className="wrap">
          <div className="mx-auto max-w-2xl text-center">
            <Icon icon={I.news} size={20} className="mx-auto text-clay-dark" />
            <h2 className="mt-4 font-heading text-3xl font-bold">Get insights by email</h2>
            <p className="mx-auto mt-3 max-w-xl font-body leading-relaxed text-muted-foreground">
              Ask to join the GLC insights list and new articles on leadership and strategy will come to
              your inbox. One email, no spam — and you can ask to be removed at any time.
            </p>
            <a
              href={mailtoLink(siteContact.email, "Subscribe to GLC insights", "Hello GLC team,\n\nPlease add me to the GLC insights mailing list.\n\nName: ")}
              className="btn-tan mt-7"
            >
              <Icon icon={I.mail} size={18} /> Subscribe by email
            </a>
          </div>
        </AnimatedSection>
      </section>
    </div>
  );
};

export default Blog;
