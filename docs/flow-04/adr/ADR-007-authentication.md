# ADR-007: Authentication: one account type, passwordless email one-time code

- Status: Accepted (autonomous, confidence 82%) for the method; the email sender is ADR-008 (owner decision)
- Date: 2026-12-08 · Stage: RUN FLOW 04, first pass

## Problem

The baseline has no account lifecycle (KA-061, KA-145): sign-up, sign-in, recovery and deletion are implied by
"synthetic client and trainer accounts", "sign-in session" [B:38] and "already signed-in client" [B:396].

## Constraints

- Minimum end-user setup [APF:15]; a client can start alone [B:3] or arrive from a trainer's link or code [B:472].
- Roles: client and trainer act on journals; visitors identify themselves only before booking or buying (deferred,
  [B:28]).
- Sessions must survive a gym workout and app relaunch (draft recovery, [B:390]); signed-in finishing [B:396].
- Installed web app (ADR-002): a link opened from an email app on iPhone can open in the browser rather than the
  installed app (inference; not verified in this session), splitting the session.
- Furniture Builder offered Google and email/password with reset (FB ADR-127 decision, ADR-135, ADR-136).

## Alternatives

| Option | End-user setup | Notes |
| --- | --- | --- |
| A. Email one-time code typed in the app (passwordless), magic link as a secondary path | Email only; no password to create or recover | Works inside an installed app; needs a reliable email sender (ADR-008) |
| B. Email + password | Email, password, verification, reset flow | More screens; password reuse risk; recovery still needs email |
| C. OAuth (Google, Apple) | One tap for users with those accounts | Provider apps and consent screens to configure; not every participant has or wants it; Apple sign-in setup needs a paid developer account (not verified) |
| D. Magic link only | Email only | The install/browser split above |

## Decision

Option A. One account type for every person. Sign-up and sign-in are the same step: enter email, type the code.
Sessions persist on the device and refresh silently. Recovery is signing in again with email. "Trainer" is a capability
on the account, not a separate account: in the pilot it is granted by the pilot operator for roster members (the roster
is frozen before the pilot [B:722]), so no self-declared trainer can request client data. OAuth (C) can be added later
without changing accounts.

Account deletion and data export flows are specified in FLOW 03/06 (ADR-021).

## Rationale

Fewest fields and decisions for 20 participants; no password storage; recovery equals sign-in.

## Consequences

- Sign-in depends on email delivery; ADR-008 must be decided before the pilot.
- The account id is the actor in every authorization check (ADR-009) and the subject of pilot events (ADR-016).

## Risks

- Codes landing in spam; mitigated by a custom sender with domain authentication (ADR-008).
- Session expiry mid-workout: drafts are kept locally (ADR-010) and saved after re-sign-in.

## Reversibility

High: adding passwords or OAuth later keeps the same user ids.

## Verification

FLOW 13: a synthetic client and trainer sign in by code on phone and desktop and keep the session open across relaunch
[B:38]; a non-roster account cannot be given the trainer capability by itself (SQL test).

## Dependencies

ADR-005, ADR-008. Used by ADR-009, ADR-016.
