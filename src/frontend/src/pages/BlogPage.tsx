import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { useState } from "react";
import PageMeta from "../components/PageMeta";
import { SEED_BLOG_POSTS } from "../data/seedData";
import { useFadeUp } from "../hooks/useScrollAnimation";

function formatDate(ts: bigint): string {
  try {
    const ms = Number(ts) / 1_000_000;
    return new Date(ms).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  } catch {
    return "";
  }
}

function getReadTime(content: string): string {
  const wordCount = content.trim().split(/\s+/).length;
  return `${Math.ceil(wordCount / 200)} min read`;
}

const CATEGORIES = ["All", "Comparison", "Strategy", "Outreach", "PR Strategy"];

export default function BlogPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const heroRef = useFadeUp<HTMLDivElement>(0.1);
  const gridRef = useFadeUp<HTMLDivElement>(0.1);

  const displayPosts = SEED_BLOG_POSTS;

  const filteredPosts =
    activeCategory === "All"
      ? displayPosts
      : displayPosts.filter((p) => p.category === activeCategory);

  const [featuredPost, ...remainingPosts] = filteredPosts;

  return (
    <>
      <PageMeta
        title="Podcast Guesting Insights & Tips | Podcast Guest Agent Blog"
        description="Expert tips on podcast guesting, outreach strategy, and how to build authority through podcast interviews. Written by our booking specialists."
      />

      {/* Hero */}
      <section className="pt-32 pb-12 bg-white border-b border-soft-gray">
        <div className="section-container max-w-3xl mx-auto text-center">
          <div ref={heroRef} className="fade-up">
            <span className="inline-block text-gold font-body text-sm font-semibold uppercase tracking-widest mb-4 border border-gold/40 px-4 py-1.5 rounded-full">
              Blog
            </span>
            <h1
              className="text-navy text-4xl lg:text-5xl font-bold font-display mb-4"
              style={{ fontFamily: "'Montserrat', sans-serif" }}
            >
              Podcast Guesting Insights
            </h1>
            <p className="text-charcoal/70 font-body text-lg max-w-xl mx-auto">
              Practical strategies, outreach tips, and industry insights for
              experts who want to build authority through podcasting.
            </p>
          </div>
        </div>
      </section>

      {/* Category Tabs */}
      <section className="bg-white border-b border-soft-gray py-4">
        <div className="section-container">
          <div className="flex flex-wrap gap-2 justify-center" role="tablist">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={activeCategory === cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-5 py-2 rounded-full text-sm font-semibold font-body transition-all border ${
                  activeCategory === cat
                    ? "bg-navy text-white border-navy"
                    : "bg-off-white text-charcoal border-soft-gray hover:border-gold hover:text-gold"
                }`}
                data-ocid="blog.category.tab"
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Blog Content */}
      <section
        className="py-16 lg:py-24 bg-off-white"
        data-ocid="blog.list.section"
      >
        <div className="section-container">
          {filteredPosts.length === 0 ? (
            <div
              className="text-center py-16 text-charcoal/50 font-body"
              data-ocid="blog.empty_state"
            >
              <p className="text-lg">No articles in this category yet.</p>
              <p className="text-sm mt-2">
                Check back soon for expert insights.
              </p>
            </div>
          ) : (
            <div ref={gridRef} className="fade-up space-y-8">
              {/* Featured Hero Post */}
              {featuredPost && (
                <article
                  className="bg-navy rounded-xl overflow-hidden shadow-xl card-lift"
                  data-ocid="blog.post.card.1"
                >
                  <div className="p-8 lg:p-10">
                    <div className="flex flex-wrap items-center gap-3 mb-5">
                      <span className="inline-block bg-gold text-white text-xs font-semibold font-body px-3 py-1.5 rounded-full uppercase tracking-wide">
                        {featuredPost.category}
                      </span>
                      <span className="text-white/50 text-xs font-body">
                        {formatDate(featuredPost.date)}
                      </span>
                      <span className="text-white/50 text-xs font-body flex items-center gap-1">
                        <span className="w-1 h-1 rounded-full bg-white/40 inline-block" />
                        {getReadTime(featuredPost.content)}
                      </span>
                    </div>
                    <h2
                      className="text-white font-display font-bold text-2xl lg:text-3xl mb-4 leading-snug max-w-3xl"
                      style={{ fontFamily: "'Montserrat', sans-serif" }}
                    >
                      {featuredPost.title}
                    </h2>
                    <p className="text-white/65 font-body leading-relaxed max-w-2xl mb-8 line-clamp-3">
                      {featuredPost.excerpt}
                    </p>
                    <div className="flex items-center justify-between">
                      <span className="text-white/40 text-xs font-body">
                        By {featuredPost.author}
                      </span>
                      <Link
                        to="/blog/$slug"
                        params={{ slug: featuredPost.slug }}
                        className="inline-flex items-center gap-2 bg-gold text-white font-semibold text-sm px-5 py-2.5 rounded-lg hover:bg-gold/90 transition-colors font-body"
                        data-ocid="blog.post.read_more.1"
                      >
                        Read Article
                        <ArrowRight size={15} />
                      </Link>
                    </div>
                  </div>
                </article>
              )}

              {/* Remaining Posts Grid */}
              {remainingPosts.length > 0 && (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {remainingPosts.map((post, i) => (
                    <article
                      key={post.slug}
                      className="bg-white rounded-xl border border-soft-gray shadow-card card-lift overflow-hidden flex flex-col"
                      data-ocid={`blog.post.card.${i + 2}`}
                    >
                      <div className="p-6 flex flex-col flex-1">
                        <div className="flex flex-wrap items-center gap-2 mb-3">
                          <span className="inline-block bg-gold/10 text-gold text-xs font-semibold font-body px-3 py-1 rounded-full uppercase tracking-wide">
                            {post.category}
                          </span>
                          <span className="text-charcoal/40 text-xs font-body">
                            {getReadTime(post.content)}
                          </span>
                        </div>
                        <h2
                          className="text-navy font-display font-semibold text-lg mb-3 leading-snug"
                          style={{ fontFamily: "'Montserrat', sans-serif" }}
                        >
                          {post.title}
                        </h2>
                        <p className="text-charcoal/70 text-sm font-body leading-relaxed flex-1 line-clamp-3 mb-5">
                          {post.excerpt}
                        </p>
                        <div className="flex items-center justify-between mt-auto pt-4 border-t border-soft-gray">
                          <span className="text-charcoal/45 text-xs font-body">
                            {formatDate(post.date)}
                          </span>
                          <Link
                            to="/blog/$slug"
                            params={{ slug: post.slug }}
                            className="text-gold font-semibold text-sm inline-flex items-center gap-1 hover:gap-2 transition-all font-body"
                            data-ocid={`blog.post.read_more.${i + 2}`}
                          >
                            Read More →
                          </Link>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-white">
        <div className="section-container text-center max-w-xl mx-auto">
          <h2
            className="text-navy text-2xl font-bold font-display mb-4"
            style={{ fontFamily: "'Montserrat', sans-serif" }}
          >
            Ready to Put These Strategies to Work?
          </h2>
          <p className="text-charcoal/70 font-body mb-6">
            Stop reading about podcast guesting and start doing it — with a team
            that handles everything for you.
          </p>
          <Link
            to="/book"
            className="btn-primary"
            data-ocid="blog.cta.primary_button"
          >
            Book a Strategy Call
          </Link>
        </div>
      </section>
    </>
  );
}
