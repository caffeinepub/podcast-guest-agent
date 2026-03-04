import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface BlogPost {
    title: string;
    content: string;
    date: bigint;
    published: boolean;
    slug: string;
    author: string;
    excerpt: string;
    category: string;
}
export interface FAQ {
    question: string;
    sortOrder: bigint;
    answer: string;
    category: string;
}
export interface Submission {
    goal: string;
    name: string;
    submittedAt: bigint;
    email: string;
    website: string;
    niche: string;
    budgetRange: string;
}
export interface Testimonial {
    title: string;
    featured: boolean;
    name: string;
    quote: string;
    company: string;
    rating: bigint;
}
export interface backendInterface {
    createBlogPost(newPost: BlogPost): Promise<void>;
    createFAQ(id: string, faq: FAQ): Promise<void>;
    createTestimonial(id: string, testimonial: Testimonial): Promise<void>;
    deleteBlogPost(slug: string): Promise<void>;
    deleteFAQ(id: string): Promise<void>;
    deleteTestimonial(id: string): Promise<void>;
    getBlogPost(slug: string): Promise<BlogPost | null>;
    getFAQs(): Promise<Array<FAQ>>;
    getFAQsByCategory(category: string): Promise<Array<FAQ>>;
    getFeaturedTestimonials(): Promise<Array<Testimonial>>;
    getPublishedBlogPosts(): Promise<Array<BlogPost>>;
    getSubmissions(): Promise<Array<Submission>>;
    getTestimonials(): Promise<Array<Testimonial>>;
    initialize(): Promise<void>;
    submitForm(name: string, email: string, website: string, niche: string, goal: string, budgetRange: string): Promise<void>;
    updateBlogPost(slug: string, updatedPost: BlogPost): Promise<void>;
    updateFAQ(id: string, faq: FAQ): Promise<void>;
    updateTestimonial(id: string, testimonial: Testimonial): Promise<void>;
}
