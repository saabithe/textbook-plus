# User Preferences & Decisions Log

This file tracks ALL user preferences, design decisions, and customization choices throughout the project. Nothing is lost here.

**Last Updated**: August 2026

---

## 1. General

| Preference | Value | Date |
|------------|-------|------|
| AI in app | NO — no AI features inside the app | Aug 2026 |
| Implementation style | Step-by-step, brick by brick, fully controlled | Aug 2026 |
| Speed preference | Quality over speed — slow is okay | Aug 2026 |
| Decision workflow | Agent asks before every change via clickable MCQ modals | Aug 2026 |
| Approval style | Controlled — ask, wait for user choice, then implement | Aug 2026 |
| Git push | Only after user approval — never auto-push | Aug 2026 |
| Stop mid-task | Auto-save to `Pending/[name]_NNNN.md` (0001, 0002, ...) — agent does this without asking | Aug 2026 |
| Continue task | User says "continue [name]_NNNN.md" — agent reads it and resumes. Delete file when done. | Aug 2026 |
| Pending folder | Gitignored — lives locally only, not on GitHub | Aug 2026 |
| Developer Deliveries | User provides assets/content here — gitignored | Aug 2026 |
| USER_PREFERENCES.md | All decisions stored here — nothing lost | Aug 2026 |
| Content source | NCERT textbooks (PDF → Markdown pipeline) | Aug 2026 |
| Todo management | Create todo at start, mark each task completed as done, clear all todos when entire job is finished | Aug 2026 |

## 2. Subjects

| # | Subject | Status |
|---|---------|--------|
| 1 | Physics | Confirmed |
| 2 | Chemistry | Confirmed |
| 3 | Mathematics | Confirmed |
| 4 | Biology | Confirmed |
| 5 | English | Confirmed |
| 6 | Arabic | Confirmed (replaced CS/IP) |

## 3. Home Page Design

| Preference | Value | Date |
|------------|-------|------|
| Layout | Card Grid (grid of subject cards) | Aug 2026 |
| Color Theme | Light Mode | Aug 2026 |
| Card Style | Color-coded (each subject has unique accent color) | Aug 2026 |
| Content | Subjects only (no stats, no recent activity yet) | Aug 2026 |
| Hero (Oct 2026) | Home-page hero removed — plain subject grid with a slim section heading. No continue-learning strip. | Oct 2026 |

### 3.1 Subject Color Assignments

| Subject | Color | Hex | Status |
|---------|-------|-----|--------|
| Physics | Blue | #3B82F6 | Pending confirmation |
| Chemistry | Green | #22C55E | Pending confirmation |
| Mathematics | Orange | #F97316 | Pending confirmation |
| Biology | Emerald | #10B981 | Pending confirmation |
| English | Purple | #A855F7 | Pending confirmation |
| Arabic | Rose | #F43F5E | Pending confirmation |

### 3.2 Subject Icons

| Preference | Value | Date |
|------------|-------|------|
| Icon style | SVG Icons (Lucide library) | Aug 2026 |

### 3.3 Card Design

| Preference | Value | Date |
|------------|-------|------|
| Card content | Subject name + Icon + Chapter count only | Aug 2026 |
| Grid columns | 3 columns desktop, 2 tablet, 1 mobile | Aug 2026 |
| Hover effect | Combined: Lift + Shadow + Border Glow + Background Tint | Aug 2026 |
| Hover note | Should be smooth, not jarring — subtle and elegant | Aug 2026 |

## 4. Chapter Data Source

| Preference | Value | Date |
|------------|-------|------|
| Source of truth | `Developer_Deliveries/Chapter names.md` | Aug 2026 |

## 5. Chapter Page Design

| Preference | Value | Date |
|------------|-------|------|
| Chapter list layout | Vertical list view | Aug 2026 |
| Chapter card content | Number + Title + subtle topic count (small, faded) | Aug 2026 |
| Subject page header | Large heading with subject name + icon + color accent | Aug 2026 |

## 5. Quiz System

| Preference | Value | Date |
|------------|-------|------|
| — | — | — |

## 6. Flashcard System

| Preference | Value | Date |
|------------|-------|------|
| — | — | — |

## 7. Typography

| Preference | Value | Date |
|------------|-------|------|
| Font family | Plus Jakarta Sans (UI/app shell) · **Source Serif 4** (all `.prose-custom` notes content incl. headings; 1.125rem / weight 500) | Aug 2026 · Sep 2026 |

## 8. App Shell

| Preference | Value | Date |
|------------|-------|------|
| App name | Textbook++ | Aug 2026 |
| Navbar | App name (left) + Nav Links (center) + Theme Toggle (right) | Aug 2026 |
| Spacing | Spacious — lots of whitespace, airy feel | Aug 2026 |
| Navbar (Oct 2026) | App name + Home link + Search (Ctrl+K) · font-size stepper · theme toggle. No progress/auth/sync UI. | Oct 2026 |

## 9. Animations & Transitions

| Preference | Value | Date |
|------------|-------|------|
| — | — | — |

## 10. English Chapter Page Design

