# VBE development and release tracker

Baseline: 2026-12-30. Status definitions: **Done** = verified artifact or approved design decision; **Planned** = not implemented; **In review** = awaiting human review/verification.

| ID | Milestone | Deliverable | Status | Acceptance gate |
|---|---|---|---|---|
| A01 | 0.2.1 | 12 lessons, source-linked, two age tracks, garden and parent guidance | Done (pilot) | Published on GitHub Pages, sample browser path verified |
| A02 | 0.2.1 | Qualified educator review of pilot lessons | In review | Review each scriptural link, retelling, dilemma and mission |
| A03 | 0.2.1 | Complete offline/mobile/accessibility matrix | Planned | Real device and offline reload tests, keyboard and screen-reader review |
| A04 | Design | Four-portal architecture | Done (design) | [Architecture](PLATFORM_ARCHITECTURE.md) |
| A05 | Design | External payment + admin-managed subscription decision | Done (design) | [Admin entitlement workflow](ADMIN_ENTITLEMENTS.md); no checkout or payment integration |
| A06 | 0.3 | Versioned IndexedDB store, stable IDs and legacy localStorage migration | In review (implemented; device validation pending) | Preserve all existing lesson completions; test schema migration and safe failure |
| A07 | 0.3 | Local backup/import/reset with validation | In review (implemented) | Round-trip progress; invalid/incompatible import fails without data loss |
| A08 | 0.3 | Update manager, independent app/content/schema versions | In review (implemented) | New version waiting notification; no mid-lesson update, no unrelated cache deletion |
| A09 | 0.3 | Development terminal commands and GitHub CI validation | In review (local command suite implemented; CI/tag pending verification) | npm scripts, reproducible build, validation before deploy, release tags and changelog |
| A10 | 0.4 | Backend selection, privacy and security plan | Planned | Confirm backend service, privacy review, threat model, costs and guardian flow |
| A11 | 0.4 | Guardian authentication and child profiles | Planned | Authenticated/scoped data, guardian management, minimal data and account recovery |
| A12 | 0.4 | Optional guardian-approved progress synchronization | Planned | Conflict strategy, consent and delete/export controls; offline learning still works |
| A13 | 0.5 | Admin role MVP, accounts, centres and role scopes | Planned | Test cross-account denial, administrative MFA and audit log |
| A14 | 0.5 | Content Studio and source review gates | Planned | Draft/review/approval/withdrawal and protected publishing |
| A15 | 0.6 | Plan catalogue, external-membership activation/renewal/expiry/revocation | Planned | Server-enforced date/seat/feature grants; external payment only |
| A16 | 0.6 | Protected premium content and bounded offline entitlements | Planned | Direct-link denial, expiry, revocation on reconnect, offline grace limits |
| A17 | 0.7 | Family and academy profile/seat assignment | Planned | Scoped centres, teacher assignment, quota/concurrency tests |
| A18 | 0.7 | Admin support and access-only reports | Planned | No amount, payment details, receipt or gateway integration |
| A19 | 0.8 | New chapters, original illustrations, audio and games | Planned | Editorial clearance, asset rights, captions/transcripts, tests |
| A20 | 0.9 | Security, privacy, accessibility and supervised beta | Planned | Independent review, incident/rollback drills, consent and deletion workflows |
| A21 | 1.0 | Production launch | Planned | All required security, editorial and pilot acceptance gates cleared |

## Version gates
- No real child accounts or production premium content until authentication, privacy review and authorization are verified.
- No access grant or role data in the public repository; use only test fixtures without personal data.
- Keep children’s progress across application/content release and membership status changes.
- Do not force subscriptions or payment prompts on children.
- **Next build: v0.3 local-first foundation** (A06–A09), followed by backend/authentication and admin workflows.


## v0.3.1 story-first pilot
- [x] Five stories / 15 chapters with two age layers, original covers, optional choices and mission, caregiver discussion guides.
- [x] Retain Wisdom Lab, local garden, backup format and schema.
- [x] Include story data, code and images in hashed offline release.
- [ ] Parent/teacher and scripture review, child usability testing, diverse device/audio validation.
- [ ] Guardian accounts, admin entitlements and subscription management (future; payment handled externally).

