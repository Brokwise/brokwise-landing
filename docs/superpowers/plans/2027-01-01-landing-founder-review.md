# Landing Page Founder Review Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Apply the founder's review of the redesigned landing page: calmer backgrounds, a login link, a five-step interactive phone demo, a Jaipur to Bangalore network animation, selectable pricing cards and a footer wordmark that is not cut off.

**Architecture:** The five-step demo is one GSAP timeline made of five per-screen timelines.
On desktop the scroll position drives it, so every bit of scrolling moves something; on phones a tap plays the same step over time.
Everything else is a small edit to an existing section.

**Tech Stack:** Next.js 14.2, React 18, Tailwind 3, GSAP 3.15 with ScrollTrigger (already installed).

**Spec:** the founder's call of 2027-01-01, restated in "What he asked for" below.

## What he asked for

| # | Request | Task |
|---|---|---|
| 1 | Background is too flashy, cut it to about 50%, also on the support page | 1 |
| 2 | Spacing issue near the top of the page | 1 (needs the exact spot) |
| 3 | There is no Login anywhere, only Join Now | 2 |
| 4 | Remove "Find a Broker" when it is off in admin | Done, landing PR 17 is merged to staging; checked in task 7 |
| 5 | Phone stays tilted through a long empty scroll, then snaps; straighten it gradually | 3 |
| 6 | Five options instead of three: add Marketplace search and listing a property | 3, 4 |
| 7 | Screens should act out the flow instead of being still pictures | 4 |
| 8 | Light animation on "Ready to receive your first high-intent requirement?" | 5 |
| 9 | Network section: someone in Jaipur connects with someone in Bangalore and they close a deal | 5 |
| 10 | Clicking a pricing plan should turn it black | 6 |
| 11 | Something on the support page is cut off, show it in full | 1 |

## Updates from Pradeep, 2027-01-01

These win over anything below that disagrees.

- The spacing issue is the gap between the rating line and the hero phone, which closes as the phone grows on scroll.
- The cut-off item is the footer "Brokwise": the tops of the "B" and the "i" are clipped.
- Placeholder numbers stay as they are.
- Pricing: no card is dark by default, only the one that is clicked.
- Features section: add smooth, interactive animations to all six cards.
- How it Works: start moving as soon as the section comes into view, before it pins.
- The two added steps are "Search the Marketplace" and "Post a Property".
  Every screen moves with the scroll and shows real work being done.
- The Network section stays as it was: the Jaipur to Bangalore story was built and then reverted.
- The app previews use real generated property photos (`public/images/v2/listing-*.webp`).

## Decisions

- **Login:** keep "Join Now" and add a quieter "Log in" beside it.
  Both open the same app screen, because `/login` and `/get-started` are one sign-in page in the app.
- **Cut-off item:** this is read as the giant "Brokwise" at the bottom of the footer, which is clipped on purpose today.
  It is on every page, so the fix shows everywhere.
- **Five steps:** Get verified, Search the Marketplace, Post a Requirement, List a Property, Connect & Close.
- **Network picture:** two city pins on a dotted field, with no outline of India.
  A wrongly drawn national border is a legal risk in India, and the story does not need one.
- **Pricing:** clicking a card only selects it.
  The "Get ..." button still does the checkout, so nobody leaves the page by accident.
- **Starter strip:** not selectable, since it is a one-time intro offer and not one of the three plans.

## Global Constraints

- Branch `feat/landing-founder-review`, cut from `origin/staging`; the PR goes into `staging`.
- Commits are authored by `PradeepKundekar0101 <pradeepkundekargithub@gmail.com>`, with no co-author line.
- No new dependencies, and no em dashes anywhere, including site copy.
- No blurred glow circles as decoration.
- Font weights stay at normal and medium only.
- Animate `transform` and `opacity` only, so scrolling stays smooth.
- With `prefers-reduced-motion`, nothing moves and each section shows its finished state.
- The repo has no test runner, so each task is proved by `npx tsc --noEmit`, `npm run lint` and the browser checks it lists.
- Browser checks run at 1440x800, 1280x720, 768x1024 and 375x812, with the browser pane visible (a hidden pane slows animations down and gives false results).

