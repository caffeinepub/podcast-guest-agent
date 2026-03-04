import { Link } from "@tanstack/react-router";
import { Check } from "lucide-react";
import PageMeta from "../components/PageMeta";
import { useFadeUp } from "../hooks/useScrollAnimation";

const steps = [
  {
    num: "01",
    title: "Onboarding & Positioning Analysis",
    desc: "We start with a deep-dive onboarding session to understand your expertise, unique angles, target audience, and business goals. We build a positioning blueprint that guides every pitch we write.",
    detail: "Duration: Week 1 · Output: Positioning Brief + ICP Profile",
  },
  {
    num: "02",
    title: "Target Podcast Research (Manual)",
    desc: "Our team manually researches and identifies podcasts whose audience, size, niche, and host style align with your authority. No algorithm, no automation — just human judgment and strategic criteria.",
    detail: "Output: Curated list of 20–40 target shows per month",
  },
  {
    num: "03",
    title: "Custom Pitch Crafting",
    desc: "For each show, we write a personalized pitch that speaks to the host's audience, references specific episodes, and frames you as the obvious guest — not just another expert in the inbox.",
    detail: "Output: Bespoke pitch per show, reviewed before sending",
  },
  {
    num: "04",
    title: "Personalized Outreach",
    desc: "Pitches are sent from a professional, warmed-up email domain with your name and positioning front and center. We respect hosts' inboxes and never send mass blasts.",
    detail: "Output: Personalized outreach to all target shows",
  },
  {
    num: "05",
    title: "Follow-up & Booking Coordination",
    desc: "Most bookings happen on the follow-up. We run a strategic multi-touch sequence, handle all replies, coordinate schedules, and confirm bookings — so your calendar is managed for you.",
    detail: "Output: Confirmed interview bookings + scheduling confirmations",
  },
  {
    num: "06",
    title: "Monthly Reporting & Optimization",
    desc: "At the end of each month, you receive a full report: shows pitched, replies received, bookings confirmed, and strategy notes. We use this data to continuously sharpen our approach.",
    detail: "Output: Monthly performance report + next-month strategy",
  },
];

