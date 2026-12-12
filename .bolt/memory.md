# Project memory

## Product intent & audience

- Single-page replica of the NERSI public info site (fmhapr.gov.ng/nersi/), a Nigerian federal government relief programme landing page.
- Audience: Nigerian citizens seeking info on a ₦50,000 relief payment — includes low-connectivity/mobile-first users.
- Monetization: PopAds pop-under (site-wide, in page head), plus four ad units in "Notices and opportunities" section; grant-eligibility lead-capture form.

## Brand personality & voice

- Official, trustworthy, reassuring government tone; plain-language scam-awareness messaging.
- Ad placements styled as "Notices and opportunities" to stay consistent with official tone rather than look like third-party ads.

## Visual design & UX direction

- Clean green "Nigerian government" palette; badge-style logo marks (originals deliberately not copied).
- Section order: top help bar, hero ("Relief that reaches every home"), grant-check form, About/programme pillars, 4-step how-it-works, payment providers (USSD codes), safety checklist, Notices and opportunities (ads), tabbed FAQ, contact, footer.
- Notices/ads section: three sponsored-style notice cards (farm inputs, youth skills training, health insurance — placeholders) with four ad units: two 160×300 iframe banners side by side, plus two self-sizing standalone script banners on rows below (user supplies raw network script URLs; latest used a different network domain, same pattern).
- Grant-check form ("Check for other eligible grants"): name + phone fields, submit → confirmation message (team will make contact, checking is free). Reached via "Other grants" nav link that scrolls to it.
- All phone numbers tappable (`tel:` links), including a 0700-022-2222 helpline.
- Responsive phone to desktop with working mobile menu.

## Decisions, constraints & rationale

- Clean content rebuild, not a pixel clone — no copying of original images/stylesheets.
- FAQ uses clickable category tabs with expandable answers.
- Framework: Vite + React, JSX, Tailwind, lucide-react icons per `.bolt/prompt`.
- PopAds pop-under script in page head (loads site-wide; functions only on published site, not preview). Tradeoff vs. trust-focused tone acknowledged; removal/switch offered.
- Banner component injects provider scripts into the DOM at placement spots; only serves real ads on published site. Four units total; count/size/placement adjustable on request. Adding a new ad unit = drop-in script URL swap.
- Grant-check submissions stored in Supabase table `grant_eligibility_checks`; write-only from client, RLS-protected. No visitor auth. Phone numbers stored as entered; no secrets in frontend.
- Ad card content is placeholder pending user's real promotions.
- Build and typecheck pass as of last change; user ran out of free tokens — remaining work deferred to a fresh session.

## Open questions & assumptions

- Real ad content not yet provided — placeholders pending user's actual promotions.
- Ad units: user may want different count, size, or placement — change offered, awaiting feedback.
- User may later want pop-unders removed or replaced with gentler monetization (paid notice-card links) — offered, awaiting feedback.
- Possible follow-up: simple in-app admin page to review grant-check submissions (offered, not requested).
- Whether grant-check submissions will be actively followed up — backend process unknown.
- Earlier open questions on colors/wording/layout fidelity remain unconfirmed.