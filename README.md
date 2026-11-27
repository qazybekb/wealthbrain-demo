# WealthBrain prototype

Regulatory intelligence for boutique privacy and AI-governance advisory firms. WealthBrain maps each regulatory change to a firm's clients and turns it into a proposed action that an advisor reviews and approves.

- **Desktop app:** https://qazybekb.github.io/wealthbrain-demo/
- **Phone app:** https://qazybekb.github.io/wealthbrain-demo/mobile/

On a laptop, the phone app opens inside a device frame. On a phone it opens full screen, and visiting the desktop link redirects there automatically.

**Improving the design or flows?** Start with [PROTOTYPE_CONTEXT.md](PROTOTYPE_CONTEXT.md). It covers the product, users, brand, every screen and flow, the data model, the rules to keep, known gaps, and a definition of done.

Built for the Berkeley Haas EW & MBA 295A Demo Day (Dec 3, 2026). The firm, people and clients are fictional. The one real item is California's ADMT compliance date (Jan 1, 2027).

## What you can do

- **Signals & actions:**
  - Pick a signal: an official rule or client news.
  - See which clients it affects and why.
  - For each client, review the proposed action.
- **Review & approve:**
  - Each action opens a drafted memo or email with its sources.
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
- **`assets/logos/`:** the fictional client logo marks.
- **`assets/caughtup.svg`:** the empty-state illustration.

These are static files with no build step. To run locally, open `index.html`, or serve the folder with `python3 -m http.server`.