## Review Focus

- **Scrolling back up:** the demo must rewind cleanly with no half-finished screen (task 4).
- **A fast flick through the section:** it must land on the right step and screen (task 3).
- **Short laptops, 1280x720:** five steps and the phone must fit without clipping (task 3).
- **Switching Quarterly to Annual after selecting a plan:** the selection must stay on the same card position (task 6).
- **Nav bar at 1024px:** Login, Join Now and every link, including Properties and Find a Broker when they are on, must stay on one line (task 2).

---

### Task 1: Backgrounds, footer wordmark and top spacing

**Files:**
- Modify: `src/app/globals.css` (`.v2-aurora-curtain`, `.v2-aurora-beam`)
- Modify: `src/components/v2/Footer.tsx` (the last `<p aria-hidden>`)
- Modify: `src/components/v2/Hero.tsx` (only if the spacing issue is there)

- [ ] **Step 1:** Set the curtain opacity from `0.5` to `0.25` and the beam from `0.42` to `0.21`.
  Leave `.v2-aurora-light` at `0.4`; it is already faint and he did not mention it.
  This covers the hero, How it Works, Network, support and directory pages in one place.
- [ ] **Step 2:** Show the whole footer wordmark: change `leading-[0.72]` to `leading-none`, add `pb-6`, and raise the gradient's end from `to-v2-gold/0` to `to-v2-gold/5` so the lower half stays visible.
- [ ] **Step 3:** Confirm the spacing spot with Pradeep, then fix it.
  If there is no answer, compare the hero and nav at 1280, 1366, 1440, 1536 and 1920 wide and fix what is visibly uneven.
- [ ] **Step 4:** Check `/` and `/support` at all four sizes: text is readable over the background, and the wordmark is complete with no sideways scroll (`document.documentElement.scrollWidth === innerWidth`).
- [ ] **Step 5:** Commit: `style(landing): halve the aurora backgrounds and show the full footer wordmark`

### Task 2: Log in link

**Files:**
- Modify: `src/components/v2/content.ts`
- Modify: `src/components/v2/Navbar.tsx`

**Interfaces:**
- Produces: `export const LOGIN_URL = "https://app.brokwise.com/login"`

- [ ] **Step 1:** Add `LOGIN_URL` beside `REGISTER_URL`.
- [ ] **Step 2:** In the desktop bar, put a "Log in" link left of Join Now with `v2-btn v2-btn-ghost v2-btn-sm`.
  In the phone menu, put it under Join Now.
  Do not fire the `Lead` pixel event from it: a returning broker is not a new lead.
- [ ] **Step 3:** Check that Log in is reachable at every size, and that the bar stays on one line at 1024px and 1280px with all eight links showing.
  If it does not fit at 1024px, mark "Why Brokwise" as `wide`, the same way Testimonials is.
- [ ] **Step 4:** Commit: `feat(landing): add a log in link to the navbar`

### Task 3: Five steps, with the phone following the scroll

**Files:**
- Modify: `src/components/v2/content.ts` (`STEPS`)
- Modify: `src/components/v2/Steps.tsx`
- Modify: `src/components/v2/MobileScreens.tsx` (a pose helper)

**Interfaces:**
- Produces: `addPose(tl: gsap.core.Timeline, el: Element, to: PhoneTilt, at: number, duration: number): void`, built on the existing `poseVars`.
- Produces: a master timeline of length `STEPS.length`, where step `i` occupies `i` to `i + 1`.

- [ ] **Step 1:** Set `STEPS` to this copy:

| Title | Body |
|---|---|
| Get verified | Complete KYC and join verified brokers. |
| Search the Marketplace | Browse live listings as a list or on the map. |
| Post a Requirement | Share what your buyer needs and get proposals. |
| List a Property | Add your inventory and reach brokers across cities. |
| Connect & Close | Approve a proposal, share contacts and close the deal. |

