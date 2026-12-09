# Arslan Edwan Limousine — Editable website

Domain: https://www.arslanedwan.com  
Phone: +1 (718) 496-7602  
Email: info@arslanedwan.com

## Local development

Requires Node.js 20+ and npm. Run `npm install`, then `npm run dev`; `npm run build` produces deployable static files in `dist/`. Deploy `dist/` on a static host with SPA history fallback to `index.html`. Deploy with HTTPS.

## Booking status — IMPORTANT

The `/book` form opens a **prefilled email** addressed to info@arslanedwan.com; it is a quote inquiry, not an integrated booking system. No personal data is saved on this website, and nothing is transmitted until the customer sends the email. It cannot take payment, check fleet availability, or send automatic confirmations. Replace with a secure booking service once the business supplies account access and confirms rates/policies. Do not represent email composition as a confirmed reservation.

## Vehicle disclosure

Escalade imagery appears in multiple vehicle tiles as a placeholder. Other vehicle models are advertised **on request / subject to confirmation** and require verified photos, permissions and real availability before selling. Do not imply a particular vehicle is owned or guaranteed.

## SEO and content status

Core home metadata, JSON-LD, service areas, sitemap, robots and FAQ/blog starter content are included. This is a JavaScript SPA: Google can render many pages, but prerendering or SSR with unique per-route head tags, canonical, and indexable HTML is strongly recommended before SEO launch. Validate in Google Search Console, Pagespeed Insights and Rich Results Test on the live domain. Replace shallow blog posts with original, fact-checked local guides and authentic photos. Do not invent reviews, certifications, permits, operating hours or rankings.

## Launch blockers

1. DNS/registrar ownership and HTTPS hosting, plus verify `www` and apex redirect.
2. Confirm email address can receive reservations and telephone number works.
3. Select/activate new booking provider, sign provider agreement and integrate API or hosted booking link; secure payment gateway if deposits needed.
4. Verify fleet inventory, vehicle photos rights, capacities, permits, insurance and local operating requirements.
5. Confirm hours, service boundaries, cancellation/no-show rules, wait policy, child seats, accessibility, terms and privacy policy.
6. Add unique prerendered metadata/canonical/schema per city and blog route; validate live performance and sitemaps.
7. Verify Google Business Profile, Search Console and analytics accounts, with business location details before using any address schema.

## Fleet update V3
Five pictured fleet options, including Sprinter, 55 passenger motorcoach, Mercedes-Benz Maybach, BMW 7 Series 2026 black-on-black, and Escalade, have their own descriptive sections. The full vehicle dropdown is also updated. Open FLEET-PREVIEW-OPEN-ME.html to preview without installing anything. The photographs are AI-generated concepts, not evidence of owned vehicles.


## Version 6 — Customer quote requests
The homepage preview includes a detailed request form for service type, vehicle, pickup/drop-off, date/time, passengers, bags, contacts, flight and special needs. The form prepares an email and does NOT submit to a backend, accept payments or confirm reservations.
