# FLOW 05 — Navigation, app shell and routes

- Stage: RUN FLOW 05 (senior UI engineering), run 2026-12-08. Baseline `docs/baseline/Ritm-baseline.md`, sha256
  `296dccef2d216d64406132a728ce7784bf63672d1a1f35545c257da7cbfbc0c7`.
- Inputs: `docs/flow-03/*` (functional specs, rules, journeys, state models, decisions), `docs/flow-04/domains.md`,
  `docs/flow-04/adr/*`, `docs/flow-02/features.json` (26 eligible features). FLOW 04 data model and contracts were being
  written in parallel and were not read; use-case names here are **provisional** and FLOW 09 reconciles them with
  `docs/flow-04/contracts.md`.
- Citation form: `[B:n]` baseline line; `F-nnn` feature; `AC-…`, `BR-…`, `D-3xx`, `OPEN-3xx` from FLOW 03; `ADR-0NN` from
  FLOW 04; `SCR-…`, `CMP-…`, `UI-D…` from this stage. Copy keys (`k:…`) are defined in `screens.md` › Copy register.
- Scope: only the 26 eligible features. Deferred, conditional and blocked features get no route, no screen and no
  placeholder. Eligibility is not approval: a route whose feature is not selected by the owner is not mounted (ADR-015,
  `src/app/features.ts`).

## 1. App shell

```text
Phone, 390 px                                   Desktop, 1280 px
┌──────────────────────────────┐               ┌───────────┬──────────────────────────────────────────┐
│ [CMP-002 TopBar]             │               │ CMP-003   │ [CMP-002 TopBar: title · Cont]           │
│ ritm.   <screen title>  Cont │               │ NavRail   ├──────────────────────────────────────────┤
├──────────────────────────────┤               │ ritm.     │ [CMP-004 StatusBanner: offline/expired]  │
│ [CMP-004 StatusBanner]       │               │ Jurnal    │                                          │
├──────────────────────────────┤               │ Mâncare   │  <main id="main"> screen content,        │
│ <main id="main">             │               │ Antrena-  │  max width 720 px for forms and lists,   │
│  screen content, one column  │               │  mente    │  two panes only where a screen says so   │
│                              │               │ Conexiuni │                                          │
├──────────────────────────────┤               │           │                                          │
│ [CMP-003 NavBar] 4 items     │               │           │                                          │
│ Jurnal Mâncare Antren. Conex.│               │           │                                          │
└──────────────────────────────┘               └───────────┴──────────────────────────────────────────┘
```

- `CMP-001 AppShell` owns: the skip link `k:shell.skip` "Sari la conținut" (Skip to content) [P]; the top bar with the
  wordmark "ritm." [B:885] (a link to `/jurnal` named `k:shell.homeLink` "ritm. — Jurnal" (ritm. — Journal) [P]) and the account button `k:nav.account` "Cont" (Account) [P]; the status banner; the primary
  navigation; the toast region (`CMP-015`, one `aria-live="polite"` region); the route outlet.
- Signed-out routes (`/autentificare`, the not-found page) render the shell **without** the navigation and the account
  button.
- The active workout route `/antrenamente/activ` keeps the navigation visible; leaving it does not end the workout
  (the draft is on the device, D-316), and the `Jurnal` and `Antrenamente` screens show "Continuă antrenamentul".
- Primary navigation, 4 destinations, the same for every account (one account type, ADR-007):

| Order | Label (copy key) | Path | Screen | Icon (bundled SVG) |
| --- | --- | --- | --- | --- |
| 1 | `k:nav.journal` "Jurnal" (Journal) [B:873] | `/jurnal` | SCR-010 | notebook |
| 2 | `k:nav.food` "Mâncare" (Food) [P] | `/mancare` | SCR-011 | bowl |
| 3 | `k:nav.workouts` "Antrenamente" (Workouts) [P] | `/antrenamente` | SCR-020 | dumbbell |
| 4 | `k:nav.connections` "Conexiuni" (Connections) [P] | `/conexiuni` | SCR-030 | people |

