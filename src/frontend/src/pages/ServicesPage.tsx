import { Link } from "@tanstack/react-router";
import { Check, ChevronDown } from "lucide-react";
import { useState } from "react";
import FAQJsonLd from "../components/FAQJsonLd";
import PageMeta from "../components/PageMeta";
import { useFAQs, useFAQsByCategory } from "../hooks/useQueries";
import { useFadeUp } from "../hooks/useScrollAnimation";

function GoldCheck() {
  return (
    <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-gold/10 shrink-0 mt-0.5">
      <Check size={12} className="text-gold" strokeWidth={3} />
    </span>
  );
}

const services = [
  {
    id: "podcast-booking",
    title: "Podcast Booking for Experts",
    subtitle: "Get positioned on the right shows — not just any show.",
    description:
      "We take the entire podcast booking process off your plate. Our team manually researches shows in your exact niche, crafts personalized pitches for each host, and manages every touchpoint from first outreach to confirmed booking.",
    deliverables: [
      "Monthly curated target podcast list (20–40 shows)",
      "Personalized pitch crafted for each host",
      "Multi-touch follow-up outreach sequences",
      "Booking confirmation & scheduling coordination",
      "Pre-interview prep notes and host background",
      "Monthly performance report",
    ],
    forWho: "Best for: Coaches, consultants, authors, speakers, B2B founders",
  },
  {
    id: "guest-sourcing",
    title: "Expert Guest Sourcing for Hosts",
    subtitle: "Find credible guests who elevate your show's authority.",
    description:
      "Running a podcast and struggling to find quality guests? We research, vet, and connect you with experts whose authority, message, and audience align perfectly with your show's focus.",
    deliverables: [
      "Audience alignment research",
      "Authority and credibility screening",
      "Guest background dossier",
      "Initial outreach and coordination",
      "Scheduling and logistics support",
      "Guest media kit review",
    ],
    forWho:
      "Best for: Podcast hosts seeking high-caliber, vetted expert guests",
  },
  {
    id: "outreach-management",
    title: "Outreach + Follow-up Management",
    subtitle: "Professional outreach that gets responses — without the spam.",
    description:
      "Stand-alone outreach management for teams who have their own booking strategy but need professional execution. We run your outreach sequences, handle responses, and coordinate bookings.",
    deliverables: [
      "Multi-touch outreach sequence execution",
      "Response handling and inbox management",
      "Negotiation and scheduling coordination",
      "Follow-up cadence management",
      "Booking confirmation workflow",
      "Weekly activity report",
    ],
    forWho:
      "Best for: Experts or agencies with existing podcast lists who need outreach execution",
  },
];

