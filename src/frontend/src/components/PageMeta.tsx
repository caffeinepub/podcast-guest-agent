import { useEffect } from "react";

interface PageMetaProps {
  title: string;
  description: string;
  ogType?: string;
  ogImage?: string;
}

export default function PageMeta({
  title,
  description,
  ogType = "website",
  ogImage = "/assets/generated/hero-podcast-studio.dim_1920x1080.jpg",
}: PageMetaProps) {
  useEffect(() => {
    document.title = title;

    const setMeta = (name: string, content: string, property = false) => {
      const attr = property ? "property" : "name";
      let el = document.querySelector(`meta[${attr}="${name}"]`);
      if (!el) {
        el = document.createElement("meta");
        el.setAttribute(attr, name);
        document.head.appendChild(el);
      }
      el.setAttribute("content", content);
    };

    const base =
      typeof window !== "undefined"
        ? `${window.location.protocol}//${window.location.host}`
        : "";

    setMeta("description", description);
    setMeta("og:title", title, true);
    setMeta("og:description", description, true);
    setMeta("og:type", ogType, true);
    setMeta("og:image", base + ogImage, true);
    setMeta("twitter:card", ogImage ? "summary_large_image" : "summary");
    setMeta("twitter:title", title);
    setMeta("twitter:description", description);
  }, [title, description, ogType, ogImage]);

  return null;
}