- Phone (< 1024 px): a bottom `NavBar` with 4 items of equal width (97.5 px each at 390 px); label under the icon,
  never wrapped, never truncated. Desktop (≥ 1024 px): a left `NavRail` 200 px wide with icon and label in a row.
- The current destination has `aria-current="page"`; matching is by path prefix (`/mancare/2026-12-07` keeps
  "Mâncare" current; `/conexiuni/client/…` keeps "Conexiuni" current).

## 2. Navigation hierarchy

```text
/ ─► redirect: signed in → /jurnal ; signed out → /autentificare
Signed out
└── /autentificare ........................ SCR-001 Sign in (email + code)
Signed in (any account)
├── /jurnal ............................... SCR-010 Journal today (hub)
├── /mancare ─► redirect /mancare/<today>
│   ├── /mancare/:data .................... SCR-011 Food day
│   ├── /mancare/adauga ................... SCR-012 Label entry (new; ?data= ?copiaza= ?inlocuieste=)
│   ├── /mancare/energie .................. SCR-013 Energy only (?data=)
│   ├── /mancare/intrare/:id .............. SCR-014 Entry detail
│   └── /mancare/intrare/:id/editeaza ..... SCR-012 Label entry (edit mode)
├── /antrenamente ......................... SCR-020 Workouts (start/continue, history)
│   ├── /antrenamente/activ ............... SCR-021 Active workout
│   │     dialogs: SCR-024 exercise picker, SCR-025 plates, SCR-026 rest timer, SCR-027 reminder, SCR-028 rename
│   ├── /antrenamente/sesiune/:id ......... SCR-022 Session (client)
│   └── /antrenamente/calendar/:luna ...... SCR-023 Calendar (luna = YYYY-MM; /antrenamente/calendar → current month)
│         dialog on SCR-020/SCR-010: SCR-029 continue or discard
├── /conexiuni ............................ SCR-030 Connections (my trainers; my clients if trainer capability)
│   ├── /conexiuni/antrenor/:relatieId .... SCR-033 Sharing with a trainer (dialog SCR-034 confirm change)
│   ├── /conexiuni/invita ................. SCR-040 Invite a client            [trainer capability]
│   ├── /conexiuni/invitatii .............. SCR-041 Pending invitations        [trainer capability]
│   └── /conexiuni/client/:relatieId ...... SCR-042 Client page (dialog SCR-043 preparation note) [trainer capability]
│       ├── …/sesiune/:sesiuneId .......... SCR-044 Client session (trainer view, notes)  [trainer capability]
│       └── …/mancare/:data ............... SCR-045 Client food day (trainer view)        [trainer capability]
├── /invitatie ............................ SCR-031 Enter invitation code
├── /invitatie/:token ..................... SCR-032 Invitation acceptance (deep link)
└── /cont ................................. SCR-002 Account
    ├── /cont/import ...................... SCR-050 Import 1/5: file and format
    │   ├── /cont/import/coloane .......... SCR-051 Import 2/5: column mapping
    │   ├── /cont/import/exercitii ........ SCR-052 Import 3/5: exercise links
    │   ├── /cont/import/previzualizare ... SCR-053 Import 4/5: preview
    │   └── /cont/import/rezultat ......... SCR-054 Import 5/5: result
    └── /cont/export ...................... SCR-055 Export workouts CSV
*  (no match) ............................. SCR-003 Page not found
```

## 3. Route table

Path segments are Romanian without diacritics (URL-safe ASCII); visible labels keep diacritics. `:data` is an ISO civil
date `YYYY-MM-DD` (ADR-013); `:luna` is `YYYY-MM`. An invalid `:data` or `:luna` renders SCR-003. Auth: **S** = signed
in, **O** = signed out only (a signed-in visit redirects to `/jurnal`), **T** = signed in with the trainer capability.
Feature gate = the feature ids that must be enabled in `src/app/features.ts` (ADR-015) for the route to be mounted.