function ServiceBlock({
  service,
  reversed,
}: {
  service: (typeof services)[number];
  reversed?: boolean;
}) {
  const ref = useFadeUp<HTMLDivElement>();
  return (
    <section
      id={service.id}
      className={`py-16 lg:py-24 ${reversed ? "bg-off-white" : "bg-white"}`}
    >
      <div className="section-container">
        <div
          className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${
            reversed ? "lg:flex-row-reverse" : ""
          }`}
        >
          <div ref={ref} className="fade-up">
            <span className="text-gold font-body text-sm font-semibold uppercase tracking-widest mb-3 block">
              Service
            </span>
            <h2
              className="text-navy text-2xl lg:text-3xl font-bold font-display mb-3 heading-accent"
              style={{ fontFamily: "'Montserrat', sans-serif" }}
            >
              {service.title}
            </h2>
            <p
              className="text-charcoal/70 italic mb-4 font-body"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              {service.subtitle}
            </p>
            <p
              className="text-charcoal/80 mb-6 font-body leading-relaxed"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              {service.description}
            </p>
            <p className="text-navy font-semibold text-sm font-body mb-4">
              {service.forWho}
            </p>
            <Link
              to="/book"
              className="btn-primary inline-flex text-sm"
              data-ocid="services.hero.book_button"
            >
              Book a Strategy Call
            </Link>
          </div>
          <div className="bg-white rounded-xl border border-soft-gray shadow-card p-8">
            <h4
              className="font-display font-semibold text-navy text-base mb-5 flex items-center gap-2"
              style={{ fontFamily: "'Montserrat', sans-serif" }}
            >
              <span className="w-1 h-5 bg-gold rounded-full" />
              What's Included
            </h4>
            <ul className="space-y-3">
              {service.deliverables.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-charcoal/80 text-sm font-body"
                >
                  <GoldCheck />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

function WhoItForSection() {
  const ref = useFadeUp<HTMLDivElement>(0.1);
  return (
    <section className="py-16 lg:py-20 navy-gradient">
      <div className="section-container">
        <div ref={ref} className="fade-up">
          <h2
            className="text-white text-2xl lg:text-3xl font-bold font-display text-center mb-10"
            style={{ fontFamily: "'Montserrat', sans-serif" }}
          >
            Is This the Right Fit?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-3xl mx-auto">
            <div className="bg-white/8 border border-gold/30 rounded-xl p-7">
              <h3
                className="text-gold font-display font-semibold mb-4"
                style={{ fontFamily: "'Montserrat', sans-serif" }}
              >
                ✓ Best For
              </h3>
              <ul className="space-y-2.5">
                {[
                  "Business coaches & life coaches",
                  "Consultants & advisors",
                  "Authors & thought leaders",
                  "Professional speakers",
                  "B2B founders & executives",
                  "Growth-stage service providers",
                ].map((item) => (
                  <li
                    key={item}
                    className="text-white/80 text-sm font-body flex items-center gap-2"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-gold shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-xl p-7">
              <h3
                className="text-white/60 font-display font-semibold mb-4"
                style={{ fontFamily: "'Montserrat', sans-serif" }}
              >
                — Not the Right Fit
              </h3>
              <ul className="space-y-2.5">
                {[
                  "Complete beginners testing podcast guesting",
                  "DIY enthusiasts on tight budgets",
                  "No clear authority niche or positioning",
                  "Looking for one-off, not ongoing strategy",
                  "Businesses without a defined audience",
                  "Product-only businesses (no expertise angle)",
                ].map((item) => (
                  <li
                    key={item}
                    className="text-white/50 text-sm font-body flex items-center gap-2"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-white/30 shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function PricingSection() {
  const ref = useFadeUp<HTMLDivElement>();
  return (
    <section className="py-16 lg:py-20 bg-white">
      <div className="section-container max-w-2xl mx-auto text-center">
        <div ref={ref} className="fade-up">
          <h2
            className="text-navy text-3xl lg:text-4xl font-bold font-display mb-5"
            style={{ fontFamily: "'Montserrat', sans-serif" }}
          >
            Investment
          </h2>
          <div className="bg-off-white border border-soft-gray rounded-xl p-10">
            <p
              className="text-gold font-display font-bold text-lg mb-3"
              style={{ fontFamily: "'Montserrat', sans-serif" }}
            >
              Monthly Retainer · Starting from $997/month
            </p>
            <p className="text-charcoal/80 font-body leading-relaxed mb-6">
              Our podcast booking service is offered as a monthly retainer. The
              investment varies based on your goals, niche, and the level of
              outreach required. Book a strategy call to discuss your specific
              situation and receive a custom proposal.
            </p>
            <ul className="space-y-2 mb-8 text-left inline-block">
              {[
                "No setup fees or long-term contracts",
                "Cancel anytime with 30-day notice",
                "Dedicated account manager",
                "Full transparency on every pitch sent",
              ].map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-2 text-charcoal/80 text-sm font-body"
                >
                  <GoldCheck />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <Link
              to="/book"
              className="btn-primary"
              data-ocid="services.cta.primary_button"
            >
              Book a Strategy Call
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

function FAQSnippet({
  faqs,
}: { faqs: { question: string; answer: string }[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-16 bg-off-white">
      <div className="section-container max-w-3xl mx-auto">
        <h2
          className="text-navy text-2xl lg:text-3xl font-bold font-display mb-8 text-center"
          style={{ fontFamily: "'Montserrat', sans-serif" }}
        >
          Common Questions
        </h2>
        <div className="space-y-3">
          {faqs.slice(0, 4).map((faq, i) => (
            <div
              key={faq.question}
              className="bg-white border border-soft-gray rounded-xl overflow-hidden"
              data-ocid={`services.faq.item.${i + 1}`}
            >
              <button
                type="button"
                className="w-full px-6 py-5 flex items-center justify-between text-left"
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
              >
                <span
                  className="font-display font-semibold text-navy text-sm pr-4"
                  style={{ fontFamily: "'Montserrat', sans-serif" }}
                >
                  {faq.question}
                </span>
                <ChevronDown
                  size={18}
                  className={`text-gold shrink-0 transition-transform ${
                    openIndex === i ? "rotate-180" : ""
                  }`}
                />
              </button>
              {openIndex === i && (
                <div className="px-6 pb-5">
                  <p className="text-charcoal/75 text-sm font-body leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
        <div className="text-center mt-6">
          <Link
            to="/faq"
            className="text-gold font-semibold font-body text-sm hover:underline"
          >
            View all FAQs →
          </Link>
        </div>
      </div>
    </section>
  );
}

export default function ServicesPage() {
  const { data: processFaqs = [] } = useFAQsByCategory("Process");
  const { data: allFaqs = [] } = useFAQs();

  // Combine some from Process + Pricing categories for the snippet
  const snippetFaqs = [
    ...processFaqs.slice(0, 2),
    ...allFaqs.filter((f) => f.category === "Pricing").slice(0, 2),
  ];

  // Fallback static FAQs if backend not loaded yet
  const displayFaqs =
    snippetFaqs.length > 0
      ? snippetFaqs
      : [
          {
            question: "How long does it take to start getting bookings?",
            answer:
              "Most clients see their first confirmed bookings within 4–6 weeks of starting. The first month is focused on research, list building, and pitch crafting. Outreach begins week 2–3.",
          },
          {
            question: "How many podcasts do you pitch per month?",
            answer:
              "We typically reach out to 20–40 shows per month, depending on the niche size and your goals. Each pitch is personalized — we don't use templates.",
          },
          {
            question: "What's the investment / pricing?",
            answer:
              "Our monthly retainer starts at $997/month. The exact investment depends on your niche, goals, and the level of outreach required. We'll discuss this on the strategy call.",
          },
          {
            question: "Do you guarantee bookings?",
            answer:
              "We don't guarantee a specific number — no ethical agency can. But we do guarantee that every pitch is strategic, personalized, and sent to shows that genuinely match your authority and audience.",
          },
        ];

  const allFaqsForSchema = allFaqs.length > 0 ? allFaqs : [];

  return (
    <>
      <PageMeta
        title="Podcast Guest Booking Service | Podcast Guest Agent"
        description="Strategic podcast booking services: manual research, personalized pitches, follow ups, scheduling, and reporting. Build authority with the right podcast placements."
      />
      <FAQJsonLd faqs={allFaqsForSchema} />

      {/* Hero */}
      <section className="navy-gradient pt-32 pb-16">
        <div className="section-container text-center max-w-3xl mx-auto">
          <span className="inline-block text-gold/90 font-body text-sm font-semibold uppercase tracking-widest mb-4 border border-gold/30 px-4 py-1.5 rounded-full">
            Our Services
          </span>
          <h1
            className="text-white text-4xl lg:text-5xl font-bold font-display mb-5"
            style={{ fontFamily: "'Montserrat', sans-serif" }}
          >
            Podcast Booking Services{" "}
            <span className="text-gold">(Human-Led)</span>
          </h1>
          <p className="text-white/75 text-lg font-body mb-8 max-w-2xl mx-auto">
            We don't use algorithms or AI matching. Every booking is the result
            of manual research, personalized pitching, and strategic
            positioning.
          </p>
          <Link
            to="/book"
            className="btn-primary text-base"
            data-ocid="services.hero.book_button"
          >
            Book a Strategy Call
          </Link>
        </div>
      </section>

      {services.map((svc, i) => (
        <ServiceBlock key={svc.id} service={svc} reversed={i % 2 !== 0} />
      ))}

      <WhoItForSection />
      <PricingSection />
      <FAQSnippet faqs={displayFaqs} />

      {/* Final CTA */}
      <section className="py-16 bg-white">
        <div className="section-container text-center max-w-xl mx-auto">
          <h2
            className="text-navy text-2xl lg:text-3xl font-bold font-display mb-4"
            style={{ fontFamily: "'Montserrat', sans-serif" }}
          >
            Ready to Start Getting Booked?
          </h2>
          <p className="text-charcoal/70 font-body mb-6">
            Book a free strategy call. We'll review your positioning, discuss
            your goals, and tell you exactly how we'd approach your outreach.
          </p>
          <Link
            to="/book"
            className="btn-primary"
            data-ocid="services.cta.primary_button"
          >
            Book a Strategy Call
          </Link>
          <p className="text-charcoal/40 text-xs mt-4 font-body">
            No paid placement. No spam. Human-led outreach only.
          </p>
        </div>
      </section>
    </>
  );
}