| Preference | Value | Date |
|------------|-------|------|
| Tab layout | Two tabs: **Read** and **Discourses** (no Practice tab for English/Arabic) | Aug 2026 |
| Default tab | Read (active on load) | Aug 2026 |
| Read tab content | Author → Introduction → Summary → **Themes** → **Key Takeaway** → **Read & Respond** | Aug 2026 |
| Discourses tab content | Character Sketches, Character Comparisons, Poetic Devices, Appreciation, genre-specific analysis | Aug 2026 |
| Chapter intro strip (`ChapterIntro`) | Compact two-line strip, not a card: `AUTHOR · Name · Genre`, then `CHARACTERS · A · B · C` for plays and stories. Author notes fold behind a chevron. Collapsed by default. | Oct 2026 |
| Sidebar behavior | Shows only sections for the active tab (Read or Discourses). Clicking a section scrolls to visible content. | Aug 2026 |
| No auto-creating content | Always ask user via question tool before adding new Discourses sections | Aug 2026 |

## 10.1 Arabic Chapter Page Design

| Preference | Value | Date |
|------------|-------|------|
| Direction | Arabic chapter pages render right-to-left — the content wrapper carries `dir="rtl"` + `prose-ar` | Oct 2026 |
| Opening card | Every Arabic chapter opens with an **ArabicChapterCard**: role (Author / Orator), author name (Arabic script + transliteration), genre / lesson type (Arabic + English), and the finer author facts behind a **collapsed "More" dropdown** | Oct 2026 |
| Author details | Live on `Chapter.authorDetails` in `src/data/chapters.ts` (`label` / `labelArabic` / `value` / `valueArabic`). Chapters without them show the placeholder "Author details to be added" — to be filled in chapter by chapter | Oct 2026 |
| Arabic type | **Amiri** (`--font-arabic`) for body text — naskh, handles tashkeel; **IBM Plex Sans Arabic** (`--font-arabic-ui`) for cards/UI inside Arabic pages | Oct 2026 |
| Bilingual pairing | `BilingualParagraph` — Arabic paragraph with its English translation directly beneath, muted and inset by a logical (direction-aware) rule; optional point number for numbered passages | Oct 2026 |
| Practice | **None.** Arabic has no Practice tab, no `questions.json`, no `flashcards.json` | Oct 2026 |
| Tabs | Arabic pages are a single continuous page (no Read/Discourses tabs, no practice) | Oct 2026 |
| Discourses | Arabic has its own discourses section at `/arabic/discourses` (hub) + `/arabic/discourses/{topic}` — the Arabic counterpart of the English Discourses, linked from the Arabic subject hub | Oct 2026 |
| Tashkeel | **Every Arabic string carries harakat** — add vowels even when the supplied note omits them; applies to chapter text, headings, metadata, UI labels and dev fixtures | Nov 2026 |

## 11. Chapter Content Preferences

| Preference | Value | Date |
|------------|-------|------|
| Summary section | **Do not include** a Summary section / "Summary" heading — **Science subjects only** (Physics/Chemistry/Biology/Maths). English/Arabic keep their Summary. | Aug 2026 |
| Points to Ponder | **Do not include** a "Points to Ponder" section — **Science subjects only**. English/Arabic keep if present in NCERT. | Aug 2026 |
| Worked examples | Rendering of worked Examples **and Problems** as **collapsed Expandable** blocks (not expanded `Example`/`ProblemSolution` blocks). `variant="example"` for Examples, `variant="exercise"` for Problems (`<Expandable><ProblemSolution.Problem/.Solution>` without outer wrapper). | Aug 2026 |
| Revision notes | **All revision / quick-revision blocks are collapsed by default**, never always-open sections. Use the shared `CollapsibleRevision` shell (header contains the original heading, including its id) or an `Expandable variant="recall"` where already established. All chapters, all subjects. | Nov 2026 |
| Avoid repetition | Do not re-state in one section content already covered in another — e.g., skip duplicate PYQ comparison when `TableCard` already answers it; add a `Callout` pointing to the table. | Aug 2026 |
| Board PYQs | Board PYQ slides are an **optional** secondary source — render as optional `Board PYQs` section (collapsed Expandables grouped by theme) only when provided. | Aug 2026 |
| Capture user solution steps | **Capture ALL user-provided solution steps verbatim.** When the user shares step-by-step notes/solutions, reproduce every step they give — never collapse, condense, or drop intermediate steps. Expand worked answers into full step-by-step (e.g. `Stepper` + final highlighted answer) matching the user's supplied derivation, even if a shorter version already exists. | Sep 2026 |
| Never cut user derivations | **Never cut down derivations from user-provided notes** — keep every derivation line, formula step, and algebraic expansion the user gives, always and in all future work. Present notes derivations in full even when a shorter textbook version exists. | Sep 2026 |
| Deliberate presentation | **Never dump extracted text.** Deliberately decide the best vehicle for every piece of content: boxes (`Callout`/`KeyPoint`/`FactCard`), `TableCard`/`Comparison` for fact groups, `Stepper`/diagrams for processes, custom reusable components when a presentation recurs. Applies to all chapters and all subjects. | Sep 2026 |
| Presentation first | **The visual UI/UX is the deliverable.** Treat every `[DESIGN: …]` or `{…}` instruction as a binding build specification. Spend the time; build or extend a component when the shape does not exist. Never substitute a weaker generic block for the requested visual, and never trade presentation quality for speed. | Nov 2026 |
| Source fidelity | **Notes are the only content source.** Never invent, embellish, extrapolate, or fill gaps. **A pasted note replaces the entire section it belongs to**: delete every old block inside that section — prose, examples, tables, callouts, subsections — and rebuild from the note alone. Never keep or merge the old version because it looks related. Structural labels and headings are allowed; new facts, examples, and explanations are not. | Nov 2026 |
| Initial velocity notation | **Always `u`** — never `v_0`/`v0`/`v₀` — plus `uₓ = u cosθ`, `u_y = u sinθ` for components. All physics content. | Sep 2026 |
| Formula layout | **One formula per row** (`<li>` or table row); never cram several formulas into a single line/list item. | Sep 2026 |
| Exercise/PYQ banks | Use the `ExerciseQa` component inside an `Expandable` for ALL question banks incl. PYQs — numbered rows + emerald answer panel, chapter-agnostic. | Sep 2026 |
| Diagrams on demand | Whenever a question/situation demands a visual (e.g. "shown in the figure" PYQs, types of vectors, projectile paths), create an inline SVG diagram component (like `VectorFigures.tsx`) rather than describing shapes in words. | Sep 2026 |
| Emphasis convention | `<Highlight>` (yellow default) for definitions, laws, must-memorize results — max ~1–3 per section, never whole paragraphs. `<strong>` (bold) for key terms on first introduction. `KeyPoint`/`Callout` for laws and exam traps. All chapters, all subjects. | Sep 2026 |
| Prose → shape | **A paragraph that enumerates is a presentation failure.** One short lead-in sentence, then a bullet list (or `TableCard`/`Comparison`/`Stepper`) with parallel grammar and optional bold lead phrases. Applies to lists of places, kinds, conditions, examples, parts, or steps — including lists buried inside a `Callout`. | Oct 2026 |
| Polish the duplicate | When the user's note repeats content already on the page, **do not skip or refuse it** — fold it into the existing block and upgrade that block's presentation (same facts, better shape). "Already covered" never cancels presentation work. | Oct 2026 |
| Textbook figures | Every NCERT figure the text points at becomes a **figure table** (`TableCard`, columns `Figure` / `What it shows`) carrying the **printed figure number** (8.1, 8.2, …) and a concrete description of what the figure shows — so the reader can open the physical textbook and check it. Never paraphrase the number away, never write "see figure". | Oct 2026 |
| Subtopic headings | **No numbering on subtopics under a main heading.** Main `<h2>` section numbers stay; `<h3>` subtopic headings carry the title only. All chapters, all subjects — no reminder needed. | Nov 2026 |

