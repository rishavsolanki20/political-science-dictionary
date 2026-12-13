# Political Science Dictionary

A lightweight, responsive, searchable **Political Science Dictionary** built with plain HTML, CSS, and JavaScript—with no frameworks, paid APIs, or build tools—backed by a structured JSON dataset (`data/terms.json`).

---

## Features (Current Version: `v0.2.0-plan`)

- **Live Search:** Searches across term titles, short definitions, detailed explanations, examples, categories, and related terms.
- **Category Filter:** Dynamically populated from `data/terms.json` (currently 8 categories across 50 entries, including Indian Polity, Parliamentary Procedure, Constitutional Bodies, and International Relations).
- **A–Z Letter Bar:** Filter entries by starting letter (`All` or `A–Z`), disabling letters that have no entries yet.
- **Detailed Entry View:** Displays category tag, term, short definition, detailed explanation, practical example, clickable related terms, and source verification status (`"To verify"` where citations have not yet been independently verified).
- **No-Results State & Reset:** Clear empty-state prompt with one-click filter reset.
- **Shareable URLs:** Selecting an entry updates the URL hash (`#term=<slug>`).
- **Local `file://` Fallback:** If opened directly without a local web server, displays a file-picker banner so you can manually load `data/terms.json`.

---

## Project Structure

```text
political-science-dictionary/
├── index.html              # Semantic page layout and detail view template
├── styles.css              # Responsive two-column desktop & mobile layout
├── app.js                  # Search, category/A-Z filters, detail view, hash routing
├── data/
│   └── terms.json          # Dictionary entries (currently 50 entries)
├── docs/
│   ├── MASTER_INDEX.md     # 41-subfield plan & A–Z distribution (3,450-entry target)
│   └── PROGRESS.json       # Machine-readable progress tracker per letter
└── README.md               # Project documentation
```

---

## How to Run Locally

Because browsers restrict `fetch("data/terms.json")` over `file://`, running a local static server is recommended:

1. Open a terminal in `political-science-dictionary/`.
2. Start a local server:
   ```bash
   python -m http.server 8000
   ```
3. Open `http://localhost:8000` in your browser.

*(If you open `index.html` directly via double-click, click **Choose `terms.json`** in the yellow banner and select `data/terms.json`.)*

---

## Adding or Editing Entries (`data/terms.json`)

Each ordinary entry in `data/terms.json` uses 7 fields:

```json
{
  "term": "Example Term",
  "shortDefinition": "One-sentence summary of the concept.",
  "detailedExplanation": "Clear, neutral explanation in 2–5 sentences.",
  "example": "Optional practical example from India or the wider world.",
  "relatedTerms": ["Related Term 1", "Related Term 2"],
  "category": "Political Theory",
  "sources": ["To verify"]
}
```

### Long-Term Expansion & PDF Plan
See [`docs/MASTER_INDEX.md`](docs/MASTER_INDEX.md) and [`docs/PROGRESS.json`](docs/PROGRESS.json) for the 41-subfield expansion plan (target: ~3,450 entries across A–Z, including dedicated profiles for major political thinkers) and the final consolidated PDF compilation plan.
