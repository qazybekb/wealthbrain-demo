# WealthBrain prototype

Regulatory intelligence for boutique privacy and AI-governance advisory firms. WealthBrain maps each regulatory change to a firm's clients and turns it into a proposed action that an advisor reviews and approves.

- **Desktop app:** https://qazybekb.github.io/wealthbrain-demo/
- **Phone app:** https://qazybekb.github.io/wealthbrain-demo/mobile/

On a laptop, the phone app opens inside a device frame. On a phone it opens full screen, and visiting the desktop link redirects there automatically.

**Improving the design or flows?** Start with [PROTOTYPE_CONTEXT.md](PROTOTYPE_CONTEXT.md). It covers the product, users, brand, every screen and flow, the data model, the rules to keep, known gaps, and a definition of done.

Built for the Berkeley Haas EW & MBA 295A Demo Day (Dec 3, 2026). The firm and clients are fictional; the advisors in the app carry the names of the WealthBrain team (Esther-Grace Okonkwo, Malvika Singh, Mwengwe Mpekansambo, Qazybek Beken). The one real regulatory item is California's ADMT compliance date (Jan 1, 2027).

## What you can do

- **Signals & actions:**
  - Header figures: actions awaiting approval, next deadline, signals screened, estimated analyst time saved.
  - Pick a signal from the inbox: an official rule or client news. Items screened as "no client impact" are counted below it.
  - See which clients it affects and why, in a table sorted by due date, with the proposed action, owner and due date.
- **Review & approve:**
  - **Review** opens the drafted memo or email with its sources.
  - Edit the draft, tick the advisor checklist, then queue it for delivery.
  - Dismiss and Undo work everywhere.
- **Clients:**
  - Open a profile: product, data and AI use, documents, the rules watched and their actions.
  - Add a client: paste a document link, click **Read**, and WealthBrain suggests which rules to watch.
- **Advisories:** every draft and where it stands (draft, in review, queued for delivery).
- **Search:** clients, rules and signals. On desktop, press `/` to start searching.

## Deep links (for slides and demos)

Desktop (add `?clean` to hide the demo guide):

| State | Link |
| --- | --- |
| Signals & actions | `#signals` |
| Draft review, checklist ticked | `#review-checked` |
| Approved | `#approved` |
| All handled | `#all-handled` |
| Client profile | `#client-atlas` |
| Add client, filled in | `#add-filled` |
| Advisories | `#advisories` |

Phone (under `mobile/`):

| State | Link |
| --- | --- |
| Signal | `#signal-0` |
| Draft review | `#draft`, or `#draft-checked` with the checklist ticked |
| Approved | `#approved` |
| Client profile | `#client-atlas` |
| Add client | `#add-filled` |
| Search | `#search` |

## Files

- **`index.html`:** the desktop app.
- **`mobile/index.html`:** the phone app.
- **`assets/data.js`:** the fictional data both apps share: clients, signals and drafts.
- **`assets/logos/`:** the fictional client logo marks (shown on the Clients page and client profiles).

**Design:** IBM Plex Sans for the interface; Source Serif 4 for the logo, signal headlines and draft letters. Colors follow "one color, one job": ink, paper and warm greys for structure, text and all labels (outlined grey tags); the deck's yellow, lavender and blue only as status dots that match slide 4 (green for approved); lavender also for the "Brain" in the logo. Purple is welcome as a solid brand or status color, never as tinted backgrounds, violet text or side bars. Client logos show in grey ink in lists and in color on the client profile.

When you change `assets/data.js`, bump the `?v=` on its `<script>` tag in both `index.html` and `mobile/index.html`; otherwise browsers may keep the old data for up to 10 minutes.

These are static files with no build step. To run locally, open `index.html`, or serve the folder with `python3 -m http.server`.
