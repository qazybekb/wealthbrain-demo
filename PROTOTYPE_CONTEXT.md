# WealthBrain prototype: full context for a design and UX review

This brief is for an AI assistant (or designer) asked to **improve the design and the user flows** of the WealthBrain prototypes. It describes the product, the people it serves, what exists today, how it is built, the rules to keep, and where the gaps are.

## Live links

| Version | URL | Notes |
| --- | --- | --- |
| Desktop app | https://qazybekb.github.io/wealthbrain-demo/ | Main prototype. The screenshot used on the pitch deck comes from here. |
| Phone app | https://qazybekb.github.io/wealthbrain-demo/mobile/ | Same data and flows. On a laptop it shows inside a phone frame; on a phone it opens full screen. |
| Source code | https://github.com/qazybekb/wealthbrain-demo | Static HTML/CSS/JS, served by GitHub Pages from `main`. |

On a screen narrower than 700px, visiting the desktop URL redirects to the phone app (unless the URL contains `?desktop`).

---

## 1. The product in one paragraph

WealthBrain is **regulatory intelligence for boutique privacy and AI-governance advisory firms**: small consultancies (most have fewer than 10 people) that advise many client companies on privacy and AI regulation. When a rule changes, an advisor at a large firm has analysts, data platforms and knowledge systems. An advisor at a boutique has to do it all alone: track the change, work out which clients it affects, and draft a client advisory.

WealthBrain watches official regulatory sources and each client's own news, maps every change to the firm's clients, explains why each client is exposed, and drafts the next step: a memo, email, plan or addendum. **Nothing reaches a client without an advisor's approval.** The pitch line: *"One regulatory signal becomes an advisor-reviewed action, not another unread Google Alert."*

### Business context (keep the prototype consistent with it)

- **Price:** $1,500 per firm per month ($18K a year), self-serve with light onboarding help.
- **Beachhead:** about 4,555 U.S. privacy and regulatory compliance consulting firms (about $82M a year at full price).
- **Expansion:**
  1. adjacent regulatory specialties (fintech, payments) in 2029;
  2. later, mid-market in-house compliance teams.
- **Plan:**
  - Build in Jan–Feb 2027.
  - Free pilot with about 10 firms in Mar–Apr 2027; about 5 convert to paid in May.
  - Targets: about 30 / 150 / 600 paying firms at the end of 2027 / 2028 / 2029.
- **What the pilot must prove:**
  - willingness to pay;
  - churn;
  - cost to acquire a firm;
  - review time per draft;
  - AI cost per firm.

  A design that makes these measurable (for example, time saved per regulatory change) is a plus.

### Why the prototype exists

It is shown at **Demo Day (Berkeley Haas, EW & MBA 295A, Dec 3, 2026)** in an 8-minute investor pitch:
- A screenshot of the desktop **Signals & actions** screen sits on **slide 5 ("Demo")**.
- The presenter may also click through it live.
- The deck's product slide (slide 4) shows the same flow as a static picture: official source card → client exposure queue (three clients with statuses) → "Draft advisory → Human review → Client delivery".

What the team asked the prototype to show:
1. The firm can add a client's information, its markets and its likely regulatory influences.
2. A place where alerts arrive.
3. Alerts are turned into **proposed actions** for a consultant to approve and carry out, specific to each client.
4. The deck's colors and logo are used.

---

## 2. Users

| Person (fictional) | Role | What they need |
| --- | --- | --- |
| Esther-Grace Okonkwo | Principal; the signed-in user | See what changed overnight, which clients it affects, and approve the right next step quickly, with sources they can trust. Owns Atlas HR Cloud. |
| Malvika Singh | Senior consultant | Owns Juniper Market and Cedar Health; drafts for those clients are routed to Malvika. |
| Mwengwe Mpekansambo | Privacy counsel | Owns Brightline Software and Pioneer Lending; reviews legal wording. |
| Qazybek Beken | Consultant | Owns Halo Learning. |

These are the WealthBrain team's real names, used at the team's request; their firm roles are fictional. Each draft letter is signed by its client's owner.

Firm: **Northlake Privacy Advisory**: 6 consultants, 24 clients (6 shown).

Context of use:
- **Desktop:** at the desk on Monday morning, triaging a queue.
- **Phone:** between meetings, reviewing and approving one action at a time.

---

## 3. Brand and visual system (from the pitch deck)

