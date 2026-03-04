import { Skeleton } from "@/components/ui/skeleton";
import { Link } from "@tanstack/react-router";
import { ChevronDown } from "lucide-react";
import { useState } from "react";
import type { FAQ } from "../backend.d";
import FAQJsonLd from "../components/FAQJsonLd";
import PageMeta from "../components/PageMeta";
import { useFAQs } from "../hooks/useQueries";
import { useFadeUp } from "../hooks/useScrollAnimation";

const CATEGORIES = ["Process", "Pricing", "Results", "Ethics"];

const staticFAQs: FAQ[] = [
  {
    question: "How does the podcast booking process work?",
    answer:
      "We start with an onboarding session to understand your expertise and goals. Then we build a curated list of target podcasts, craft personalized pitches, handle all outreach and follow-ups, and manage scheduling. You receive a monthly report on all activity.",
    category: "Process",
    sortOrder: BigInt(1),
  },
  {
    question: "How long does it take to start seeing bookings?",
    answer:
      "Most clients receive their first confirmed bookings within 4–6 weeks. The first 2 weeks focus on research and pitch crafting. Outreach typically begins week 2–3, with first responses and confirmations arriving by week 4–6.",
    category: "Process",
    sortOrder: BigInt(2),
  },
  {
    question: "How many podcasts do you pitch each month?",
    answer:
      "We typically reach out to 20–40 shows per month depending on your niche size and goals. Every pitch is personalized — we don't use mass email tools or templates.",
    category: "Process",
    sortOrder: BigInt(3),
  },
  {
    question: "What's the pricing / investment?",
    answer:
      "Our podcast booking service is offered as a monthly retainer starting at $997/month. The exact investment depends on your niche, goals, and outreach volume required. We discuss this in detail on the strategy call.",
    category: "Pricing",
    sortOrder: BigInt(1),
  },
  {
    question: "Are there setup fees or long-term contracts?",
    answer:
      "No setup fees. No long-term contracts required. We work month-to-month, and you can cancel with 30 days' notice. Most clients stay 3–12+ months because the results speak for themselves.",
    category: "Pricing",
    sortOrder: BigInt(2),
  },
  {
    question: "What kind of results can I expect?",
    answer:
      "Results vary based on niche, positioning, and goals. Most active clients see 2–8 confirmed bookings per month on shows that genuinely match their audience. We focus on quality over quantity.",
    category: "Results",
    sortOrder: BigInt(1),
  },
  {
    question: "Do you guarantee a certain number of bookings?",
    answer:
      "We don't guarantee a specific number — no honest agency can, because final decisions rest with podcast hosts. What we guarantee is that every pitch is strategic, personalized, and sent to shows that genuinely match your authority and audience.",
    category: "Results",
    sortOrder: BigInt(2),
  },
  {
    question: "Do podcast hosts pay you for bookings?",
    answer:
      "Never. Hosts never pay us — and we never pay them. Every booking is earned through strategic, merit-based outreach. We do not participate in pay-to-play arrangements of any kind.",
    category: "Ethics",
    sortOrder: BigInt(1),
  },
  {
    question: "Is your outreach considered spam?",
    answer:
      "No. Every pitch is individually researched and personalized for the specific host and show. We always send from real, warmed-up email domains and include genuine, relevant context about why our client is the right guest for their show.",
    category: "Ethics",
    sortOrder: BigInt(2),
  },
];

