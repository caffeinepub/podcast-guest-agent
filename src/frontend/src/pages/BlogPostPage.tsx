import { Skeleton } from "@/components/ui/skeleton";
import { Link, useParams } from "@tanstack/react-router";
import { ArrowLeft, Clock } from "lucide-react";
import PageMeta from "../components/PageMeta";
import { SEED_BLOG_POSTS } from "../data/seedData";
import { useBlogPost } from "../hooks/useQueries";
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

/**
 * Parse the blog content string into renderable segments.
 * Lines that are short (< 80 chars) and followed by a blank line,
 * or that appear to be the opening title of the article, are rendered as headings.
 * Everything else is a paragraph.
 */
function parseContent(
  content: string,
): Array<{ type: "heading" | "paragraph"; text: string }> {
  const blocks = content
    .split(/\n\n+/)
    .map((b) => b.trim())
    .filter(Boolean);
  return blocks.map((block, index) => {
    // Skip the very first block if it matches the article title (first line)
    const lines = block.split("\n");
    const isShortSingleLine = lines.length === 1 && block.length < 80;
    const isHeading = isShortSingleLine && index > 0;
    return { type: isHeading ? "heading" : "paragraph", text: block };
  });
}

export default function BlogPostPage() {
  const { slug = "" } = useParams({ strict: false }) as { slug?: string };
  const seedPost = SEED_BLOG_POSTS.find((p) => p.slug === slug) ?? null;
  const {
    data: backendPost,
    isLoading,
    isError,
  } = useBlogPost(seedPost ? "" : slug);
  const contentRef = useFadeUp<HTMLDivElement>(0.1);

  // Resolve post: seed data first (instant), then backend fallback
  const post = seedPost ?? backendPost ?? null;

  if (!seedPost && isLoading) {
    return (
      <div className="pt-32 pb-16">
        <div className="section-container max-w-3xl mx-auto space-y-4">
          <Skeleton className="h-8 w-32" />
          <Skeleton className="h-12 w-full" />
          <Skeleton className="h-6 w-48" />
          <div className="space-y-3 mt-8">
            {[1, 2, 3, 4, 5].map((n) => (
              <Skeleton key={n} className="h-4 w-full" />
            ))}
          </div>
        </div>
      </div>
    );
  }

  if ((!seedPost && isError) || !post) {
    return (
      <div className="pt-32 pb-16">
        <div className="section-container max-w-3xl mx-auto text-center">
          <h1
            className="text-navy text-3xl font-bold font-display mb-4"
            style={{ fontFamily: "'Montserrat', sans-serif" }}
          >
            Article Not Found
          </h1>
          <p className="text-charcoal/70 font-body mb-6">
            We couldn't find this article. It may have been moved or removed.
          </p>
          <Link to="/blog" className="btn-primary">
            Back to Blog
          </Link>
        </div>
      </div>
    );
  }

  const segments = parseContent(post.content);
  const readTime = getReadTime(post.content);

  return (
    <>
      <PageMeta
        title={`${post.title} | Podcast Guest Agent Blog`}
        description={post.excerpt}
      />

      {/* Hero */}
      <section className="pt-28 pb-10 bg-off-white border-b border-soft-gray">
        <div className="section-container max-w-3xl mx-auto">
          <Link
            to="/blog"
            className="inline-flex items-center gap-1.5 text-gold text-sm font-body font-medium hover:underline mb-6"
            data-ocid="blog.post.back_link"
          >
            <ArrowLeft size={14} />
            Back to Blog
          </Link>
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <span className="inline-block bg-gold/10 text-gold text-xs font-semibold font-body px-3 py-1 rounded-full uppercase tracking-wide">
              {post.category}
            </span>
            <span className="text-charcoal/40 text-xs font-body">
              {formatDate(post.date)}
            </span>
            <span className="text-charcoal/40 text-xs font-body flex items-center gap-1">
              <Clock size={11} />
              {readTime}
            </span>
          </div>
          <h1
            className="text-navy text-3xl lg:text-4xl font-bold font-display mb-4 leading-snug"
            style={{ fontFamily: "'Montserrat', sans-serif" }}
          >
            {post.title}
          </h1>
          <p className="text-charcoal/65 font-body text-sm">By {post.author}</p>
        </div>
      </section>

      {/* Content */}
      <article className="py-12 bg-white">
        <div className="section-container max-w-3xl mx-auto">
          <div ref={contentRef} className="fade-up">
            <div className="max-w-none font-body text-charcoal leading-relaxed">
              {segments.map((seg) => {
                const segKey = seg.text.slice(0, 60);
                if (seg.type === "heading") {
                  return (
                    <h2
                      key={segKey}
                      className="text-navy font-display font-bold text-xl lg:text-2xl mt-10 mb-4"
                      style={{ fontFamily: "'Montserrat', sans-serif" }}
                    >
                      {seg.text}
                    </h2>
                  );
                }
                return (
                  <p
                    key={segKey}
                    className="mb-5 font-body leading-relaxed text-charcoal/80"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                  >
                    {seg.text}
                  </p>
                );
              })}
            </div>

            {/* End CTA */}
            <div className="mt-12 p-8 bg-navy rounded-xl text-center">
              <h3
                className="text-white font-display font-bold text-xl mb-3"
                style={{ fontFamily: "'Montserrat', sans-serif" }}
              >
                Ready to Apply This to Your Podcast Strategy?
              </h3>
              <p className="text-white/70 font-body text-sm mb-5">
                Book a free strategy call and we'll discuss how to implement
                these strategies for your specific niche and goals.
              </p>
              <Link
                to="/book"
                className="btn-primary text-sm"
                data-ocid="blog.post.cta.primary_button"
              >
                Book a Strategy Call
              </Link>
            </div>
          </div>
        </div>
      </article>
    </>
  );
}