- [ ] **Step 2:** Show the body text only on the active step, opening with a `grid-rows-[0fr]` to `grid-rows-[1fr]` transition.
  Use `p-4` on the cards so five of them fit at 1280x720.
- [ ] **Step 3:** Replace the snap (`goTo` with `back.out`) by one scrubbed timeline: `scrub: 0.6`, `pin: true`, `PIN_DISTANCE = 2250` (450px for each step).
  The phone starts at `{ x: 6, y: -28, z: 3 }`, is straight at `0.6` of step 1, then sways no more than 8 degrees either way so the screens stay readable.
- [ ] **Step 4:** Keep the screen change as the existing sheet slide, moved into the timeline over the last `0.15` of each step.
  Set `activeStep` from `Math.min(4, Math.floor(progress * 5))`, and only when it changes.
- [ ] **Step 5:** Keep `goToStep(i)` scrolling to the start of step `i`, so clicking a step plays it as the visitor scrolls on.
- [ ] **Step 6:** Check the scroll: sample `.v2-phone-body`'s transform every 50px through the pin.
  Expected: it changes at each sample during the first 60% of step 1, with no jump above 6 degrees between samples.
  Then flick from above the section to below it and back; the active card and the visible screen must match each time.
- [ ] **Step 7:** Commit: `feat(how-it-works): five steps, with the phone straightening as you scroll`

### Task 4: Screens that act out each step

**Files:**
- Create: `src/components/v2/demo/screens.tsx` (the five demo screens)
- Create: `src/components/v2/demo/timelines.ts` (one timeline builder per screen)
- Modify: `src/components/v2/Steps.tsx`

**Interfaces:**
- Consumes: the master timeline from task 3.
- Produces: `DEMOS: { Screen: React.ComponentType; build: (root: HTMLElement) => gsap.core.Timeline; dark?: boolean }[]`, in step order.
  Each `build` returns a paused timeline of any length; `Steps` fits it into its slot with `timeScale`.
- Animated parts are found by `data-demo="..."` attributes inside `root`.

The hero and CTA band keep the existing still screens; only this section changes.
Labels match the app: "List View", "Map View", "Submit Proposal", "Share Contact", "Connected".

- [ ] **Step 1:** Add a shared tap marker: a small gold-ringed dot that moves to a target, presses (scale 1 to 0.85) and fades.
  It makes each tap visible and is `aria-hidden`.
- [ ] **Step 2:** Build the five screens and timelines:

| Step | What plays |
|---|---|
| Get verified | Aadhaar check row ticks, then the profile row, then a "Verified" badge appears |
| Search the Marketplace | Property list scrolls; tap "Map View"; a stylised map appears with price pins and zooms in; one pin opens its card |
| Post a Requirement | "To buy" is tapped; city, type and budget fill in; "Posted" shows with a proposal count rising to 3 |
| List a Property | A dummy 4 BHK listing scrolls from photo to details; "Publish" is tapped; it shows as live |
| Connect & Close | A proposal arrives; "Share Contact" is tapped; the hidden number is revealed; status goes to "Connected", then "Deal closed" |

- [ ] **Step 3:** Draw the map from simple CSS or SVG streets and blocks.
  Do not load Mapbox here: it is heavy and would need the network.
- [ ] **Step 4:** Below 768px, and whenever the section is not pinned, play the active step's timeline over 4 seconds when it is tapped or first comes into view, and hold on its last frame.
- [ ] **Step 5:** With reduced motion, set every timeline to its end with `progress(1)`.
- [ ] **Step 6:** Check each step at 25%, 50% and 100% at 1440x800 and 375x812, then scroll back up through all five.
  Expected: going up shows the same frames as going down, no text overflows the phone, and there are no console errors.
- [ ] **Step 7:** Commit: `feat(how-it-works): act out each step on the phone`