| Token | Hex | Use |
| --- | --- | --- |
| `--bg` | `#FAFAF8` | Page background (warm off-white) |
| `--panel` | `#FFFFFF` | Cards, tables, drawers |
| `--side` | `#F0EFEA` | Desktop sidebar |
| `--ink` | `#1F1E1B` | Text, primary buttons (near-black) |
| `--body` / `--muted` / `--faint` | `#3B3A36` / `#6B6A64` / `#9A9992` | Body text, secondary text, hints |
| `--line` | `#E3E2DB` | Borders |
| `--lav` | `#BDB4F3` | Brand lavender: "Brain" in the logo, and the "Possible risk assessment" status dot |
| `--yel` | `#F5E9A0` | "Needs scope review" status dot |
| `--blue` | `#ABC4ED` | "Further facts required" status dot |
| `--green` | `#B7DCC4` | "Approved · queued" status dot |
| `--sel` | `#ECEBE5` | Selected inbox row (warm grey, no colour) |

The focus ring is near-black (`--ink`).

**Rule: one colour, one job** (Nov 27 redesign, approved by the owner):
- **Ink, paper and warm greys** carry structure, text, buttons and **every label**. Source type ("Official source", "Client news", "Product update"), "Illustrative data" and "New" are outlined grey tags. The pipeline strip is warm grey (`--side`); the owner asked for it not to be green.
- **Yellow, lavender and blue are status only**, in slide 4's code, as 10px dots with a dark outline next to plain text. Green marks approved items.
- **Purple is welcome, used solidly**: the "Brain" in the logo and the risk-assessment dot. It must never come back as a tinted background, violet text or a coloured side bar; that treatment ("AI purple") was the main reason the earlier version read as a toy.
- **Client logos** show in grey ink in tables, lists and search, and in full colour only on the client profile, so a brand colour never reads as a status or warning.

### Why these colors

- **They come from the team's Demo Day deck, not a new palette.** The team asked for the colors on slide 2 to be used. The values were read from the deck's slides:
  - **lavender `#BDB4F3`:** the "Brain" in the logo and slide 2's "At a large firm" label;
  - **pale yellow `#F5E9A0`:** slide 2's "In boutique advisory" label;
  - **near-black, off-white and warm grey** (`#1F1E1B`, `#FAFAF8`, `#F0EFEA`): the deck's text and backgrounds;
  - **blue `#ABC4ED`:** slide 4.
- **Status colors copy slide 4.** Slide 4's mock-up colors each exposed client, and the app keeps the same codes so the live demo matches the slide before it:
  - yellow = "Needs scope review";
  - lavender = "Possible risk assessment";
  - blue = "Further facts required".

  The pipeline strip keeps slide 4's "Draft advisory → Human review → Client delivery" wording, but it is warm grey rather than slide 4's green (owner's choice, Nov 27). Green (`#B7DCC4`, an approximation of the slide's color) now marks only approved items.
- **Color carries meaning, never decoration.**
  - Lavender = brand ("Brain") and the "possible risk assessment" status.
  - Yellow = "needs scope review".
  - Blue = product updates and "facts needed".
  - Green = approved or queued.
  - Near-black is reserved for the one primary action in each row or screen, so the next step is always obvious.
- **Added for readability, not taken from the deck.**
  - The deck's pastels are too light for text, so text is always near-black or warm grey; the pastels only fill labels (black text on them passes WCAG AA) and status dots (each with a thin dark outline).
  - The keyboard focus ring is near-black.
- **Client logo colors** (teal `#1E6F72`, green `#2F6B3F`, orange `#E0782F`, sage `#5E8C6A`, navy `#24395E`, coral `#E0675A`) were picked to stay clearly apart from the status colors, so a client logo never reads as a status.
- **One deliberate trade-off:** the lavender "Brain" in the logo has low contrast on the off-white background. It is kept because it is the brand mark, and it is never used for body text.

If you change a color, keep these meanings, keep slide 4 and the app matching, and re-check the contrast of every label and status.