| ID | Path | Screen | Auth | Role | Feature gate | Owner (ui folder) | URL state |
| --- | --- | --- | --- | --- | --- | --- | --- |
| RT-01 | `/` | redirect | — | — | F-001 | app | — |
| RT-02 | `/autentificare` | SCR-001 | O | any | F-001 | identity | `?next=` (same-origin path only) |
| RT-03 | `/cont` | SCR-002 | S | any | F-001 | identity | — |
| RT-04 | `*` | SCR-003 | — | — | — | app | — |
| RT-05 | `/jurnal` | SCR-010 | S | any | F-017 or F-018 | app (composes food, strength, consent) | — |
| RT-06 | `/mancare` | redirect to `/mancare/<today>` | S | client | F-017 | food | — |
| RT-07 | `/mancare/:data` | SCR-011 | S | client | F-017 | food | `:data` |
| RT-08 | `/mancare/adauga` | SCR-012 | S | client | F-014 (copy mode F-032; replace mode F-033) | food | `?data=`, `?copiaza=<entryId>`, `?inlocuieste=<entryId>` |
| RT-09 | `/mancare/energie` | SCR-013 | S | client | F-033 | food | `?data=` |
| RT-10 | `/mancare/intrare/:id` | SCR-014 | S | client | F-017 | food | `:id` |
| RT-11 | `/mancare/intrare/:id/editeaza` | SCR-012 | S | client | F-014 | food | `:id` |
| RT-12 | `/antrenamente` | SCR-020 | S | client | F-018 | strength | — |
| RT-13 | `/antrenamente/activ` | SCR-021 | S | client | F-018 | strength | — (draft from device store) |
| RT-14 | `/antrenamente/sesiune/:id` | SCR-022 | S | client | F-018 | strength (composes coaching) | `:id` |
| RT-15 | `/antrenamente/calendar` | redirect to current month | S | client | F-045 | strength | — |
| RT-16 | `/antrenamente/calendar/:luna` | SCR-023 | S | client | F-045 | strength | `:luna` |
| RT-17 | `/conexiuni` | SCR-030 | S | any | F-020 | consent | — |
| RT-18 | `/conexiuni/antrenor/:relatieId` | SCR-033 | S | client of that relationship | F-021 | consent | `:relatieId` |
| RT-19 | `/conexiuni/invita` | SCR-040 | T | trainer | F-020 | consent | — |
| RT-20 | `/conexiuni/invitatii` | SCR-041 | T | trainer | F-067 | consent | — |
| RT-21 | `/conexiuni/client/:relatieId` | SCR-042 | T | trainer of that relationship | F-020 (pinned note F-068) | coaching | `:relatieId` |
| RT-22 | `/conexiuni/client/:relatieId/sesiune/:sesiuneId` | SCR-044 | T | trainer of that relationship | F-022 | coaching | `:relatieId`, `:sesiuneId` |
| RT-23 | `/conexiuni/client/:relatieId/mancare/:data` | SCR-045 | T | trainer of that relationship | F-017, F-021 | food | `:relatieId`, `:data` |
| RT-24 | `/invitatie` | SCR-031 | S (signed out → RT-02 with `next`) | client | F-020 | consent | — |
| RT-25 | `/invitatie/:token` | SCR-032 | S (signed out → RT-02 with `next`) | client | F-020 | consent | `:token` |
| RT-26 | `/cont/import` | SCR-050 | S | client | F-023 | transfer | — |
| RT-27 | `/cont/import/coloane` | SCR-051 | S | client | F-023 | transfer | — |
| RT-28 | `/cont/import/exercitii` | SCR-052 | S | client | F-023 | transfer | — |
| RT-29 | `/cont/import/previzualizare` | SCR-053 | S | client | F-023 | transfer | — |
| RT-30 | `/cont/import/rezultat` | SCR-054 | S | client | F-023 | transfer | — |
| RT-31 | `/cont/export` | SCR-055 | S | client | F-060 | transfer | — |

Dialog screens (no route, opened over a parent route; they push one history entry so the system Back closes them,
section 6):

