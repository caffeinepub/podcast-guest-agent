import { Link } from "@tanstack/react-router";
import { Check, ChevronDown } from "lucide-react";
import { useState } from "react";
import PageMeta from "../components/PageMeta";
import { useFadeUp } from "../hooks/useScrollAnimation";

// ---- Shared sub-components ----

function GoldCheck() {
  return (
    <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-gold/10 shrink-0 mt-0.5">
      <Check size={12} className="text-gold" strokeWidth={3} />
    </span>
  );
}

function GoldDot() {
  return <span className="w-2 h-2 rounded-full bg-gold shrink-0 mt-2" />;
}

// ---- Hero ----

function HeroSection() {
  const ref = useFadeUp<HTMLDivElement>(0.1);
  return (
    <section
      className="relative pt-32 pb-20 flex items-center"
      style={{ minHeight: "60vh" }}
    >
      {/* Background image */}
      <div
        className="absolute inset-0 bg-center bg-cover"
        style={{
          backgroundImage:
            "url('/assets/generated/speaking-engagement-hero.dim_1920x1080.jpg')",
        }}
      />
      {/* Navy overlay */}
      <div
        className="absolute inset-0"
        style={{ backgroundColor: "oklch(var(--navy) / 0.85)" }}
      />
      <div className="relative z-10 section-container max-w-3xl mx-auto text-center">
        <div ref={ref} className="fade-up">
          <span className="inline-block text-gold/90 font-body text-sm font-semibold uppercase tracking-widest mb-5 border border-gold/30 px-4 py-1.5 rounded-full">
            Speaking Engagement Booking Service
          </span>
          <h1
            className="text-white text-4xl md:text-5xl lg:text-6xl font-bold font-display leading-tight mb-6"
            style={{ fontFamily: "'Montserrat', sans-serif" }}
          >
            Get Booked for Speaking Engagements That{" "}
            <span className="text-gold">Grow Your Authority</span>
          </h1>
          <p
            className="text-white/80 text-lg font-body mb-9 max-w-2xl mx-auto leading-relaxed"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            We research and secure speaking opportunities for you — including
            conferences, business events, workshops, panels, and book clubs — so
            you can share your expertise and expand your audience.
          </p>
          <Link
            to="/book"
            className="btn-primary text-base px-8 py-4"
            data-ocid="speaking.hero.book_button"
          >
            Book a Strategy Call
          </Link>
        </div>
      </div>
    </section>
  );
}

// ---- Why Speaking Engagements Matter ----

