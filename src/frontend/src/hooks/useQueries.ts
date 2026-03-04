import { useMutation, useQuery } from "@tanstack/react-query";
import type { BlogPost, FAQ, Testimonial } from "../backend.d";
import { useActor } from "./useActor";

export function usePublishedBlogPosts() {
  const { actor, isFetching } = useActor();
  return useQuery<BlogPost[]>({
    queryKey: ["publishedBlogPosts"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getPublishedBlogPosts();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useBlogPost(slug: string) {
  const { actor, isFetching } = useActor();
  return useQuery<BlogPost | null>({
    queryKey: ["blogPost", slug],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getBlogPost(slug);
    },
    enabled: !!actor && !isFetching && !!slug,
  });
}

export function useFAQs() {
  const { actor, isFetching } = useActor();
  return useQuery<FAQ[]>({
    queryKey: ["faqs"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getFAQs();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useFAQsByCategory(category: string) {
  const { actor, isFetching } = useActor();
  return useQuery<FAQ[]>({
    queryKey: ["faqs", category],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getFAQsByCategory(category);
    },
    enabled: !!actor && !isFetching && !!category,
  });
}

export function useTestimonials() {
  const { actor, isFetching } = useActor();
  return useQuery<Testimonial[]>({
    queryKey: ["testimonials"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getTestimonials();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useFeaturedTestimonials() {
  const { actor, isFetching } = useActor();
  return useQuery<Testimonial[]>({
    queryKey: ["featuredTestimonials"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getFeaturedTestimonials();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useSubmitForm() {
  const { actor } = useActor();
  return useMutation({
    mutationFn: async (data: {
      name: string;
      email: string;
      website: string;
      niche: string;
      goal: string;
      budgetRange: string;
    }) => {
      if (!actor) throw new Error("Not connected");
      return actor.submitForm(
        data.name,
        data.email,
        data.website,
        data.niche,
        data.goal,
        data.budgetRange,
      );
    },
  });
}