| ID | Dialog | Parent screens | Feature |
| --- | --- | --- | --- |
| DL-01 | SCR-024 Choose an exercise | SCR-021 | F-007 |
| DL-02 | SCR-025 Plates per side | SCR-021 (from the load field) | F-051 |
| DL-03 | SCR-026 Rest timer | SCR-021 (exercise options) | F-048 |
| DL-04 | SCR-027 Personal reminder | SCR-021 (exercise options) | F-056 |
| DL-05 | SCR-028 Rename exercise | SCR-021 (exercise options) | F-007 |
| DL-06 | SCR-029 Continue or discard | SCR-010, SCR-020 | F-008 |
| DL-07 | SCR-034 Confirm sharing change | SCR-033 | F-021 |
| DL-08 | SCR-043 Preparation note | SCR-042 | F-068 |

"Role" is the role the actor plays on that route; it is not an account type. "client" routes are open to every signed-in
account because every account owns its own journal (F-001 AC-F001-01).

## 4. Client role and trainer role (one account type, ADR-007)

- Every account is a client of its own journal. The **trainer capability** is a server-held flag on the account
  (`TrainerCapability`, `domains.md`), read once per session through `getCurrentAccount` and cached with the account
  query (ADR-011).
- **UI-D01 (this stage):** trainer-only entry points — "Invită un client", "Invitații în așteptare", the "Clienții mei"
  section and routes RT-19 to RT-23 — are rendered only when `account.canInvite` is true. A non-capable account that
  opens a trainer route by URL sees SCR-003 (not found), never a "forbidden" page that confirms the route exists.
  - Drift recorded for FLOW 09: FLOW 03 D-318 lets any account issue invitations; FLOW 04 ADR-007 grants the trainer
    capability only to roster members by the pilot operator; the FLOW 04 data model (read at the end of this stage,
    `docs/flow-04/data-model.md:89`, `contracts.md` C-CO-01) follows D-318 with no role column. The UI reads one flag,
    `canInvite`: under D-318 it is always true; under ADR-007 it comes from the server. Whichever rule FLOW 09 keeps,
    only the flag's source changes. Confidence 85%, reversible.
  - With `canInvite` true, "Invită un client" is a secondary button on `Conexiuni` for every account; the "Clienții mei"
    section and the "Invitații în așteptare" link appear only once the account has at least one client relationship or
    pending invitation, so a person who only logs their own journal never sees trainer lists (J-05: the trainer area
    appears when the account issues a first invitation).
- The server remains the authority: hiding an entry point is convenience, not protection. Every trainer read still
  passes `can_access` (ADR-009); a denial renders the screen's denied state.
- A trainer with no capability flag but an accepted relationship as a **client** of another trainer uses the client
  routes only.
- The same person can be a client (of their own journal, and of a trainer) and a trainer (of other clients). The
  `Conexiuni` screen shows "Antrenorii mei" always and "Clienții mei" only with the capability. No role switcher exists.

## 5. Cross-domain transitions

| From | Action | To | Domains crossed | Data passed | Notes |
| --- | --- | --- | --- | --- | --- |
| SCR-010 | "Adaugă mâncare" | add-food menu (CMP-104) → SCR-012 or SCR-013 | app → food | `?data=<today>` | |
| SCR-010 | "Începe antrenamentul" | SCR-021, or SCR-029 if a draft exists | app → strength | — | BR-022 |
| SCR-010 | connected banner | SCR-033 | app → consent | `relatieId` | J-01 step 4 |
| SCR-032 | "Accept invitația" succeeds | SCR-010 with banner | consent → app | `relatieId` via query cache | J-01 |
| SCR-032 | "Refuz" | SCR-010 | consent → app | — | J-01 decline path |
| SCR-001 | sign-in succeeds | `next` path or SCR-010 | identity → any | `?next=` | AC-F001-04 |
| any S route | session expired (401) | SCR-001 with `next` = current path | any → identity | `?next=` | draft kept, BR-021 |
| SCR-020 | first-workout import card | SCR-050 | strength → transfer | — | J-05 |
| SCR-054 | "Vezi antrenamentele" | SCR-020 | transfer → strength | invalidates session queries | |
| SCR-022 | note and comment list | in place | strength composes coaching (`coaching/index.ts`) | `sessionId` | strength ui may not import coaching (domains.md: strength → coaching is forbidden) — **composition happens in `src/app`**: the route element for RT-14 renders strength's `SessionDetail` with a `coachingSlot` filled by coaching's `SessionCoachingPanel` |
| SCR-042 | session row | SCR-044 | coaching → strength (read components) | `relatieId`, `sesiuneId` | allowed edge coaching → strength |
| SCR-042 | "Jurnal de mâncare" | SCR-045 | coaching → food (route link only) | `relatieId`, `data` | food owns SCR-045 |
| SCR-030 | trainer row | SCR-033 | consent | `relatieId` | |
| SCR-030 | client row | SCR-042 | consent → coaching (route link only) | `relatieId` | link built in `src/app/routes.ts`, no import |
| SCR-014 | "Copiază" | SCR-012 copy mode | food | `?copiaza=<id>` | F-032 |
| SCR-014 | "Înlocuiește cu valorile de pe etichetă" | SCR-012 replace mode | food | `?inlocuieste=<id>&data=` | F-033 A1 |
| SCR-021 | "Încheie antrenamentul" confirmed | SCR-022 of the new session | strength | `sessionId` | replace history entry, so Back does not reopen the finished draft |

