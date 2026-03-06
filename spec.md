# Podcast Guest Agent

## Current State
The site has 9 pages: Home, Services, Process, Results, Compare, About, Blog, FAQ, and Book. It uses the Deep Navy (#0B1F3A) + Warm Gold (#D4A017) + Off-White (#F5F7FA) brand system with Montserrat headings and Inter body font. TanStack Router handles routing. The Header nav includes 8 links and a sticky CTA button.

## Requested Changes (Diff)

### Add
- New page: `SpeakingEngagementBookingPage` at `/speaking-engagement-booking`
- Route registered in `App.tsx`
- Navigation link "Speaking" added to the Header nav links array
- Hero section with conference stage background image (`/assets/generated/speaking-engagement-hero.dim_1920x1080.jpg`) and dark navy overlay
- Section: Why Speaking Engagements Matter (5 bullet points)
- Section: What We Do — checklist of speaking outreach services
- Section: Types of Speaking Opportunities (10 bullet list)
- Section: Who This Service Is For (7 bullet list)
- Section: Our Process (5-step vertical timeline)
- Section: Benefits of Working With Us (5 bullet list)
- Section: Combine With Podcast Guesting (cross-sell block)
- Section: Investment (pricing callout with $X/month placeholder)
- CTA Section: "Ready to Start Getting Invited to Speak?"
- FAQ Section: 4 accordion questions specific to speaking engagements
- SEO meta: title "Speaking Engagement Booking Service | Find Conferences, Events & Workshops"

### Modify
- `Header.tsx`: add "Speaking" nav link pointing to `/speaking-engagement-booking`
- `App.tsx`: import and register `speakingRoute` in route tree

### Remove
- Nothing removed

## Implementation Plan
1. Create `src/frontend/src/pages/SpeakingEngagementBookingPage.tsx` with all sections from the brief
2. Update `App.tsx` to import the new page and register the route
3. Update `Header.tsx` to add the nav link for the new page
