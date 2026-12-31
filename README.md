# Little Heroes – Big Values — v0.3.0

Progressive Web App for value-based education (ages 8–13). **Know → Feel → Choose → Practise → Become.**

## Try the pilot
`npm run dev` starts a dependency-free localhost server at http://localhost:8080/VBE/. `npm run test` validates content and progress operations; `npm run build` creates `dist/`; `npm run preview` serves the build; `npm run release` regenerates the integrity manifest and builds for review. Use `PORT=8081` to change the port. GitHub Pages continues to deploy the static root. A release must be reviewed, committed and tagged before publication.

Serve the root with HTTPS or localhost (for example, `python -m http.server 8000`). Do not open the HTML directly through a file URL. If GitHub Pages is enabled for main / root, the project will be published at https://skarthitw.github.io/VBE/.

## Available now
- 12 playable lessons in curriculum order, spanning three worlds; 52-week curriculum preview.
- Two age tracks, with different source-grounded retellings and everyday dilemmas.
- Five steps: Discover, Think, Choose, Remember, Mission. Feedback for each choice; no moral scores.
- Optional IndexedDB progress, legacy migration, resettable Character Garden, and JSON backup/merge restore.
- Parent/teacher discussion suggestions and Vedabase links.
- Manifest and offline shell; installation depends on browser support.

## Editorial status
The first 12 lessons link to passages consulted on Vedabase. The retellings are paraphrases, not quotations. Child-facing pilot content awaits review by a qualified scripture educator and supervised child usability testing. The remaining 40 weeks are planned, not playable. Illustrated scene art and recorded narration are not yet included; emoji are temporary visual cues.

## Files
- `content/lessons.json`: structured lesson content.
- `content/curriculum.json`: annual plan and lesson status.
- `docs/MASTER_BLUEPRINT.md` and `docs/EDITORIAL.md`: product and editorial standards.
- `docs/PILOT_REVIEW.md`: source matrix and review/beta checklist.

No accounts, advertising, public communication, analytics or collection of children's free-text reflections. Optional progress stores only stable explored-adventure IDs and age band in this browser. The host may have normal website access logs.

## Platform design (approved direction, not implemented yet)
- [Platform Master Architecture](docs/PLATFORM_ARCHITECTURE.md) — Kids, Parent, Academy and Admin portals, local-first data, protected premium content, release architecture.
- [Admin-managed Entitlements](docs/ADMIN_ENTITLEMENTS.md) — manual activation, renewal, expiry, sponsorship and access-only audit. Payments and receipts stay outside VBE; no payment gateway or checkout.
- [Development Tracker](docs/DEVELOPMENT_TRACKER.md) — phased milestones and acceptance gates.

## Next
Review first 12 lessons and caregiver guidance. Add original illustrations, narration/transcripts, true mini-games, more lesson-specific reflection, and expand the remaining curriculum in reviewed batches.

## Validation
Run `npm test` to check content, JavaScript syntax, release integrity and backup/migration logic. Transaction tests use a mock adapter; real browser, offline, multi-tab, mobile and educator checks remain required.

## Release and storage
App version 0.3.0 · content version 0.2.0 · database schema 1. New worker installations validate asset SHA-256 hashes before caching, and a waiting release can be applied outside an active lesson. The service worker does not delete unrelated caches. Update checks need connectivity. Cache cleanup does not delete IndexedDB. Local backups are merged, not destructive. Existing v0.2 opt-in progress is migrated only after a successful database transaction. Multiple tabs may operate on independent in-memory snapshots; concurrent editing is not yet synchronized. Close other tabs when restoring or clearing progress.

### Build 0.2.1
Versioned HTML asset and content requests ensure returning clients do not use the previous release's cached JavaScript or curriculum with the new page.

## v0.3.1 — Story world
Five illustrated three-chapter Srimad Bhagavatam retellings are the default experience. Wisdom Lab retains the 12 original activities and the existing progress schema. Ages 11–13 see an additional interpretive layer; optional modern choices and missions follow the final chapter. Device-local speech synthesis is available only when an English local voice is exposed by the browser. Story reading position is not persisted; no additional child data is collected. See [Story experience](docs/STORY_EXPERIENCE.md).

## v0.3.2 — Immersive storybook
Each of the 15 chapters has its own original WebP illustration, alt text and large image dialog. Swipe horizontally over chapter content on touch devices, or use chapter buttons. Continue Reading remembers the last open chapter per story in the session; opt in separately to keep reading places locally across reloads. Story positions are not part of Wisdom Lab backup and are never sent to a server. All chapter art is included in the verified offline shell.

## v0.3.3 — Scripture and illustration review
Review the [illustration audit](docs/ILLUSTRATION_AUDIT.md) for each of the 15 scenes and story covers. Chapter-specific source links appear below the reader; artistic simplifications and open editorial considerations are documented. Corrected chapter and cover assets are integrity-checked and cached with the same update policy.

## v0.3.4 — 10 stories / 30 chapters

The Story World now includes Gajendra, Ambarisha, Krishna and the fruit seller, Mother Yashoda and Krishna, and Jada Bharata, alongside the five original stories. Each has three original scene illustrations, a cover, scripture links, younger/older reading layers, optional reflection choices, a small safe mission and adult guidance. The [illustration audit](docs/ILLUSTRATION_AUDIT.md) documents new imagery and visual interpretations. The manifest builds its story assets from the content catalogue. All existing stories, reading IDs and Wisdom Lab progress remain compatible. No accounts, paid tiers or remote storage have been implemented yet.

## v0.3.5 — Ages 10–13 curriculum
All ten story IDs and 30 chapter positions, illustrations and scripture evidence remain stable. Story titles now connect each personality with a relevant life challenge. Every chapter includes an optional critical-thinking question; the 10–11 and 12–13 labels reuse the existing young/older track identifiers for progress and backup compatibility. Decision Lab offers ten fictional dilemmas, four consequence-based responses each, discussion prompts and practical optional missions. No decision, reflection or mission completion is stored. Human scripture educator review and supervised child usability testing remain pending.

New Prahlada-inspired icon in SVG and 192/512px PNG sizes, including maskable manifest entry. Local English narration prefers a known Indian English female-named voice and reads at 0.80× normal rate. Device voice availability varies; choose another installed local English voice when needed. No remote voice service or audio recordings are bundled.

## v0.3.6 — Ages 8–13, three learning levels
Discover (8–9): shorter faithful versions of all 30 chapters, simpler questions, ten fictional dilemmas with three choices each and ten safe missions, plus shorter versions of all twelve Wisdom Lab lessons. Reflect (10–11) retains full story text and original decision cases. Transform (12–13) retains the deeper scriptural reading layer. The existing young/older stored keys and all activity IDs are unchanged; Discover uses the young key plus an optional level marker, so older app builds can still read completed activities. Icon assets and playback preferences remain unchanged.

## v0.3.7 — Age Differentiation 2.0
All ten story adventures have independent fictional decision cases across Discover, Reflect and Transform: 30 scenarios, 110 distinct choice responses and 30 optional missions. Discover retains its three chapter questions and a separate optional decision reflection; Reflect includes three chapter questions and two decision reflections; Transform includes three differentiated deeper chapter questions and four decision reflections. Wisdom Lab has 36 differentiated dilemmas (108 choices), specific reflection questions and missions for each level. Original scriptural retellings and links remain unchanged; modern scenarios and reflections are interpretations. Transform missions are optional, private and safe, with caregiver support where needed. No new storage, personal data or scoring. Human editorial and supervised usability review remain pending.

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