Rule **UI-D02**: links between domains are built from route constants in `src/app/routes.ts`; a domain `ui/` never
imports another domain's screen. Composition of two domains on one screen happens only in `src/app` route elements
through slots (render props). This keeps `domains.md` EN-1/EN-3 green (strength must not import coaching).

## 6. Back behaviour

| Situation | System Back / in-app "Înapoi" | Rule |
| --- | --- | --- |
| Top-level destination (RT-05, RT-07 today, RT-12, RT-17, RT-03) | Leaves the app (browser default) | No artificial history entries |
| Food day of another date | Previous history entry (the day navigator uses `replace`, so stepping through 10 days does not stack 10 entries) | UI-D03 |
| SCR-012 / SCR-013 with unsaved input | Opens `k:food.form.discard.title` "Renunți la această intrare?" (Discard this entry?) [P]; "Renunță" leaves, "Continuă editarea" stays | F-014 cancellation |
| SCR-012 / SCR-013 untouched | Leaves; nothing stored | AC-F032-01 |
| SCR-021 active workout | Leaves to the previous screen; the draft stays on the device; nothing is discarded | D-316 |
| Any dialog open | Closes the dialog only (the dialog pushed one history entry on open and removes it on close) | UI-D04 |
| Dialog with typed text (SCR-027, SCR-043, note composer) | First asks to discard the text | F-022, F-056, F-068 cancellation |
| SCR-044 note composer with text | `k:note.discard.title` "Renunți la notiță?" (Discard the note?) [P] | F-022 cancellation |
| Import wizard step n > 1 | Step n − 1, choices kept (wizard state lives in the wizard container while `/cont/import/*` is mounted) | SM-5 back edges |
| Import wizard step 1 with a file chosen | Asks `k:import.cancel.title` "Anulezi importul? Nu s-a salvat nimic." (Cancel the import? Nothing was saved.) [P] | SM-5 Cancelled |
| After finish (SCR-021 → SCR-022) | SCR-020 (the finish replaced the active route) | |
| After accept (SCR-032 → SCR-010) | Leaves the app or the previous page; the token route is replaced | token used once |
| Deep-linked import step without wizard state | Redirect to `/cont/import` | no state in URL by design |

## 7. Modals and overlays

| Overlay | Kind | Focus on open | Close | Blocks background |
| --- | --- | --- | --- | --- |
| Dialog screens SCR-024..029, 034, 043 | `CMP-012 Dialog` (native `<dialog>` modal); full-screen sheet below 600 px, centred 480 px panel at ≥ 600 px | First field, else the dialog heading (`tabindex=-1`) | Escape, "Închide" button, system Back | Yes (inert background) |
| Confirmation (delete, discard, revoke, cancel invitation, unpin) | `CMP-013 ConfirmDialog` | The **safe** button (Cancel) | Escape = cancel | Yes |
| Add-food menu | `CMP-104 AddFoodMenu` (menu button with 2 items) | First item | Escape, outside click | No |
| Exercise options | `CMP-121 ExerciseMenu` (menu button) | First item | Escape, outside click | No |
| Toast | `CMP-015 ToastRegion` | Not moved (polite live region); an Undo toast stays until the screen is left or another change happens (D-342), no timer | "Anulează ștergerea" or navigation | No |
| Status banner | `CMP-004 StatusBanner` | Not moved | Disappears when the condition ends | No |