### 11.1 The canonical structural edit (Oct 2026)

The user's own before/after is the reference standard for every chapter:

**Bad** — a paragraph carrying a list inside it:

> Besides macroscopic plants and animals, microbes are the major components of biological systems on this earth. Microbes are present everywhere — in soil, water, air, inside our bodies and that of other animals and plants. They are present even at sites where no other life-form could possibly exist: deep inside the geysers (thermal vents) where the temperature may be as high as 100 °C, deep in the soil, under the layers of snow several metres thick, and in highly acidic environments.

**Good** — one short lead-in, then a list that breathes:

> **Extreme addresses**
> - Deep inside the geysers (thermal vents), at temperatures up to 100 °C.
> - Deep in the soil.
> - Under layers of snow several metres thick.
> - In highly acidic environments.

Same facts. The difference is hierarchy, whitespace and scannability. Every chapter gets this treatment: find the enumeration inside the prose, lift it out, give it a heading, make the items parallel.

### 11.2 The canonical figure table (Oct 2026)

When the chapter cites textbook figures, the reader must be able to **find the same figure in the printed book**. So the figure number is content, not decoration:

> **The microscopic world the chapter opens with**
>
> | Figure | What it shows |
> |---|---|
> | 8.1 — Bacteria | Rod-shaped bacteria and spherical bacteria (both magnified 1500×); a rod-shaped bacterium showing flagella (magnified 50,000×). |
> | 8.2 — Viruses | A bacteriophage; an adenovirus which causes respiratory infections; a rod-shaped Tobacco Mosaic Virus (TMV), magnified about 1,00,000–1,50,000×. |
> | 8.3 — Colonies | Colonies of bacteria and a fungal colony growing in petri dishes — the colonies that become visible to the naked eye on nutritive media. |

User's verdict on this pattern: *"for honest this was awesome — even without the image you correctly called out it… now from this we can quickly check the textbook original. This is what we want."* The description must stand on its own even when no image is embedded — state the organism/shape, the magnification, and what the panel is meant to prove.

### 11.3 Images — lifecycle (Oct 2026)

**Canonical rules.** This subsection is the single source of truth; `AGENTS.md` carries a pointer, `Developer_Deliveries/README.md` carries the folder map.

| State | Meaning | Name |
| --- | --- | --- |
| **pending** | Delivered, not yet used by the app | descriptive kebab-case: `hershey-chase-experiment.png` |
| **consumed** | Copied into `public/images/` and referenced by a component | `consumed__<exact public filename>`: `consumed__em-wave.png` |
| **unassigned** | No chapter/slug exists yet | lives in `Images/_unassigned/` until claimed |

Rules:

1. **One folder per chapter**, named with the **app chapter slug** — `alternating-current/`, never `Chapter 7/` or `Chapter6/`.
2. **Public path is `textbook-plus/public/images/{subject}/{chapter-slug}/`** — always the app subject slug (`mathematics`, not `maths`).
3. **Consumed name must match the public file exactly.** If the public copy is `lenz-north-cases.png`, the original becomes `consumed__lenz-north-cases.png` — no retained dots, spaces, ALL CAPS or `Screenshot 2026-…` names.
4. **Never delete an original.** `consumed__` marks it as already shipped; it stays on disk as provenance.
5. **Never reference the delivery folder from code.** The app only ever reads `public/images/`.
6. **Unassigned assets stay in `_unassigned/`** — never guessed into a chapter folder, never renamed to match a chapter that hasn't adopted them.
7. **Sourced (non-user) images** follow §12.9: Wikimedia Commons PD/CC0/CC BY/CC BY-SA only, descriptive kebab-case filename, caption with source + licence.

