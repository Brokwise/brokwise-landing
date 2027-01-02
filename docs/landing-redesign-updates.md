# Landing page redesign - updates

A record of the design work done on the landing page (`src/components/v2/`) on 2026-12-31.
The work is on the `pradeep/ui` branch.
The latest commit is `d6b88b7`; the earlier part of the session is in `969daaf`.

## Typography and spacing

- Bold is gone.
  The page uses two weights only: normal and medium.
- Hierarchy comes from size and contrast.
  The hero headline is 68px on desktop and every section heading is 48px.
- Spacing sits on an 8-point grid, with 4px and 12px as half-steps inside small components.
- Mobile page gutters are 24px in every section.

## Scrolling

- The GSAP + Lenis smooth scroll is removed site-wide, and the `lenis` package with it.
  The page scrolls natively.
- Scroll positions are re-measured whenever the page height changes after load.
  This fixed the pinned "How it Works" section jumping about 90px, which was caused by the early-bird pill appearing late in the section above.

## Phones

- The CSS-drawn phone frames are replaced by a generated photoreal titanium frame (`public/images/v2/phone-frame.webp`).
- The app screens are still live React content, placed under the frame's cut-out.
- Each phone is a CSS 3D object with a side wall and shadow, lit from the upper left.
- Phones animate with plain GPU transforms, not CSS variables, to keep scrolling smooth.

## Hero

- Entrance order: the heading letters rise in (React Bits Split Text), then the bullets, buttons and rating, then the phones.
- The aurora background is present from the first frame and is not part of the entrance.
- On scroll, the side phones start tucked behind the centre phone, then fan out, come forward and lift.
  The sequence completes when the phones are fully on screen.
- The early-bird pill is a frosted-glass capsule with a gold "New" badge and a shiny text sweep (React Bits Shiny Text).
  It is still controlled by the admin "Show early bird" setting.

## Backgrounds and colour

- The navy is darker: `#060B13`, down from `#0B1522`.
- The hero, "How it Works" and Network sections sit on generated aurora images in gold and deep blue, shown at reduced strength.
- The features section has a faint light-mode version of the same aurora.

## How it Works

- On desktop the section pins for 1,100px of scroll.
- Scroll picks the step, and the phone snaps to that step's pose with its own quick move.
- The app screen changes as a sheet sliding up over the previous one.
- The heading sits in the left column so the phone can use the full height.
- The phone shrinks with the viewport height, so the section pins on windows from 620px tall.
- Below 768px wide the section does not pin; steps switch on tap.

## CTA band

- A generated photo of a hand holding a tilted phone (`hand-phone-held.webp`).
- The live marketplace screen is warped onto the phone using its four measured corners.
- A notification card floats off the phone's lower right.

## Buttons

- One shared style for every button, `.v2-btn` in `globals.css`: a soft rounded rectangle with a top-lit gradient and a darker rim.
- Three variants: gold (primary), smoked glass (secondary on dark), white (secondary on light).
- Pressing or keyboard focus draws a second ring just outside the button.

## Comparison

- Six paired before-and-after rows, traditional on the left and Brokwise on the right, joined by a gold arrow.
- The "VS" badge is removed.
- On mobile each pair stacks, old above new.

## Features ("Why serious brokers choose Brokwise")

- A light bento grid of six cards that fits one screen on desktop.
- Each card is a white shell with an inset grey stage holding a product scene drawn in HTML, with the title and description below.
- Gold is the only accent in each scene.
- The broker avatars are AI-generated portraits of fictional people, not real members.

## Pricing

- New card layout: a price panel at the top, allowances below, then the button.
- The badged plan is a dark card.
- Switching Quarterly / Annual counts every amount to its new value (React Bits Count Up).
- Amounts of one lakh or more are shown as plain text, because Count Up groups digits in threes.
- Plan data, discounts and checkout tracking are unchanged.

## FAQ and footer