No overlay opens on app start. There is no onboarding carousel, questionnaire or tour (APF line 15, J-01).

## 8. Deep links

| Link | Format | Signed out | Signed in | Preview bots | Feature |
| --- | --- | --- | --- | --- | --- |
| Invitation link | `<origin><base>/invitatie/<token>` | Redirect to `/autentificare?next=/invitatie/<token>`; after sign-in SCR-032 opens (AC-F001-04) | SCR-032 | The page is static; the app requests invitation details only from a signed-in, foreground view, so a preview fetch changes nothing and records no "opened" event (BR-026, AC-F013-04, AC-F020-03) | F-020 |
| Invitation code | Typed in SCR-031 | Same as above via `/invitatie` | SCR-031 → SCR-032 for that invitation | — | F-020 |
| Sign-in `next` | `?next=<path>` | — | — | — | F-001 |

- `next` accepts only a same-origin path that starts with `/` and matches a route in section 3; anything else is
  ignored (open-redirect guard, for FLOW 06).
- The token is never shown on screen, never logged, never sent to any origin except the backend (ADR-016, ADR-021). The
  page sets `<meta name="referrer" content="no-referrer">` so the token does not leak through a Referer header
  (recorded for FLOW 06).
- Static hosting (ADR-018, proposed GitHub Pages) needs a single-page-app fallback so `/invitatie/<token>` loads the app;
  the mechanism (404 fallback page or host rewrite) is a FLOW 11 choice and does not change the route.
- Attributable links (Stories, F-026) are **conditional**, not eligible: no route.
- No other deep link exists in V1. Food days and sessions are linkable by URL for the signed-in owner only.

## 9. Route map

```mermaid
flowchart TD
  ROOT["/"] -->|signed out| AUTH["/autentificare SCR-001"]
  ROOT -->|signed in| JOUR["/jurnal SCR-010"]
  AUTH -->|code ok| JOUR
  AUTH -->|code ok + next| INVT
  JOUR --> FDAY["/mancare/:data SCR-011"]
  JOUR -->|Adaugă mâncare| FADD["/mancare/adauga SCR-012"]
  JOUR -->|Adaugă mâncare| FEN["/mancare/energie SCR-013"]
  JOUR -->|Începe / Continuă| ACT["/antrenamente/activ SCR-021"]
  JOUR -.->|draft exists| DL6(["SCR-029 dialog"])
  FDAY --> FADD
  FDAY --> FEN
  FDAY --> FDET["/mancare/intrare/:id SCR-014"]
  FDET -->|Editează| FEDIT["/mancare/intrare/:id/editeaza SCR-012"]
  FDET -->|Copiază| FADD
  FDET -->|Înlocuiește| FADD
  WK["/antrenamente SCR-020"] --> ACT
  WK -.-> DL6
  WK --> SES["/antrenamente/sesiune/:id SCR-022"]
  WK --> CAL["/antrenamente/calendar/:luna SCR-023"]
  CAL --> SES
  ACT -.-> DL1(["SCR-024 exercise picker"])
  ACT -.-> DL2(["SCR-025 plates"])
  ACT -.-> DL3(["SCR-026 rest timer"])
  ACT -.-> DL4(["SCR-027 reminder"])
  ACT -.-> DL5(["SCR-028 rename"])
  ACT -->|finish confirmed| SES
  CON["/conexiuni SCR-030"] --> SHR["/conexiuni/antrenor/:relatieId SCR-033"]
  SHR -.-> DL7(["SCR-034 confirm"])
  CON --> CODE["/invitatie SCR-031"]
  CODE --> INVT["/invitatie/:token SCR-032"]
  INVT -->|accept or decline| JOUR
  CON -->|trainer| INV["/conexiuni/invita SCR-040"]
  CON -->|trainer| PEND["/conexiuni/invitatii SCR-041"]
  CON -->|trainer| CLI["/conexiuni/client/:relatieId SCR-042"]
  CLI -.-> DL8(["SCR-043 preparation note"])
  CLI --> TSES["…/sesiune/:sesiuneId SCR-044"]
  CLI --> TFD["…/mancare/:data SCR-045"]
  ACC["/cont SCR-002"] --> IMP1["/cont/import SCR-050"]
  IMP1 --> IMP2["/cont/import/coloane SCR-051"] --> IMP3["/cont/import/exercitii SCR-052"] --> IMP4["/cont/import/previzualizare SCR-053"] --> IMP5["/cont/import/rezultat SCR-054"]
  IMP5 --> WK
  WK -->|import card| IMP1
  ACC --> EXP["/cont/export SCR-055"]
  ACC -->|Ieși din cont| AUTH
  NF["* SCR-003"]
```

