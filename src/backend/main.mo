import Text "mo:core/Text";
import List "mo:core/List";
import Map "mo:core/Map";
import Time "mo:core/Time";
import Runtime "mo:core/Runtime";
import Array "mo:core/Array";
import Order "mo:core/Order";

actor {
  // Types
  type BlogPost = {
    title : Text;
    slug : Text;
    category : Text;
    excerpt : Text;
    content : Text;
    author : Text;
    date : Int;
    published : Bool;
  };

  type Submission = {
    name : Text;
    email : Text;
    website : Text;
    niche : Text;
    goal : Text;
    budgetRange : Text;
    submittedAt : Int;
  };

  type FAQ = {
    question : Text;
    answer : Text;
    category : Text;
    sortOrder : Nat;
  };

  type Testimonial = {
    name : Text;
    title : Text;
    quote : Text;
    company : Text;
    rating : Nat; // 1-5
    featured : Bool;
  };

  // Compare modules for sorting
  module BlogPost {
    public func compare(a : BlogPost, b : BlogPost) : Order.Order {
      if (a.date > b.date) {
        #less;
      } else if (a.date < b.date) {
        #greater;
      } else {
        #equal;
      };
    };
  };

  module FAQ {
    public func compare(a : FAQ, b : FAQ) : Order.Order {
      if (a.sortOrder < b.sortOrder) {
        #less;
      } else if (a.sortOrder > b.sortOrder) {
        #greater;
      } else {
        #equal;
      };
    };
  };

  // Storage
  let blogPosts = Map.empty<Text, BlogPost>();
  let submissions = List.empty<Submission>();
  let faqs = Map.empty<Text, FAQ>();
  let testimonials = Map.empty<Text, Testimonial>();

  // Blog Posts
  public shared ({ caller }) func createBlogPost(newPost : BlogPost) : async () {
    blogPosts.add(newPost.slug, newPost);
  };

  public shared ({ caller }) func updateBlogPost(slug : Text, updatedPost : BlogPost) : async () {
    switch (blogPosts.get(slug)) {
      case (null) { Runtime.trap("Blog post not found") };
      case (?_) {
        blogPosts.add(slug, updatedPost);
      };
    };
  };

  public shared ({ caller }) func deleteBlogPost(slug : Text) : async () {
    blogPosts.remove(slug);
  };

  public query ({ caller }) func getBlogPost(slug : Text) : async ?BlogPost {
    blogPosts.get(slug);
  };

  public query ({ caller }) func getPublishedBlogPosts() : async [BlogPost] {
    blogPosts.values().toArray().filter(func(p) { p.published }).sort();
  };

  // Submissions
  public shared ({ caller }) func submitForm(name : Text, email : Text, website : Text, niche : Text, goal : Text, budgetRange : Text) : async () {
    let submission : Submission = {
      name;
      email;
      website;
      niche;
      goal;
      budgetRange;
      submittedAt = Time.now();
    };
    submissions.add(submission);
  };

  public query ({ caller }) func getSubmissions() : async [Submission] {
    submissions.toArray();
  };

  // FAQs
  public shared ({ caller }) func createFAQ(id : Text, faq : FAQ) : async () {
    faqs.add(id, faq);
  };

  public shared ({ caller }) func updateFAQ(id : Text, faq : FAQ) : async () {
    switch (faqs.get(id)) {
      case (null) { Runtime.trap("FAQ not found") };
      case (?_) {
        faqs.add(id, faq);
      };
    };
  };

  public shared ({ caller }) func deleteFAQ(id : Text) : async () {
    faqs.remove(id);
  };

  public query ({ caller }) func getFAQs() : async [FAQ] {
    faqs.values().toArray().sort();
  };

  public query ({ caller }) func getFAQsByCategory(category : Text) : async [FAQ] {
    faqs.values().toArray().filter(func(f) { f.category == category }).sort();
  };

  // Testimonials
  public shared ({ caller }) func createTestimonial(id : Text, testimonial : Testimonial) : async () {
    testimonials.add(id, testimonial);
  };

  public shared ({ caller }) func updateTestimonial(id : Text, testimonial : Testimonial) : async () {
    switch (testimonials.get(id)) {
      case (null) { Runtime.trap("Testimonial not found") };
      case (?_) {
        testimonials.add(id, testimonial);
      };
    };
  };

  public shared ({ caller }) func deleteTestimonial(id : Text) : async () {
    testimonials.remove(id);
  };

  public query ({ caller }) func getTestimonials() : async [Testimonial] {
    testimonials.values().toArray();
  };

  public query ({ caller }) func getFeaturedTestimonials() : async [Testimonial] {
    testimonials.values().toArray().filter(func(t) { t.featured });
  };

  // Initialize sample data function
  public shared ({ caller }) func initialize() : async () {
    await createBlogPost({
      title = "Podcast Booking Agency vs Podmatch";
      slug = "podcast-booking-agency-vs-podmatch";
      category = "Comparison";
      excerpt = "Comparing podcast booking agencies to platforms like Podmatch...";
      content = "# Podcast Booking Agency vs Podmatch\n\nContent here...";
      author = "John Doe";
      date = 1703600000000000000;
      published = true;
    });

    // Add more sample data as needed...
  };
};
