# VBE Platform Master Architecture
**Decision baseline:** 2026-12-30 · Design approved in principle; implementation pending

## Vision
One value-based education platform for children ages 8–13, with four related experiences:
- **VBE Kids:** age-specific adventures, games, lessons, personal character garden and offline learning.
- **VBE Parent:** guardian-managed accounts, child profiles, learning progress, access-plan status and support.
- **VBE Academy:** scoped management of groups and assignments for schools, temples and learning centres.
- **VBE Admin:** account lifecycle, subscription entitlements, plans, content review, publishing, version management and audit.

## Key business decision: payments outside VBE
VBE does not collect, process, initiate or confirm money transfers. No checkout, card/UPI collection, gateway, payment webhook, automated billing or auto-renewal will be built into the platform. An authorized administrator confirms membership arrangements through the organization's external process and then grants or extends **access** inside VBE. Sponsored and complimentary access follow the same entitlement path. Any financial receipts, reconciliation and accounting stay outside VBE.

Subscription means a time-bound authorization to use content, not a financial transaction. The platform stores the plan, start/end, access state, an optional operational note without sensitive payment details and the identity of the administrator who made the change. Do not upload receipts, payment screenshots, banking information or children’s personal information. No price or billing interval is hardcoded: an external membership arrangement can be monthly, quarterly, annual or sponsored.

## Logical architecture
```mermaid
flowchart TD
  Kids[VBE Kids] --> API[Authenticated platform API]
  Parent[VBE Parent] --> API
  Academy[VBE Academy] --> API
  Admin[VBE Admin] --> API
  API --> DB[(Account, entitlement, content and progress database)]
  API --> Storage[Protected premium content]
  Kids <--> Local[(Device: IndexedDB and app caches)]
  External[External membership / payment process] --> Human[Authorized administrator]
  Human --> Admin
  GitHub[GitHub: reviewed source and release manifest] --> Deploy[Static PWA deployment]
  Deploy --> Kids
```

GitHub Pages can host a static frontend and public/free assets. It must never be the authorization boundary, identity database, private content vault or financial ledger. Premium content is delivered from private backend storage only after backend authorization. A prospective technical choice is a managed PostgreSQL/auth/storage backend such as Supabase; confirm the service, hosting region, guardian privacy obligations and costs before provisioning. Use a server-side API or database policies for all protected operations; do not embed administrator or service credentials in a client or GitHub.

## Scope and roles
- **Guardian:** verified adult account; creates/manages associated child profiles, selects age band, manages optional sync, sees a summary of their own profiles and their membership status.
- **Child profile:** pseudonymous label and age band only; no separate email, contact details, precise birthdate or password required by default. No public profile, chat, advertising, purchases or access-management controls.
- **Teacher:** access only to assigned group membership and necessary learning participation; no ability to see private child reflections or arbitrary accounts.
- **Centre administrator:** manages invitations, groups and access grants only in assigned centre and within delegated plan authority.
- **Platform administrator:** manages authorized global account/access actions and content workflow; individual roles can be separated into membership admin, content editor/reviewer and release operator.
- **Super administrator:** manages role assignment, global plan definition and emergency suspension. Require MFA for privileged roles and auditable approvals for elevated roles. No routine super-admin access for ordinary support.

## Plan catalogue (configurable; prices deliberately not set)
| Plan | Scope | Illustrative access |
|---|---|---|
| Explorer | Profile or guardian | Free starter lessons, basic missions/garden |
| Wisdom Explorer | Individual profile | Premium adventures, illustrations, narrated lessons, games |
| Wisdom Family | Guardian | Premium access for up to a configured number of associated profiles |
| VBE Academy | Centre | Allocated seats for enrolled profiles; assignments and teacher resources |
| Sponsored/complimentary | Authorized grant | An existing plan granted without a VBE financial transaction |

A sponsor grant does not create a distinct content tier unless the administrator intentionally defines one. Plan feature flags and content classification can change only through controlled catalogue versions. Preserve currently granted contractual access unless an authorized administrator explicitly changes it.

## Local-first data and synchronization
- Use IndexedDB for local progress, non-sensitive preferences, stable content identifiers and migration metadata; use Cache Storage for offline shell/public media.
- Child's detailed choices or sensitive reflections are not required; store only completed lesson IDs, quiz learning milestones and selected garden rewards. If participation is synced, guardian opt-in and transparent notice are required; minimize fields, provide export/deletion controls.
- Preserve progress independently from account/entitlement states. Expiration may prevent new premium access but never erase learning history or free content.
- Use versioned migrations and backups, never clear all browser storage on update. Limit cleanup to VBE-owned caches and obsolete assets.
- Offline premium access requires a short-lived, server-issued, signed entitlement snapshot with a bounded offline validity window; recommendation: up to 7 days or paid expiry, whichever comes first, configurable by admin policy. Use trusted server time at issuance and handle clock rollback cautiously. The client is not a secure DRM system; revocation can be delayed until reconnect or offline expiry, and previously downloaded files cannot be guaranteed unrecoverable from a device. Remove expired cached premium assets where practical and avoid persistent signed URLs.
- Free content and essential security/application updates are available to every user. Provide clear update notices, install only outside active lessons, and maintain a rollback-safe versioned shell.

## Separate release lifecycles
- App semver (e.g. 0.3.0), independent content revision (e.g. 2026.12.30.01), database schema version (integer).
- A release manifest identifies minimum compatible shell/schema, public content version, asset integrity hashes, rollout state and changelog.
- Editorial workflow: draft → source checked → qualified educator reviewed → approved → beta → published / withdrawn.
- Deployment uses validated GitHub commits and version tags. Support preview/staging, release history, rollback to previous compatible shell/content, and a documented migration recovery strategy.
- Content references stable lesson/quiz IDs; never reuse an ID to mean a different lesson. Do not reset progress when adding new versions.
- Access control: API checks authorization for every protected content request, including media. No public GitHub copies of premium production content.

## Child privacy and safety
Apply data minimization and guardian control by design. No ads, public leaderboards, direct messaging, unrestricted uploads or child-facing purchase prompts. No collection of contact information, exact birthdates, journal entries or sensitive behavioural profiles by default. Before production, review applicable child-data laws, guardian consent, data retention/deletion, safeguarding, accessibility, content rights, backup/security and incident response with qualified advisors. This design alone is not a compliance certification.

## Release status
Current production pilot is 0.2.1, with twelve source-checked lessons awaiting educator sign-off and basic optional local progress. This document is a design specification, not an implemented backend or live subscription system. See [Admin entitlement workflow](ADMIN_ENTITLEMENTS.md) and [Development tracker](DEVELOPMENT_TRACKER.md).
