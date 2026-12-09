# DFW SEO, GEO & AI Search Audit — Arslan Edwan Limousine
Date: October 28, 2026

## Scope / status
Source ZIP: complete editable React/TypeScript/Vite project; original was a Replit monorepo. This delivery is a **draft adaptation**, not a deployed or comprehensively tested live production website. Domain, email, operating entity, phone and booking credentials remain UNVERIFIED. Performance, indexing, conversions and competitor rank were not tested. No claim of top 1% / 5% rankings is supported.

## Source audit findings
- Site had single homepage HTML title, shared description, basic LocalBusiness JSON-LD, and one shared canonical candidate; client-side React route titles only, meaning search crawlers may see the generic shell. Critical: SSR/SSG/prerender each route with distinct canonical, title, description, H1 and JSON-LD.
- Site had an existing llms.txt and permissive robots.txt, but no generated XML sitemap.
- Homepage contained 5 FAQ answers (now 18 planning FAQ entries). Google FAQ rich results are restricted: FAQs can help users, but FAQ markup does not imply enhanced SERP display.
- Original booking iframe pointed to Noah's Moovs account. Contact/booking frontend also posted to /api/booking-request without any backend in source package. Replaced the booking page with an explicitly labeled email-app fallback; removed old homepage booking widget from render. **A production booking integration remains outstanding.**
- Original testimonials appeared to be from the other business, removed from homepage. Claims of licensing, 24/7 operations, guaranteed arrival, amenities and service policies were neutralized until verified.
- Original 7-class fleet reduced to the Cadillac Escalade to match the stated new-brand preference. Fleet images are illustrative and must be verified for ownership/permission, reality and actual vehicle configuration.
- 9 city pages exist: Rockwall, Heath, Fate, Rowlett, Wylie, Parker, Lucas, Allen, Prosper. These lean heavily on near-template language; expand individually with verified local experience or consolidate thin pages.
- The location-page source contains travel-minute estimates not independently validated; verify them or remove before launch.
- Original blog featured one broad 2026 best-companies article, not a strong local intent cluster. Replaced with 12 short topic-based informational starter posts.
- The Vite config depends on Replit-specific env vars and a workspace dependency catalog, so fresh extraction may not run with plain `npm install`; migrate or build in the original workspace.

## Competitive landscape — sampled October 2026
Sampled local listings included Prime Limo & Car Service, DFW Executive Limo Service, QTS Black Car & Limo, DFW Airport Black Car, and other DFW black-car firms. This is a directional set, **not** an audited top-five ranking. QTS highlights owner-operated logistics and no-surge positioning; several local companies market 24/7 coverage and strong review profiles. Your competitive edge must be substantiated through real photographs, verified reviews, transparent terms and rapid enquiry follow-up.

## SEO / GEO / AIO recommendations
1. Technical P0: independently host at the confirmed domain; implement static pre-rendering/SSR on all 24 paths, unique titles/descriptions/canonicals/OG images, a self-consistent URL architecture, and trustworthy internal linking.
2. Technical P0: verify the business name/address or service-area Business Profile, contact information and actual opening times. Keep NAP consistent on your website, Google Business Profile and credible directory listings.
3. Technical P0: connect a production booking pipeline and test deliverability, spam protection, accessibility, rate clarity and mobile UX.
4. P1: create substantive pages targeting `dfw airport black car service`, `dallas love field suv service`, `cadillac escalade chauffeur dallas`, `corporate chauffeur dallas`, `hourly suv charter dfw`, and `private aviation car service dallas` with actual details and clear CTAs.
5. P1: improve the 9 location pages with original service details. Then consider Frisco, Plano, McKinney, Dallas, Fort Worth, Arlington, Irving/Las Colinas, Grapevine and Southlake *only when there is authentic service coverage and unique copy*.
6. P1: grow each of the 12 blog starters into original ~800–1400-word guides where warranted, with helpful tables/checklists, verified terminal and event facts, bylines, updated dates, primary sources and first-hand photography. Do not mass-produce location-swapped keyword pages.
7. P1: add `LocalBusiness`, `Service`, `BreadcrumbList`, and real `Article` schema on the relevant pre-rendered pages. Include only validated business data; don't fabricate reviews or rating schema.
8. P1: monitor Google Search Console and Bing Webmaster Tools, submit the XML sitemap, and track form submissions, calls and contact clicks.
9. P2: earn genuine customer feedback; add approved real testimonials, business-specific vehicle photos and citations from real partner/supplier/local websites.
10. AI discovery: concise direct answers + verifiable business facts + clear hierarchy are stronger than AI-keyword tricks. `llms.txt` is optional and does not improve Google AI search rankings by itself.

## Priority FAQ expansion
Delivered FAQs cover DFW, DAL, Escalade, Frisco/Plano pickup inquiries, hourly service, round-trip booking, prices, fees, cancellations, flight delays, pickup meeting points, luggage, child seats, stadium trips, FBOs, lead time, weddings and confirmation. Add policy-specific answers only after owner confirmation.

## Verification needed from owner
- Exact legal/public brand spelling: `Arslan Edwan`, `Arsalan Edwan` or `Arslan Edwan Limousine`?
- Final domain and registrar/hosting access; `www.arslanedwan.com` currently assumed from prior discussion but unverified.
- Public business phone, official booking email, physical office or service-area model, registered legal entity, Google Business Profile.
- Moovs account/booking URL or other booking engine owned by Arslan Edwan.
- Is only the Cadillac Escalade offered? Year/model, passenger/luggage count, real vehicle photographs and asset rights.
- Actual service hours, airport permits, chauffeur compliance, policies, service counties, cancellation/waiting policy, payment/deposits and authentic reviews.

## Source guidance
Google Search Central: https://developers.google.com/search/docs/appearance/structured-data/local-business
Google AI Search optimization: https://developers.google.com/search/docs/fundamentals/ai-optimization-guide
Google structured data policy: https://developers.google.com/search/docs/appearance/structured-data/sd-policies
Microsoft/Bing indexing: https://learn.microsoft.com/en-us/microsoft-copilot-studio/guidance/generative-ai-public-websites
DFW airport transport directory: https://dfwairport-prd-dfw-vip.dfwairport.com/transport/index.php
QTS competitor example: https://www.dfwblackcarlimo.com/
