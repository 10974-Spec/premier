import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { toast } from "sonner";
import PageHeader from "@/components/PageHeader";
import AnimatedSection from "@/components/AnimatedSection";
import { I, Icon } from "@/components/icons";
import type { BlogPost as Post } from "@/data/blog";
import { formatDate, postKey, readingMinutes, relatedPosts } from "@/lib/content";
import { loadPublishedPosts } from "@/lib/siteContent";
import { usePageTitle } from "@/lib/usePageTitle";

const BlogPost = () => {
  const { id } = useParams();
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const post = posts.find((p) => postKey(p) === id || p.id === id) ?? null;
  usePageTitle(post ? post.title : "Article");

  useEffect(() => {
    let active = true;
    void loadPublishedPosts()
      .then((items) => { if (active) setPosts(items); })
      .catch((error: unknown) => toast.error(error instanceof Error ? error.message : "Unable to load this article."))
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, []);

  if (loading) {
    return (
      <div>
        <PageHeader label="Blog & Insights" title={<>Loading <span className="text-gold">Article…</span></>} intro="One moment." />
      </div>
    );
  }

  if (!post) {
    return (
      <div>
        <PageHeader label="Blog & Insights" title={<>Article <span className="text-gold">Not Found</span></>}
          intro="That article does not exist or is no longer published." />
        <section className="section-padding text-center">
          <Link to="/blog" className="inline-block px-10 py-4 gold-gradient text-navy-dark font-body font-semibold text-sm uppercase tracking-wider rounded-full hover:opacity-90 transition-opacity">
            View all articles
          </Link>
        </section>
      </div>
    );
  }

  const related = relatedPosts(posts, post);
  const index = posts.findIndex((p) => postKey(p) === postKey(post));
  const prev = index > 0 ? posts[index - 1] : null;
  const next = index >= 0 && index < posts.length - 1 ? posts[index + 1] : null;
  const paragraphs = post.body.split(/\n{2,}/).map((p) => p.trim()).filter(Boolean);
  const shortVersion = paragraphs.length <= 1;

  const share = async () => {
    const url = window.location.href;
    try {
      if (navigator.share) await navigator.share({ title: post.title, url });
      else {
        await navigator.clipboard.writeText(url);
        toast.success("Article link copied");
      }
    } catch {
      /* visitor dismissed the share sheet */
    }
  };

  return (
    <div>
      <PageHeader label={post.category} title={<>{post.title}</>} intro={post.excerpt} />
      <section className="section-padding">
        <div className="mx-auto max-w-3xl">
          <AnimatedSection>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3 border-b border-border pb-6 font-body text-sm text-muted-foreground">
              <span className="flex items-center gap-2"><Icon icon={I.user} size={16} className="text-gold-dark" /> {post.author}</span>
              <span className="flex items-center gap-2"><Icon icon={I.calendar} size={16} className="text-gold-dark" /> {formatDate(post.date)}</span>
              <span className="flex items-center gap-2"><Icon icon={I.clock} size={16} className="text-gold-dark" /> {readingMinutes(post.body)} min read</span>
              <button onClick={() => void share()} className="ml-auto inline-flex items-center gap-2 font-semibold text-gold-dark hover:underline">
                <Icon icon={I.share} size={16} /> Share
              </button>
            </div>
            {post.coverUrl && (
              <div className="photo mt-8 max-h-96 w-full rounded-3xl">
                <img src={post.coverUrl} alt="" className="kenburns h-full w-full object-cover" loading="lazy" />
              </div>
            )}
            <div className="mt-8 space-y-5">
              {paragraphs.map((paragraph, i) => (
                <p key={i} className="font-body text-lg leading-relaxed text-muted-foreground">{paragraph}</p>
              ))}
            </div>
            {shortVersion && (
              <p className="mt-8 rounded-2xl border border-gold/40 bg-cream p-5 font-body text-sm leading-relaxed text-muted-foreground">
                This is the short version of this insight. For the full thinking applied to your organization,{" "}
                <Link to="/booking" className="font-semibold text-gold-dark hover:underline">book a consultation</Link> with GLC.
              </p>
            )}
            <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-8">
              {prev ? (
                <Link to={`/blog/${postKey(prev)}`} className="inline-flex max-w-[45%] items-center gap-2 font-body text-sm font-semibold text-gold-dark hover:underline">
                  <Icon icon={I.arrowLeft} size={16} className="shrink-0" /> <span className="truncate">{prev.title}</span>
                </Link>
              ) : <span />}
              {next && (
                <Link to={`/blog/${postKey(next)}`} className="inline-flex max-w-[45%] items-center gap-2 text-right font-body text-sm font-semibold text-gold-dark hover:underline">
                  <span className="truncate">{next.title}</span> <Icon icon={I.arrowRight} size={16} className="shrink-0" />
                </Link>
              )}
            </div>
          </AnimatedSection>
        </div>
      </section>

      {related.length > 0 && (
        <section className="section-padding bg-cream">
          <div className="max-w-6xl mx-auto">
            <h2 className="mb-10 text-center font-heading text-4xl font-normal tracking-tight text-foreground">Related Insights</h2>
            <div className="grid gap-8 md:grid-cols-3">
              {related.map((article) => (
                <AnimatedSection key={postKey(article)}>
                  <article className="flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-background transition-shadow duration-300 hover:shadow-lg">
                    <div className="h-2 gold-gradient" />
                    <div className="flex flex-1 flex-col p-7">
                      <span className="font-body text-xs font-semibold uppercase tracking-widest text-gold-dark">{article.category}</span>
                      <h3 className="mb-3 mt-3 font-heading text-lg font-bold text-foreground">{article.title}</h3>
                      <p className="mb-5 flex-1 font-body text-sm leading-relaxed text-muted-foreground">{article.excerpt}</p>
                      <Link to={`/blog/${postKey(article)}`} className="inline-flex items-center gap-1 self-start font-body text-sm font-semibold text-gold-dark hover:gap-2 transition-all">
                        Read article <Icon icon={I.arrowRight} size={14} />
                      </Link>
                    </div>
                  </article>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
};

export default BlogPost;
