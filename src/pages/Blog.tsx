import PageHeader from "@/components/PageHeader";
import { useEffect, useState } from "react";
import { Calendar, User } from "lucide-react";
import AnimatedSection from "@/components/AnimatedSection";
import SectionHeading from "@/components/SectionHeading";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { loadPublishedPosts } from "@/lib/siteContent";
import type { BlogPost } from "@/data/blog";
import { toast } from "sonner";

const Blog = () => {
  const [articles, setArticles] = useState<BlogPost[]>([]);
  const [selected, setSelected] = useState<BlogPost | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    void loadPublishedPosts()
      .then((posts) => { if (active) setArticles(posts); })
      .catch((error: unknown) => toast.error(error instanceof Error ? error.message : "Unable to load blog posts."))
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, []);

  return (
  <div>
    <PageHeader label="Blog & Insights" title={<>Thought <span className="text-gold">Leadership</span></>} intro="Insights, strategies, and perspectives on leadership, business transformation, and organizational growth." />

    <section className="section-padding">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {articles.map((a, i) => (
            <AnimatedSection key={a.id} delay={i * 0.08}>
              <article className="bg-background border border-border rounded-3xl overflow-hidden hover:shadow-lg transition-shadow duration-300 group h-full flex flex-col">
                {a.coverUrl ? <div className="photo h-44 w-full "><img src={a.coverUrl} alt="" className="kenburns h-full w-full object-cover" /></div> : <div className="h-2 gold-gradient" />}
                <div className="p-7 flex flex-col flex-1">
                  <span className="text-gold-dark font-body text-xs font-semibold tracking-widest uppercase">{a.category}</span>
                  <h3 className="font-heading text-lg font-bold text-foreground mt-3 mb-3 group-hover:text-gold transition-colors">{a.title}</h3>
                  <p className="font-body text-sm text-muted-foreground leading-relaxed mb-5 flex-1">{a.excerpt}</p>
                  <div className="flex items-center justify-between text-xs text-muted-foreground font-body">
                    <span className="flex items-center gap-1.5"><User size={12} />{a.author}</span>
                    <span className="flex items-center gap-1.5"><Calendar size={12} />{new Date(a.date).toLocaleDateString("en-KE", { dateStyle: "medium" })}</span>
                  </div>
                  <button onClick={() => setSelected(a)} className="mt-5 self-start text-sm font-semibold text-gold-dark hover:underline">Read article</button>
                </div>
              </article>
            </AnimatedSection>
          ))}
        </div>
        {loading && <p className="py-10 text-center text-sm text-muted-foreground">Loading articles…</p>}
        {!loading && articles.length === 0 && <p className="py-10 text-center text-sm text-muted-foreground">No published articles yet.</p>}
      </div>
    </section>

    <Dialog open={Boolean(selected)} onOpenChange={(open) => { if (!open) setSelected(null); }}>
      <DialogContent className="max-h-[90vh] max-w-3xl overflow-y-auto">
        {selected && <>
          {selected.coverUrl && <div className="photo max-h-72 w-full "><img src={selected.coverUrl} alt="" className="kenburns h-full w-full object-cover" /></div>}
          <DialogHeader>
            <DialogDescription className="text-gold">{selected.category} · {selected.author} · {new Date(selected.date).toLocaleDateString("en-KE", { dateStyle: "long" })}</DialogDescription>
            <DialogTitle className="font-heading text-2xl">{selected.title}</DialogTitle>
          </DialogHeader>
          <div className="whitespace-pre-wrap font-body text-sm leading-7 text-muted-foreground">{selected.body}</div>
        </>}
      </DialogContent>
    </Dialog>

    {/* Newsletter */}
    <section className="section-padding bg-cream">
      <AnimatedSection>
        <div className="max-w-xl mx-auto text-center">
          <SectionHeading label="Stay Updated" title="Subscribe to Our Newsletter" description="Get the latest insights on leadership and strategy delivered to your inbox." />
          <form onSubmit={(e) => { e.preventDefault(); }} className="flex gap-3 mt-2">
            <input
              type="email"
              placeholder="Your email address"
              className="flex-1 px-4 py-3.5 rounded-xl bg-background border border-border font-body text-sm focus:outline-none focus:ring-2 focus:ring-gold/40"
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