### Task 5: Network story and the CTA alert

**Files:**
- Create: `src/components/v2/NetworkStory.tsx`
- Modify: `src/components/v2/Network.tsx`
- Modify: `src/components/v2/CtaBand.tsx`

**Interfaces:**
- Produces: `export default function NetworkStory(): JSX.Element`

- [ ] **Step 1:** Build `NetworkStory` as an SVG and HTML scene that replaces the phone in the Network section.
  The phone's proposal screen now plays in step 5 above, so showing it twice would repeat.
- [ ] **Step 2:** Play this sequence over about 9 seconds, hold 3 seconds, then repeat:
  1. A few faint city dots appear, with Jaipur and Bangalore as gold pins.
  2. A card at Jaipur: "Buyer wants a 3 BHK in Bangalore".
  3. A line draws from Jaipur to Bangalore, and a card answers: "I have a match".
  4. Both cards show "Connected".
  5. A centre card shows "Deal closed", and more lines light up between the other cities to show the network growing.
- [ ] **Step 3:** Start it when half the section is visible and pause it off screen.
  With reduced motion, show the final frame.
- [ ] **Step 4:** Change the small label from "Preview" to "Grow your network", and the paragraph to: "A broker in Jaipur has the buyer. A broker in Bangalore has the property. Brokwise brings them together, and both close the deal."
  Keep the heading and both buttons.
- [ ] **Step 5:** In the CTA band, slide the "New requirement" card up and fade it in once when it comes into view, then ring the bell twice.
  It plays once, because he asked for something light.
- [ ] **Step 6:** Check both at all four sizes: no clipped cards, and the animation stops when scrolled away.
  The CTA phone is hidden below 768px today and stays hidden.
- [ ] **Step 7:** Commit: `feat(landing): show a deal closing across cities, and animate the requirement alert`

### Task 6: Selectable pricing cards

**Files:**
- Modify: `src/components/v2/Pricing.tsx`

- [ ] **Step 1:** Add `const [selected, setSelected] = useState<number | null>(null)`, holding a card position.
  A card is dark when `slot === (selected ?? badgedSlot)`, so the badged plan starts dark as it does now.
  The badge itself stays on its own plan.
- [ ] **Step 2:** Make the plan name a `<button type="button" aria-pressed>` whose `after:absolute after:inset-0` covers the card, and give the "Get ..." button `relative z-10`.
  This makes the whole card clickable and usable from the keyboard without nesting buttons.
- [ ] **Step 3:** Give both states the same border width and radius, and add a 300ms colour transition, so the card does not shift when it changes.
- [ ] **Step 4:** Check: click Monthly and it turns dark while the others turn light; switch to Annual and the same position stays dark; Tab and Enter select a card; "Get ..." still fires checkout once and a card click does not.
- [ ] **Step 5:** Commit: `feat(pricing): highlight the plan you click`

### Task 7: Full check, staging and production

- [ ] **Step 1:** Run `npx tsc --noEmit`, `npm run lint` and `npm run build`.
- [ ] **Step 2:** Go through the whole page once at each size, and once with reduced motion on.
- [ ] **Step 3:** With the directory switch off, confirm there is no "Find a Broker" link or widget.
- [ ] **Step 4:** Open the PR into `staging`, and send the staging link to the founder once Pradeep has merged it.
- [ ] **Step 5:** After the founder approves, open the `staging` to `main` PR.
  This is the first production release of the whole redesign, not only these fixes, so settle the numbers below first.

## Needs an answer

1. **Where exactly is the spacing issue?**
   The transcript only says "here"; a screenshot or the section name is enough.
2. **Is the cut-off item the footer "Brokwise"?**
   The call summary says it is a support page section, but the footer wordmark is the only clipped thing found there.
3. **What are the real numbers?**
   `content.ts` marks the stats as placeholders to confirm before launch, and the page contradicts itself: 3,200+ and 5,000+ verified brokers, 40+ and 10+ cities.
   This blocks production, not staging.
