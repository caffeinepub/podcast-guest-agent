import { Link } from "@tanstack/react-router";
import { Globe, Mail, Mic } from "lucide-react";

export default function Footer() {
  const year = new Date().getFullYear();
  const hostname =
    typeof window !== "undefined" ? window.location.hostname : "";
  const caffeineUrl = `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(hostname)}`;

  return (
    <footer className="navy-gradient text-white">
      <div className="section-container py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          {/* Brand column */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <Mic className="w-5 h-5 text-gold" />
              <span
                className="font-display font-bold text-lg text-white"
                style={{ fontFamily: "'Montserrat', sans-serif" }}
              >
                Podcast Guest Agent
              </span>
            </div>
            <p className="text-white/70 text-sm leading-relaxed italic">
              "AI matches profiles. We position experts."
            </p>
            <p className="text-white/50 text-xs mt-4 leading-relaxed">
              Human-led podcast outreach and booking for coaches, consultants,
              authors, and B2B founders.
            </p>
          </div>

          {/* Services */}
          <div>
            <h4
              className="font-display font-semibold text-white mb-4 text-sm uppercase tracking-wider"
              style={{ fontFamily: "'Montserrat', sans-serif" }}
            >
              Services
            </h4>
            <ul className="space-y-2.5">
              {[
                { label: "Podcast Booking for Experts", to: "/services" },
                { label: "Guest Sourcing for Hosts", to: "/services" },
                { label: "Outreach Management", to: "/services" },
                { label: "Our Process", to: "/process" },
                { label: "Results & Case Studies", to: "/results" },
              ].map((item) => (
                <li key={item.label}>
                  <Link
                    to={item.to}
                    className="text-white/65 text-sm hover:text-gold transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4
              className="font-display font-semibold text-white mb-4 text-sm uppercase tracking-wider"
              style={{ fontFamily: "'Montserrat', sans-serif" }}
            >
              Company
            </h4>
            <ul className="space-y-2.5">
              {[
                { label: "About Us", to: "/about" },
                {
                  label: "Compare vs AI",
                  to: "/podcast-booking-agency-vs-ai-platforms",
                },
                { label: "FAQ", to: "/faq" },
                { label: "Book a Strategy Call", to: "/book" },
              ].map((item) => (
                <li key={item.label}>
                  <Link
                    to={item.to}
                    className="text-white/65 text-sm hover:text-gold transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4
              className="font-display font-semibold text-white mb-4 text-sm uppercase tracking-wider"
              style={{ fontFamily: "'Montserrat', sans-serif" }}
            >
              Resources & Contact
            </h4>
            <ul className="space-y-2.5 mb-5">
              {[
                { label: "Blog", to: "/blog" },
                { label: "Book a Call", to: "/book" },
              ].map((item) => (
                <li key={item.label}>
                  <Link
                    to={item.to}
                    className="text-white/65 text-sm hover:text-gold transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="flex flex-col gap-2 text-white/65 text-sm">
              <div className="flex items-center gap-2">
                <Mail size={14} className="text-gold shrink-0" />
                <span>hello@podcastguestagent.com</span>
              </div>
              <div className="flex items-center gap-2">
                <Globe size={14} className="text-gold shrink-0" />
                <span>podcastguestagent.com</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10 mt-12 pt-6 flex flex-col md:flex-row items-center justify-between gap-3 text-white/50 text-xs">
          <p>© {year} Podcast Guest Agent. All rights reserved.</p>
          <p className="text-center">
            No paid placement. No spam. Human-led outreach only.
          </p>
          <p>
            Built with ❤️ using{" "}
            <a
              href={caffeineUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-gold transition-colors"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
