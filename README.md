# Little Heroes – Big Values — v0.2.1

Progressive Web App for value-based education (ages 8–13). **Know → Feel → Choose → Practise → Become.**

## Try the pilot
Serve the root with HTTPS or localhost (for example, `python -m http.server 8000`). Do not open the HTML directly through a file URL. If GitHub Pages is enabled for main / root, the project will be published at https://skarthitw.github.io/VBE/.

## Available now
- 12 playable lessons in curriculum order, spanning three worlds; 52-week curriculum preview.
- Two age tracks, with different source-grounded retellings and everyday dilemmas.
- Five steps: Discover, Think, Choose, Remember, Mission. Feedback for each choice; no moral scores.
- Local-only, optional progress and resettable Character Garden.
- Parent/teacher discussion suggestions and Vedabase links.
- Manifest and offline shell; installation depends on browser support.

## Editorial status
The first 12 lessons link to passages consulted on Vedabase. The retellings are paraphrases, not quotations. Child-facing pilot content awaits review by a qualified scripture educator and supervised child usability testing. The remaining 40 weeks are planned, not playable. Illustrated scene art and recorded narration are not yet included; emoji are temporary visual cues.

## Files
- `content/lessons.json`: structured lesson content.
- `content/curriculum.json`: annual plan and lesson status.
- `docs/MASTER_BLUEPRINT.md` and `docs/EDITORIAL.md`: product and editorial standards.
- `docs/PILOT_REVIEW.md`: source matrix and review/beta checklist.

No accounts, advertising, public communication, analytics or collection of children's free-text reflections. Optional progress stores only lesson numbers in this browser. The host may have normal website access logs.

## Platform design (approved direction, not implemented yet)
- [Platform Master Architecture](docs/PLATFORM_ARCHITECTURE.md) — Kids, Parent, Academy and Admin portals, local-first data, protected premium content, release architecture.
- [Admin-managed Entitlements](docs/ADMIN_ENTITLEMENTS.md) — manual activation, renewal, expiry, sponsorship and access-only audit. Payments and receipts stay outside VBE; no payment gateway or checkout.
- [Development Tracker](docs/DEVELOPMENT_TRACKER.md) — phased milestones and acceptance gates.

## Next
Review first 12 lessons and caregiver guidance. Add original illustrations, narration/transcripts, true mini-games, more lesson-specific reflection, and expand the remaining curriculum in reviewed batches.

## Validation
Run `node tests/validate.cjs` to check the curriculum, lesson schema, source links, age variants, quiz structure, JavaScript syntax and core PWA assets. A full browser/offline install test and educator review remain required.

### Build 0.2.1
Versioned HTML asset and content requests ensure returning clients do not use the previous release's cached JavaScript or curriculum with the new page.