Every route in section 3 appears in the map; dashed arrows are dialogs (section 3, dialog table). Validation:
`stage-report.md` › Validation evidence.

## 10. Global states handled by the shell

| State | Trigger | Shell behaviour | Copy |
| --- | --- | --- | --- |
| Offline | `navigator.onLine === false` or a request fails with a network error | `CMP-004` shows a persistent banner; queries keep their last data; writes show the per-screen refusal | `k:banner.offline` "Fără conexiune — se afișează ultimele date încărcate" (Offline — showing last loaded data) [P] |
| Session expired | Backend returns "not authenticated" | Redirect to SCR-001 with `next`; banner on SCR-001 | `k:auth.expired` "Sesiunea a expirat. Intră din nou în cont." (Your session expired. Sign in again.) [P] |
| Unhandled fault | React error boundary per route | The route area shows an error panel; the navigation stays usable | `k:error.generic` "Ceva nu a funcționat. Încearcă din nou." (Something went wrong. Try again.) [P] + `k:action.retry` "Încearcă din nou" (Try again) [P] |
| Draft unconfirmed at launch | Device store holds a finish marked unconfirmed (D-317) | Strength retries finish once with the same operation id on launch, silently; result shown on SCR-020/SCR-021 | see SCR-021 |
| Different account signs in on a device with a draft | Draft account id ≠ current account | Draft is not shown, not uploaded, not deleted (F-019 E2) | none |

## 11. Decisions of this document

| ID | Decision | Alternatives | Rationale | Confidence | Reversible |
| --- | --- | --- | --- | --- | --- |
| UI-D01 | Trainer UI shown only when `account.canInvite` is true; trainer routes are not found for others | Show trainer UI to every account (D-318 literal) | ADR-007 restricts the capability; one flag covers both rules until FLOW 09 | 85% | Yes |
| UI-D02 | Cross-domain composition only in `src/app` through slots; links via route constants | Domain ui imports another domain's components | `domains.md` forbids strength → coaching; keeps EN-1..EN-3 passing | 90% | Yes |
| UI-D03 | Day and month steppers replace the history entry | Push an entry per step | Back returns to where the person came from, not through every day | 85% | Yes |
| UI-D04 | A dialog pushes one history entry; system Back closes it | Back leaves the route under the dialog | Phone users expect Back to close a sheet; no data is lost by accident | 85% | Yes |
| UI-D05 | Four destinations: Jurnal (today hub), Mâncare, Antrenamente, Conexiuni; account in the top bar | Five items with a separate "Clienți" tab; a Jurnal tab with an inner switch | Fits 390 px without truncation (97.5 px per item); J-01 needs both first actions on the landing screen; one layout for both roles | 85% | Yes |
| UI-D06 | URL paths are Romanian ASCII words; labels keep diacritics | English paths | Readable shared links for a Romanian UI (ADR-014); ASCII avoids percent-encoding | 85% | Yes |
