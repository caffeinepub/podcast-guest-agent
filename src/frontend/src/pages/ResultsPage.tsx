import { Skeleton } from "@/components/ui/skeleton";
import { Link } from "@tanstack/react-router";
import { Quote } from "lucide-react";
import PageMeta from "../components/PageMeta";
import StatCard from "../components/StatCard";
import { SEED_TESTIMONIALS } from "../data/seedData";
import { useTestimonials } from "../hooks/useQueries";
import { useFadeUp } from "../hooks/useScrollAnimation";

const caseStudies = [
  {
    client: "Business Coach",
    name: "Leadership & Executive Coaching",
    before:
      "Struggling to get booked on podcasts beyond a small local network. Profile buried in AI matching platforms.",
    strategy:
      "Repositioned as an expert in executive leadership transitions. Targeted mid-size business and entrepreneurship shows with 10K–50K listeners.",
    result:
      "12 confirmed podcast interviews in the first 90 days, including appearances on two shows with 40,000+ listeners. Generated 3 high-ticket clients from podcast referrals.",
    metric: "12 Interviews / 90 Days",
  },
  {
    client: "Author & Speaker",
    name: "Personal Finance & Money Mindset",
    before:
      "Book launch was 6 months away. No podcast presence. Relied on social media with declining organic reach.",
    strategy:
      "Built a targeted outreach strategy around the book's core theme. Pitched shows 2–3 months before launch to schedule pre-release interviews.",
    result:
      "22 podcast interviews scheduled in the pre-launch window. Book debuted on the Amazon Best Sellers list in its category. Podcast appearances drove 40% of launch-week sales.",
    metric: "22 Interviews · Amazon Bestseller",
  },
  {
    client: "B2B SaaS Founder",
    name: "HR Technology & Workforce Analytics",
    before:
      "Technical founder, not a natural marketer. Zero podcast footprint. Sales cycle long with low brand awareness.",
    strategy:
      "Positioned the founder as a thought leader in the future of HR tech. Targeted HR professional podcasts and B2B entrepreneur shows with decision-maker audiences.",
    result:
      "15 interviews placed on HR and B2B-focused shows within 60 days. 2 enterprise deals attributed to podcast-sourced leads. Sales team reported higher quality inbound inquiries.",
    metric: "15 Interviews · 2 Enterprise Deals",
  },
];

function getInitials(name: string): string {
  const parts = name.split(" ");
  if (parts.length >= 2) {
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  }
  return name.slice(0, 2).toUpperCase();
}

