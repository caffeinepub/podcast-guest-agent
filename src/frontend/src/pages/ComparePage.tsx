import { Link } from "@tanstack/react-router";
import { Check, Minus } from "lucide-react";
import FAQJsonLd from "../components/FAQJsonLd";
import PageMeta from "../components/PageMeta";
import { useFAQs } from "../hooks/useQueries";
import { useFadeUp } from "../hooks/useScrollAnimation";

const tableRows = [
  {
    feature: "Research Method",
    ai: "Algorithm-based profile matching",
    human: "Manual show research by our team",
  },
  {
    feature: "Pitch Personalization",
    ai: "Generic template pitches",
    human: "Custom pitch per host & show",
  },
  {
    feature: "Follow-up",
    ai: "None or automated sequences",
    human: "Strategic multi-touch follow-up",
  },
  {
    feature: "Scheduling",
    ai: "Self-managed",
    human: "Fully handled by our team",
  },
  {
    feature: "Show Quality Control",
    ai: "Limited — profile match only",
    human: "Manual vetting for audience size & fit",
  },
  {
    feature: "Monthly Reporting",
    ai: "Basic dashboard stats",
    human: "Detailed performance reports",
  },
  {
    feature: "Host Relationship",
    ai: "Cold outreach via platform",
    human: "Personalized, relationship-first approach",
  },
  {
    feature: "Pricing Model",
    ai: "Subscription (typically $27–$97/mo)",
    human: "Monthly retainer (custom to your goals)",
  },
];

