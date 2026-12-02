# Varia Studio — Operational Readiness Audit
**Audit date:** 2026-12-02  
**Scope:** public website, CRM, operating tasks, LinkedIn pipeline, Varia Vision and Varia Carbon.

## Executive status

The current website is a credible founder-led applied agricultural technology site. It already explains bounded engagements, distinguishes internal prototypes from customer work, and discloses Iran-based eligibility checks. Do not redesign it from scratch.

### Verified infrastructure
- Website repository: `mahkzmi/varia-studio`, default branch `main`.
- Frontend: React 18 + Vite 6 + Tailwind 3.
- Vercel has two similarly named projects:
  - `variastudio` → `variastudio.vercel.app`
  - `varia-studio` → `varia-studio-two.vercel.app`
- The primary site URL currently used by the studio is attached to `variastudio`. Its latest production deployment is on the current main commit; a newer preview exists. Do not delete the duplicate project until repository linkage, environment variables, domain routing and production target are reviewed.
- Supabase project `varia-os` is ACTIVE_HEALTHY.
- Render has a single active Varia OS static site and Natasha API service. Render also has duplicate Vision and Carbon services; see the technical notes.

## CRM and operating-system state

### Baseline observed before cleanup
- Companies: 82
- Leads: 96 (77 researching, 16 contacted, 1 disqualified, 1 pilot, 1 proposal)
- Contacts: 22
- Activities: 26
- Follow-up rows: 0
- Message drafts: 89 (72 draft, 16 sent, 1 approved)
- Operating tasks: 123 (61 queued, 58 succeeded, 4 failed)
- Existing company-page content drafts: 2.

### Changes completed in this audit
- Added **18 follow-up records** for the 16 contacted leads plus the active pilot and proposal records. All are due 2026-12-03 at 09:30 Tehran time. They are review/prepare tasks only; no messages were sent.
- Added **5 LinkedIn company-page drafts** in `office_content_drafts`, campaign `studio_relaunch_dec_2026`, and assigned draft-planning dates: Dec 3, 7, 9, 11 and 14 at 10:00 Tehran time. They remain drafts; no publishing was performed.
- Reviewed the queued automation backlog. **60 stale queued jobs were marked cancelled, not deleted**, with a cancellation reason recorded in their JSON result. One current-day autonomous cycle remains queued.
- Four failed content-draft jobs remain failed for diagnosis; each exhausted 4/4 attempts with `Office API HTTP 500`.
- Final task status after cleanup: 60 cancelled, 58 succeeded, 4 failed, 1 queued.
- Existing company, lead, contact, activity and sent-message records were not deleted or rewritten.

### CRM operating rules
1. Keep all existing company, lead, contact and activity records.
2. Prioritize Master Key Africa (proposal) and GEOMAP (pilot), then the 16 contacted leads.
3. Review each follow-up before sending; confirm prior thread, contact identity, relevance and channel eligibility.
4. Deduplicate only after matching domain + company identity; retain audit trail.
5. Do not treat `office_tasks` background jobs as the founder's personal to-do list. Use the follow-up queue for sales actions and the Office workspace for operational work.

## Supabase security observations
The Supabase security advisor reported:
- RLS enabled but no policies on `gmail_connections`, `gmail_daily_send_usage` and `gmail_oauth_states` (INFO findings; likely deny access but may break intended connector flows).
- Leaked-password protection is disabled (WARN).
The performance advisor also flagged an unindexed foreign key on `gmail_oauth_states.user_id` and unused indexes. Do not change policies blindly; inspect the server-side access model and intended OAuth flow first.

## Website audit

The current homepage already includes:
- clear applied-agricultural-technology positioning;
- four capability areas;
- three engagement paths;
- honest labels for Vision (internal prototype) and Carbon (research prototype);
- an explicit statement that no paid customer case studies are published;
- founder and contact details;
- legal/payment eligibility caveat.

### Fix / verify before public relaunch
- Verify that `variastudio.vercel.app` resolves to the intended production deployment, not just a verified project domain.
- Test the contact mailto action on desktop and mobile. It opens the visitor's mail client; it is not a captured lead form.
- Check every external link, especially the Vision API docs endpoint.
- Confirm that the Carbon card and any old demo link do not imply validated MRV or carbon-credit capability.
- Add a privacy notice and a secure project-intake path before collecting confidential data.
- Keep the selected-work section labelled as internal technical work until genuine client case studies are approved.

