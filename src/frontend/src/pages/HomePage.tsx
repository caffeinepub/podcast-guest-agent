import { Skeleton } from "@/components/ui/skeleton";
import { Link } from "@tanstack/react-router";
import { Check, ChevronRight, Quote } from "lucide-react";
import { BarChart, Calendar, Mic, PenTool, Send, Target } from "lucide-react";
import PageMeta from "../components/PageMeta";
import StatCard from "../components/StatCard";
import { SEED_TESTIMONIALS } from "../data/seedData";
import { useFeaturedTestimonials } from "../hooks/useQueries";
import { useFadeUp } from "../hooks/useScrollAnimation";

function getInitials(name: string): string {
  const parts = name.split(" ");
  if (parts.length >= 2) {
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  }
  return name.slice(0, 2).toUpperCase();
}

function GoldCheck() {
  return (
    <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-gold/10 shrink-0 mt-0.5">
      <Check size={12} className="text-gold" strokeWidth={3} />
    </span>
  );
}

function HeroSection() {
  const textRef = useFadeUp<HTMLDivElement>(0.1);
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* BG image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('/assets/generated/hero-podcast-studio.dim_1920x1080.jpg')",
        }}
      />
      {/* Navy overlay */}
      <div
        className="absolute inset-0"
        style={{ backgroundColor: "oklch(0.215 0.062 243 / 0.87)" }}
      />
      {/* Content */}
      <div className="relative z-10 section-container pt-28 pb-20 text-center lg:text-left max-w-4xl mx-auto">
        <div ref={textRef} className="fade-up">
          <span className="inline-block text-gold/90 font-body text-sm font-semibold uppercase tracking-widest mb-4 border border-gold/30 px-4 py-1.5 rounded-full">
            Human-Led Podcast Booking Agency
          </span>
          <h1
            className="text-white text-4xl sm:text-5xl lg:text-6xl font-bold mt-4 mb-6 leading-tight font-display"
            style={{ fontFamily: "'Montserrat', sans-serif" }}
          >
            Get Booked on the Right Podcasts{" "}
            <span className="text-gold">— Not Just Any Podcast</span>
          </h1>
          <p
            className="text-white/80 text-lg lg:text-xl max-w-2xl mb-8 font-body leading-relaxed mx-auto lg:mx-0"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            Human-led research and personalized outreach that positions you on
            podcasts aligned with your authority, audience, and business goals.
          </p>
          {/* Bullets */}
          <ul className="flex flex-col sm:flex-row sm:flex-wrap gap-3 mb-10 justify-center lg:justify-start">
            {[
              "Targeted podcast research (manual)",
              "Personalized pitches (not templates)",
              "Follow-ups + scheduling handled",
            ].map((item) => (
              <li
                key={item}
                className="flex items-center gap-2 text-white/90 text-sm font-body"
              >
                <GoldCheck />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
            <Link
              to="/book"
              className="btn-primary text-base"
              data-ocid="home.hero.primary_button"
            >
              Book a Strategy Call
            </Link>
            <Link
              to="/process"
              className="btn-secondary text-base"
              data-ocid="home.hero.secondary_button"
            >
              See How It Works
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

function StatsBar() {
  return (
    <section
      className="bg-white border-b border-soft-gray"
      data-ocid="home.stats.section"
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
  );
}

function ProblemSection() {
  const ref = useFadeUp<HTMLDivElement>();
  return (
    <section
      className="py-20 lg:py-28 bg-off-white"
      data-ocid="home.problem.section"
    >
      <div className="section-container max-w-3xl mx-auto">
        <div ref={ref} className="fade-up">
          <h2
            className="text-navy text-3xl lg:text-4xl font-bold mb-8 font-display heading-accent"
            style={{ fontFamily: "'Montserrat', sans-serif" }}
          >
            Stop Wasting Time Chasing Random Matches.
          </h2>
          <p
            className="text-charcoal/80 text-lg mb-8 font-body"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            AI matching platforms promise results but deliver frustration.
            Here's what most experts actually experience:
          </p>
          <ul className="space-y-4 mb-10">
            {[
              "Competing with hundreds of other profiles for the same shows",
              "Random niche matches you can't control or filter",
              "Low-quality shows with tiny audiences that don't move your business",
              "Hours of manual follow-up with no response from hosts",
            ].map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 text-charcoal font-body"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-gold mt-2.5 shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <p
            className="italic text-charcoal/70 text-lg border-l-4 border-gold pl-5 py-1 font-body"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            If you want authority, you need positioning — not matches.
          </p>
        </div>
      </div>
    </section>
  );
}

function SolutionSection() {
  const ref = useFadeUp<HTMLDivElement>();
  const imgRef = useFadeUp<HTMLDivElement>(0.2);
  return (
    <section
      className="py-20 lg:py-28 bg-white"
      data-ocid="home.solution.section"
    >
      <div className="section-container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div ref={ref} className="fade-up order-2 lg:order-1">
            <h2
              className="text-navy text-3xl lg:text-4xl font-bold mb-6 font-display heading-accent"
              style={{ fontFamily: "'Montserrat', sans-serif" }}
            >
              We Don't Match Profiles. We Position Experts.
            </h2>
            <p
              className="text-charcoal/80 mb-8 font-body leading-relaxed"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              Our team manually researches podcasts in your exact niche, crafts
              personalized pitches tailored to each host, and manages every step
              of the outreach process — from first contact to confirmed booking.
            </p>
            <ul className="space-y-4">
              {[
                "No spam — all outreach is researched and personalized",
                "No host fees — podcast hosts never pay us",
                "Tailored outreach — your story, your audience, your goals",
              ].map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-charcoal font-body"
                >
                  <GoldCheck />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <Link to="/services" className="btn-primary inline-flex mt-8">
              Explore Our Services
            </Link>
          </div>
          <div ref={imgRef} className="fade-up order-1 lg:order-2">
            <img
              src="/assets/generated/solution-desk-workspace.dim_1200x800.jpg"
              alt="Our team at work crafting personalized podcast pitches"
              className="w-full rounded-xl shadow-xl object-cover"
              style={{ maxHeight: 420 }}
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

const frameworkSteps = [
  {
    num: "01",
    icon: Target,
    title: "Positioning Analysis",
    desc: "Identify your unique angle, authority areas, and target audience to build a strategic placement blueprint.",
  },
  {
    num: "02",
    icon: Mic,
    title: "Podcast Research",
    desc: "Manual identification of shows whose audience, size, and niche align with your authority and business goals.",
  },
  {
    num: "03",
    icon: PenTool,
    title: "Pitch Crafting",
    desc: "Custom pitches tailored to each host's style, audience, and content format — never copy-paste templates.",
  },
  {
    num: "04",
    icon: Send,
    title: "Outreach & Follow-up",
    desc: "Proactive outreach with professional multi-touch follow-up sequences that respect hosts' time.",
  },
  {
    num: "05",
    icon: Calendar,
    title: "Interview Coordination",
    desc: "Full scheduling, logistics management, and pre-interview briefing so you show up ready.",
  },
  {
    num: "06",
    icon: BarChart,
    title: "Reporting & Optimization",
    desc: "Monthly reports, booking analytics, and strategy refinement to continuously improve results.",
  },
];

function FrameworkSection() {
  const ref = useFadeUp<HTMLDivElement>(0.1);
  return (
    <section
      className="py-20 lg:py-28 navy-gradient relative overflow-hidden"
      data-ocid="home.framework.section"
    >
      {/* Subtle texture */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage:
            "radial-gradient(circle at 30% 20%, oklch(0.71 0.145 76) 0%, transparent 50%), radial-gradient(circle at 70% 80%, oklch(1 0 0) 0%, transparent 50%)",
        }}
      />
      <div className="relative z-10 section-container">
        <div ref={ref} className="fade-up text-center mb-14">
          <h2
            className="text-white text-3xl lg:text-4xl font-bold font-display mb-4"
            style={{ fontFamily: "'Montserrat', sans-serif" }}
          >
            The Strategic Authority{" "}
            <span className="text-gold">Placement System</span>
          </h2>
          <p className="text-white/70 max-w-xl mx-auto font-body">
            Our 6-step framework ensures every booking is strategic, targeted,
            and aligned with your business goals.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {frameworkSteps.map((step, i) => {
            const Icon = step.icon;
            return (
              <div
                key={step.num}
                className="bg-white/5 border border-white/10 rounded-xl p-6 hover:bg-white/10 transition-colors"
                style={{ transitionDelay: `${i * 60}ms` }}
              >
                <div className="flex items-start gap-4">
                  <span
                    className="text-gold font-display font-bold text-3xl leading-none shrink-0"
                    style={{ fontFamily: "'Montserrat', sans-serif" }}
                  >
                    {step.num}
                  </span>
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <Icon size={16} className="text-gold" />
                      <h3
                        className="text-white font-display font-semibold text-base"
                        style={{ fontFamily: "'Montserrat', sans-serif" }}
                      >
                        {step.title}
                      </h3>
                    </div>
                    <p className="text-white/60 text-sm font-body leading-relaxed">
                      {step.desc}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        <div className="text-center mt-12">
          <Link
            to="/process"
            className="btn-outline-white"
            data-ocid="home.framework.process_link"
          >
            See Full Process
            <ChevronRight size={16} className="ml-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}

const services = [
  {
    title: "Podcast Booking for Experts",
    desc: "We research, pitch, and book you on podcasts aligned with your authority and target audience.",
    bullets: [
      "Manual podcast research & vetting",
      "Personalized host pitches",
      "Full scheduling & logistics",
    ],
  },
  {
    title: "Expert Guest Sourcing for Hosts",
    desc: "We find and vet credible expert guests that match your podcast's audience and content direction.",
    bullets: [
      "Credibility & authority screening",
      "Audience alignment matching",
      "Pre-interview coordination",
    ],
  },
  {
    title: "Outreach + Follow-up Management",
    desc: "Multi-touch outreach sequences with professional follow-up that gets responses without spam.",
    bullets: [
      "Multi-touch outreach sequences",
      "Response handling & negotiation",
      "Booking confirmation & prep",
    ],
  },
];

function ServicesPreview() {
  const ref = useFadeUp<HTMLDivElement>(0.1);
  return (
    <section className="py-20 lg:py-28 bg-off-white">
      <div className="section-container">
        <div ref={ref} className="fade-up text-center mb-12">
          <h2
            className="text-navy text-3xl lg:text-4xl font-bold font-display mb-3"
            style={{ fontFamily: "'Montserrat', sans-serif" }}
          >
            What We Do
          </h2>
          <p className="text-charcoal/70 font-body max-w-xl mx-auto">
            Three focused services designed to get you on the right podcasts
            without the guesswork.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {services.map((svc, i) => (
            <div
              key={svc.title}
              className="bg-white rounded-xl shadow-card card-lift p-7 border-t-4 border-gold"
              data-ocid={`home.services.card.${i + 1}`}
            >
              <h3
                className="text-navy font-display font-semibold text-lg mb-3"
                style={{ fontFamily: "'Montserrat', sans-serif" }}
              >
                {svc.title}
              </h3>
              <p className="text-charcoal/70 text-sm font-body mb-5 leading-relaxed">
                {svc.desc}
              </p>
              <ul className="space-y-2.5 mb-6">
                {svc.bullets.map((b) => (
                  <li
                    key={b}
                    className="flex items-start gap-2 text-sm text-charcoal/80 font-body"
                  >
                    <GoldCheck />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
              <Link
                to="/services"
                className="text-gold font-semibold text-sm inline-flex items-center gap-1 hover:gap-2 transition-all font-body"
                data-ocid={`home.services.learn_more.${i + 1}`}
              >
                Learn More <ChevronRight size={14} />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function TestimonialsPreview() {
  const { data: testimonials, isLoading } = useFeaturedTestimonials();
  const ref = useFadeUp<HTMLDivElement>(0.1);

  const featuredTestimonials =
    testimonials && testimonials.length > 0
      ? testimonials.slice(0, 3)
      : SEED_TESTIMONIALS.filter((t) => t.featured).slice(0, 3);

  return (
    <section
      className="py-20 lg:py-28 bg-white"
      data-ocid="home.testimonials.section"
    >
      <div className="section-container">
        <div ref={ref} className="fade-up text-center mb-12">
          <h2
            className="text-navy text-3xl lg:text-4xl font-bold font-display mb-3"
            style={{ fontFamily: "'Montserrat', sans-serif" }}
          >
            What Our Clients Say
          </h2>
          <p className="text-charcoal/70 font-body max-w-xl mx-auto">
            Real results from real experts who trusted us with their podcast
            guesting strategy.
          </p>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[1, 2, 3].map((n) => (
              <Skeleton key={n} className="h-56 rounded-xl" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredTestimonials.map((t, i) => (
              <div
                key={t.name}
                className="bg-off-white rounded-xl p-7 card-lift border border-soft-gray relative"
                data-ocid={`home.testimonials.card.${i + 1}`}
              >
                {/* Avatar */}
                <div className="absolute top-5 right-5 w-10 h-10 rounded-full bg-navy flex items-center justify-center shrink-0">
                  <span className="text-white text-xs font-bold font-display">
                    {getInitials(t.name)}
                  </span>
                </div>

                {/* Star rating */}
                {t.rating > 0n && (
                  <div className="flex gap-0.5 text-gold text-base mb-3">
                    {"★".repeat(Number(t.rating))}
                  </div>
                )}

                <Quote size={28} className="text-gold mb-3 opacity-60" />
                <p
                  className="text-charcoal/85 italic text-sm leading-relaxed mb-5 font-body"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                >
                  "{t.quote}"
                </p>
                <div className="pt-4 border-t border-soft-gray">
                  <p
                    className="font-display font-semibold text-navy text-sm"
                    style={{ fontFamily: "'Montserrat', sans-serif" }}
                  >
                    {t.name}
                  </p>
                  <p className="text-charcoal/60 text-xs font-body mt-0.5">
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

        <div className="text-center mt-10">
          <Link
            to="/results"
            className="btn-secondary"
            data-ocid="home.testimonials.results_button"
          >
            See All Results
          </Link>
        </div>
      </div>
    </section>
  );
}

function CTABand() {
  return (
    <section className="py-20 navy-gradient">
      <div className="section-container text-center">
        <h2
          className="text-white text-3xl lg:text-4xl font-bold font-display mb-5"
          style={{ fontFamily: "'Montserrat', sans-serif" }}
        >
          Ready to Get Booked Strategically?
        </h2>
        <p className="text-white/70 mb-8 font-body max-w-lg mx-auto">
          Join 100+ experts who chose positioning over random matches.
        </p>
        <Link
          to="/book"
          className="btn-primary text-base"
          data-ocid="home.cta.primary_button"
        >
          Book a Strategy Call
        </Link>
        <p className="text-white/50 text-xs mt-5 font-body">
          No paid placement. No spam. Human-led outreach only.
        </p>
      </div>
    </section>
  );
}

export default function HomePage() {
  return (
    <>
      <PageMeta
        title="Podcast Booking Agency – Get Booked on the Right Shows | Podcast Guest Agent"
        description="Human-led podcast outreach and booking for experts. We research, pitch, follow up, and coordinate interviews so you get positioned on podcasts that match your audience."
      />
      <HeroSection />
      <StatsBar />
      <ProblemSection />
      <SolutionSection />
      <FrameworkSection />
      <ServicesPreview />
      <TestimonialsPreview />
      <CTABand />
    </>
  );
}
