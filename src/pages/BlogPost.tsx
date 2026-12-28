import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import AnimatedSection from "@/components/AnimatedSection";
import { CtaBand, EmptyState, LoadingState } from "@/components/shared";
import { usePageTitle } from "@/lib/usePageTitle";
import { PostCard, PostMeta } from "@/components/PostCard";
import { ReadingArt } from "@/components/Illustrations";
import { I, Icon } from "@/components/icons";
import { loadPublishedPosts } from "@/lib/siteContent";
import { relatedPosts } from "@/lib/content";
import type { BlogPost as BlogPostType } from "@/data/blog";
import { toast } from "sonner";

const BlogPost = () => {
  const { slug = "" } = useParams();
  const [posts, setPosts] = useState<BlogPostType[]>([]);
  const [loading, setLoading] = useState(true);
  const post = posts.find((p) => p.slug === slug);
  usePageTitle(post ? post.title : "Article");

  useEffect(() => {
    let active = true;
    void loadPublishedPosts()
      .then((items) => { if (active) setPosts(items); })
      .catch((error: unknown) => toast.error(error instanceof Error ? error.message : "Unable to load this article."))
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, []);

  const share = async () => {
    if (!post) return;
    const url = window.location.href;
    if (navigator.share) {
      try { await navigator.share({ title: post.title, text: post.excerpt, url }); } catch { /* visitor cancelled */ }
      return;
    }
    try {
      await navigator.clipboard.writeText(url);
      toast.success("Article link copied");
    } catch {
      toast.error("Copy failed — copy the address from your browser bar.");
    }
  };

  if (loading) {
    return <div className="pt-20"><section className="section-padding"><div className="wrap"><LoadingState label="Loading article…" /></div></section></div>;
  }

  if (!post) {
    return (
      <div className="pt-20">
        <section className="section-padding">
          <div className="wrap max-w-2xl">
            <EmptyState
              icon="news"
              title="That article does not exist"
              text="It may have been moved or unpublished. Browse the latest insights instead."
              action={<Link to="/blog" className="btn-forest">All insights</Link>}
            />
          </div>
        </section>
      </div>
    );
  }

  const paragraphs = post.body.split(/\n{2,}/).map((p) => p.trim()).filter(Boolean);
  const related = relatedPosts(posts, post);
  const index = posts.findIndex((p) => p.slug === slug);
  const newer = index > 0 ? posts[index - 1] : undefined;
  const older = index >= 0 && index < posts.length - 1 ? posts[index + 1] : undefined;

  return (
    <div>
      <section className="bg-forest pt-20 text-cream">
        <div className="wrap px-5 py-14 sm:px-8 md:px-12 lg:px-16 lg:py-20">
          <Link to="/blog" className="inline-flex items-center gap-2 font-body text-sm font-bold uppercase tracking-wider text-tan hover:text-cream">
            <Icon icon={I.arrowLeft} size={20} /> All insights
          </Link>
          <h1 className="mt-6 max-w-4xl font-heading text-4xl font-bold leading-[1.15] md:text-5xl">{post.title}</h1>
          <div className="clay-rule mt-6" aria-hidden="true" />
          <div className="mt-6"><PostMeta post={post} light /></div>
        </div>
      </section>

      <article className="section-padding">
        <div className="wrap grid gap-12 lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-16">
          <AnimatedSection>
            <div>
              {post.coverUrl ? (
                <img src={post.coverUrl} alt="" width={1024} height={576} className="aspect-[16/9] w-full object-cover" />
              ) : (
                <ReadingArt className="aspect-[16/9] w-full object-contain" title="" />
              )}
            </div>
            <p className="mt-9 font-heading text-xl leading-relaxed text-forest">{post.excerpt}</p>
            <div className="mt-6 space-y-5 font-body text-[17px] leading-[1.85] text-foreground/85">
              {paragraphs.map((paragraph, i) => <p key={i}>{paragraph}</p>)}
            </div>
            {paragraphs.join(" ").length < 400 && (
              <p className="mt-8 flex items-start gap-2.5 rounded-md bg-cream-dark p-4 font-body text-sm leading-relaxed text-muted-foreground">
                <Icon icon={I.info} size={20} className="mt-0.5 shrink-0 text-clay-dark" />
                This is the short version of the article. For the full discussion with GLC — or to explore
                what it means for your organization — book a consultation.
              </p>
            )}

            <div className="mt-10 flex flex-wrap items-center gap-3 border-t border-border pt-7">
              <button type="button" onClick={() => void share()} className="btn-outline">
                <Icon icon={I.share} size={18} /> Share article
              </button>
              <Link to={`/blog?category=${encodeURIComponent(post.category)}`} className="chip">
                <Icon icon={I.tag} size={18} /> More in {post.category}
              </Link>
            </div>

            {(newer || older) && (
              <nav className="mt-10 grid gap-4 sm:grid-cols-2" aria-label="More articles">
                {older ? (
                  <Link to={`/blog/${older.slug}`} className="rounded-md border border-border p-5 transition-colors hover:border-clay-dark">
                    <span className="flex items-center gap-2 font-body text-xs font-bold uppercase tracking-wider text-clay-dark">
                      <Icon icon={I.arrowLeft} size={18} /> Older article
                    </span>
                    <span className="mt-2 block font-heading text-base font-bold leading-snug">{older.title}</span>
                  </Link>
                ) : <span />}
                {newer && (
                  <Link to={`/blog/${newer.slug}`} className="rounded-md border border-border p-5 text-right transition-colors hover:border-clay-dark">
                    <span className="flex items-center justify-end gap-2 font-body text-xs font-bold uppercase tracking-wider text-clay-dark">
                      Newer article <Icon icon={I.arrowRight} size={18} />
                    </span>
                    <span className="mt-2 block font-heading text-base font-bold leading-snug">{newer.title}</span>
                  </Link>
                )}
              </nav>
            )}
          </AnimatedSection>

          <AnimatedSection delay={0.1}>
            <aside className="space-y-6 lg:sticky lg:top-28">
              <div className="rounded-md bg-forest-light p-7 text-cream">
                <Icon icon={I.userStar} size={18} className="text-tan" />
                <h2 className="mt-3 font-heading text-xl font-bold">Written by {post.author}</h2>
                <p className="mt-2 font-body text-sm leading-relaxed text-cream/80">
                  {post.author === "Churchill Okore"
                    ? "Founder of Churchill Okore Global Leadership Consulting, working with executives and institutions on leadership, transformation and strategy."
                    : "The GLC Consulting team — strategic leadership and organizational transformation, from Nairobi across Africa and beyond."}
                </p>
                <Link to="/about" className="text-link mt-5 !text-tan-light hover:!text-cream">
                  About GLC <Icon icon={I.arrowRight} size={20} />
                </Link>
              </div>
              <div className="rounded-md border border-border p-6">
                <h3 className="flex items-center gap-2.5 font-heading text-lg font-bold">
                  <Icon icon={I.calendarCheck} size={20} className="text-clay-dark" /> Apply it to your organization
                </h3>
                <p className="mt-2 font-body text-sm leading-relaxed text-muted-foreground">
                  Reading is a start. A consultation turns it into a plan for your team.
                </p>
                <Link to="/booking" className="btn-tan mt-5 w-full">Book a consultation</Link>
              </div>
            </aside>
          </AnimatedSection>
        </div>
      </article>

      {related.length > 0 && (
        <section className="section-padding bg-cream-dark">
          <div className="wrap">
            <AnimatedSection>
              <p className="eyebrow">Keep reading</p>
              <h2 className="mt-3 font-heading text-3xl font-bold">Related insights</h2>
              <div className="clay-rule mt-4" aria-hidden="true" />
            </AnimatedSection>
            <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {related.map((item, i) => (
                <AnimatedSection key={item.slug} delay={i * 0.06} className="h-full">
                  <PostCard post={item} />
                </AnimatedSection>
              ))}
            </div>
          </div>
        </section>
      )}

      <CtaBand />
    </div>
  );
};

export default BlogPost;