function WhyMatterSection() {
  const ref = useFadeUp<HTMLDivElement>();
  return (
    <section
      className="py-16 lg:py-24 bg-white"
      data-ocid="speaking.why_matters.section"
    >
      <div className="section-container max-w-4xl mx-auto">
        <div ref={ref} className="fade-up">
          <span className="inline-block text-gold font-body text-sm font-semibold uppercase tracking-widest mb-4 border border-gold/40 px-4 py-1.5 rounded-full">
            Why Speaking Works
          </span>
          <h2
            className="text-navy text-3xl lg:text-4xl font-bold font-display mb-6 heading-accent"
            style={{ fontFamily: "'Montserrat', sans-serif" }}
          >
            Speaking Builds Authority Faster Than Almost Any Other Channel
          </h2>
          <p
            className="text-charcoal/80 font-body text-lg leading-relaxed mb-8"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            Speaking engagements position you as a trusted expert in front of
            targeted audiences. Whether you're speaking at conferences, business
            events, or community groups, these opportunities help you:
          </p>
          <ul className="space-y-4 mb-8">
            {[
              "Build credibility and thought leadership",
              "Reach highly engaged audiences",
              "Generate leads and partnerships",
              "Grow your personal brand",
              "Promote books, services, and programs",
            ].map((item) => (
              <li key={item} className="flex items-start gap-3">
                <GoldDot />
                <span
                  className="text-charcoal/80 font-body text-base leading-relaxed"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                >
                  {item}
                </span>
              </li>
            ))}
          </ul>
          <div className="bg-off-white border-l-4 border-gold rounded-r-xl p-6">
            <p
              className="text-charcoal/85 font-body leading-relaxed"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              However, finding the right speaking opportunities and pitching
              yourself effectively takes significant time and research.{" "}
              <strong className="text-navy font-semibold">
                That's where we help.
              </strong>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

// ---- What We Do ----

function WhatWeDoSection() {
  const ref = useFadeUp<HTMLDivElement>();
  return (
    <section
      className="py-16 lg:py-24 bg-off-white"
      data-ocid="speaking.what_we_do.section"
    >
      <div className="section-container max-w-4xl mx-auto">
        <div
          ref={ref}
          className="fade-up grid grid-cols-1 lg:grid-cols-2 gap-12 items-start"
        >
          <div>
            <span className="inline-block text-gold font-body text-sm font-semibold uppercase tracking-widest mb-4 border border-gold/40 px-4 py-1.5 rounded-full">
              What We Do
            </span>
            <h2
              className="text-navy text-3xl lg:text-4xl font-bold font-display mb-5"
              style={{ fontFamily: "'Montserrat', sans-serif" }}
            >
              We Find and Secure Speaking Opportunities for You
            </h2>
            <p
              className="text-charcoal/80 font-body leading-relaxed mb-4"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              Our team researches and pitches speaking opportunities aligned
              with your expertise, audience, and goals.
            </p>
            <p
              className="text-charcoal/70 font-body leading-relaxed"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              We handle the time-consuming work so you can focus on delivering
              great presentations.
            </p>
          </div>

          <div className="bg-white border border-soft-gray rounded-xl shadow-card p-8">
            <h3
              className="font-display font-semibold text-navy text-base mb-6 flex items-center gap-2"
              style={{ fontFamily: "'Montserrat', sans-serif" }}
            >
              <span className="w-1 h-5 bg-gold rounded-full" />
              Our Speaking Outreach Includes
            </h3>
            <ul className="space-y-4">
              {[
                "Conference and event research",
                "Identifying relevant speaking opportunities",
                "Speaker application submissions",
                "Organizer outreach and introductions",
                "Follow-up with event organizers",
                "Calendar coordination",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <GoldCheck />
                  <span
                    className="text-charcoal/80 text-sm font-body"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                  >
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

// ---- Types of Opportunities ----

function OpportunityTypesSection() {
  const ref = useFadeUp<HTMLDivElement>();

  const opportunities = [
    "Industry conferences",
    "Business events",
    "Corporate workshops",
    "Entrepreneur meetups",
    "Book clubs",
    "Online summits",
    "Panel discussions",
    "University guest lectures",
    "Professional association events",
    "Community speaking events",
  ];

  return (
    <section className="py-16 lg:py-24 bg-white">
      <div className="section-container max-w-4xl mx-auto">
        <div ref={ref} className="fade-up">
          <span className="inline-block text-gold font-body text-sm font-semibold uppercase tracking-widest mb-4 border border-gold/40 px-4 py-1.5 rounded-full">
            Event Types
          </span>
          <h2
            className="text-navy text-3xl lg:text-4xl font-bold font-display mb-5"
            style={{ fontFamily: "'Montserrat', sans-serif" }}
          >
            Types of Speaking Opportunities We Target
          </h2>
          <p
            className="text-charcoal/80 font-body mb-8 leading-relaxed"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            We identify opportunities such as:
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
            {opportunities.map((item) => (
              <div
                key={item}
                className="flex items-start gap-3 bg-off-white border border-soft-gray rounded-lg px-5 py-4"
              >
                <GoldDot />
                <span
                  className="text-charcoal/80 font-body text-sm"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                >
                  {item}
                </span>
              </div>
            ))}
          </div>

          <p
            className="text-charcoal/60 font-body text-sm italic"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            Each opportunity is selected based on your niche and audience.
          </p>
        </div>
      </div>
    </section>
  );
}

// ---- Who This Service Is For ----

function WhoItsForSection() {
  const ref = useFadeUp<HTMLDivElement>(0.1);
  return (
    <section
      className="py-16 lg:py-24 navy-gradient"
      data-ocid="speaking.who_its_for.section"
    >
      <div className="section-container max-w-3xl mx-auto">
        <div ref={ref} className="fade-up text-center mb-10">
          <span className="inline-block text-gold/80 font-body text-sm font-semibold uppercase tracking-widest mb-4 border border-gold/30 px-4 py-1.5 rounded-full">
            Ideal Clients
          </span>
          <h2
            className="text-white text-3xl lg:text-4xl font-bold font-display"
            style={{ fontFamily: "'Montserrat', sans-serif" }}
          >
            Who This Service Is For
          </h2>
        </div>

        <div className="bg-white/8 border border-gold/30 rounded-xl p-8 mb-8">
          <p
            className="text-white/75 font-body mb-6 text-center"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            This service works best for:
          </p>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              "Authors promoting their books",
              "Coaches and consultants",
              "Industry experts",
              "Business founders",
              "Thought leaders",
              "Professional speakers",
              "Trainers and educators",
            ].map((item) => (
              <li
                key={item}
                className="flex items-center gap-3 text-white/85 font-body text-sm"
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                <span className="w-2 h-2 rounded-full bg-gold shrink-0" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <p
          className="text-white/70 text-center font-body text-base leading-relaxed"
          style={{ fontFamily: "'Inter', sans-serif" }}
        >
          If you have expertise worth sharing, speaking engagements can amplify
          your impact.
        </p>
      </div>
    </section>
  );
}

// ---- Our Process ----

const processSteps = [
  {
    num: "01",
    title: "Speaker Positioning",
    desc: "We refine your speaking topics and positioning so event organizers clearly understand the value you bring.",
  },
  {
    num: "02",
    title: "Opportunity Research",
    desc: "Our team researches conferences, events, workshops, and organizations aligned with your expertise.",
  },
  {
    num: "03",
    title: "Outreach and Applications",
    desc: "We contact event organizers and submit speaker proposals where appropriate.",
  },
  {
    num: "04",
    title: "Follow-Up",
    desc: "We follow up with organizers to increase the chances of securing a speaking slot.",
  },
  {
    num: "05",
    title: "Booking Coordination",
    desc: "Once confirmed, we help coordinate scheduling and logistics.",
  },
];

function ProcessSection() {
  const ref = useFadeUp<HTMLDivElement>();
  return (
    <section
      className="py-16 lg:py-24 bg-off-white"
      data-ocid="speaking.process.section"
    >
      <div className="section-container max-w-3xl mx-auto">
        <div ref={ref} className="fade-up text-center mb-12">
          <span className="inline-block text-gold font-body text-sm font-semibold uppercase tracking-widest mb-4 border border-gold/40 px-4 py-1.5 rounded-full">
            How It Works
          </span>
          <h2
            className="text-navy text-3xl lg:text-4xl font-bold font-display"
            style={{ fontFamily: "'Montserrat', sans-serif" }}
          >
            Our Process
          </h2>
        </div>

        <div className="relative">
          {/* Vertical gold line */}
          <div
            className="absolute left-6 top-0 bottom-0 w-0.5"
            style={{ backgroundColor: "oklch(var(--gold) / 0.25)" }}
          />

          <div className="space-y-8">
            {processSteps.map((step, i) => (
              <ProcessStep key={step.num} step={step} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function ProcessStep({
  step,
  index,
}: {
  step: (typeof processSteps)[number];
  index: number;
}) {
  const ref = useFadeUp<HTMLDivElement>(0.2);
  return (
    <div
      className="relative flex items-start gap-6 pl-16"
      data-ocid={`speaking.process.step.${index + 1}`}
    >
      {/* Gold circle number */}
      <div
        className="absolute left-0 top-4 w-12 h-12 rounded-full flex items-center justify-center text-white font-display font-bold text-sm shrink-0 z-10"
        style={{
          backgroundColor: "oklch(var(--gold))",
          fontFamily: "'Montserrat', sans-serif",
        }}
      >
        {index + 1}
      </div>

      {/* Step card */}
      <div
        ref={ref}
        className="fade-up bg-white border border-soft-gray rounded-xl p-6 shadow-card flex-1"
      >
        <span
          className="text-gold font-display font-bold text-xl block mb-1"
          style={{ fontFamily: "'Montserrat', sans-serif" }}
        >
          {step.num}
        </span>
        <h3
          className="text-navy font-display font-semibold text-lg mb-2"
          style={{ fontFamily: "'Montserrat', sans-serif" }}
        >
          Step {index + 1} – {step.title}
        </h3>
        <p
          className="text-charcoal/75 text-sm font-body leading-relaxed"
          style={{ fontFamily: "'Inter', sans-serif" }}
        >
          {step.desc}
        </p>
      </div>
    </div>
  );
}

// ---- Benefits ----

function BenefitsSection() {
  const ref = useFadeUp<HTMLDivElement>();
  const benefits = [
    {
      title: "More Speaking Invitations",
      desc: "Consistent outreach means more opportunities to fill your calendar with speaking slots.",
    },
    {
      title: "Increased Visibility",
      desc: "Get in front of new audiences who haven't encountered your work before.",
    },
    {
      title: "Access to New Audiences",
      desc: "Each event exposes you to a targeted, engaged group that aligns with your niche.",
    },
    {
      title: "Authority Positioning",
      desc: "Being on stage reinforces your expert status better than almost any other medium.",
    },
    {
      title: "More Leads and Partnerships",
      desc: "Live audiences convert at higher rates and open doors to unexpected collaborations.",
    },
  ];

  return (
    <section
      className="py-16 lg:py-24 bg-white"
      data-ocid="speaking.benefits.section"
    >
      <div className="section-container max-w-5xl mx-auto">
        <div ref={ref} className="fade-up text-center mb-12">
          <span className="inline-block text-gold font-body text-sm font-semibold uppercase tracking-widest mb-4 border border-gold/40 px-4 py-1.5 rounded-full">
            Why Work With Us
          </span>
          <h2
            className="text-navy text-3xl lg:text-4xl font-bold font-display mb-4"
            style={{ fontFamily: "'Montserrat', sans-serif" }}
          >
            Benefits of Working With Us
          </h2>
          <p
            className="text-charcoal/70 font-body max-w-2xl mx-auto leading-relaxed"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            Instead of spending hours searching for speaking opportunities, you
            get a dedicated team helping you expand your speaking presence.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {benefits.map((b, i) => (
            <BenefitCard key={b.title} benefit={b} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function BenefitCard({
  benefit,
  index,
}: {
  benefit: { title: string; desc: string };
  index: number;
}) {
  const ref = useFadeUp<HTMLDivElement>(0.1 + index * 0.05);
  return (
    <div
      ref={ref}
      className="fade-up bg-off-white border border-soft-gray rounded-xl p-6 hover:shadow-card transition-shadow duration-200"
    >
      <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center mb-4">
        <Check size={18} className="text-gold" />
      </div>
      <h3
        className="text-navy font-display font-semibold mb-2 text-base"
        style={{ fontFamily: "'Montserrat', sans-serif" }}
      >
        {benefit.title}
      </h3>
      <p
        className="text-charcoal/70 text-sm font-body leading-relaxed"
        style={{ fontFamily: "'Inter', sans-serif" }}
      >
        {benefit.desc}
      </p>
    </div>
  );
}

// ---- Combine With Podcast Guesting ----

function CombineSection() {
  const ref = useFadeUp<HTMLDivElement>();
  return (
    <section
      className="py-16 lg:py-24 bg-off-white"
      data-ocid="speaking.combine.section"
    >
      <div className="section-container max-w-3xl mx-auto">
        <div ref={ref} className="fade-up text-center">
          <span className="inline-block text-gold font-body text-sm font-semibold uppercase tracking-widest mb-4 border border-gold/40 px-4 py-1.5 rounded-full">
            Amplify Your Reach
          </span>
          <h2
            className="text-navy text-3xl lg:text-4xl font-bold font-display mb-5"
            style={{ fontFamily: "'Montserrat', sans-serif" }}
          >
            Combine With Podcast Guesting
          </h2>
          <p
            className="text-charcoal/80 font-body mb-8 leading-relaxed"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            Many of our clients combine speaking engagements with podcast
            interviews. This combination helps you:
          </p>

          <ul className="space-y-4 mb-8 text-left inline-block">
            {[
              "Reach both live and digital audiences",
              "Build authority across multiple channels",
              "Increase visibility faster",
            ].map((item) => (
              <li key={item} className="flex items-start gap-3">
                <GoldCheck />
                <span
                  className="text-charcoal/80 font-body"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                >
                  {item}
                </span>
              </li>
            ))}
          </ul>

          <p
            className="text-charcoal/65 font-body text-sm mb-8"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            You can ask about combining both services during your strategy call.
          </p>

          <Link
            to="/services"
            className="inline-flex items-center gap-2 border-2 border-gold text-gold font-body font-semibold text-sm px-7 py-3.5 rounded-lg hover:bg-gold hover:text-white transition-colors duration-200"
            data-ocid="speaking.combine.secondary_button"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            Explore Podcast Booking
          </Link>
        </div>
      </div>
    </section>
  );
}

// ---- Investment ----

function InvestmentSection() {
  const ref = useFadeUp<HTMLDivElement>();
  return (
    <section className="py-16 lg:py-24 bg-white">
      <div className="section-container max-w-2xl mx-auto text-center">
        <div ref={ref} className="fade-up">
          <span className="inline-block text-gold font-body text-sm font-semibold uppercase tracking-widest mb-4 border border-gold/40 px-4 py-1.5 rounded-full">
            Pricing
          </span>
          <h2
            className="text-navy text-3xl lg:text-4xl font-bold font-display mb-8"
            style={{ fontFamily: "'Montserrat', sans-serif" }}
          >
            Investment
          </h2>

          <div className="bg-off-white border-2 border-gold/40 rounded-xl p-10 shadow-card">
            <p
              className="text-gold font-display font-bold text-lg mb-4"
              style={{ fontFamily: "'Montserrat', sans-serif" }}
            >
              Monthly Retainer · Starting at $X/month
            </p>
            <p
              className="text-charcoal/80 font-body leading-relaxed mb-4"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              Pricing depends on the number of speaking opportunities targeted
              and outreach scope. Investment begins at $X/month.
            </p>
            <p
              className="text-charcoal/65 font-body text-sm mb-8"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              Book a strategy call to discuss your specific goals and receive a
              custom proposal.
            </p>
            <Link
              to="/book"
              className="btn-primary"
              data-ocid="speaking.investment.book_button"
            >
              Book a Strategy Call
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

// ---- CTA Band ----

function CTASection() {
  const ref = useFadeUp<HTMLDivElement>(0.1);
  return (
    <section className="py-20 navy-gradient">
      <div className="section-container text-center max-w-2xl mx-auto">
        <div ref={ref} className="fade-up">
          <h2
            className="text-white text-3xl lg:text-4xl font-bold font-display mb-4"
            style={{ fontFamily: "'Montserrat', sans-serif" }}
          >
            Ready to Start Getting Invited to Speak?
          </h2>
          <p
            className="text-white/70 font-body text-lg mb-8"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            Let's find speaking opportunities that match your expertise and
            audience.
          </p>
          <Link
            to="/book"
            className="btn-primary text-base px-8 py-4"
            data-ocid="speaking.cta.primary_button"
          >
            Book a Strategy Call
          </Link>
        </div>
      </div>
    </section>
  );
}

// ---- FAQ ----

const faqs = [
  {
    q: "Do you guarantee speaking engagements?",
    a: "We guarantee consistent outreach and speaker application submissions. Final decisions depend on event organizers.",
  },
  {
    q: "Do you only find paid speaking opportunities?",
    a: "We research both paid and unpaid opportunities depending on your goals and niche.",
  },
  {
    q: "What types of events do you target?",
    a: "Conferences, workshops, summits, corporate events, book clubs, community events, and industry panels.",
  },
  {
    q: "Can this service be combined with podcast booking?",
    a: "Yes. Many clients use both services to increase visibility faster.",
  },
];

function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const ref = useFadeUp<HTMLDivElement>();

  return (
    <section className="py-16 bg-off-white">
      <div className="section-container max-w-3xl mx-auto">
        <div ref={ref} className="fade-up text-center mb-10">
          <span className="inline-block text-gold font-body text-sm font-semibold uppercase tracking-widest mb-4 border border-gold/40 px-4 py-1.5 rounded-full">
            FAQs
          </span>
          <h2
            className="text-navy text-3xl lg:text-4xl font-bold font-display"
            style={{ fontFamily: "'Montserrat', sans-serif" }}
          >
            Frequently Asked Questions
          </h2>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <div
              key={faq.q}
              className="bg-white border border-soft-gray rounded-xl overflow-hidden"
              data-ocid={`speaking.faq.item.${i + 1}`}
            >
              <button
                type="button"
                className="w-full px-6 py-5 flex items-center justify-between text-left"
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                aria-expanded={openIndex === i}
              >
                <span
                  className="font-display font-semibold text-navy text-sm pr-4"
                  style={{ fontFamily: "'Montserrat', sans-serif" }}
                >
                  {faq.q}
                </span>
                <ChevronDown
                  size={18}
                  className={`text-gold shrink-0 transition-transform duration-200 ${
                    openIndex === i ? "rotate-180" : ""
                  }`}
                />
              </button>
              {openIndex === i && (
                <div className="px-6 pb-5">
                  <p
                    className="text-charcoal/75 text-sm font-body leading-relaxed"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                  >
                    {faq.a}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="text-center mt-8">
          <Link
            to="/faq"
            className="text-gold font-semibold font-body text-sm hover:underline"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            View all FAQs →
          </Link>
        </div>
      </div>
    </section>
  );
}

// ---- Page ----

export default function SpeakingEngagementBookingPage() {
  return (
    <>
      <PageMeta
        title="Speaking Engagement Booking Service | Find Conferences, Events & Workshops"
        description="We research and secure speaking opportunities for you — conferences, business events, workshops, panels, and book clubs. Expand your audience and grow your authority."
      />

      <HeroSection />
      <WhyMatterSection />
      <WhatWeDoSection />
      <OpportunityTypesSection />
      <WhoItsForSection />
      <ProcessSection />
      <BenefitsSection />
      <CombineSection />
      <InvestmentSection />
      <CTASection />
      <FAQSection />
    </>
  );
}