export default function ResultsPage() {
  const { data: testimonials = [], isLoading } = useTestimonials();
  const heroRef = useFadeUp<HTMLDivElement>(0.1);
  const caseRef = useFadeUp<HTMLDivElement>(0.1);
  const testimonialsRef = useFadeUp<HTMLDivElement>(0.1);

  const displayTestimonials =
    testimonials.length > 0 ? testimonials : SEED_TESTIMONIALS;

  return (
    <>
      <PageMeta
        title="Podcast Booking Results & Case Studies | Podcast Guest Agent"
        description="Real proof from experts we've booked on targeted podcasts. See testimonials, case studies, and how strategic podcast guesting builds authority."
      />

      {/* Hero */}
      <section className="navy-gradient pt-32 pb-16">
        <div className="section-container text-center max-w-3xl mx-auto">
          <div ref={heroRef} className="fade-up">
            <span className="inline-block text-gold/90 font-body text-sm font-semibold uppercase tracking-widest mb-4 border border-gold/30 px-4 py-1.5 rounded-full">
              Results & Proof
            </span>
            <h1
              className="text-white text-4xl lg:text-5xl font-bold font-display mb-5"
              style={{ fontFamily: "'Montserrat', sans-serif" }}
            >
              Results & <span className="text-gold">Proof</span>
            </h1>
            <p className="text-white/75 text-lg font-body max-w-2xl mx-auto">
              Real outcomes from experts who chose strategic positioning over
              random matching.
            </p>
          </div>
        </div>
      </section>

      {/* Metrics band */}
      <section
        className="bg-white border-b border-soft-gray"
        data-ocid="results.metrics.section"
      >
        <div className="section-container">
          <div className="grid grid-cols-2 lg:grid-cols-4 divide-x divide-soft-gray">
            <StatCard value={1000} suffix="+" label="Interviews Booked" />
            <StatCard value={100} suffix="+" label="Experts Served" />
            <StatCard value={30000} suffix="+" label="Podcast Network" />
            <StatCard value={5} suffix="+" label="Years of Outreach" />
          </div>
        </div>
      </section>

      {/* Case Studies */}
      <section className="py-20 lg:py-28 bg-off-white">
        <div className="section-container">
          <div ref={caseRef} className="fade-up text-center mb-12">
            <h2
              className="text-navy text-3xl lg:text-4xl font-bold font-display mb-3"
              style={{ fontFamily: "'Montserrat', sans-serif" }}
            >
              Case Studies
            </h2>
            <p className="text-charcoal/70 font-body max-w-lg mx-auto">
              Real scenarios, real strategies, real outcomes.
            </p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
            {caseStudies.map((cs, i) => (
              <div
                key={cs.client}
                className="bg-white rounded-xl border border-soft-gray shadow-card overflow-hidden card-lift"
                data-ocid={`results.case_study.card.${i + 1}`}
              >
                <div className="bg-navy px-6 py-4">
                  <span className="text-gold/80 text-xs font-body uppercase tracking-wider">
                    {cs.client}
                  </span>
                  <p
                    className="text-white font-display font-semibold text-sm mt-1"
                    style={{ fontFamily: "'Montserrat', sans-serif" }}
                  >
                    {cs.name}
                  </p>
                </div>
                <div className="p-6 space-y-4">
                  <div>
                    <p className="text-xs uppercase tracking-wide text-charcoal/50 font-body font-semibold mb-1">
                      The Challenge
                    </p>
                    <p className="text-charcoal/80 text-sm font-body leading-relaxed">
                      {cs.before}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-wide text-charcoal/50 font-body font-semibold mb-1">
                      Our Strategy
                    </p>
                    <p className="text-charcoal/80 text-sm font-body leading-relaxed">
                      {cs.strategy}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-wide text-charcoal/50 font-body font-semibold mb-1">
                      The Result
                    </p>
                    <p className="text-charcoal/80 text-sm font-body leading-relaxed">
                      {cs.result}
                    </p>
                  </div>
                  <div className="pt-2 border-t border-soft-gray">
                    <span
                      className="text-gold font-display font-bold text-sm"
                      style={{ fontFamily: "'Montserrat', sans-serif" }}
                    >
                      {cs.metric}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Grid */}
      <section className="py-20 lg:py-24 bg-white">
        <div className="section-container">
          <div ref={testimonialsRef} className="fade-up text-center mb-10">
            <h2
              className="text-navy text-3xl lg:text-4xl font-bold font-display mb-3"
              style={{ fontFamily: "'Montserrat', sans-serif" }}
            >
              Client Testimonials
            </h2>
            <p className="text-charcoal/70 font-body max-w-lg mx-auto">
              Hear directly from the experts who trusted us with their podcast
              guesting strategy.
            </p>
          </div>

          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3, 4, 5, 6].map((n) => (
                <Skeleton key={n} className="h-52 rounded-xl" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {displayTestimonials.map((t, i) => (
                <div
                  key={t.name}
                  className="bg-off-white rounded-xl p-6 border border-soft-gray card-lift relative overflow-hidden flex flex-col"
                  data-ocid={`results.testimonial.card.${i + 1}`}
                >
                  {/* Featured badge */}
                  {t.featured && (
                    <span className="absolute top-4 left-4 bg-gold text-white text-[10px] font-semibold font-body px-2.5 py-1 rounded-full uppercase tracking-wide">
                      Featured
                    </span>
                  )}

                  {/* Avatar */}
                  <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-navy flex items-center justify-center shrink-0">
                    <span className="text-white text-xs font-bold font-display">
                      {getInitials(t.name)}
                    </span>
                  </div>

                  {/* Star rating */}
                  {t.rating > 0n && (
                    <div className="flex gap-0.5 text-gold text-base mt-1 mb-3">
                      {"★".repeat(Number(t.rating))}
                    </div>
                  )}

                  <Quote size={24} className="text-gold mb-3 opacity-60" />
                  <p className="text-charcoal/85 italic text-sm leading-relaxed mb-5 font-body flex-1">
                    "{t.quote}"
                  </p>
                  <div className="pt-4 border-t border-soft-gray mt-auto">
                    <p
                      className="font-display font-semibold text-navy text-sm"
                      style={{ fontFamily: "'Montserrat', sans-serif" }}
                    >
                      {t.name}
                    </p>
                    <p className="text-charcoal/55 text-xs font-body mt-0.5">
                      {t.title}
                    </p>
                    {t.company && (
                      <p className="text-charcoal/45 text-xs font-body mt-0.5">
                        {t.company}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 navy-gradient">
        <div className="section-container text-center">
          <h2
            className="text-white text-3xl font-bold font-display mb-4"
            style={{ fontFamily: "'Montserrat', sans-serif" }}
          >
            Ready to Add Your Story?
          </h2>
          <p className="text-white/70 font-body mb-6 max-w-md mx-auto">
            Book a strategy call and let's discuss what results look like for
            your specific niche and goals.
          </p>
          <Link
            to="/book"
            className="btn-primary"
            data-ocid="results.cta.primary_button"
          >
            Book a Strategy Call
          </Link>
        </div>
      </section>
    </>
  );
}
