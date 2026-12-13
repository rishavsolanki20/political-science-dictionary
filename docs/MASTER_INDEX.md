# Master Index: The Comprehensive A–Z Dictionary of Political Science

## 1. Dual Deliverable Architecture
- **Searchable Web Dictionary (`index.html`, `styles.css`, `app.js`, `data/terms.json`):** Plain HTML/CSS/JS application reading directly from `data/terms.json`.
- **Consolidated Downloadable PDF (`dist/Political_Science_Dictionary.pdf`):** Compiled after all A–Z batches and editorial review are completed (title page, preface, table of contents, A–Z sections, page numbers, bibliography, selectable text).

---

## 2. Subject-Wise Master Index (41 Subfields — Target: ~3,450 Entries)

| # | Subfield / Branch | Target Entries |
|---|---|---:|
| 1 | Political Theory and Political Philosophy | 140 |
| 2 | Ancient, Medieval and Modern Political Thought | 110 |
| 3 | Western Political Thought (Thinkers & Works) | 120 |
| 4 | Indian Political Thought (Ancient, Medieval, Modern) | 110 |
| 5 | Contemporary Political Theory | 100 |
| 6 | Political Ideologies | 90 |
| 7 | Democracy and Democratic Theory | 90 |
| 8 | State, Nation, Sovereignty and Citizenship | 90 |
| 9 | Comparative Politics | 110 |
| 10 | Comparative Government | 90 |
| 11 | Political Institutions and Constitutional Systems | 110 |
| 12 | Indian Government and Politics | 160 |
| 13 | Indian Constitution and Constitutional Law | 160 |
| 14 | International Relations | 120 |
| 15 | International Relations Theories and Approaches | 90 |
| 16 | International Organisations | 100 |
| 17 | International Law | 90 |
| 18 | International Political Economy | 70 |
| 19 | Foreign Policy and Diplomacy | 70 |
| 20 | Geopolitics and Strategic Studies | 60 |
| 21 | Security Studies and Defence Studies | 70 |
| 22 | War, Peace and Conflict Studies | 70 |
| 23 | Public Administration | 110 |
| 24 | Administrative Thinkers and Theories | 80 |
| 25 | Public Policy and Governance | 90 |
| 26 | Political Sociology | 80 |
| 27 | Political Economy | 70 |
| 28 | Political Psychology | 45 |
| 29 | Political Behaviour and Electoral Studies | 75 |
| 30 | Political Parties and Party Systems | 65 |
| 31 | Pressure Groups and Social Movements | 55 |
| 32 | Human Rights and Social Justice | 75 |
| 33 | Gender and Feminist Political Theory | 55 |
| 34 | Environmental Politics and Ecological Political Theory | 45 |
| 35 | Development Studies and Development Administration | 55 |
| 36 | Research Methodology and Political Research | 65 |
| 37 | Political Statistics and Data Analysis | 45 |
| 38 | Local Government and Decentralisation | 55 |
| 39 | Federalism and Centre-State Relations | 55 |
| 40 | Regionalism, Globalisation and Global Governance | 55 |
| 41 | Contemporary Political Issues and Emerging Concepts | 55 |
| | **Total Target** | **3,450** |

---

## 3. Proposed Alphabetical Distribution (A–Z)

| Letter | Target | Completed (v0.1.1) | Remaining | Planned Batches |
|---|---:|---:|---:|---|
| A | 230 | 4 | 226 | A-1, A-2 |
| B | 160 | 2 | 158 | B-1, B-2 |
| C | 320 | 7 | 313 | C-1, C-2, C-3 |
| D | 210 | 4 | 206 | D-1, D-2 |
| E | 170 | 3 | 167 | E-1, E-2 |
| F | 150 | 4 | 146 | F-1, F-2 |
| G | 130 | 1 | 129 | G-1 |
| H | 110 | 1 | 109 | H-1 |
| I | 190 | 2 | 188 | I-1, I-2 |
| J | 70 | 1 | 69 | J-1 |
| K | 50 | 0 | 50 | K-1 |
| L | 150 | 1 | 149 | L-1, L-2 |
| M | 190 | 1 | 189 | M-1, M-2 |
| N | 120 | 3 | 117 | N-1 |
| O | 75 | 1 | 74 | O-1 |
| P | 310 | 7 | 303 | P-1, P-2, P-3 |
| Q | 25 | 2 | 23 | Q-1 |
| R | 180 | 1 | 179 | R-1, R-2 |
| S | 300 | 3 | 297 | S-1, S-2, S-3 |
| T | 120 | 0 | 120 | T-1 |
| U | 65 | 0 | 65 | U-1 |
| V | 50 | 0 | 50 | V-1 |
| W | 45 | 2 | 43 | W-1 |
| X | 5 | 0 | 5 | X-Z |
| Y | 10 | 0 | 10 | X-Z |
| Z | 15 | 0 | 15 | X-Z |
| **Total** | **3,450** | **50** | **3,400** | **~36 batches + Editorial Review + PDF Build** |

---

## 4. Entry Schema (`data/terms.json`)

### A. Ordinary Entry (`entryType`: `"concept"` or omitted)
- `term`: Exact alphabetical headword.
- `shortDefinition`: Crisp 1-sentence core definition.
- `detailedExplanation`: 2–5 sentences of clear, neutral, academically sound explanation (including distinctions between commonly confused terms, multiple meanings if applicable, and thinker references where relevant).
- `example`: Practical India/world example when it improves understanding (optional: `""` if not needed).
- `relatedTerms`: Brief cross-references where helpful.
- `category`: Primary subfield name.
- `sources`: Verified citations, or `["To verify"]` where not independently verified.

### B. Major Political Thinker Entry (`entryType`: `"thinker"`)
Includes all standard fields plus structured profile fields:
- `fullName`: Full canonical name and lifespan (when verified).
- `introduction`: Brief biographical and intellectual context.
- `majorIdeas`: Core political theories and arguments (distinguishing original arguments from later interpretations).
- `keyConcepts`: Array of core concepts associated with the thinker.
- `majorWorks`: Verified major books/writings.
- `contribution`: Lasting contribution to Political Science.

---

## 5. Quality Control Rules
1. No duplicate headwords, spelling-variant padding, or off-discipline filler.
2. Run Python deduplication and schema validation after every batch merge into `data/terms.json`.
3. Never invent dates, quotes, constitutional article numbers, or book titles; mark unverified citations `"To verify"`.
4. Only mark the project complete after all A–Z batches, editorial review, entry-count verification, and consolidated PDF generation succeed.