## v0.3.2 immersive storybook
- [x] 15 distinct chapter scenes, full-size modal, alt text, WebP optimization and hashed shell assets.
- [x] Mobile swipe, chapter controls and optional local save of reading places; independent of Wisdom Lab data model.
- [ ] Human review of imagery and narration, diverse device swipe/offline/audio UX, guardian accounts and admin-managed subscription entitlements.

## v0.3.3 — Visual fidelity review
- [x] Review all 15 chapter scenes and five story covers, with chapter-level evidence and documented visual corrections.
- [x] Verify Govardhan left little finger in chapter and cover; retain same data schema and local reading positions.
- [ ] Qualified devotee/educator review of artistic details and age-appropriate interpretation before formal instructional publication.

## v0.3.4 — Story World expansion
- [x] Add five new adventures and 15 illustrated chapters, verified scene references and caregiver notes; preserve original five stories.
- [x] Maintain local bookmark compatibility, 12 Wisdom Lab lessons and release integrity gate.
- [ ] Human devotional/editorial review, real-device accessibility and sustained offline tests.
- [ ] Next content milestone: 15 stories / 45 chapters; longer-term goal 52 weekly stories.
- [ ] Backend guardian/authenticated admin entitlement management remains planned; external payment decision unchanged.

### v0.3.5 — Ages 10–13 curriculum
Revised titles, reflection prompts, Decision Lab and missions. Existing chapter order and storage schema retained. Educator and supervised child usability review remain pending.

### v0.3.6 — Three learning levels
Restored 8–13 range, added Discover track and compatible preference marker. Reflect and Transform retain prior content. Human editorial and supervised child usability review remain pending.

### v0.3.7 — Age Differentiation 2.0
Independent story decisions and missions across Discover, Reflect, Transform; differentiated Wisdom Lab reflection and decision activities. Original scripture source links and narratives retained; editorial and supervised child usability review remain pending.

## v0.3.8 — Immersive Storytelling

All 30 chapters across 10 adventures now share a full, accessible narrative (182–206 words per chapter). Reflect adds a devotional understanding layer (235–267 words total); Transform adds the existing deeper text and a new reflection (324–359 words total). Original summaries and all existing questions, missions, decisions, verse links, illustrations, IDs and storage keys remain preserved. The reader uses short paragraphs, and on-device narration reads the selected layers at the existing 0.80 speed. Wisdom Lab and icons are unchanged. Retellings are original paraphrases; human devotional editorial review and Android voice verification remain pending.

## v0.3.9 — Little Bhakti Hero

Approved mascot artwork now appears in the Android launcher, favicon, header, home screen and story completion. Separate maskable icon; stable manifest identity and progress schema. Existing ten stories and all 30 chapters unchanged. Physical Android launcher refresh and voice verification remain device-dependent.

## v0.4.0 — Five new devotional adventures

Added Rantideva, Nārada, Kāliya, the brāhmaṇas’ wives and Parīkṣit (15 new chapters, 15 illustrations, 15 distinct age-level decision scenarios, 15 optional missions). All previous ten story records and IDs preserved byte-for-byte at the data-object level. All three reading levels use the complete accessible narrative. New illustrations are generated artistic interpretations; scriptural chapter sources and scene references are attached. Independent human devotional/editorial review remains pending. Mascot artwork and launcher icon version remain v0.3.9; storage schema remains 1.

## v0.4.1 — Small-size icon refinement

Retains the approved full-size welcome mascot and story-completion artwork without changes. Introduces a dedicated high-contrast, face-first icon for Android launchers, maskable icons, favicon, and the slightly larger in-app header. New icon filenames and versioned manifest URLs allow Chrome to detect the change without changing app identity. All 15 stories, content version 0.4.0, progress schema, and bookmarks remain unchanged. Android launcher refresh still depends on Chrome/OS.

## v0.4.2 — Face-only gold-framed icon

Dedicated face-only portrait with warm-gold framing for compact launcher icons, favicon and in-app brand icon, following the approved close-cropped reference. New icon filenames and versioned manifest URLs; Android may apply its own mask. The full welcome mascot, all 15 stories, 45 chapters, content version 0.4.0 and progress schema remain unchanged.
