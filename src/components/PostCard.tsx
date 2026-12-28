import { Link } from "react-router-dom";
import { I, Icon } from "@/components/icons";
import { ReadingArt } from "@/components/Illustrations";
import type { BlogPost } from "@/data/blog";
import { formatDate, readingMinutes } from "@/lib/content";

export const PostMeta = ({ post, light = false }: { post: BlogPost; light?: boolean }) => (
  <p className={`flex flex-wrap items-center gap-x-4 gap-y-1.5 font-body text-xs font-semibold uppercase tracking-wider ${light ? "text-cream/75" : "text-muted-foreground"}`}>
    <span className={light ? "text-gold" : "text-gold-deep"}>{post.category}</span>
    <span className="flex items-center gap-1.5"><Icon icon={I.user} size={18} /> {post.author}</span>
    <span className="flex items-center gap-1.5"><Icon icon={I.calendar} size={18} /> {formatDate(post.date)}</span>
    <span className="flex items-center gap-1.5"><Icon icon={I.clock} size={18} /> {readingMinutes(post.body)} min read</span>
  </p>
);

export const PostCard = ({ post }: { post: BlogPost }) => (
  <article className="card overflow-hidden">
    <Link to={`/blog/${post.slug}`} className="block" aria-label={`Read: ${post.title}`}>
      {post.coverUrl ? (
        <img src={post.coverUrl} alt="" width={640} height={360} loading="lazy" className="aspect-[16/9] w-full object-cover" />
      ) : (
        <ReadingArt className="aspect-[16/9] w-full object-contain" title="" />
      )}
    </Link>
    <div className="flex flex-1 flex-col p-6">
      <PostMeta post={post} />
      <h3 className="mt-3 font-heading text-lg font-bold leading-snug">
        <Link to={`/blog/${post.slug}`} className="hover:text-gold-deep">{post.title}</Link>
      </h3>
      <p className="mt-2 flex-1 font-body text-sm leading-relaxed text-muted-foreground">{post.excerpt}</p>
      <Link to={`/blog/${post.slug}`} className="text-link mt-5">
        Read article <Icon icon={I.arrowRight} size={20} />
      </Link>
    </div>
  </article>
);