- FAQ: topics listed on the left with question counts, answers on the right, and the first answer open.
- Footer: Explore, Platform and Contact columns, a Join Now button, an Instagram link and a large faint wordmark.
- The footer is shared by every route.

## Logo and favicon

- The logo is the app's gold mark on navy, copied from the iOS app icon in `brokwise-app`.
- It is `public/brokwise-logo.webp`; the old `logo.webp` is deleted.
- The favicon is regenerated, and `icon.png` and `apple-icon.png` are added in `src/app/`.

## Packages

- Removed: `lenis`.
- Added: `motion` (for Count Up) and `@gsap/react` (for Split Text).
- The three React Bits components are in `src/components/`.

## Generated images

All were made with ElevenLabs image generation and live in `public/images/v2/`.

| File | Used for |
|---|---|
| `phone-frame.webp` | Phone frame |
| `aurora-curtain.webp` | Hero background |
| `aurora-beam.webp` | How it Works and Network backgrounds |
| `aurora-light.webp` | Features background |
| `hand-phone-held.webp` | CTA band |
| `broker-1.webp`, `broker-2.webp`, `broker-3.webp` | Feature card avatars |

## Performance audit

Measured on a local production build in Chromium, scrolling the whole page with real wheel input.

- Removed a third-party script (`aura.build/FxFilter.js`) that was loaded on every route and scanned the entire page on every animation frame.
  Nothing in the live site used it; its entry in the content security policy is removed too.
- Removed background blurs behind fixed, nearly opaque elements (the scrolled navbar, the mobile menu, the find-a-broker widget, the comparison pill).
  The navbar keeps its blur at the top of the page and turns solid once the page scrolls.
- Pricing amounts are plain text until the count-up code loads, which now happens after the page settles.
  Home page first-load JavaScript went from 218 kB to 193 kB.
- Removed the unused Playfair font from the root layout.
- Fixed the ambiguous easing class that produced a build warning.

| Scroll test | Slow frames (over 25ms) before | After |
|---|---|---|
| Desktop, full speed | 4 of 372 | 0 of 367 |
| Desktop, CPU slowed 4x | 174 of 318 | 8 of 341 |
| Mobile width, CPU slowed 4x | 90 of 445 | 0 of 422 |

Load on desktop: first paint about 0.3s, largest paint about 0.5s, layout shift 0.002.

## Support and directory pages

The inner pages now use the landing page's design: the same navy and paper grey, normal and medium weights only, the shared buttons, the aurora backgrounds and the white card with an inset stage.

- Support (`/support`): heading and a contact list on the left, the message form in a white card on the right.
  The phone placeholder now shows a number the form accepts (it had spaces, which validation rejects).
- Directory listing (`/directory`): aurora hero, filter card overlapping the hero, broker cards rebuilt in the features-card style with the two actions side by side.
  The "Sort by: Relevance" label is removed because it was not a control.
- Broker profile (`/directory/[slug]`): aurora hero card, about and enquiry cards, service areas, and the related-brokers rail.
- Coming-soon page: one hero instead of a hero plus a card repeating it.
- The enquiry pop-up, pagination, 404 page and the sign-up band follow the same style.
- `/properties` shares the directory hero, pagination and sign-up band, so those parts changed there too; its own cards and filters were not restyled.

## Open items

- About 500 kB of third-party scripts (Meta Pixel, PostHog, Google Tag Manager, Cal.com) load on every page, against about 610 kB of our own.
  PostHog session recording is the largest remaining script cost while scrolling.
- The Meta Pixel conversions gateway calls are blocked by the content security policy, and the pixel reports a duplicate pixel ID.

- Safari and real devices have not been tested; all checks were in Chromium.
- Example figures in the feature scenes are invented ("14 active", "96%", "3x") and need a check against what the product does.
- The AI-generated broker portraits sit next to "verified" check marks; real member photos would be safer.
- The early-bird pill in the comparison section still appears late and shifts the page as it loads.
- The comparison icons and the old-style pill there were left as they were.
- The text-reveal preview for the hero was never received; the default Split Text "rise" effect is in place.
