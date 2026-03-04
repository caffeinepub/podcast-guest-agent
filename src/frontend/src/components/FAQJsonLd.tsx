import { useEffect } from "react";
import type { FAQ } from "../backend.d";

interface FAQJsonLdProps {
  faqs: FAQ[];
}

export default function FAQJsonLd({ faqs }: FAQJsonLdProps) {
  useEffect(() => {
    if (!faqs.length) return;

    const existing = document.getElementById("faq-json-ld");
    if (existing) existing.remove();

    const schema = {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.answer,
        },
      })),
    };

    const script = document.createElement("script");
    script.id = "faq-json-ld";
    script.type = "application/ld+json";
    script.textContent = JSON.stringify(schema);
    document.head.appendChild(script);

    return () => {
      const el = document.getElementById("faq-json-ld");
      if (el) el.remove();
    };
  }, [faqs]);

  return null;
}