**Folder shape** (`Developer_Deliveries/` is gitignored):

```text
Developer_Deliveries/Chapters/{NN_Subject}/
├── Textbooks/      ← source PDFs, untouched
├── Extractions/    ← <slug>-raw.md, <slug>-extracted.md (no -clean.md)
├── Images/         ← <slug>/ + _unassigned/
└── Structures/     ← chemistry only: <slug>-structures-review.png
```

Subject order is fixed: `01_Physics`, `02_Chemistry`, `03_Mathematics`, `04_Biology`, `05_English`, `06_Arabic`.

### 11.4 The note-writing methodology (Nov 2026)

The standing order for every note in this app, in one line: **compress the language, not the understanding.**

#### The eleven rules

| # | Principle | Rule as applied here | Check |
|---|---|---|---|
| 1 | **Chunked** | One idea per block. A `<p>` carries 1–2 sentences and no list inside it. | P1, P3 |
| 2 | **Keyword-first** | Each bullet opens with a **bold lead phrase**, then its detail. Cut "it is important to note", "we can see that", "in order to". | review |
| 3 | **Hierarchy** | h2 = topic, h3 = subtopic, then blocks. Never skip a level; never nest a heading for one sentence. | P7 |
| 4 | **Structured** | Parallel facts → `TableCard`/`Comparison`; sequences → `Stepper`; parallel notes → `PocketGrid`; single law → `Callout`/`KeyPoint`. | review |
| 5 | **Connected** | Name the relation in the sentence: `X_L ∝ ν` → the current falls. One cross-reference to the section that proves it, not five. | review |
| 6 | **Rich formatting** | `<Highlight>` ≤ 3 per section, law/definition only. `<strong>` on a term's first appearance. Italic `e.g.` for example cues. | §11 row |
| 7 | **Symbols** | One set only: `→` cause, `↔` equivalence, `∝` proportionality, `∴` result. Never invent a private abbreviation the reader must decode. | review |
| 8 | **Density** | Paragraph ≤ 60 words. Table cell ≤ 25 words (aim 18). If it needs more, it is prose, not a cell. | P2, P6 |
| 9 | **Preservation** | Keep every fact, definition, exception, example and user derivation step. Compression removes words, never knowledge. | §11 rows |
| 10 | **Scannability** | The section must be readable top-down from headings + bold leads alone, with the prose skipped. | review |
| 11 | **Simplicity** | At most two formatting devices per line. If a reader must learn your schema, the note failed. | review |

#### Applying it to a block — five moves

1. **List the facts first.** Every fact in the source stays on the list.
2. **Find the idea.** One block = one idea; a second idea is a second block.
3. **Cut the lead-in** to a single sentence — or to a bold label.
4. **Choose the vehicle** from rule 4, not from habit.
5. **Skim the result** using rule 10. If the skim fails, the shape is wrong, not the student.

#### What gets cut

| Cut | Keep |
|---|---|
| "We can see that", "it is important to note", "as we know" | the fact itself |
| "In order to", "due to the fact that", "at this point in time" | "to", "because", "now" |
| "Let us consider", "suppose that we have" | the object, then the action |
| "etc." | the remaining examples, named (P4) |
| a summary of what was just said | nothing — it is a repeat |

#### What a failure looks like

- A paragraph with three sentences (P1) — split it or lift the list out.
- Three commas and an "and" inside prose (P3) — that is a list wearing a sentence.
- A table cell that is a paragraph (P6) — trim to the fact, move the reason to prose.
- A whole paragraph in yellow — highlight marks a law, not a mood.
- A symbol the reader meets only once — spell it out, or drop it.

This subsection is the standard; §11's table and §11.1's before/after are its worked examples. `npm run verify:presentation -- --chapter <slug>` enforces the mechanical half (P1–P7).

---

## 12. Content Component Design System (In-Page Apps)

**Established**: Sep 2026 · **Source**: Full UI/UX overhaul audit of 57 content components

All new and improved content components follow this design language. The new interactive physics components (SpectrumExplorer, OscillationPlayer, §8.3 set) are the reference standard.

### 12.1 Baseline Patterns

