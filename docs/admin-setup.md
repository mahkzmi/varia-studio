# Varia Studio CMS — setup

The admin panel is available at `/admin`. It includes a bilingual sign-in screen and content management for articles, products, case studies and downloadable resources, plus an enquiries inbox and newsletter subscriber export.

## Current backend dependency

The CMS uses the dedicated Supabase project named `varia-os` (project ref: `gjnsyufdrgohthuxnqzf`). That project is currently inactive/paused. The Vercel project currently has no Supabase environment variables configured, so the CMS will show a setup notice until the backend is available.

The Supabase organization is on the Free plan and currently has its maximum number of active free projects. The attempt to restore `varia-os` was rejected by Supabase because two other projects are already active. Do not pause or delete another project without confirming which one is safe to stop.

## Activate the backend

1. In Supabase, decide which existing project can be paused to make room for `varia-os`, or choose an explicitly approved billing/upgrade route.
2. Restore `varia-os`.
3. Open its SQL Editor and run [admin_setup.sql](../supabase/admin_setup.sql).
4. In Authentication → URL Configuration, set the Site URL to the Varia production domain and add the Vercel preview URL plus `https://variastudio.vercel.app/admin` to allowed redirect URLs.
5. Copy the project URL and publishable key from Supabase Connect / API Keys.
6. In Vercel → Project → Settings → Environment Variables, add:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_PUBLISHABLE_KEY`
   Apply to Production, Preview and Development as appropriate. Never add a service-role or secret key to Vite client variables.
7. Redeploy the Vercel project.

The allowlisted administrator is `mah.kzmi21@gmail.com`. Supabase Auth sends a one-time email link; the CMS checks both this exact email and the database allowlist before granting access.

## What the panel manages

- Articles: bilingual title, slug, excerpt, body, category, SEO metadata, cover image, draft/published state.
- Products: bilingual copy, type, price metadata, SEO metadata, cover image and status.
- Case studies: bilingual summary and full body, project label, evidence category, cover and publication state.
- Resources: bilingual descriptions, price metadata, SEO fields, cover and PDF upload. PDFs are stored in the private `varia-downloads` bucket.
- Enquiries: read submissions and move them through new / in progress / qualified / closed / spam.
- Newsletter: view subscribers, unsubscribe records and export CSV.

## Important boundaries

- This CMS does not yet include payment checkout, customer purchase entitlements, protected customer download links, email campaign sending, or public-facing dynamic product/case-study/resource rendering. Those are separate integrations.
- Published CMS articles are wired into the public Journal and homepage. Existing seed articles remain as fallback content.
- Public contact and newsletter forms write to Supabase when configured; without backend configuration they fall back to a prepared email.
- Never expose Supabase service-role/secret keys in frontend environment variables.
