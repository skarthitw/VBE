# v0.3 release and local data runbook
## Local development
1. Clone the repository, run Node.js 20+; no npm dependencies required.
2. Run `npm run dev`, then open http://localhost:8080/VBE/.
3. Run `npm test` before each code change is published.
4. If changing app assets, bump package.json and update app constants, versioned URL queries and service-worker cache version. Keep content revision separate. Run `npm run release` to regenerate release.json hashes, validate, and build into dist/. Review changes and commit/tag via GitHub. No production accounts or access-grant data in Git.
5. `npm run preview` serves the built directory. GitHub Pages is currently configured for the static root; retain this deployment workflow unless changed deliberately.

## Backup and migration
First v0.3 launch opens IndexedDB vbe-local, schema 1. If no record exists and legacy localStorage key vbe-progress-v2 contains valid opted-in completions, stable week IDs are written in a transaction before the original key is removed. Invalid legacy data is preserved with a warning. A disabled-state record contains no progress, so a stale legacy copy cannot re-enable remembering. If IndexedDB is unavailable, legacy progress can be read for the session and exported where valid; do not silently overwrite or delete it.
Grown-ups exports a small JSON file containing only stable completed IDs and age band; restore validates format and schema, rejects oversized files, and merges rather than removes progress. On restore, optional save remains opt-in; if off, restored data lasts until reload. User can reset their garden or disable remembering. Backup files are not encrypted; keep them on a trusted device.

## User acceptance tests
- On a v0.2.1 browser with opted-in sample progress, update to v0.3, confirm all previous flowers exist and refresh retains them.
- On a fresh device, complete an adventure with remembering off; refresh, verify no persistence. Enable remembering and verify reload retains it.
- Export backup, reset or use a separate trusted browser, restore and verify merged completion IDs and age preference. Try invalid and unsupported backup; ensure no existing progress is lost.
- Check for updates; no network should return a clear message. For a subsequent actual release, confirm update banner does not enable activation in an open lesson. Apply when ready, verify progress remains.
- Test offline after installation, then reconnect. Test different mobile platforms, keyboard and screen reader, valid migration and failure conditions, and simultaneous tabs. Concurrent tab changes are not synchronized in this pilot; close other tabs before restoring/clearing.
- Confirm only VBE cache keys are removed during worker activation. Validate asset hash failure keeps previous worker active.
- Source-check and educator-review pilot lessons before child-facing public launch.

## Release safeguards
The worker fetches release.json, checks app version and SHA-256 asset hashes, and caches all required resources before successful installation. A failed installation retains the old worker. It waits rather than calls skipWaiting during install; the in-app update button asks the waiting worker to activate, outside the player view in that tab. Other open tabs are not forcibly reloaded; close other active tabs for an orderly upgrade. Existing pre-0.3 clients may need a reload/close-and-reopen to obtain the new update mechanism.