| Pattern | Class String | Notes |
|---------|-------------|-------|
| **Paper Card** (primary container) | `rounded-2xl border border-border/60 bg-card shadow-sm` | Subject-tinted: swap `border-border/60` for `border-{color}-500/20` |
| **Header Bar** (inside card) | `border-b border-border/40 bg-muted/30 px-4 py-2.5` | Subject-tinted: add `bg-{color}-500/[0.06]` |
| **Section Label** (uppercase tracker) | `text-xs font-extrabold uppercase tracking-[0.18em] text-muted-foreground` | Subject-colored: swap for `text-{color}-600 dark:text-{color}-400` |
| **Card Title** (bold tight) | `text-sm font-extrabold tracking-tight text-foreground` | |
| **Sub-Info Card** | `rounded-xl border border-border/40 bg-card px-3.5 py-2.5` | |
| **Active Pill / Chip** | `rounded-xl border px-3 py-1.5 text-sm font-bold tracking-tight transition-colors` | Active: `border-{color}-500 bg-{color}-500 text-white shadow-sm shadow-{color}-500/30`; Inactive: `border-border/60 bg-muted/40 text-foreground/70 hover:bg-muted/60` |
| **Play / Pause Button** | `rounded-xl px-4 py-1.5 text-sm font-bold tracking-tight text-white shadow-sm` | Play: `bg-blue-600`; Pause: `bg-amber-500` |
| **Reset Button** | `rounded-xl border border-border/60 bg-muted/40 px-3 py-1.5 text-sm font-bold tracking-tight text-foreground/70` | |
| **Answer Panel** (emerald) | `rounded-2xl border border-emerald-300/60 bg-emerald-50/40 p-4 dark:border-emerald-900/40 dark:bg-emerald-950/20` | |
| **Question Number Badge** | `h-7 w-7 rounded-lg bg-gradient-to-br from-blue-600 to-indigo-500 text-white text-[0.75rem] font-bold shadow-sm shadow-indigo-500/30` | |
| **Step Number Badge** | `h-7 w-7 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 text-white text-xs font-extrabold shadow-md shadow-blue-500/30 ring-2 ring-blue-500/25` | Connector: `w-0.5 bg-gradient-to-b from-blue-500/30 to-blue-500/5` |
| **Decorative Top Bar** (1px accent) | `absolute inset-x-0 top-0 h-px bg-gradient-to-r from-{color}-500/40 via-{color}-500/20 to-transparent` | |
| **Icon Wrap** (gradient tile) | `h-7 w-7 rounded-xl bg-gradient-to-br from-{color}-500 to-{accent}-400 shadow-sm shadow-{color}-500/30` | Large: `h-8 w-8` |
| **Figure Shell** (diagram wrapper) | `rounded-xl border border-border/40 bg-card overflow-hidden` | Header: `bg-muted/20 px-4 py-2.5`; Caption: `text-xs text-muted-foreground text-center` |

### 12.2 Color & Token Rules

| Rule | Detail |
|------|--------|
| **Subject colors** | Always use `--subject-*` CSS vars (defined in `globals.css`). Never inline hardcoded hex for subject accents in UI chrome. |
| **SVG accent hex** | Allowed for semantic vector colors (`#8b5cf6` violet, `#10b981` emerald, `#e11d48` rose) — these stay consistent across themes. |
| **Axis / label / structural lines** | Always `var(--foreground)`, `var(--muted-foreground)`, `var(--border)` — never hardcoded grey hex. |
| **Dark mode** | Every component must use Tailwind's `dark:` prefix or CSS var tokens. No hardcoded hex for structural UI elements. |
| **Border radius** | Content cards: `rounded-2xl`. Inner elements (pills, badges, sub-cards): `rounded-xl` or `rounded-lg`. Never `rounded-md`/`rounded-sm` for cards. |
| **Shadows** | `shadow-sm` on outer cards. `shadow-md` on active pills. Accent shadows: `shadow-{color}-500/30`. |

### 12.3 Typography Scale

| Role | Classes |
|------|---------|
| Section label | `text-xs font-extrabold uppercase tracking-[0.14em–0.22em]` |
| Card title | `text-sm font-extrabold tracking-tight text-foreground` |
| Sub-label / meta | `text-[0.62rem–0.7rem] font-extrabold uppercase tracking-widest text-muted-foreground` |
| Body text | `text-[0.95rem] leading-[1.7–1.75] text-foreground/85` |
| Small body / caption | `text-[0.8rem–0.85rem] leading-relaxed text-foreground/75–85` |
| Badge / chip | `text-[0.68rem–0.72rem] font-bold uppercase tracking-wider` |
| Hint / footnote | `text-[0.7rem–0.72rem] font-semibold text-muted-foreground` |

### 12.4 Mobile Rules

| Rule | Detail |
|------|--------|
| **Touch targets** | Every interactive element (buttons, chips, checkboxes, toggles) must be ≥ 40×40px. |
| **Hover → tap** | Any interaction triggered by `group-hover` or `:hover` must have a `:focus`/click alternative. |
| **Grids** | Every multi-column grid must include a responsive fallback (e.g. `grid-cols-1 sm:grid-cols-2 lg:grid-cols-3`). |
| **SVG diagrams** | Never use fixed `width` attributes without responsive wrappers. Use `viewBox` + `w-full` + `max-w-*`. |
| **Overflow** | Wide content (tables, diagrams) must use `overflow-x-auto` on the scroll container. Never `overflow-hidden` on content that may exceed viewport. |
| **Reduced motion** | `globals.css` already reduces all animations at `prefers-reduced-motion: reduce`. New components must respect this (no inline `<style>` keyframes without a `.anim-paused` mechanism). |

### 12.5 Component Classification (Sep 2026 Audit)

**57 real component files** (55 used, 1 dead). AGENTS.md's old barrel export / 30-component list is stale. The `decision/` and `system/` folders are empty. Here is the real inventory:

**Core (8):** Callout, KeyPoint, Example, Comparison, Expandable, Formula/FormulaBlock, FormulaCard, Stepper, Highlight, ProblemSolution, SolvedProblem, ExerciseQa, SpeedTricks

**Data (2):** TableCard, Checklist

