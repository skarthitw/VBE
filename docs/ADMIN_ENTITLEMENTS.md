# Admin-managed subscription and entitlement workflow

## Scope
Payment management is strictly external. Admins confirm an external membership or complimentary arrangement and use VBE to control access only. There are no financial transactions, payment receipts, gateway credentials, webhook events or checkout screens in VBE.

## Proposed account/access states
Account: invited → active → suspended → reactivated; deleted via controlled privacy workflow.
Entitlement: scheduled → active → expired; active/scheduled may be revoked. Suspended accounts cannot use premium or protected account services. Public/free learning remains accessible without login if configured. Expiry is evaluated against server time, not dependent on a scheduled job.

## Admin experience
1. Find an existing verified guardian/centre account or send an adult account invitation.
2. Select a plan, subject (guardian/child profile/centre seat), effective start/end dates and grant type (membership confirmed externally, complimentary, sponsored, trial).
3. Preview scope, profile/seat count and time interval; confirm that the external membership process has been completed when applicable. Do not attach receipts or bank details.
4. Submit to backend. Validate administrator authority, subject scope, valid catalogue version, date range, seat limit, idempotency key and overlap rules in one transaction.
5. Show an access-only confirmation to the adult account. Record an immutable audit event with operator, action, time, prior/new non-sensitive fields and reason code.
6. Synchronize entitlement on the next online launch. Children see available learning content rather than prices or billing notices.

### Actions
| Action | Business rule |
|---|---|
| Activate | Set valid start/end; authorize only when start <= server now < end |
| Schedule | Effective date can be in future; current access remains independent |
| Renew | Extend existing active grant from its end date; expired grant starts on renewal date unless an authorized future start is specified |
| Change plan | Explicit effective date and preview; no accidental overlap/shortening; preserve prior audit history |
| Complimentary/sponsored | Same entitlement enforcement; select grant type and authorizing role; no external payment required |
| Revoke | Immediately deny backend access; possible delayed offline denial until entitlement snapshot expiry |
| Suspend account | Deny protected account services independent of grant state; preserve records and progress |
| Reactivate | Reevaluate existing grant; no automatic extension |
| Expire | Evaluate server timestamp; never delete progress |
| Correct mistake | Create auditable amendment; no silent overwrite or destructive history deletion |

Use a half-open interval [starts_at, ends_at) and store UTC timestamps; display in the administrator's local timezone, including the intended date/time. Avoid ambiguous date-only expiry. Renewal retries use the same idempotency key to avoid duplicate extensions. Centre plans use seat allocation limits including active and reserved/scheduled assignments. Individual/family/academy combined access policy: effective feature access is the union of currently valid grants for that subject, subject to suspension or revoked grant. Do not let one expired grant disable another valid grant.

## Proposed entity/data model
Implementation pending. IDs are opaque; public links never embed sensitive data.
| Entity | Minimum fields |
|---|---|
| accounts | id, auth_user_id, role, status, created_at |
| child_profiles | id, guardian_account_id, pseudonymous label, age_band, status |
| centres | id, display_name, status |
| centre_memberships | centre_id, account_or_profile_id, scoped_role, status |
| plan_versions | id, plan_key, version, subject_scope, features, seat_limit, status |
| entitlement_grants | id, plan_version_id, subject_kind, subject_id, starts_at, ends_at, grant_type, state, created_by, created_at, updated_at |
| seat_allocations | grant_id, profile_id, allocation_status, effective interval |
| progress | profile_id, stable_activity_id, completion_state, updated_at, optional sync version |
| content_catalogue | stable_activity_id, content_revision, editorial_state, required_feature, storage_key |
| release_manifest | app_version, content_version, minimum_schema, rollout_state, asset digests |
| audit_events | event_id, actor_id, action, subject_key, reason_code, before_after, server_timestamp, idempotency_key |

Avoid storing monetary amount, payment instrument, transaction payload, card/UPI data or editable financial ledger. If operations later need reconciliation, keep it separate and review privacy/access requirements before introducing any external reference into the platform. Audit notes and logs must not contain sensitive free-text.

## Permissions & security
- Closed-by-default backend authorization, scoped guardian/centre relationships and MFA for privileged accounts.
- Never trust a frontend role label or query parameter; validate server-side session and grant.
- Child profiles are not administrative users. Parent/teacher can see only authorized, necessary learning summaries.
- Membership admins cannot edit or publish lessons, and content editors cannot grant subscriptions, unless explicitly given the separate role.
- Platform invite/role changes use audited authorization and revocable sessions; no hardcoded credentials in the repo.
- Premium storage is private; time-limited URLs should be issued only after a valid authorization check, with no long-lived public caching.
- Define operational review and backup/restore plan before launching.

## Acceptance tests for implementation
- Free user cannot obtain a protected asset by direct URL or API.
- Valid grant enables the correct feature set; future grant does not enable early.
- Renewal is exactly-once for a repeated idempotency key; new expiry is correct.
- Expiry leaves local and synchronized progress intact; renewal restores access.
- Admin cannot grant a plan outside centre/role scope; guardian cannot view other children.
- Family/academy limits enforced atomically under concurrent requests.
- Revocation and suspension enforce online access immediately and invalidate stale snapshots on reconnect.
- Offline grace does not extend beyond signed expiry; cached premium material is handled according to policy.
- Account deletion/guardian controls execute the agreed retention policy.
- Audit records have actor, timestamp, prior/new state and reason without payment or child-sensitive details.
- No payment form, checkout page, payment credentials, receipts or billing webhook exists in VBE.
