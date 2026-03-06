import { RouterProvider, createRouter } from "@tanstack/react-router";
import { useEffect, useRef } from "react";
import Footer from "./components/Footer";
import Header from "./components/Header";
import { useActor } from "./hooks/useActor";
import AboutPage from "./pages/AboutPage";
import BlogPage from "./pages/BlogPage";
import BlogPostPage from "./pages/BlogPostPage";
import BookPage from "./pages/BookPage";
import ComparePage from "./pages/ComparePage";
import FAQPage from "./pages/FAQPage";
import HomePage from "./pages/HomePage";
import ProcessPage from "./pages/ProcessPage";
import ResultsPage from "./pages/ResultsPage";
import ServicesPage from "./pages/ServicesPage";
import SpeakingEngagementBookingPage from "./pages/SpeakingEngagementBookingPage";

// ---- TanStack Router tree ----
import {
  Outlet,
  createRootRoute,
  createRoute,
  useLocation,
} from "@tanstack/react-router";

function ScrollToTop() {
  const { href } = useLocation();
  const prevHref = useRef(href);
  useEffect(() => {
    if (prevHref.current !== href) {
      prevHref.current = href;
      window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    }
  });
  return null;
}

function RootLayout() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <ScrollToTop />
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}

function NotFoundPage() {
  return (
    <div className="pt-40 pb-20 text-center">
      <h1
        className="text-navy text-5xl font-bold font-display mb-4"
        style={{ fontFamily: "'Montserrat', sans-serif" }}
      >
        404
      </h1>
      <p className="text-charcoal/70 font-body mb-6">
        Page not found. Let's get you back on track.
      </p>
      <a href="/" className="btn-primary inline-flex">
        Go Home
      </a>
    </div>
  );
}

const rootRoute = createRootRoute({ component: RootLayout });

const homeRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: HomePage,
});
const servicesRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/services",
  component: ServicesPage,
});
const processRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/process",
  component: ProcessPage,
});
const resultsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/results",
  component: ResultsPage,
});
const compareRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/podcast-booking-agency-vs-ai-platforms",
  component: ComparePage,
});
const aboutRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/about",
  component: AboutPage,
});
const blogRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/blog",
  component: BlogPage,
});
const blogPostRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/blog/$slug",
  component: BlogPostPage,
});
const faqRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/faq",
  component: FAQPage,
});
const bookRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/book",
  component: BookPage,
});
const speakingRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/speaking-engagement-booking",
  component: SpeakingEngagementBookingPage,
});
const notFoundRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "*",
  component: NotFoundPage,
});

const routeTree = rootRoute.addChildren([
  homeRoute,
  servicesRoute,
  processRoute,
  resultsRoute,
  compareRoute,
  aboutRoute,
  blogRoute,
  blogPostRoute,
  faqRoute,
  bookRoute,
  speakingRoute,
  notFoundRoute,
]);

const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

// ---- App initialization ----
function Initializer() {
  const { actor } = useActor();
  const initialized = useRef(false);

  useEffect(() => {
    if (actor && !initialized.current) {
      initialized.current = true;
      actor.initialize().catch(console.error);
    }
  }, [actor]);

  return null;
}

export default function App() {
  return (
    <>
      <Initializer />
      <RouterProvider router={router} />
    </>
  );
}
