# Varia Studio — Operational Readiness Audit
**Audit date:** 2026-12-02  
**Scope:** public website, CRM, operating tasks, LinkedIn pipeline, Varia Vision and Varia Carbon.

## Executive status

The current website is a credible founder-led applied agricultural technology studio site. It already explains bounded engagements, distinguishes internal prototypes from customer work, and discloses Iran-based eligibility checks. Do not redesign it from scratch.

### Verified infrastructure
- Website repository: `mahkzmi/varia-studio`, default branch `main`.
- Frontend: React 18 + Vite 6 + Tailwind 3.
- Vercel has two similarly named projects:
  - `variastudio` → `variastudio.vercel.app`
  - `varia-studio` → `varia-studio-two.vercel.app`
- The primary site URL currently used by the studio is attached to the `variastudio` project. Do not delete the duplicate project until repository linkage, environment variables, domain routing and production target are reviewed.
- Supabase project `varia-os` is ACTIVE_HEALTHY.

### CRM snapshot (read-only audit)
- Companies: 82
- Leads: 96 (77 researching, 16 contacted, 1 disqualified, 1 pilot, 1 proposal)
- Contacts: 22
- Activities: 26
- Follow-up rows: 0
- Message drafts: 89 (72 draft, 16 sent, 1 approved)
- Operating tasks: 123 (61 queued, 58 succeeded, 4 failed); all 61 queued tasks are overdue by their `run_at` timestamp at audit time.
- Content drafts before this campaign: 2.
- Five new LinkedIn company-page drafts have been added to Supabase under campaign `studio_relaunch_dec_2026`. They remain drafts and have not been published.

### Immediate CRM decisions
1. Keep all existing company, lead, contact and activity records.
2. Do not bulk-delete or auto-close queued tasks. First inspect task payloads and idempotency keys; 61 overdue queue items may represent stale automation, not founder to-dos.
3. Prioritize the 16 contacted leads and the one pilot / one proposal record for manual review.
4. Build follow-up records from verified next actions; current follow-up table has zero rows.
5. Deduplicate only after matching domain + company identity; retain audit trail.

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

Five initial company-page drafts are stored in Supabase with campaign tag `studio_relaunch_dec_2026`. Do not publish without founder approval.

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
The public site describes an experimental RGB aerial-imagery weed-detection workflow with FastAPI and ONNX deployment, single deployed weed class, and field validation pending. Keep this status until fresh tests establish otherwise.

### Varia Carbon
The public site describes research into SOC estimation from environmental/geospatial predictors and says validation must be rebuilt. The legacy repository README contains claims about MRV, cost savings, broad scale and predictive performance that are not established by the current audit. Those claims must not be used in sales copy until the validation protocol, data provenance, leakage checks, independent test and uncertainty analysis are documented.

## Launch gate
Varia Studio can resume daily business development when:
- primary website deployment and contact route are verified;
- CRM contacted / pilot / proposal records have a next action;
- task queue is understood and stale jobs are not confused with to-dos;
- first three LinkedIn posts are approved;
- Vision and Carbon public claims match verified evidence;
- each international engagement has passed client, service, contracting and payment eligibility review.