**Process (6):** ProcessCard, Timeline, CycleDiagram, EquationLadder, RevealAnswer, ProblemInsightSolutionCard

**Concept (3):** FactCard, ConceptCard, ScientistCard

**Study (2):** MetricCard, MistakeCard

**English/Arabic (10):** ChapterIntro, ArabicChapterCard, BilingualParagraph, CharacterSketch, CharacterComparison, ContentTabs, CollapsibleSection, SummaryLevels, ReadRespond

**Physics (13):** SpectrumExplorer, SpectrumTable, OscillationPlayer, PropagationExplorer, AmpereSurfaceToggle, ChargeFateTrio, TransverseLongitudinal, FormulaAnatomy, SpeedLayers, FieldRatio, VectorFigures, ProjectileGraphs, KinematicsGraphs

**Maths (7):** NumberLine, FunctionGraph, VennDiagram, ArrowDiagram, UnitCircle, ArgandDiagram

**Conic (1):** ConicDiagrams

**Top-level diagram (1):** OrgChart

**Top-level concept (1):** TreeDiagram

**Navigation (1):** TopicSwitch — the left/right pager used by the merged discourse pages (Oct 2026): one writing format on screen at a time, a sticky tab strip with a "2 of 4" counter above the pane, hover-revealed edge buttons in the gutter on desktop, ←/→ and Home/End keys, touch swipe on mobile, hash deep links, and only the active pane rendered. The reader keeps their scroll position on a switch, so the strip stays pinned under the navbar; the pager stops at the first and last format (no wrap). Not a content primitive — it wraps `panes={[{ id, label, content }]}`.

### 12.6 Oct 2026 removal

The following content components were deleted as orphans (they only existed for the removed Class 11 catalog): **Maths (7)** NumberLine, FunctionGraph, VennDiagram, ArrowDiagram, UnitCircle, ArgandDiagram; **Conic (1)** ConicDiagrams; **Physics (10)** VectorFigures, ProjectileGraphs, KinematicsGraphs, MoiDiagrams, RigidBodyMotions, GravityGGraph, UniversalLawExplorer, ShmEquationAnatomy, ShmGraphs, ShmDisplacementDiagram; plus **ScientistCard** and **Derivation**. The empty `decision/` and `system/` folders, the unused `mafs` dependency, and the orphaned maths/conic/laws-of-motion images were removed too. Current inventory: **48 files** (see AGENTS.md, the live source of truth — the 47 components plus `TopicSwitch`, added Oct 2026 for the merged discourse pages).

*This file is append-only. Previous decisions are never deleted, only updated with new values when explicitly changed by the user.*

### 12.7 Oct 2026 — Arabic (RTL) components

Added `ArabicChapterCard` (the opening card on every Arabic chapter: author/orator, genre, collapsed author details) and `BilingualParagraph` (one Arabic paragraph + its English translation). `AuthorCard` gained optional `subname`, `role`, `genre`, `genreArabic`, `initials` and `dir` props — the 16 English pages are unchanged. Inventory: **50 files**.

### 12.8 Oct 2026 — Evolution chapter components

Added **TopicIndex** (top-level navigation: responsive grid of anchor cards `{ id, icon, label, note? }` that jump to headings on the same page; plain `<a href="#id">`, works without JS, one open card per heading) and a **Biology (5)** folder: `HomologousForelimbsDiagram` (same six colour-coded bone groups across whale flipper, bat wing, cheetah foreleg and human arm), `FinchBeaksDiagram` (one ancestral finch radiating into four beaks), `FossilLayersDiagram` (five strata, deeper = older, each with its fossil), `MillerApparatusDiagram` (spark chamber, condenser, trap and boiling flask) and `BrainSizeBars` (650–1400 cc along the human line, pure HTML/CSS bars). All five are static — no client JS, inline SVG or CSS only. Inventory: **56 files**.

### 12.9 Oct 2026 — Pocket grid, real images, and the vehicle rule

**PocketGrid** (`src/components/content/PocketGrid.tsx`, top-level navigation) — a responsive grid of "pockets". Each pocket stores a full note as `content`; closed it shows only icon + label + one-line note; clicking opens it in place, the card expands to full grid width and renders its content; one open at a time; clicking the open pocket closes it; `#id` deep links open the matching pocket. The Evolution chapter's six evidences now live in six pockets, and the standalone "6.4 What is Adaptive Radiation?" section was folded into the biogeographical pocket — that chapter's sections now run 6.1–6.8.

**Real images over hand-drawn anatomy (user mandate).** Inline SVG is right for *schematic* subjects — apparatus, strata, processes, abstract graphs, waves. It is **wrong** for anatomical, biological or real-world subjects (bones, organs, organisms, specimens): those get a real, freely licensed image instead. Source from Wikimedia Commons (public domain / CC0 / CC BY / CC BY-SA only), save under `public/images/{subject}/{chapter-slug}/` with a descriptive kebab-case name, and caption with source + licence. `HomologousForelimbsDiagram` and `FossilLayersDiagram` were deleted under this rule; homologous forelimbs now shows a sourced image, and the fossil-strata diagram was dropped entirely.

**Vehicle rule, restated.** Every block of content gets the vehicle that suits it: a pocket grid for a set of parallel notes, `TableCard` for multi-attribute comparison, `Comparison` for two sides, `Stepper`/`ProcessCard` for a sequence, `Callout` for a definition, a diagram or image for anything visual. Reproduce this decision-making on every chapter — never dump text.