- **Logo:** the word "WealthBrain" in a serif (Source Serif 4, weight 600). "Wealth" is `#1F1E1B` and "Brain" is lavender `#BDB4F3`. There is no symbol mark; the favicon is a lavender "W" on a near-black rounded square.
- **Type:** **IBM Plex Sans** for the whole interface (chosen for readability: wide, open letterforms and clear tabular numbers); **Source Serif 4** for the logo, the signal headline and the body of draft letters, so drafts read like documents. Both load from Google Fonts. Body text is 15px on both apps; the smallest running text is 13px and uppercase labels are 12px. Inter was dropped because it is the default look of AI products.
- **Feel:** calm, editorial, enterprise: research or legal software, not an AI startup. Hairline rules and tables instead of cards, corners of 2–4px, no shadows except on overlays. Color is used for meaning (source type, status), never decoration. One primary (near-black) button per view.
- **Images:**
  - six simple geometric SVG logo marks for the fictional client companies (`assets/logos/`), shown on the Clients page and client profiles only;
  - `assets/caughtup.svg` (the old empty-state illustration) is no longer used.
  - **The owner does not want photos of people.** Avatars are initials on a neutral grey circle.

---

## 4. Information architecture

### Desktop (`index.html`)

- **Left sidebar:**
  - logo and the tagline "Regulatory intelligence";
  - nav: **Signals & actions** (badge = signals with pending actions), **Clients** (count), **Advisories** (count), **Sources**;
  - the team list (initial avatars);
  - the firm name.
- **Top bar:**
  - search box (press `/` to focus; arrow keys and Enter pick a result; results are signals and clients);
  - an outlined "Illustrative data" tag;
  - the signed-in user (name, role, avatar).