function FAQAccordion({ faqs }: { faqs: FAQ[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="space-y-3">
      {faqs.map((faq, i) => (
        <div
          key={faq.question}
          className="bg-white border border-soft-gray rounded-xl overflow-hidden"
          data-ocid={`faq.item.${i + 1}`}
        >
          <button
            type="button"
            className="w-full px-6 py-5 flex items-center justify-between text-left"
            onClick={() => setOpenIndex(openIndex === i ? null : i)}
            aria-expanded={openIndex === i}
          >
            <span
              className="font-display font-semibold text-navy text-sm pr-4 leading-snug"
              style={{ fontFamily: "'Montserrat', sans-serif" }}
            >
              {faq.question}
            </span>
            <ChevronDown
              size={18}
              className={`text-gold shrink-0 transition-transform duration-200 ${
                openIndex === i ? "rotate-180" : ""
              }`}
            />
          </button>
          {openIndex === i && (
            <div className="px-6 pb-6">
              <p className="text-charcoal/75 text-sm font-body leading-relaxed">
                {faq.answer}
              </p>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

export default function FAQPage() {
  const { data: backendFaqs, isLoading } = useFAQs();
  const [activeCategory, setActiveCategory] = useState(0);
  const heroRef = useFadeUp<HTMLDivElement>(0.1);
  const contentRef = useFadeUp<HTMLDivElement>(0.1);

  const allFaqs =
    backendFaqs && backendFaqs.length > 0 ? backendFaqs : staticFAQs;
  const currentCategory = CATEGORIES[activeCategory];
  const filteredFaqs = allFaqs.filter((f) => f.category === currentCategory);

  return (
    <>
      <PageMeta
        title="Podcast Booking Agency FAQs | Podcast Guest Agent"
        description="Answers on how podcast booking works, timelines, pricing approach, outreach ethics, and what you can expect from our team."
      />
      <FAQJsonLd faqs={allFaqs} />

      {/* Hero */}
      <section className="pt-32 pb-12 bg-white border-b border-soft-gray">
        <div className="section-container max-w-3xl mx-auto text-center">
          <div ref={heroRef} className="fade-up">
            <span className="inline-block text-gold font-body text-sm font-semibold uppercase tracking-widest mb-4 border border-gold/40 px-4 py-1.5 rounded-full">
              FAQ
            </span>
            <h1
              className="text-navy text-4xl lg:text-5xl font-bold font-display mb-4"
              style={{ fontFamily: "'Montserrat', sans-serif" }}
            >
              Frequently Asked Questions
            </h1>
            <p className="text-charcoal/70 font-body max-w-xl mx-auto">
              Everything you need to know about our podcast booking service,
              process, pricing, and ethics.
            </p>
          </div>
        </div>
      </section>

      {/* Category tabs + accordion */}
      <section className="py-16 lg:py-24 bg-off-white">
        <div className="section-container max-w-3xl mx-auto">
          {/* Category tabs */}
          <div className="flex flex-wrap gap-2 mb-8">
            {CATEGORIES.map((cat, i) => (
              <button
                key={cat}
                type="button"
                className={`px-5 py-2.5 rounded-full text-sm font-semibold font-body transition-colors ${
                  activeCategory === i
                    ? "bg-navy text-white"
                    : "bg-white text-charcoal/70 border border-soft-gray hover:border-navy/30 hover:text-navy"
                }`}
                onClick={() => setActiveCategory(i)}
                data-ocid={`faq.category.tab.${i + 1}`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Content */}
          <div ref={contentRef} className="fade-up">
            {isLoading ? (
              <div className="space-y-3">
                {[1, 2, 3].map((n) => (
                  <Skeleton key={n} className="h-16 rounded-xl" />
                ))}
              </div>
            ) : filteredFaqs.length === 0 ? (
              <div className="text-center py-10 text-charcoal/50 font-body">
                No FAQs in this category yet.
              </div>
            ) : (
              <FAQAccordion faqs={filteredFaqs} />
            )}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 navy-gradient">
        <div className="section-container text-center max-w-xl mx-auto">
          <h2
            className="text-white text-2xl lg:text-3xl font-bold font-display mb-4"
            style={{ fontFamily: "'Montserrat', sans-serif" }}
          >
            Still Have Questions?
          </h2>
          <p className="text-white/70 font-body mb-6">
            Book a free strategy call and ask us anything about the process,
            fit, or expectations.
          </p>
          <Link
            to="/book"
            className="btn-primary"
            data-ocid="faq.cta.primary_button"
          >
            Book a Strategy Call
          </Link>
        </div>
      </section>
    </>
  );
}