### 12.10 Oct 2026 — Chemical structure figures (generated, never drawn)

**MoleculeStructure** (`src/components/content/chemistry/MoleculeStructure.tsx`) renders an inline, theme-aware structure drawing. It takes `{...STRUCTURES.key}` from the chapter's generated file plus an optional `caption`, `formula`, `source`, `showSmiles`, `variant` (`"boxed"` | `"plain"`) and `maxWidth`.

The drawing is **never hand-authored and never fetched**. The committed source of truth is a SMILES string in `src/content/chemistry/{slug}/structures.json`; `scripts/chem/build_structures.py` (RDKit, authoring machine only) turns it into `structures.generated.ts`, which is committed and never edited by hand. The app ships no chemistry engine.

Why: a hand-drawn organic structure is a silent-error machine — one misplaced bond and the compound is simply wrong. Deriving the picture from a machine-checked SMILES makes the chemistry verifiable. Seven gates: **G1** the NCERT name must appear verbatim in the chapter's extraction (blocks invented compounds) · **G2** SMILES parses and sanitises · **G3** computed formula equals the authored one · **G4** molar mass matches · **G5** a claimed stereocentre survives as a visible wedge/dash · **G6** the user signs off a per-chapter contact-sheet PNG · **G7** `scripts/check-structures.cjs` (runs inside `npm run build`) blocks stale files, orphan or unused keys, black ink that would break dark mode, scripts/links, and size blowout.

**Scope discipline.** Only structures that genuinely need a picture get one — chiral pairs needing wedges, polyhalogen compounds, DDT, aromatic skeletons. Condensed formulas that NCERT itself prints (`CH₃CH₂Br`) stay in `FormulaBlock`; redrawing them would be dumping. In the haloalkanes pilot that meant 12 drawings out of 116 inventoried structures.

**Stays hand-authored:** curly-arrow mechanisms, crystal lattices and unit cells, chair/Newman conformations, orbital and crystal-field diagrams, multi-step industrial flow schemes. A structure that fails a gate is **deleted, not patched**.

### 12.13 Oct 2026 — Mobile (deep optimization) constraints

Mobile-first hardening rules that sit alongside §12.4 (which it refines, not supersedes). Apply to every component and page edit; this section is the standing record, there is no separate plan file.

| Constraint | Detail |
|------------|--------|
| **Safe area** | `body` gets `overflow-x: clip`; `main` pads `env(safe-area-inset-bottom)`; `:root` sets `overscroll-behavior-x: none`; no horizontal scroll on the document. KaTeX displays and tables scroll internally (`.prose-custom .katex-display` / `table` get `overflow-x: auto; max-width: 100%`). |
| **44px tap floor** | Every interactive control (navbar search/font/theme, chapter rows, TopicSwitch pagers, DifficultyFilter tabs, flashcard/quiz chrome) is ≥ 44×44px (tap target). No sub-44 chip remains on touch. |
| **72ch reading floor at 360** | Reading column fits 360px viewports; prose resets to a single column; long runs wrap; `word-break: keep-all` on Arabic faces. Type nudges via `@media (max-width: 480px)` / `(max-width: 640px)` (Arabic body drops to 1.15rem / 1.95 line-height; t-title tightens). |
| **Progress as one column** | `ReadingProgress` and any progress surfaces stack to a single column on small screens; no side-by-side progress blocks below the breakpoint. |
| **Reading rail → drawer (<1280)** | The contents/reading rail becomes a drawer under 1280px instead of a pinned column; rail toggles never trap focus or scroll. |
| **No decorative hover on touch** | Hover-only affordances (group-hover reveals, rail hover, decorative glows) have a tap/focus equivalent; `prefers-reduced-motion` honored; no pointer-only interactions. |
| **Arabic metrics nudge** | Arabic body metrics adjusted for small screens (font-size/line-height via media queries above); Arabic digits/words never break mid-token (`word-break: keep-all`). |
| **Overflow discipline** | Wide tables/diagrams use `overflow-x: auto` on the scroll container with `min-w-0` wrappers (TableCard container gets `min-w-0` + focusable); never `overflow-hidden` on content that may exceed viewport. Pockets and topic panes get responsive padding (`sm:px-5 px-3`) and `leading-relaxed`. |

### 13.1 V3 "Quiet Precision" Shell Design (Sep 2026)

Replaced the flat white + loud per-element colors with a disciplined system. Rules:

| Decision | Value |
|----------|-------|
| **Style** | Minimalism, clean, standard, professional. "Use shadcn components deliberately — which goes where." Efficiency is the principle. |
| **Light tokens** | Neutral cool-gray surfaces (--background: oklch(0.99 0 0), --card: oklch(1 0 0)), emerald primary oklch(0.61 0.15 152) via --primary (tinted active pills primary/12, never loud fills). |
| **Dark tokens** | Layered ink (265-hue): --background: oklch(0.155 0.012 265), --card: oklch(0.195 0.013 265), --popover: oklch(0.215 0.014 265), translucent --border: oklch(1 0 0 / 12%). Dark is a first-class showpiece. |
| **Ambient light** | Body background uses a single faint emerald radial top-glow in light; two quieter inks (emerald + blue) in dark. No colored page washes elsewhere. |
| **Theme color** | layout.tsx meta: light #FAFAFA, dark #1B1E27 (was #F3F7F1 / #000000). |
| **Subject color** | Reserved for: icon medallions, progress rings/bars, hover accents, one accent line per surface. Never full-surface backgrounds (removed the loud card glow/border-2 hacks). |
| **Surfaces** | Cards = order-border/70 bg-card shadow-sm, hover shadow-md + gentle tint. Navbar = hairline order-b panel + glass blur. Active nav = g-primary/12 text-primary (no heavy drop shadow). |

