# Arslan Edwan Limousine — V6 Source Recovery & Hostinger Staging Plan

Audit and recovery: December 8, 2026 (America/Chicago). This document describes the **working branch**, not the live website.

## Repository, safety and original source
- Repository: https://github.com/edwanarslan/arslan-edwan-website
- Working branch: `work/v6-source-recovery-and-deployment`
- Draft PR: https://github.com/edwanarslan/arslan-edwan-website/pull/1
- The original V6 archive remains preserved on `main`: `arslan-edwan-CUSTOM-REQUEST-WEBSITE-v6.zip` (12,085,995 bytes; SHA256 `366892c182bd02ced18033ea3acfbf3383728d1e0c8e37b6614840426fbbc850`).
- GitHub Actions successfully inspected the ZIP (110 original files) and restored its 100 nested project files: `src/` (85), `public/` (4) and `attached_assets/` (11); replaced only the original one-byte `src` placeholder. Preserved original root configs, previews, README, SEO plan and ZIP untouched.
- The archive contains 11 generated/illustrative images, including Escalade, Rolls-Royce, 2026 BMW 7 Series, full fleet showcase, Sprinter, hero SUV, Lamborghini, 55-passenger coach, McLaren, Maybach and Hummer H2. **None of these prove ownership, image rights or vehicle availability.**
- No change to production DNS, payment integrations, customer accounts, or `main` branch. No merge or public deployment.

## Work completed on branch
- Restored the original black-and-gold React / TypeScript / Vite source and branding images, maintaining original paths.
- Installed TypeScript as a project dev dependency, corrected Wouter city slug handling and strengthened GitHub Actions to check source, typecheck, build and output assets.
- Enhanced the `/book` email-based inquiry form: airline, flight, hourly duration, additional stops, child seats, accessibility request, vehicle-prefill, phone, luggage, date/time and special instructions. **This is NOT a booking confirmation or backend submission. The customer must send the composed email. No charges are enabled.**
- Updated vehicle CTAs to "Request a Quote", with an illustrative-image disclosure, and corrected phone contact navigation.
- Retained homepage fleet showcase; preserved twelve fleet choices and the specified first-party Rates & Policies footer link, Dallas 3-1-1 and wheelchair-accessibility disclaimer.
- Added 10 target DFW community pages (Dallas, Fort Worth, Plano, Frisco, Irving, Arlington, Grapevine, Southlake, McKinney and Richardson) alongside the nine existing city pages.
- Added 11 transportation service-specific pages and linked them from the homepage.
- Updated sitemap and in-app route-specific title, description and canonical metadata; removed unverified city travel times, starting price and blanket airport waiting promises.

## Verification
- Earlier baseline GitHub Actions run 48211394767 failed because no React source directory existed.
- Archive inventory run 48213712866 succeeded.
- Restoration run 48213782827 successfully restored and committed original source, but its subsequent typecheck failed because TypeScript was absent as a dependency. This was corrected afterwards.
- **Known successful build:** GitHub Actions run 48214068241 (npm install, TypeScript typecheck, Vite build, output checks). Later content/SEO commits require their own green run before a release decision.
- Browser rendering/mobile, keyboard accessibility, accessibility request email flow, direct deep-link reloads, search preview and Core Web Vitals still need end-to-end verification on staging.
- Code is a client-rendered SPA. Per-route metadata is updated in the browser; **pre-rendered, search-engine-readable route HTML is not yet implemented** and should be addressed before claiming full technical SEO completion.

## Hostinger staging checklist
Hostinger publicly documents GitHub-connected Node.js/Vite deployment for supported web and cloud plans; exact account limits and site settings remain unverified until the authorized Hostinger dashboard is accessible.

1. Log in to Hostinger hPanel, select **Websites → Create site → Web App** and connect the GitHub repository through Hostinger's GitHub integration.
2. **Choose a temporary/staging domain and the working branch first**, not the existing production domain or `main`. Verify the hosting plan's website slot and permissions.
3. Framework **Vite / React**, Node.js **22.x** (compatible LTS), installation **npm install**, build **npm run build**, output directory **dist**.
4. Confirm direct routes such as `/book`, `/services/dfw-airport`, `/limo-service/dallas` and `/blog` return the site on refresh (SPA fallback to `index.html` if needed).
5. Test 12 fleet cards, images, booking email intent and exact user inputs, city/service links, mobile interactions and keyboard navigation.
6. Verify Hostinger's automatic deploy trigger is scoped to the intended branch only. Before connecting `main`, review effects on any existing website.
7. Take a read-only inventory/back-up of DNS, **especially MX, SPF, DKIM and DMARC**. Never replace records affecting `info@arslanedwan.com` without explicit authorization.
8. Only after staging approval, choose production rollout, verify HTTPS, www/apex redirect, sitemap and Search Console, and confirm rollback procedure.

## Blockers before production approval
- User's Hostinger dashboard connection / staging domain, and on-account plan eligibility.
- Verify the current final GitHub Actions run is green after all amendments.
- Independent verification of available vehicles, vehicle image rights, final policies and fleet configurations.
- Staging end-to-end tests, browser/mobile screenshots, and analytics/SEO verification; prerender/SSR not yet implemented.
- Production DNS/website publishing and `main` merge intentionally held for an explicit deployment decision.

**Never merge the draft PR or change production hosting/DNS merely because the original ZIP has been restored.**
