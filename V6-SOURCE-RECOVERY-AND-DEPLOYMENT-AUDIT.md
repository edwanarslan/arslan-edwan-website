# Version 6 source recovery and staging deployment audit

Audit date: 2026-12-08 (America/Chicago). Repository: `edwanarslan/arslan-edwan-website`. Working branch: `work/v6-source-recovery-and-deployment`.

## Confirmed
- Repository access verified with push/admin permissions; `main` preserved.
- Version 6 original archive already exists on `main`: `arslan-edwan-CUSTOM-REQUEST-WEBSITE-v6.zip` (12,085,995 bytes). Keep this original intact.
- Preview assets exist as `CUSTOM-REQUEST-PREVIEW-OPEN-ME.html`, `HOMEPAGE-PREVIEW-OPEN-ME.html`, and `FLEET-PREVIEW-OPEN-ME.html`.
- Root `package.json`, `vite.config.ts`, `index.html`, `tsconfig.json`, and `.github/workflows/build-check.yml` exist.
- **Blocking issue:** `src` is currently a one-byte *file*, not the required directory. `src/main.tsx`, `public/`, and `attached_assets/generated_images/` are missing from repository tree.
- Existing GitHub Actions build run [48211394767](https://github.com/edwanarslan/arslan-edwan-website/actions/runs/48211394767) failed at **Check source folders**; dependency installation and build were skipped.
- `index.html` references `/src/main.tsx` and `/favicon.svg`; missing source and public assets prevent a valid production build.

## Required next action
Extract the **original** Version 6 source archive (from the user's existing source ZIP), then upload its actual directories and files to this branch. Browser Chat access is read-only and the linked GitHub connector's file access does not support retrieving this binary ZIP archive for extraction here. The user can attach that exact ZIP to the conversation or switch to Work mode with computer/browser access. Do **not** invent replacement project files.

## Implementation and verification plan
1. Preserve original ZIPs, previews and site content; compare Version 6 against earlier fleet/homepage material, keeping previously added assets that are not already in V6.
2. Replace the invalid `src` placeholder *only after inspecting verified extracted content*; restore `src/`, `public/`, `attached_assets/` and all package/config/source assets with original paths.
3. Confirm image rights and illustrative-image disclosure; preserve luxury black-and-gold design, services and 12 requested vehicle quote options.
4. Verify email-based inquiry only (never assert booking confirmation or enable payments), accessibility request fields, privacy notice, and first-party Rates & Policies footer.
5. Add/verify search-indexable service and city content, per-route metadata/canonicals, local-business structured data only with confirmed facts, sitemap/robots and internal linking.
6. Validate `npm install`, `npm run typecheck`, `npm run build`, assets, links, forms and mobile views. Run Actions on the PR.
7. Inspect Hostinger hosting capabilities and use a staging domain; verify email DNS records are preserved. No production DNS changes, auto-merge or publication without explicit approval.

## Current blockers
- The ZIP contents are not yet available as an extracted source tree in the tooling used for this audit.
- No Hostinger browser tab/session was available to inspect (only GitHub tabs appeared); hosting-plan support is unverified.
- No successful build, validated fleet-image inventory, staging URL, or functional form check can be claimed at this stage.

**Safety:** This audit-only change does not deploy, alter production DNS, activate payment, or merge to `main`.