- **Pages:**
  1. **Signals & actions (home):**
     - Header: the date, the title, and four computed figures: actions awaiting approval, next deadline, signals screened since Friday (signals + `SCREENED` counts), and analyst time saved (est., the sum of each action's `hrs`).
     - Left column, **Inbox**: a list of signals (title, short source line, "N clients" or "Handled"), with filter tabs (All / Official / Client news). The selected signal has a warm-grey background. Below: **Screened · no client impact** with counts, then the last-check line.
     - Right column: a flat source label and the agency, the headline in serif, a meta line (effective date, **days left**, confidence, what it rests on, "View source ↗" for official sources) and "What changed".
     - **Client exposure queue** table (slide 4's wording), **sorted by due date**, with one primary button "Review N drafts". Rows are dated so that due-date order equals slide 4's order (scope review Dec 11, risk assessment Dec 15, facts required Dec 18). Columns: Client (name opens the profile, with the **watched rule** that triggered it), **Status** (slide 4's code, 14px ink text with a 12px dot), Why exposed, Proposed action (with draft type and hours saved), Owner, Due, and row actions **Review** and **Dismiss**. Edit lives in the draft drawer.
     - When a row is handled its status becomes "Approved · queued for delivery" (View, Undo) or "Dismissed" (Undo, row muted).
     - Draft drawer: "Draft i of n for this signal", the advisor checklist in the always-visible footer ("N of 3 · nothing reaches a client without your approval"), **Next draft**, and after approval it moves straight to the next pending draft.
     - Below the table, the warm-grey **pipeline strip**, counting **this signal only**. A draft is in Draft advisory until an advisor opens it, then Human review, then Client delivery once approved (initial view 3 → 0 → 0): "Draft advisory N → Human review N → Client delivery N · Nothing reaches a client without advisor approval". It links to Advisories.
     - When every row of a signal is handled, a plain "All clients handled for this signal" line appears.
  2. **Clients:**
     - Table: client, industry, markets (chips), regulations watched (chips), owner, open actions, last advisory.
     - Click a row (or press Enter on it) to open the profile. **+ Add client** opens the add-client modal.
  3. **Advisories:**
     - Three stat cards: drafts waiting, in human review, queued for delivery.
     - A list of every advisory with client logo, owner and status. Click to open the draft.
  4. **Sources:**
     - The watched official sources (California Privacy Protection Agency, Colorado AG, European Commission, EDPB, FTC, Washington AG) and client news pages, each with its last check time and a type label.
- **Right drawer: draft review**
  - Status chip and title.
  - A "Drafted by WealthBrain from the '<signal>' signal and <client>'s profile" line, plus client / to / owner / due meta.
  - The **draft letter** with numbered citations and a sources list.
  - An **advisor checklist** with 3 checkboxes.
  - Footer buttons:
    - **Approve & queue for delivery**, enabled only when all three are ticked and the draft isn't being edited;
    - **Edit draft**, which makes the letter editable and changes to Save edits; edits show an "Edited by you" tag.
  - Read-only advisories (outside the user's queue) show no actions.
- **Right drawer: client profile**
  - "What WealthBrain knows": product, main contact, markets, data and AI use, documents read with a last-read date.
  - **Rules watched**, each with a one-line reason and, when a signal has hit it, "N open actions in the exposure queue". This is the story from the Nov 27 team meeting: WealthBrain watches these rules for each client, and every change becomes an open action in the queue.
  - **Actions**: links to drafts, with status.
  - **Recent signals**: links to the signal.
- **Add client modal** (two columns):
  - Left column:
    - name, industry, owner;
    - **Client documents**: a link field plus a **Read** button, which simulates reading and lists what was found, auto-ticking data-use boxes;
    - markets (toggle chips: CA, CO, NY, TX, WA, EU);
    - data and AI use checkboxes (automated decisions about people / personalized pricing or ads / sensitive data / sells AI features).
  - Right column: **WealthBrain suggests**, regulation cards with reasons that update live. Click a card to switch it off.
  - **Save client** adds the client at the top of the table, marked "New", with a toast and Undo.
- **Toasts:** at the bottom center, with Undo, announced to screen readers.
- **Demo guide:** a small floating button (hidden with `?clean`). It lists tasks to try and "Jump to" deep links.

### Phone (`mobile/index.html`)

- **Bottom tab bar:** Signals (badge), Clients, Advisories, Sources.
- **Root screens** have an app bar with the logo, a "Demo" tag, a search button and an avatar. **Pushed screens** have "‹ Back" and a centered title.
- **Screens:**
  - **Home:** "Good morning, Esther-Grace", the count of actions waiting, a tappable warm-grey pipeline card (Drafts → In review → To deliver), filter chips, and signal cards.
  - **Signal detail:** tag, title, meta, "View source ↗", a "What changed" box and a confidence line. Then "Clients exposed · N" cards, each with logo, name (opens the profile), owner, status, why exposed, and a proposed-action box with **Review & approve** (full width) and **Dismiss**. Handled cards show a done line with Undo.
  - **Review draft:** full screen with the letter, sources and checklist. A sticky footer holds **Edit / Save** and **Approve & queue** (disabled until all three boxes are ticked). The tab bar is hidden on this screen.
  - **Clients:** a filter field, a list (logo, name, rules, count of open actions, chevron), and a floating **+** button for Add client.
  - **Client profile:** the same sections as the desktop drawer.
  - **Add client:** the same form as desktop, stacked, with a sticky **Save client**.
  - **Advisories:** stat cards and a list.
  - **Sources:** a list.
  - **Search:** a field with results (signals and clients).
- **Frame mode** (screens wider than 860px): a centered 390×844 phone frame with a fake status bar. The left panel has the title, "Try this" steps, "Jump to" links and a link to the desktop app; the right panel has "What's in this version".

---

## 5. Core user flows (the golden path)

1. **Triage:** open Signals & actions, pick the California ADMT signal, and read why each of 3 clients is exposed.
2. **Review & approve:** Atlas HR Cloud → Review. Read the draft memo and its sources, tick the 3-item checklist, then Approve & queue for delivery. A toast with Undo appears, the row's status becomes "Approved · queued for delivery", the pipeline moves Draft −1 / Delivery +1, and the sidebar count updates once the signal is fully handled.
3. **Edit before approving:** Juniper Market → Review → Edit draft. Change the text, tick the checklist (edits are kept), save ("Edited by you"), approve. Closing the drawer while editing also keeps the edits.
4. **Dismiss:** Brightline → Dismiss. The row turns grey with Undo, and the signal becomes "✓ Handled" when nothing is pending.
5. **Client context:** click a client name to open the profile. It shows what WealthBrain knows, the rules watched and their reasons, the actions, and the signals.
6. **Add a client:** Clients → + Add client. Enter a name and industry, paste a document link, click Read (findings appear and data-use boxes tick), pick markets, and watch the suggested rules update. Switch one off, then save. The new row appears with an outlined "New" label and a toast with Undo, and its profile can be opened.
7. **Find things:** search ("ADMT", "Atlas", "GDPR"), or filter signals by type.

---

## 6. Deep links (for slides and demos)

Desktop. Add `?clean` before the hash to hide the demo guide, e.g. `/?clean#signals`.

| Hash | State |
| --- | --- |
| `#signals` | Home: the default state used for the slide-5 screenshot |
| `#review` / `#review-checked` | Atlas draft open, with the checklist empty or ticked |
| `#approved` | Atlas action approved and queued |
| `#all-handled` | ADMT signal fully handled (empty-state banner) |
| `#eu-launch` | Client news signal selected |
| `#client-atlas` | Client profile drawer |
| `#add` / `#add-filled` | Add client modal, empty or pre-filled |
| `#clients`, `#advisories`, `#sources` | Those pages |

Phone (`/mobile/`): `#signals`, `#signal-0`, `#draft`, `#draft-checked`, `#approved`, `#client-atlas`, `#add-filled`, `#search`, `#clients`, `#advisories`, `#sources`.

Every hash change resets the demo state, so a link always opens a clean, known state.

---

## 7. How it is built

```
index.html            desktop app: HTML + CSS + JS in one file, no build step
mobile/index.html     phone app: same approach; loads ../assets/data.js
assets/data.js        shared fictional data (PEOPLE, ME, CLIENTS, SIGNALS, STATIC_ADV, SOURCES)
assets/logos/*.svg    client logo marks (atlas, juniper, brightline, cedar, pioneer, halo)
assets/caughtup.svg   old empty-state illustration (no longer used)
assets/og.png         link-preview image (1200×630)
.nojekyll             serve files as-is on GitHub Pages
```

- **Rendering:** plain JS. Each app keeps one state object `S`, renders whole views with template strings into `#root` (desktop) or `#app` (phone), and handles events by delegation on `data-*` attributes (`data-open`, `data-dismiss`, `data-undo`, `data-queue`, `data-client`, `data-push`, `data-tab`, and so on).
- **State:**
  - Per-action status lives in `S.st` (`undefined` = pending, `'queued'`, `'dismissed'`), and edited drafts in `S.edits`.
  - Pipeline counts are computed: draft = pending actions, review = 1 (a static advisory), delivery = queued actions.
  - Nothing persists across reloads; that's intentional for demos.
- **Data shape** (`assets/data.js`):
  - **`CLIENTS[id]`:** `name, ind, mk[] (markets), owner, contact, color, ini, logo, product, uses[], docs[], read, last, regs[[name, reason]]`.
  - **`SIGNALS[]`:** `id, kind ('official' | 'client'), tag, tone, title, meta, conf, mid, trust, source, changed, src (short inbox line), agency, eff (ISO effective date, official only), rows[]`. Each row has:
    - `c, why, st, tone`: the client, why it's exposed, and its status;
    - `act, due, type, hrs`: the proposed action, its due date, its draft type and the estimated analyst hours it saves;
    - `rule`: the watched rule (or rules, comma-separated) that triggered the action. It must match names in the client's `regs`, so the client profile can show "N open actions in the exposure queue" next to that rule;
    - `subject, body (HTML), sources[]`: the draft itself.
  - **`STATIC_ADV[]`:** read-only advisories (one in review, one delivered).
  - **`SOURCES[]`:** `[name, description, type, last checked]`.
  - **`SCREENED[]`:** `[label, count]` for items the morning check found with no client impact; **`TODAY`**: the demo date (Mon Nov 30, 2026), used for "days left".
- **Add-client suggestions** are simple rules in `suggestions(form)`. For example, CA + automated decisions → CCPA ADMT; EU → GDPR; EU + (automated decisions or sells AI) → EU AI Act; CO + automated decisions → Colorado AI Act; NY + automated decisions + HR or staffing → NYC Local Law 144; WA + sensitive data → WA My Health My Data; edtech + sensitive data → COPPA.
- **Run locally:** `python3 -m http.server` in the repo, then open `http://localhost:8000/` and `/mobile/`. Opening `mobile/index.html` as a file may block `../assets/data.js` in some browsers.
- **Deploy:** push to `main`; GitHub Pages redeploys in about a minute.

---

## 8. Rules to keep (non-negotiable)

1. **Human in the loop.**
   - Every client-facing output needs an explicit advisor approval: the checklist, then approve.
   - Keep Undo on every approval and dismissal.
   - Keep the line "Nothing reaches a client without advisor approval".
2. **Trust signals stay visible:**
   - the source type (official vs. client news);
   - a "View source" link for official sources;
   - the confidence level and what it rests on;
   - numbered citations in every draft.
3. **Fictional data, clearly labeled.**
   - Keep the "Illustrative data" / "Demo" tag.
   - The firm and clients are invented. The advisors use the WealthBrain team's own names (at the team's request), in fictional firm roles.
   - The only real fact used on purpose is California's ADMT compliance date (Jan 1, 2027, California Privacy Protection Agency). Real laws may be named as rules being watched (GDPR, EU AI Act, Colorado AI Act, NYC Local Law 144, COPPA, GLBA, WA My Health My Data), but **don't invent real regulator events, dates or quotes**, and don't use real company names or logos.
4. **No photos of people.** Use initials avatars. Product imagery is fine: logos, icons, empty-state illustrations.
5. **Brand:** keep the palette, the serif logo and the calm editorial tone. Color must keep meaning something.
6. **Slide constraint:**
   - The desktop `/?clean#signals` view must fit **1600×900 (16:9)** with all three client rows **and the pipeline strip** visible; it is screenshotted at 2× for slide 5.
   - Re-check this after any layout change.
7. **Static and portable:**
   - It must run on GitHub Pages with no server, secrets or build step (or, if you add a build, commit the built output and keep the same URLs).
   - Keep the shared `assets/data.js` so desktop and phone never drift apart.
   - Keep the deep links working.
8. **Accessibility:**
   - keyboard reachable;
   - visible focus;
   - dialogs labeled, closable with Escape, returning focus;
   - toasts announced to screen readers;
   - text contrast at WCAG AA (the lavender logo word is the one deliberate exception);
   - tap targets ≥ 44px on the phone.
9. **No secrets in the repo.** It is public.

---

## 9. Known gaps and ideas to improve

These are prioritized suggestions, not decisions. Use judgment.

### User flow
1. **First-run onboarding:** connect the firm, import the client list (CSV or CRM), set watched jurisdictions. Today the app starts already set up.
2. **Client delivery is only a count.** The flow stops at "queued for delivery". Consider a delivery step: send via email or client portal, delivery confirmation, a client acknowledgement.
3. **Assign and route.** Drafts could be assigned to the client owner, with "Needs Esther-Grace's sign-off" vs. "Malvika can approve" (approval rights by seniority).
4. **Batch actions.** When one signal affects many clients, let the advisor approve similar actions in bulk, while still showing each draft.
5. **Show the change itself.** For official sources, a side-by-side or redline of the rule text ("what changed" vs. the previous version) would build trust.
6. **Explain confidence.** Make "High confidence" expandable: which sources agree, when they were last checked, what is uncertain.
7. **Deadlines view.** A calendar or timeline of upcoming effective dates and action due dates across clients.
8. **Time saved.** Show an estimate per signal (manual triage vs. WealthBrain). This is a key pilot metric.
9. **Feedback loop.** "Not relevant for this client" on a dismissal, which improves future mapping. The current Dismiss has no reason.
10. **Notifications.** On the phone: a push-style notification ("New official signal affects 3 clients") that deep-links to the signal.
11. **Draft history.** Versions and diffs between WealthBrain's draft and the advisor's edits.
12. **Empty, loading and error states** for every list, including the first day with no signals and a failed source check.

### Design
1. **Stronger hierarchy on the home page.** At a glance: what's new, what's urgent (due soonest), and what's waiting on me. Consider a compact "Today" summary.
2. **Status system.** Make the statuses (Needs scope review / Possible risk assessment / Further facts required / New obligations / Queued / Dismissed) a consistent, documented set with icons as well as color.
3. **Signal cards:** show the due or effective date prominently, and sort by urgency.
4. **Draft reader:** better typography for long letters (measure, spacing), sticky citations, and the ability to click a citation to see the source excerpt.
5. **Tablet and smaller laptops.** The desktop app has a minimum width of 1180px. Consider a layout for 1024–1180px.
6. **Dark mode** (optional): tokens are already centralized.
7. **Motion:** subtle transitions when a row changes state and when the pipeline counts change.

### Content
- **Drafts are short and generic.** Each could show the client-specific facts it used ("from Atlas's product docs, read Nov 25").
- **More signals and clients** would make it feel lived in, for example a fourth signal of a different kind, such as an enforcement action labeled illustrative.

---

## 10. Definition of done for a redesign

- [ ] Both live URLs still work, and every deep link in section 6 opens the right state.
- [ ] Golden-path flows 1–7 in section 5 work on desktop and phone, with Undo, and with no console errors.
- [ ] `/?clean#signals` at 1600×900 shows the three client rows and the pipeline strip, ready for slide 5.
- [ ] The phone version at 375×812 has no sideways scrolling and every tap target is ≥ 44px.
- [ ] Brand palette, serif logo, "Illustrative data" tag and the human-in-the-loop line are kept.
- [ ] No people photos, no real company logos, no invented real-world regulatory facts.
- [ ] Data lives in `assets/data.js` and is shared by both apps.
- [ ] Keyboard and screen-reader basics pass (section 8).
- [ ] README and this file are updated to describe any new screens or links.