## Service offer baseline
1. **Data & Feasibility Sprint** — 5–7 working days; inspect one defined dataset/workflow, data quality, feasibility, risks and next-step scope.
2. **Applied Prototype Sprint** — 2–4 weeks; test one bounded technical assumption against agreed criteria.
3. **Technical Delivery Partnership** — milestone-based scoped engineering contribution.

Every proposal must state scope, inputs, deliverables, acceptance criteria, assumptions, exclusions, timeline, fee, data handling and payment eligibility.

## LinkedIn operating workflow
1. Select one topic from the approved pillars: agricultural AI, computer vision, geospatial data, soil/environmental data, engineering process, or evidence-led project notes.
2. Define one audience and one useful takeaway.
3. Draft the post and supporting visual brief.
4. Verify every metric, project status and customer reference.
5. Save as a draft in the content calendar.
6. Founder reviews and approves.
7. Publish manually; log URL, date, impressions, engagement and qualified replies.

### Initial cadence
- 3 company-page posts per week.
- 2 founder-profile posts per week.
- 15 minutes daily for relevant comments and relationship-building.
- Weekly review of qualified conversations, not vanity metrics.

Five initial company-page drafts are stored in Supabase with campaign tag `studio_relaunch_dec_2026`. The planned publication times are stored in `scheduled_for`, but status remains `draft`; this is not connected publishing.

## Daily operating rhythm
- 09:00 — review due CRM actions and choose three outcomes.
- 09:30 — prospect research and qualification.
- 11:00 — outreach and follow-ups (only through eligible, connected channels).
- 12:00 — LinkedIn draft / publish / engagement.
- 14:00 — one protected technical work block (Vision or Carbon).
- 16:00 — portfolio, documentation or proposal.
- 16:30 — update CRM, record evidence, plan tomorrow.

## Product evidence status

### Varia Vision
The public site describes an experimental RGB aerial-imagery weed-detection workflow with FastAPI and ONNX deployment, single deployed weed class, and field validation pending. Render has two services on the same repo: `VariaVision-1` is active in Oregon; `VariaVision` is suspended in Virginia. The active service is the candidate canonical API. The current implementation has in-memory per-instance IP rate limiting, no customer authentication, and wildcard CORS. These are pilot-readiness gaps, not production controls.

### Varia Carbon
The public site describes research into SOC estimation from environmental/geospatial predictors and says validation must be rebuilt. Legacy README claims about MRV, cost savings, broad scale and predictive performance are not established by this audit. The active Render API service runs the `develop` branch; a separate main-branch Render service is suspended; the Vercel Carbon project is a separate Next.js project. Deployment parity must be clarified before a release. The current API loads a serialized model at import and returns a point estimate only. It does not expose a validated uncertainty interval or local applicability warning.

A separate PR proposes replacing the legacy README claims and removing simulated impact charts, arbitrary SOC thresholds and carbon-credit estimates from the Streamlit interface. It is not merged or deployed.

## Pull requests created
- Varia Studio operational audit and internal technical notes: https://github.com/mahkzmi/varia-studio/pull/16
- Varia Vision deployment and pilot-readiness audit: https://github.com/mahkzmi/VariaVision/pull/2
- Varia Carbon evidence-safe README and UI changes: https://github.com/mahkzmi/varia-carbon/pull/2

All three PRs are open and unmerged. Production code has not been changed by the Varia Studio or Varia Vision PRs. Varia Carbon's code change is proposed only on a branch; it has passed a Python syntax check but has not been runtime-tested with the model artifact.

## Launch gate
Varia Studio can resume daily business development when:
- primary website deployment and contact route are verified;
- the 18 CRM follow-ups are reviewed and assigned;
- first three LinkedIn posts are approved;
- Vision and Carbon public claims match verified evidence;
- Carbon deployment parity and Vision API reliability are checked;
- each international engagement has passed client, service, contracting and payment eligibility review.
