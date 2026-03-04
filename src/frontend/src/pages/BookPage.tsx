import { Check, Loader2 } from "lucide-react";
import { useState } from "react";
import PageMeta from "../components/PageMeta";
import { useSubmitForm } from "../hooks/useQueries";
import { useFadeUp } from "../hooks/useScrollAnimation";

const budgetOptions = [
  { value: "under-500", label: "Under $500/mo" },
  { value: "500-1000", label: "$500 – $1,000/mo" },
  { value: "1000-2000", label: "$1,000 – $2,000/mo" },
  { value: "2000-plus", label: "$2,000+/mo" },
  { value: "not-sure", label: "Not sure yet" },
];

export default function BookPage() {
  const { mutateAsync, isPending } = useSubmitForm();
  const [form, setForm] = useState({
    name: "",
    email: "",
    website: "",
    niche: "",
    goal: "",
    budgetRange: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const heroRef = useFadeUp<HTMLDivElement>(0.1);
  const formRef = useFadeUp<HTMLDivElement>(0.2);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    if (error) setError("");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.niche || !form.goal) {
      setError("Please fill in all required fields.");
      return;
    }
    try {
      await mutateAsync(form);
      setSubmitted(true);
    } catch {
      setError("Something went wrong. Please try again or email us directly.");
    }
  };

  return (
    <>
      <PageMeta
        title="Book a Strategy Call | Podcast Guest Agent"
        description="Book a free strategy call with our podcast booking team. We'll discuss your goals, positioning, and how we can get you on the right podcasts."
        ogImage="/assets/generated/contact-navy-gradient.dim_1920x800.jpg"
      />

      {/* Hero */}
      <section className="relative pt-32 pb-16 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('/assets/generated/contact-navy-gradient.dim_1920x800.jpg')",
          }}
        />
        <div
          className="absolute inset-0"
          style={{ backgroundColor: "oklch(0.215 0.062 243 / 0.85)" }}
        />
        <div className="relative z-10 section-container max-w-3xl mx-auto text-center">
          <div ref={heroRef} className="fade-up">
            <span className="inline-block text-gold/90 font-body text-sm font-semibold uppercase tracking-widest mb-4 border border-gold/30 px-4 py-1.5 rounded-full">
              Get Started
            </span>
            <h1
              className="text-white text-4xl lg:text-5xl font-bold font-display mb-5"
              style={{ fontFamily: "'Montserrat', sans-serif" }}
            >
              Book a Strategy Call
            </h1>
            <p className="text-white/75 text-lg font-body mb-4 max-w-xl mx-auto">
              Tell us about your goals and we'll prepare a custom outreach
              strategy for your specific niche and positioning.
            </p>
            <div className="flex justify-center gap-6 text-white/60 text-sm font-body">
              {["No paid placement", "No spam", "Human-led outreach only"].map(
                (item) => (
                  <div key={item} className="flex items-center gap-1.5">
                    <Check size={12} className="text-gold" />
                    <span>{item}</span>
                  </div>
                ),
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Form */}
      <section className="py-16 bg-off-white">
        <div className="section-container max-w-2xl mx-auto">
          <div
            ref={formRef}
            className="fade-up bg-white rounded-2xl shadow-xl p-8 lg:p-10 border border-soft-gray"
          >
            {submitted ? (
              <div className="text-center py-8" data-ocid="book.success_state">
                <div className="w-16 h-16 rounded-full bg-gold/10 flex items-center justify-center mx-auto mb-5">
                  <Check size={28} className="text-gold" />
                </div>
                <h2
                  className="text-navy text-2xl font-bold font-display mb-3"
                  style={{ fontFamily: "'Montserrat', sans-serif" }}
                >
                  Thank You!
                </h2>
                <p className="text-charcoal/75 font-body leading-relaxed max-w-sm mx-auto">
                  We've received your request and will be in touch within{" "}
                  <strong>1 business day</strong> to schedule your strategy
                  call.
                </p>
                <p className="text-charcoal/50 text-sm font-body mt-4">
                  Check your inbox — we'll reach out to {form.email}
                </p>
              </div>
            ) : (
              <>
                <h2
                  className="text-navy text-2xl font-bold font-display mb-2"
                  style={{ fontFamily: "'Montserrat', sans-serif" }}
                >
                  Request Your Strategy Call
                </h2>
                <p className="text-charcoal/60 text-sm font-body mb-7">
                  Fill in the form below and we'll reach out within 1 business
                  day. Fields marked * are required.
                </p>

                {error && (
                  <div
                    className="bg-red-50 border border-red-200 text-red-700 text-sm px-4 py-3 rounded-lg mb-6 font-body"
                    data-ocid="book.error_state"
                  >
                    {error}
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="name"
                        className="block text-charcoal/80 text-sm font-semibold font-body mb-1.5"
                      >
                        Full Name *
                      </label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        value={form.name}
                        onChange={handleChange}
                        placeholder="Jane Smith"
                        className="form-input"
                        autoComplete="name"
                        required
                        data-ocid="book.name.input"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="email"
                        className="block text-charcoal/80 text-sm font-semibold font-body mb-1.5"
                      >
                        Email Address *
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        value={form.email}
                        onChange={handleChange}
                        placeholder="jane@yourdomain.com"
                        className="form-input"
                        autoComplete="email"
                        required
                        data-ocid="book.email.input"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="website"
                      className="block text-charcoal/80 text-sm font-semibold font-body mb-1.5"
                    >
                      Website URL
                    </label>
                    <input
                      id="website"
                      name="website"
                      type="url"
                      value={form.website}
                      onChange={handleChange}
                      placeholder="https://yourdomain.com"
                      className="form-input"
                      autoComplete="url"
                      data-ocid="book.website.input"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="niche"
                      className="block text-charcoal/80 text-sm font-semibold font-body mb-1.5"
                    >
                      Niche / Industry *
                    </label>
                    <input
                      id="niche"
                      name="niche"
                      type="text"
                      value={form.niche}
                      onChange={handleChange}
                      placeholder="e.g., Business coaching, Health & Wellness, Financial Planning"
                      className="form-input"
                      required
                      data-ocid="book.niche.input"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="goal"
                      className="block text-charcoal/80 text-sm font-semibold font-body mb-1.5"
                    >
                      Your Goal *
                    </label>
                    <textarea
                      id="goal"
                      name="goal"
                      value={form.goal}
                      onChange={handleChange}
                      placeholder="What do you want to achieve with podcast guesting? (e.g., Build authority, generate leads, support a book launch)"
                      className="form-input resize-none"
                      rows={4}
                      required
                      data-ocid="book.goal.textarea"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="budgetRange"
                      className="block text-charcoal/80 text-sm font-semibold font-body mb-1.5"
                    >
                      Monthly Budget Range
                    </label>
                    <select
                      id="budgetRange"
                      name="budgetRange"
                      value={form.budgetRange}
                      onChange={handleChange}
                      className="form-input appearance-none cursor-pointer"
                      data-ocid="book.budget.select"
                    >
                      <option value="">Select a range...</option>
                      {budgetOptions.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <button
                    type="submit"
                    className="btn-primary w-full text-base justify-center"
                    disabled={isPending}
                    data-ocid="book.submit_button"
                  >
                    {isPending ? (
                      <>
                        <Loader2 size={16} className="mr-2 animate-spin" />
                        Sending...
                      </>
                    ) : (
                      "Request Strategy Call"
                    )}
                  </button>

                  <p className="text-charcoal/40 text-xs text-center font-body">
                    No paid placement. No spam. Human-led outreach only. We'll
                    respond within 1 business day.
                  </p>
                </form>
              </>
            )}
          </div>

          {/* Trust indicators */}
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
            {[
              { icon: "🔒", text: "Your info is never shared or sold" },
              { icon: "📞", text: "Call scheduled within 2 business days" },
              { icon: "💸", text: "No obligation — completely free call" },
            ].map((item) => (
              <div
                key={item.text}
                className="bg-white border border-soft-gray rounded-xl p-4"
              >
                <div className="text-xl mb-1">{item.icon}</div>
                <p className="text-charcoal/65 text-xs font-body leading-snug">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