### 13.2 App Primitives (src/components/app/)

Reusable shell components (no barrel export; direct imports):

- **ProgressRing** — SVG ring, alue/size/strokeWidth/color, centered children (percent labels), reduced-motion-safe.
- **StatPill** — muted info pill: icon tile + value + label (subjects, chapters, completed, questions revealed).
- **SectionHeading** — optional eyebrow/title/description/action used on every surface for consistent rhythm.
- **ChapterRow** — chapter list row: status-aware medallion (check when done, colored number otherwise), title, meta, hidden-on-mobile status Badge (Not started / Started / Completed), chevron. done rows get an emerald tint card.
- **ContinueCard** — continue-learning tile: subject eyebrow, title, meta, color accent bar, arrow CTA.
- **ContinueStrip** — client; renders recent chapters (from src/lib/recent.ts, localStorage ecentChapters, max 6) with completed state from cloud progress; skeleton while loading; hidden when empty.

### 13.3 Shell Surfaces (V3)

- **Home** — hero eyebrow + headline + StatPill row, then ContinueStrip, then subject grid (cards now show a **ProgressRing** pct + done/total in the footer instead of the full-width bar).
- **Subject hubs** — new SubjectHeaderStats row: chapters pill, completed pill, and a topics-count ring pill. Chapter lists now use ChapterRow with live status; rows get a "Coming soon" badge when no content.
- **Chapter reading room** — header flattened to a card: left accent line in subject color, tinted number chip (no gradient medallion), title + subtitle, Mark complete button.
- **Progress dashboard (/progress, new)** — masthead card with overall ring (%, 120px), StatPills (chapters done, questions revealed, flashcards known), per-subject progress rows (icon + track in subject color + done/total), continue-learning grid. Navbar now links to it.

### 13.4 Recent-chapters tracking

src/lib/recent.ts — markRecentChapter() called from ChapterLayout on mount (writes ecentChapters in localStorage, dedupes by href, caps at 6). Powers Home + /progress "Continue learning". Persisted locally only (not synced).

### 13.5 Oct 2026 — Progress system removed, ReadingProgress upgraded

The entire progress/auth/cloud-sync layer was removed: home hero + ContinueStrip, the `/progress` dashboard, the navbar Progress link + sync/auth menus, the chapter mark-complete button, and the `ProgressRing` / `StatPill` / `ContinueCard` / `ContinueStrip` / `SubjectHeaderStats` / `SubjectCardProgress` primitives (plus `useProgress`, `useSync`, `lib/recent.ts`, and the Supabase providers/auth pages/middleware/migrations). Home is now a plain subject grid; subject hubs are header + `ChapterList`; chapter headers have no mark-complete; `ChapterRow` dropped its status badge; Practice is now session-only.

`ReadingProgress` was rewritten: a 3px bar pinned under the sticky navbar (`top: 64px`) that fills via a subject-color `transform: scaleX(...)` gradient with a leading-edge glow, plus a floating `NN%` chip (bottom-right) that doubles as a back-to-top button. Honors `prefers-reduced-motion`.

---

## 14. How to Work With Me (compounding, Oct 2026)

The point of this document is **compounding**: I make a correction once, it is written down here, and I never make it twice. Reading it is not optional admin — it is the job.

1. **Read before you act.** §11–§13 are corrections already paid for. A chapter started without reading them re-earns every one of them.
2. **Act on intent, not the literal sentence.** "Make it a grid" also means build the component, wire the deep links, delete what it replaces, add it to the gallery, and document it. Finish the thought one step ahead of the instruction.
3. **Every note becomes a shape; every shape becomes a rule.** When I describe a presentation I like, what I am describing is a *shape* — lead-in, parallel items, hierarchy, whitespace. Record the shape, not the sentence.
4. **A rule without its example does not survive.** Store the before/after verbatim next to the rule (§11.1, §11.2). The example is what a new chapter can be measured against.
5. **Duplicates get polished, not skipped.** If my note repeats the page, improve the block that already exists.
6. **Mechanical checks beat memory.** If a rule can be tested by a script, it should be: the script does not get tired on the ninth chapter. `scripts/audit-presentation.cjs` is that script; `Constitution/CONTENT_PLAYBOOK.md` is the one-page version of this file.
7. **Push whole batches, not individual edits** (27 Oct 2026). A batch is any coherent unit — a section restructured, a component, a script, a document update, a finished chapter. A partial chapter still counts if the edits belong together. A single paragraph or typo waits. If I call it a batch, it is a batch: push it.
8. **A correction is not absorbed until it is written into the rule.** When I correct a decision, edit the document that holds that rule in the same turn — do not simply behave differently and trust memory. Behaviour changes; rules persist.
9. **Presentation is the work; the note is the source.** Treat every design instruction in `{}` or `[]` as binding. Spend the time to build the right component. Never invent content to fill a visual. A pasted note is an authoritative replacement of its whole section: delete the old blocks first, then build only what the note contains — merging old and new is a failure, not a shortcut.

The goal is not to follow instructions well. It is to reach the point where the instruction is unnecessary because the intent is already understood.