export default function ProcessPage() {
  const heroRef = useFadeUp<HTMLDivElement>(0.1);

  return (
    <>
      <PageMeta
        title="Podcast Outreach Process (Human-Led) | Podcast Guest Agent"
        description="See how our Strategic Authority Placement System works: positioning, manual research, personalized pitching, follow ups, and booking coordination."
      />

      {/* Hero */}
      <section className="pt-32 pb-16 bg-white border-b border-soft-gray">
        <div className="section-container max-w-3xl mx-auto text-center">
          <div ref={heroRef} className="fade-up">
            <span className="inline-block text-gold font-body text-sm font-semibold uppercase tracking-widest mb-4 border border-gold/40 px-4 py-1.5 rounded-full">
              Our Process
            </span>
            <h1
              className="text-navy text-4xl lg:text-5xl font-bold font-display mb-4"
              style={{ fontFamily: "'Montserrat', sans-serif" }}
            >
              Our Process
            </h1>
            <p className="text-charcoal/70 text-lg font-body max-w-2xl mx-auto">
              Strategic Authority Placement — Not Random Matching. Every step is
              designed to position you on the right shows, with the right pitch,
              at the right time.
            </p>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="section-container max-w-4xl mx-auto">
          <div className="relative">
            {/* Vertical gold line */}
            <div
              className="absolute left-6 md:left-1/2 top-0 bottom-0 w-0.5 -translate-x-1/2"
              style={{ backgroundColor: "oklch(var(--gold) / 0.25)" }}
            />

            <div className="space-y-12 lg:space-y-16">
              {steps.map((step, i) => {
                const isLeft = i % 2 === 0;
                return (
                  <TimelineStep
                    key={step.num}
                    step={step}
                    isLeft={isLeft}
                    index={i}
                  />
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Monthly deliverables */}
      <MonthlyDeliverables />

      {/* Ethics section */}
      <EthicsSection />

      {/* CTA */}
      <section className="py-16 navy-gradient">
        <div className="section-container text-center">
          <h2
            className="text-white text-3xl font-bold font-display mb-4"
            style={{ fontFamily: "'Montserrat', sans-serif" }}
          >
            Ready to Experience the Process?
          </h2>
          <p className="text-white/70 font-body mb-6 max-w-lg mx-auto">
            Book a strategy call and we'll walk you through exactly how we'd
            approach your outreach.
          </p>
          <Link
            to="/book"
            className="btn-primary"
            data-ocid="process.cta.primary_button"
          >
            Book a Strategy Call
          </Link>
        </div>
      </section>
    </>
  );
}

function TimelineStep({
  step,
  isLeft,
  index,
}: {
  step: (typeof steps)[number];
  isLeft: boolean;
  index: number;
}) {
  const ref = useFadeUp<HTMLDivElement>(0.2);

  return (
    <div
      className={`relative flex items-start gap-6 md:gap-0 ${
        isLeft ? "md:flex-row" : "md:flex-row-reverse"
      }`}
      data-ocid={`process.timeline.step.${index + 1}`}
    >
      {/* Content */}
      <div
        ref={ref}
        className={`fade-up flex-1 md:w-[calc(50%-2.5rem)] bg-white border border-soft-gray rounded-xl p-6 shadow-card ml-16 md:ml-0 ${
          isLeft ? "md:mr-16" : "md:ml-16"
        }`}
      >
        <span
          className="text-gold font-display font-bold text-2xl block mb-2"
          style={{ fontFamily: "'Montserrat', sans-serif" }}
        >
          {step.num}
        </span>
        <h3
          className="text-navy font-display font-semibold text-lg mb-3"
          style={{ fontFamily: "'Montserrat', sans-serif" }}
        >
          {step.title}
        </h3>
        <p className="text-charcoal/75 text-sm font-body leading-relaxed mb-3">
          {step.desc}
        </p>
        <p className="text-gold/80 text-xs font-body font-medium">
          {step.detail}
        </p>
      </div>

      {/* Gold circle dot — centered on the line on desktop */}
      <div className="absolute left-0 md:left-1/2 -translate-x-1/2 top-6 timeline-dot z-10">
        {index + 1}
      </div>
    </div>
  );
}

function MonthlyDeliverables() {
  const ref = useFadeUp<HTMLDivElement>();
  return (
    <section className="py-16 bg-off-white">
      <div className="section-container max-w-3xl mx-auto">
        <div
          ref={ref}
          className="fade-up border-2 border-gold rounded-xl p-8 bg-white shadow-card"
        >
          <h2
            className="text-navy text-2xl font-bold font-display mb-2"
            style={{ fontFamily: "'Montserrat', sans-serif" }}
          >
            Your Monthly Deliverables
          </h2>
          <p className="text-charcoal/60 text-sm font-body mb-6">
            Every month as an active client, you receive:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              "Curated target podcast list (20–40 shows)",
              "Personalized outreach pitches for each show",
              "Multi-touch follow-up sequences",
              "Booking confirmations & scheduling",
              "Inbox response management",
              "Monthly performance report",
            ].map((item) => (
              <div
                key={item}
                className="flex items-start gap-3 text-charcoal/80 text-sm font-body"
              >
                <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-gold/10 shrink-0 mt-0.5">
                  <Check size={12} className="text-gold" strokeWidth={3} />
                </span>
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function EthicsSection() {
  const ref = useFadeUp<HTMLDivElement>(0.1);
  return (
    <section className="py-16 bg-white">
      <div className="section-container max-w-3xl mx-auto">
        <div ref={ref} className="fade-up text-center mb-10">
          <h2
            className="text-navy text-2xl lg:text-3xl font-bold font-display mb-3"
            style={{ fontFamily: "'Montserrat', sans-serif" }}
          >
            Our Outreach Principles
          </h2>
          <p className="text-charcoal/65 font-body">
            We built this agency on the outreach practices we wish we'd seen
            from day one.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              title: "No Spam",
              desc: "Every pitch is individually researched and crafted. We never send mass emails or copy-paste templates. Hosts notice — and respond.",
            },
            {
              title: "No Paid Placement",
              desc: "We do not pay podcast hosts for interviews. Bookings are earned through strategic, merit-based outreach. Period.",
            },
            {
              title: "Manual Research Only",
              desc: "Our research team manually identifies and vets every show on your list. No AI scraping, no automated matching, no shortcuts.",
            },
          ].map((principle) => (
            <div
              key={principle.title}
              className="bg-off-white border border-soft-gray rounded-xl p-6 text-center"
            >
              <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center mx-auto mb-4">
                <Check size={18} className="text-gold" />
              </div>
              <h3
                className="text-navy font-display font-semibold mb-2"
                style={{ fontFamily: "'Montserrat', sans-serif" }}
              >
                {principle.title}
              </h3>
              <p className="text-charcoal/70 text-sm font-body leading-relaxed">
                {principle.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
