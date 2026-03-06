import { Link, useLocation } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

const navLinks = [
  { label: "Home", to: "/" },
  { label: "Services", to: "/services" },
  { label: "Speaking", to: "/speaking-engagement-booking" },
  { label: "Process", to: "/process" },
  { label: "Results", to: "/results" },
  { label: "Compare", to: "/podcast-booking-agency-vs-ai-platforms" },
  { label: "About", to: "/about" },
  { label: "Blog", to: "/blog" },
  { label: "FAQ", to: "/faq" },
];

function NavLinkItem({
  link,
  index,
  onClick,
  mobile,
}: {
  link: { label: string; to: string };
  index: number;
  onClick?: () => void;
  mobile?: boolean;
}) {
  const location = useLocation();
  const isActive =
    link.to === "/"
      ? location.pathname === "/"
      : location.pathname.startsWith(link.to);

  if (mobile) {
    return (
      <Link
        to={link.to}
        data-ocid={`header.nav_link.${index + 1}`}
        className={`block px-3 py-3 rounded-md font-body text-sm font-medium transition-colors ${
          isActive
            ? "text-gold bg-off-white"
            : "text-charcoal hover:text-navy hover:bg-off-white"
        }`}
        onClick={onClick}
      >
        {link.label}
      </Link>
    );
  }

  return (
    <Link
      to={link.to}
      data-ocid={`header.nav_link.${index + 1}`}
      className={`font-body text-sm font-medium transition-colors ${
        isActive ? "text-gold" : "text-charcoal hover:text-navy"
      }`}
      style={{ fontFamily: "'Inter', sans-serif" }}
    >
      {link.label}
    </Link>
  );
}

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 1024) setMenuOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 bg-white transition-shadow duration-200 ${
        scrolled ? "shadow-md" : "shadow-none"
      }`}
    >
      <div className="section-container">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link
            to="/"
            className="font-display font-bold text-navy text-lg leading-tight shrink-0"
            style={{ fontFamily: "'Montserrat', sans-serif" }}
          >
            <span className="text-xl">Podcast</span>
            <br className="hidden sm:block" />
            <span className="text-xl">Guest Agent</span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-6 xl:gap-8">
            {navLinks.map((link, i) => (
              <NavLinkItem key={link.to} link={link} index={i} />
            ))}
          </nav>

          {/* Desktop CTA */}
          <Link
            to="/book"
            className="btn-primary hidden lg:inline-flex text-sm px-5 py-3"
            data-ocid="header.book_button"
          >
            Book a Strategy Call
          </Link>

          {/* Mobile hamburger */}
          <button
            type="button"
            className="lg:hidden p-2 text-charcoal hover:text-navy transition-colors"
            onClick={() => setMenuOpen((o) => !o)}
            aria-label="Toggle mobile menu"
            data-ocid="header.mobile_toggle"
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="lg:hidden bg-white border-t border-soft-gray shadow-lg">
          <div className="section-container py-4 flex flex-col gap-1">
            {navLinks.map((link, i) => (
              <NavLinkItem
                key={link.to}
                link={link}
                index={i}
                mobile
                onClick={() => setMenuOpen(false)}
              />
            ))}
            <Link
              to="/book"
              className="btn-primary mt-3 text-center text-sm"
              data-ocid="header.book_button"
              onClick={() => setMenuOpen(false)}
            >
              Book a Strategy Call
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
