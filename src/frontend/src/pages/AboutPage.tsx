import { Link } from "@tanstack/react-router";
import { Check, Users } from "lucide-react";
import PageMeta from "../components/PageMeta";
import StatCard from "../components/StatCard";
import { useFadeUp } from "../hooks/useScrollAnimation";

const values = [
  {
    icon: "🚫",
    title: "No Spam",
    desc: "All outreach is individually researched and personalized. We never send mass emails or copy-paste templates. Every host receives a pitch that shows genuine familiarity with their show.",
  },
  {
    icon: "🤝",
    title: "No Paid Placement",
    desc: "Podcast hosts never pay us — and we never pay them. Every interview is earned through strategic, merit-based outreach and genuine alignment between guest and show.",
  },
  {
    icon: "🎯",
    title: "Alignment First",
    desc: "We believe in right audience, right show, right message. A booking on the wrong show wastes everyone's time. We turn down placements that don't genuinely serve our clients.",
  },
  {
    icon: "📊",
    title: "Full Transparency",
    desc: "You see exactly what we do each month. Every show pitched, every pitch sent, every response received. Monthly reports keep you informed and in control of your strategy.",
  },
];

export default function AboutPage() {
  const heroRef = useFadeUp<HTMLDivElement>(0.1);
  const storyRef = useFadeUp<HTMLDivElement>();
  const valuesRef = useFadeUp<HTMLDivElement>(0.1);

  return (
    <>
      <PageMeta
        title="About Podcast Guest Agent | Human-Led Podcast Booking"
        description="We believe every expert deserves to be heard on the right podcasts — not just any podcast. Learn about our mission, values, and human-led approach."
      />

      {/* Hero */}
      <section className="pt-32 pb-16 bg-white border-b border-soft-gray">
        <div className="section-container max-w-3xl mx-auto text-center">
          <div ref={heroRef} className="fade-up">
            <span className="inline-block text-gold font-body text-sm font-semibold uppercase tracking-widest mb-4 border border-gold/40 px-4 py-1.5 rounded-full">
              About Us
            </span>
            <h1
              className="text-navy text-4xl lg:text-5xl font-bold font-display mb-5"
              style={{ fontFamily: "'Montserrat', sans-serif" }}
            >
              About Podcast Guest Agent
            </h1>
            <p
              className="text-charcoal/70 text-xl font-body italic leading-relaxed"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              "We believe every expert deserves to be heard on the right
              podcasts — not just any podcast."
            </p>
          </div>
        </div>
      </section>

      {/* Credibility Band */}
      <section className="navy-gradient">
        <div className="section-container">
          <div className="grid grid-cols-2 lg:grid-cols-4 divide-x divide-white/10">
            <StatCard value={1000} suffix="+" label="Interviews Booked" />
            <StatCard value={100} suffix="+" label="Experts Served" />
            <StatCard value={30000} suffix="+" label="Podcast Network" />
            <StatCard value={5} suffix="+" label="Years of Experience" />
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20 bg-white">
        <div className="section-container max-w-3xl mx-auto">
          <div ref={storyRef} className="fade-up">
            <h2
              className="text-navy text-2xl lg:text-3xl font-bold font-display mb-6 heading-accent"
              style={{ fontFamily: "'Montserrat', sans-serif" }}
            >
              Our Story
            </h2>
            <div className="space-y-4 text-charcoal/80 font-body leading-relaxed">
              <p>
                Podcast Guest Agent was founded on a simple observation: the
                experts who most deserved to be on podcasts were the ones
                struggling most to get booked. Not because they lacked
                credibility — but because they were using the wrong tools.
              </p>
              <p>
                AI matching platforms democratized podcast guesting, but they
                also commoditized it. Everyone has a profile. Everyone gets
                matched to the same shows. Hosts are overwhelmed with generic
                pitches from strangers who've never listened to their show.
              </p>
              <p>
                We built this agency to do the opposite. Manual research.
                Personal pitches. Strategic positioning. The kind of outreach
                that used to happen when publicists worked relationships one at
                a time — but scaled and systematized for the modern expert
                economy.
              </p>
              <p>
                Our clients aren't looking for exposure. They're building
                authority, generating leads, and creating leverage through the
                right conversations on the right platforms. That takes human
                judgment — not an algorithm.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-off-white">
        <div className="section-container">
          <div ref={valuesRef} className="fade-up">
            <h2
              className="text-navy text-2xl lg:text-3xl font-bold font-display mb-10 text-center"
              style={{ fontFamily: "'Montserrat', sans-serif" }}
            >
              Our Values
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
              {values.map((val) => (
                <div
                  key={val.title}
                  className="bg-white rounded-xl border border-soft-gray p-7 card-lift"
                >
                  <div className="text-2xl mb-3">{val.icon}</div>
                  <h3
                    className="text-navy font-display font-semibold text-lg mb-2"
                    style={{ fontFamily: "'Montserrat', sans-serif" }}
                  >
                    {val.title}
                  </h3>
                  <p className="text-charcoal/75 text-sm font-body leading-relaxed">
                    {val.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team section */}
      <section className="py-20 bg-white">
        <div className="section-container max-w-3xl mx-auto">
          <h2
            className="text-navy text-2xl lg:text-3xl font-bold font-display mb-8 text-center"
            style={{ fontFamily: "'Montserrat', sans-serif" }}
          >
            Our Team
          </h2>
          <div className="bg-off-white border border-soft-gray rounded-xl p-8 text-center">
            <div className="w-16 h-16 rounded-full bg-navy/10 flex items-center justify-center mx-auto mb-4">
              <Users size={28} className="text-navy/50" />
            </div>
            <p className="text-charcoal/80 font-body leading-relaxed max-w-xl mx-auto mb-4">
              Our team of podcast outreach specialists brings together expertise
              in PR, content strategy, and relationship-based marketing. Each
              team member is a passionate listener and advocate for the power of
              podcast guesting as a business growth tool.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-8">
              {[
                { role: "Outreach Specialists", count: "5+" },
                { role: "Podcast Researchers", count: "3+" },
                { role: "Account Managers", count: "2+" },
              ].map((item) => (
                <div
                  key={item.role}
                  className="bg-white border border-soft-gray rounded-lg p-4"
                >
                  <p
                    className="text-gold font-display font-bold text-2xl"
                    style={{ fontFamily: "'Montserrat', sans-serif" }}
                  >
                    {item.count}
                  </p>
                  <p className="text-charcoal/60 text-sm font-body mt-1">
                    {item.role}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* No Paid Placement */}
      <section className="py-12 bg-navy">
        <div className="section-container max-w-2xl mx-auto text-center">
          <p
            className="text-white/90 text-lg font-body italic leading-relaxed"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            "We do not charge podcast hosts. Hosts never pay to book our
            clients. We secure interviews through strategic outreach and
            relationship-based pitching."
          </p>
          <div className="flex justify-center gap-6 mt-5 text-white/50 text-sm font-body">
            {["No paid placement", "No spam", "Human-led outreach"].map(
              (item) => (
                <div key={item} className="flex items-center gap-1.5">
                  <Check size={12} className="text-gold" />
                  <span>{item}</span>
                </div>
              ),
            )}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-white">
        <div className="section-container text-center">
          <h2
            className="text-navy text-2xl lg:text-3xl font-bold font-display mb-4"
            style={{ fontFamily: "'Montserrat', sans-serif" }}
          >
            Let's Work Together
          </h2>
          <p className="text-charcoal/70 font-body mb-6 max-w-md mx-auto">
            Book a free strategy call and let's talk about your positioning,
            your goals, and whether we're the right fit for each other.
          </p>
          <Link
            to="/book"
            className="btn-primary"
            data-ocid="about.cta.primary_button"
          >
            Book a Strategy Call
          </Link>
        </div>
      </section>
    </>
  );
}