export default function ComparePage() {
  const { data: faqs = [] } = useFAQs();
  const heroRef = useFadeUp<HTMLDivElement>(0.1);
  const tableRef = useFadeUp<HTMLDivElement>(0.1);

  return (
    <>
      <PageMeta
        title="Podcast Booking Agency vs AI Matching Platforms | Podcast Guest Agent"
        description="Understand the difference between AI matching platforms and human-led outreach. Learn when to use each and when to upgrade for better podcasts."
        ogImage="/assets/generated/compare-abstract-waves.dim_1920x600.jpg"
      />
      <FAQJsonLd faqs={faqs} />

      {/* Hero */}
      <section className="relative pt-32 pb-16 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('/assets/generated/compare-abstract-waves.dim_1920x600.jpg')",
          }}
        />
        <div
          className="absolute inset-0"
          style={{ backgroundColor: "oklch(0.97 0.006 255 / 0.88)" }}
        />
        <div className="relative z-10 section-container max-w-3xl mx-auto text-center">
          <div ref={heroRef} className="fade-up">
            <span className="inline-block text-navy font-body text-sm font-semibold uppercase tracking-widest mb-4 border border-navy/20 px-4 py-1.5 rounded-full">
              Honest Comparison
            </span>
            <h1
              className="text-navy text-4xl lg:text-5xl font-bold font-display mb-5"
              style={{ fontFamily: "'Montserrat', sans-serif" }}
            >
              Podcast Booking Agency <span className="text-gold">vs</span> AI
              Matching Platforms
            </h1>
            <p className="text-charcoal/70 text-lg font-body max-w-2xl mx-auto">
              Both have their place. Here's an honest breakdown to help you
              decide what's right for your stage of growth.
            </p>
          </div>
        </div>
      </section>

      {/* AI Best For */}
      <section className="py-16 bg-off-white">
        <div className="section-container max-w-3xl mx-auto">
          <h2
            className="text-navy text-2xl lg:text-3xl font-bold font-display mb-6 heading-accent"
            style={{ fontFamily: "'Montserrat', sans-serif" }}
          >
            When AI Platforms Make Sense
          </h2>
          <p className="text-charcoal/80 font-body mb-6 leading-relaxed">
            AI matching platforms like Podmatch have a genuine use case. We
            believe in being honest with you — if these tools are the right fit
            for where you are, use them.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              "You're brand new to podcast guesting and want to learn the ropes",
              "You have a tight budget and want to test the concept first",
              "You prefer a self-service, DIY approach to outreach",
              "Your brand is early-stage with limited case studies or authority",
              "You have plenty of time to manage your own outreach and follow-ups",
              "You're in a broad niche where quantity over quality is acceptable",
            ].map((item) => (
              <div
                key={item}
                className="flex items-start gap-3 bg-white border border-soft-gray rounded-lg p-4 text-sm text-charcoal/80 font-body"
              >
                <Minus size={14} className="text-charcoal/30 mt-0.5 shrink-0" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* When to Upgrade */}
      <section className="py-16 bg-white">
        <div className="section-container max-w-3xl mx-auto">
          <h2
            className="text-navy text-2xl lg:text-3xl font-bold font-display mb-6 heading-accent"
            style={{ fontFamily: "'Montserrat', sans-serif" }}
          >
            When to Upgrade to Human-Led Outreach
          </h2>
          <p className="text-charcoal/80 font-body mb-6 leading-relaxed">
            At a certain point, AI matching platforms hold back growth-stage
            experts. Here's when our clients typically make the switch:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              "You've tried AI platforms and the show quality disappoints",
              "Your time is too valuable to manage outreach yourself",
              "You want to be on top-tier shows with highly engaged audiences",
              "Your positioning and authority are established — now you need reach",
              "You're preparing for a book launch, speaking campaign, or relaunch",
              "You've tried DIY and it hasn't moved your business forward",
            ].map((item) => (
              <div
                key={item}
                className="flex items-start gap-3 bg-off-white border border-gold/20 rounded-lg p-4 text-sm text-charcoal/80 font-body"
              >
                <Check size={14} className="text-gold mt-0.5 shrink-0" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison Table */}
      <section className="py-16 bg-off-white" data-ocid="compare.table.section">
        <div className="section-container">
          <div ref={tableRef} className="fade-up">
            <h2
              className="text-navy text-2xl lg:text-3xl font-bold font-display mb-8 text-center"
              style={{ fontFamily: "'Montserrat', sans-serif" }}
            >
              Side-by-Side Comparison
            </h2>
            <div className="overflow-x-auto rounded-xl border border-soft-gray shadow-card">
              <table className="w-full min-w-[640px] bg-white text-sm font-body">
                <thead>
                  <tr className="border-b border-soft-gray">
                    <th
                      className="px-6 py-4 text-left text-charcoal/60 font-semibold w-1/3"
                      style={{ fontFamily: "'Montserrat', sans-serif" }}
                    >
                      Feature
                    </th>
                    <th
                      className="px-6 py-4 text-left text-charcoal/60 font-semibold w-1/3"
                      style={{ fontFamily: "'Montserrat', sans-serif" }}
                    >
                      AI Platforms
                    </th>
                    <th
                      className="px-6 py-4 text-left text-navy font-semibold w-1/3 bg-gold/5"
                      style={{ fontFamily: "'Montserrat', sans-serif" }}
                    >
                      Podcast Guest Agent
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {tableRows.map((row, i) => (
                    <tr
                      key={row.feature}
                      className={`border-b border-soft-gray last:border-0 ${
                        i % 2 === 0 ? "bg-white" : "bg-off-white/50"
                      }`}
                    >
                      <td className="px-6 py-4 font-semibold text-navy text-sm">
                        {row.feature}
                      </td>
                      <td className="px-6 py-4 text-charcoal/65">{row.ai}</td>
                      <td className="px-6 py-4 bg-gold/5">
                        <div className="flex items-start gap-2 text-charcoal/80">
                          <Check
                            size={14}
                            className="text-gold mt-0.5 shrink-0"
                          />
                          <span>{row.human}</span>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* Hybrid Section */}
      <section className="py-16 bg-white">
        <div className="section-container max-w-3xl mx-auto">
          <div className="bg-navy rounded-xl p-8 lg:p-10 text-center">
            <h2
              className="text-white text-2xl font-bold font-display mb-4"
              style={{ fontFamily: "'Montserrat', sans-serif" }}
            >
              Already Using Podmatch or Similar?
            </h2>
            <p className="text-white/75 font-body mb-6 max-w-xl mx-auto leading-relaxed">
              You don't have to choose one or the other. Many of our clients
              keep their AI platform subscriptions for general awareness while
              we handle premium, strategic outreach to their most important
              target shows. The best of both worlds.
            </p>
            <Link
              to="/book"
              className="btn-primary"
              data-ocid="compare.cta.primary_button"
            >
              Let's Talk Strategy
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
