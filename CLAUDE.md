# CLAUDE.md

Guidance for Claude Code when working in this repository.

## Project

A SvelteKit + Firebase app for editing and browsing liturgical texts of the
Coptic Orthodox Church, stored as a tree of nodes (Library → Collection →
Book → Part → Chapter → Section → Paragraph → Clause). Each node's content is
a `MultilingualText` with a `value` per language.

## Seed data ("initializer") architecture

Seed content lives under `src/lib/utilities/initializer/`. The pattern:

- `constructors.ts` provides `makeMultilingualTextWithId(...)` /
  `makeMultilingualTextWithIdWithoutGreek(...)` to build a `MultilingualText`
  from positional `(id, langId, value, ...)` tuples, and `registerNode<Basenode>({...})`
  wraps a `Basenode` literal. Both **auto-register** the object into
  `registry.ts`'s `pendingTexts` / `pendingNodes` arrays — you don't need to
  wire anything into `initializer.ts` manually. `initializer.ts` loads every
  seed file automatically via `import.meta.glob` (so a new file needs no
  registration anywhere) and iterates the two pending arrays, calling
  `createOrReplace` on each. `initializer-loads-all.test.ts` checks that no
  seed file is left out.
- IDs are fixed, pre-generated UUIDv4s (uppercase), not runtime-generated —
  this keeps `createOrReplace` idempotent across app restarts. Generate new
  ones with `python -c "import uuid; print(str(uuid.uuid4()).upper())"`.
- A node's `users: id[]` field is **not** a Firebase user list — it holds the
  id(s) of the node's parent(s) in the tree (see `generator/nodes.ts`, which
  passes the parent's own id down as `users` when creating children). In seed
  data **`users` is never written by hand**: every node literal has
  `users: []`, and `setChildren(...)` (see below) fills it in. Never assign
  `x.users = ...` or put ids into a `users` literal.
- **After every change to the seed data, run**
  `npx vitest run tests/lib/utilities/initializer` (`seed-tree.test.ts`). It
  checks for duplicate node ids, `children` entries pointing to missing nodes
  and `users` arrays that don't match the parents listing the node in
  `children`. Fix any failure before reporting the change as done.
- Parent → child links go through the parent's `children: id[][]` (each
  entry is one slot, itself an array of alternative/sibling ids at that
  position). **Always set them with
  `setChildren(parent, [[childA], [childB, childC]])`** from
  `constructors.ts`, passing the node objects (not `.id`). It writes the ids
  into `parent.children` and adds `parent.id` to every child's `users` (and
  removes it from children no longer listed), so the link exists in exactly
  one place. Never assign `parent.children = ...` directly. Only the
  parent's file imports the child, never the other way round, so no circular
  imports and no literal UUIDs are needed.
- **File layout: one folder per Part, one file per Chapter.** Every Part
  has its own folder named after the Part's English title, e.g.
  `part-the-liturgy-of-the-word/`. Inside it, `part.ts` defines the Part's
  text and node and holds the single `setChildren(part…, [...])` that
  imports and orders its chapters. Every Chapter lives in its own file
  `chapter-<english-title-in-kebab-case>.ts` next to it (e.g.
  `chapterTheReadingOfThePsalm` → `chapter-the-reading-of-the-psalm.ts`)
  together with its sections and their texts. The occasion chapters live in
  the `occasions/` subfolder of the Part they hang under
  (`part-the-liturgy-of-the-word/occasions/`). A section with its own
  paragraphs/clauses may get its own file next to its chapter (e.g.
  `part-the-liturgy-of-the-faithful/section-a-prayer-of-reconciliation.ts`);
  the chapter file imports it and calls `setChildren` on it. Anything used
  by more than one chapter goes to `shared/` (see below). A new chapter is
  a new file plus one entry in its Part's `setChildren` in `part.ts`.
- **The order of the Parts in a Book** is set in `books.ts`, where the
  Books are defined: it imports every Part's `part.ts` and lists them in one
  `setChildren(book…, [...])` call. A new Part is a new folder with
  `part.ts` plus one entry there; the Part never appends itself to the
  Book's `children`.
- **Never duplicate a repeating node or MultilingualText.** When content or
  structure (a node, a text, a whole subtree) recurs in more than one place
  in the tree, don't create a second copy of the object — reference the
  existing exported const from wherever it's needed, and move the shared
  object's definition into `src/lib/utilities/initializer/shared/` (see
  `shared/clauses-someone-says.ts` and `shared/section-the-call-to-prayer.ts`
  for the pattern) so every parent can import and reuse the same underlying
  node/text.
  **Before creating any new node or text, check whether it already exists**:
  grep `src/lib/utilities/initializer/` for its title (e.g. the English or
  German value) and its likely const name (e.g. `WashingOfTheHands`). If a
  match exists elsewhere, reuse it (moving it into `shared/` if it isn't
  there yet) instead of creating a new one.
  **Match on the content, not on the label:** also grep for the distinctive
  phrase or incipit (Coptic and/or English). The same liturgical text must be
  reused even if the requested title frames it differently (e.g. "Das Lied
  Wir beten dich an, o Christus" is the existing
  `sectionTheResponseOfThePeopleWeWorshipYouOChrist`). Conversely, an
  identical title does **not** guarantee identical content ("Das Gebet für
  die Opfergaben" in the Catholic Epistle chapter is a different prayer from
  the litany of the same German name, أوشية القرابين, under "Die Bittgebete").
  So when a match is found only by title and the liturgical context differs,
  ask briefly before moving it to `shared/`.
- **Definition order matches `children` order:** within a file, define the
  children (text + node) in the same order as they appear in the parent's
  `children` array where possible. When the order in `children` changes,
  move the definitions accordingly (unless dependencies between the
  constants prevent it).
- **Variable names follow the English title** in PascalCase, prefixed with
  `text` / `part` / `chapter` / `section` / … depending on the object, e.g.
  "The Call to Attention" → `textTheCallToAttention` /
  `sectionTheCallToAttention`. Only when two objects share the same title,
  append a distinguishing suffix (e.g. `textTheAnaphoraSection` next to the
  chapter's `textTheAnaphora`).
- **Marking a text as "To Check":** the "To Check" status id is
  `4ACF926E-370D-4D90-B642-530FA1A81E24`. To mark a node (e.g. a chapter or
  section) as "To Check", set this id as the `status` of every language
  entry of the node's `MultilingualText`, right after the text's definition:

  ```ts
  textTheFaith.texts.ancient_greek.status = '4ACF926E-370D-4D90-B642-530FA1A81E24';
  textTheFaith.texts.coptic.status = '4ACF926E-370D-4D90-B642-530FA1A81E24';
  textTheFaith.texts.arabic.status = '4ACF926E-370D-4D90-B642-530FA1A81E24';
  textTheFaith.texts.english.status = '4ACF926E-370D-4D90-B642-530FA1A81E24';
  textTheFaith.texts.german.status = '4ACF926E-370D-4D90-B642-530FA1A81E24';
  ```

  (Skip `ancient_greek` for texts built with
  `makeMultilingualTextWithIdWithoutGreek`.) The constructors set the default
  status `FAC8DA02-072C-45A1-A1C9-2435D797A3B5` on every language entry. A
  "To Check" line can also target a single language. It is an intentional
  marker, not a bug: don't remove it or set it back to the default unless the
  user says the check is done.

## MultilingualText conventions

Each `MultilingualText.texts` record uses these language keys: `ancient_greek`,
`coptic`, `arabic`, `english`, `german`. Omit `ancient_greek` (via
`makeMultilingualTextWithIdWithoutGreek`) only when explicitly asked to
provide a text with no Greek original.

- **Arabic must always be fully vocalized** (tashkeel: fatha, damma, kasra,
  sukun, shadda, case endings) — never leave Arabic `value` fields
  unvocalized, even in a first draft. If the vocalization of a transliterated
  proper name is uncertain (e.g. Greek-derived names), tell the user it is a
  best-effort approximation.
- The "Ancient Greek" field is really **Koine/ecclesiastical Greek**, not
  Attic — vocabulary like λειτουργία (church service), ὀρθόδοξος, ἐκκλησία
  (church), or patristic names (Βασίλειος, Γρηγόριος, Κύριλλος) has no
  Classical-era meaning. Grammar should still be correct.
- German and Arabic titles vary between definite and indefinite article
  depending on the specific title (e.g. "Ein Aspasmos Adam..." vs "Die
  Anaphora") — match whichever the requester specifies; don't assume one
  over the other.
- **No Oxford/serial comma** in English titles listing three or more items
  (e.g. "Patriarch, Metropolitan or Bishop", not "..., or Bishop").
- **German "Heilige/Heiliger" before a saint's name is capitalized**, as a
  title like "der Erzengel Michael" or "der Märtyrer Georg" (e.g. "Die
  Fürbitten der Heiligen Maria"). This is the user's deliberate choice; don't
  flag it as a spelling mistake.

## German Bible quotations

When a German text or title quotes or closely follows a Bible verse, use
these translations:

- **New Testament:** always the **Einheitsübersetzung, second edition
  (revised version of 2016)**.
- **Old Testament:** for now the **Septuaginta Deutsch**, following the
  Greek Old Testament the Coptic texts are based on (Psalm numbering as in
  the Septuagint). Whether to switch to the Einheitsübersetzung 2016 is
  still open (see open decisions).
- Quote verse references in full, without abbreviations (e.g. "Matthäus
  4,19", "Psalm 88,8"). If the exact wording of the edition can't be
  checked, say so instead of presenting a quote from memory as verbatim.
- **Checking the wording:** the Einheitsübersetzung 2016 can be checked on
  BibleServer, URL pattern `https://www.bibleserver.com/EU/<Book><chapter>%2C<verse>`
  (e.g. `https://www.bibleserver.com/EU/Matth%C3%A4us4%2C19`, verse ranges as
  `Lukas22%2C28-29`). BibleServer does not offer the Septuaginta Deutsch.
  Mind the numbering: the Einheitsübersetzung counts Psalms (and some verses)
  after the Hebrew text, so Septuagint Psalm 88 is Einheitsübersetzung
  Psalm 89.

## Coptic (Bohairic) orthography

- **Vocabulary source:** the vocabulary of the **Bohairic Bible** and the
  Bohairic liturgical books (e.g. the Euchologion) is authoritative for
  Coptic translations. Back new terms with a Bible verse or a passage from
  the liturgical books where possible (e.g. `ⲓⲁ` "to wash" from
  `Ϯⲛⲁⲓⲁ ⲧⲟⲧ`, Psalm 25:6); if no attestation is known, tell the user
  explicitly instead of presenting the word as certain. Before settling on
  wording for a title, look for a verse on the same theme and prefer its
  vocabulary over phrasing constructed from dictionary parts (e.g.
  `ⲉⲣⲇⲟⲕⲓⲙⲁⲍⲓⲛ` for "Die Selbstprüfung vor dem Dienst", from
  `ⲙⲁⲣⲉϥⲉⲣⲇⲟⲕⲓⲙⲁⲍⲓⲛ ⲙ̀ⲙⲟϥ ⲙ̀ⲙⲓⲛ ⲙ̀ⲙⲟϥ ⲛ̀ϫⲉ ⲡⲓⲣⲱⲙⲓ`, 1 Corinthians 11:28). This
  matters most for content with a clear biblical parallel, less for purely
  structural titles.
- **"Introduction"/"Einleitung"** is always `Ⲡⲓϣⲟⲣⲡ ⲛ̀ⲧⲉ ...`.
- Capitalize **only the first word of a sentence/title**, not every word
  (unlike German) and not systematically per word (unlike English title
  case). A word mid-sentence stays lowercase even if it's a proper name's
  epithet, e.g. `ⲡⲉϥⲕⲉϣⲫⲏⲣ ⲛ̀ⲗⲓⲧⲟⲩⲣⲅⲟⲥ`.
- **Exception — names and God:** proper names (`Ⲡⲁⲩⲗⲟⲥ`, `Ⲓⲉⲣⲓⲭⲱ`,
  `Ⲡⲁⲱ̀ⲛⲓ`) and the names and titles of God (`Ⲫ̀ⲛⲟⲩϯ`, `Ⲡ̀ϭⲟⲓⲥ`,
  `Ⲡⲓⲡ̀ⲛⲉⲩⲙⲁ ⲉⲑⲟⲩⲁⲃ`) are always capitalized, in titles as well as in
  running text (paragraphs, clauses), wherever they stand. Only the name
  itself is capitalized, not an attribute that follows it (`ⲉⲑⲟⲩⲁⲃ`). When
  the name carries a definite article, the article is capitalized and the
  rest stays lowercase (`Ⲡⲓⲭ̀ⲣⲓⲥⲧⲟⲥ`, `Ϯⲅⲁⲗⲓⲗⲉⲁ`, not `ϯⲄⲁⲗⲓⲗⲉⲁ`). Any other
  attached prefix (preposition, genitive or object particle) stays lowercase
  (`ⲙ̀Ⲡⲁⲱ̀ⲛⲓ`, `ⲉ̀Ⲭⲏⲙⲓ`).
- **Exception — quoted incipits:** when a title quotes the opening words of
  a hymn or response, introduce the quote with `ϫⲉ` and capitalize the
  first word of the quote, e.g. `Ⲡⲓϫⲱ ϫⲉ Ⲭ̀ⲣⲓⲥⲧⲟⲥ ⲁ̀ⲛⲉⲥⲧⲏ`,
  `Ⲡⲓϫⲱ ϫⲉ Ⲕ̀ⲥⲙⲁⲣⲱⲟⲩⲧ ⲁ̀ⲗⲏⲑⲱⲥ`, `Ϯⲉⲣⲟⲩⲱ ⲛ̀ⲧⲉ ⲡⲓⲗⲁⲟⲥ ϫⲉ Ⲧⲉⲛⲟⲩⲱϣⲧ ⲙ̀ⲙⲟⲕ …`.
- **Jenkim** (ϫⲉⲛⲕⲓⲙ, combining grave accent U+0300, rendered as a small
  stroke over the letter): required on (a) the native one-consonant
  grammatical morphemes ⲛ̀, ⲧ̀, ⲣ̀, ⲙ̀ when they stand before another
  consonant with no vowel of their own (e.g. `ⲛ̀ⲧⲉ`, `ⲛ̀ⲣⲉⲙⲛ̀ⲭⲏⲙⲓ`), including
  the masculine article ⲡⲓ when it contracts to ⲡ̀ before a
  consonant-initial word (e.g. `Ⲡ̀ϭⲟⲓⲥ`, "the Lord", from ⲡⲓ + ϭⲟⲓⲥ), and
  (b) the first letter of a Greek loanword that starts with a consonant
  cluster Coptic doesn't like word-initially, e.g. `ⲡ̀ⲣⲉⲥⲃⲩⲧⲉⲣⲟⲥ`,
  `ⲡ̀ⲣⲉⲥⲃⲓⲁ`, `ϣ̀ⲗⲏⲗ`. Not needed on ordinary polysyllabic words/loanwords
  that already carry their own vowels (e.g. `ⲗⲓⲧⲟⲩⲣⲅⲓⲕⲟⲛ`).
- The same mark appears on a **vowel only when that single vowel forms an
  entire syllable by itself**, i.e. it is followed by a consonant + vowel
  (or stands alone): e.g. `ⲉ̀ⲃⲟⲗ` (ⲉ-ⲃⲟⲗ), `ⲉ̀ϩ̀ⲣⲏⲓ`, `ⲉ̀ⲡⲓϣ̀ⲗⲏⲗ`,
  `ⲡⲓϣⲁⲉ̀ⲛⲉϩ` (ϣⲁ-ⲉ-ⲛⲉϩ), `Ⲡⲓⲁ̀ⲛⲁⲅⲛⲱⲥⲧⲏⲥ` (ⲁ-ⲛⲁⲅ-…), the vocative `ⲱ̀`.
  This also holds **inside a word** when the vowel directly follows another
  vowel (hiatus): `ϯⲇⲓⲁ̀ⲑⲏⲕⲏ` (ⲇⲓ-ⲁ-ⲑⲏ-ⲕⲏ), `ⲡⲓⲇⲓⲁ̀ⲕⲱⲛ`, `ϯⲑⲉⲟ̀ⲫⲁⲛⲓⲁ`,
  `ϯⲕⲩⲣⲓⲁ̀ⲕⲏ`, `Ⲡⲁⲟ̀ⲡⲓ`, `Ⲡⲁⲱ̀ⲛⲓ`, `ⲡ̀ⲣⲟⲁⲓⲱ̀ⲛⲓⲟⲛ`.
  **No jenkim** when the vowel belongs to a closed syllable with a following
  consonant, e.g. `ⲛⲓⲁⲅⲅⲉⲗⲟⲥ` (ⲁⲅ-ⲅⲉ-ⲗⲟⲥ), `ⲛ̀ⲁⲣⲭⲏⲁⲅⲅⲉⲗⲟⲥ`, `ⲡⲓⲉⲣⲫⲉⲓ`
  (ⲉⲣ-ⲫⲉⲓ) — not `ⲛⲓⲁ̀ⲅⲅⲉⲗⲟⲥ`.
- **Greek text in Coptic script:** no distinction is made between Coptic
  and Greek words or sentences. The jenkim rules above apply to **everything**
  written in Coptic script: Greek loanwords, Greek words inside a Coptic
  phrase (`ⲡⲓⲁ̀ⲡⲟⲥⲧⲟⲗⲟⲥ`, `ⲁⲣⲓⲡ̀ⲣⲉⲥⲃⲉⲩⲓⲛ`, `Ⲕ̀ⲥⲙⲁⲣⲱⲟⲩⲧ ⲁ̀ⲗⲏⲑⲱⲥ`) and whole
  Greek sentences or partial sentences such as the Trisagion or
  `Ⲕⲩⲣⲓⲉ ⲉ̀ⲗⲉⲏ̀ⲥⲟⲛ`.
- **ⲛ̀ → ⲙ̀ before labials:** the one-consonant particle ⲛ̀ (genitive,
  object marker, etc.) assimilates to **ⲙ̀** before ⲡ, ⲙ, ⲫ, ⲯ, and it is
  always written attached to the following word, never as a separate word
  (`ⲙ̀ⲡⲓⲕⲁⲑⲟⲗⲓⲕⲟⲛ`, `ⲙ̀ⲡⲓⲯⲁⲗⲙⲟⲥ`, `ⲙ̀ⲡⲁⲣⲑⲉⲛⲓⲕⲟⲛ`, `ⲙ̀Ⲡⲁⲱ̀ⲛⲓ` — not
  `ⲛ̀ ⲡⲓⲕⲁⲑⲟⲗⲓⲕⲟⲛ`).
- **ⲛ̀ + noun** ("X who/that is a Y") only makes sense when the head noun
  can literally *be* the second noun (e.g. a person who is a minister:
  `ⲡⲉϥⲕⲉϣⲫⲏⲣ ⲛ̀ⲗⲓⲧⲟⲩⲣⲅⲟⲥ`, "his fellow who is a minister"). For an
  inanimate head noun taking on a *quality* ("liturgical library"), use the
  adjective form instead (`ⲗⲓⲧⲟⲩⲣⲅⲓⲕⲟⲛ`, not the noun `ⲗⲓⲧⲟⲩⲣⲅⲟⲥ`).
- **ⲕⲉ-** ("other/another") is not itself an article. Grammatically it
  normally takes one (`ⲟⲩⲕⲉ-` "another", `ⲡⲓⲕⲉ-` "the other"), but
  **headings** in liturgical books conventionally use it bare — so at the
  **start of a title** write `Ⲕⲉϣ̀ⲗⲏⲗ`, `Ⲕⲉⲉⲩⲭⲏ`, `Ⲕⲉⲯⲁⲗⲙⲟⲥ` (no `Ⲟⲩ`);
  **inside a phrase** (e.g. after a preposition) use the full form, e.g.
  `ϧⲉⲛ ⲟⲩⲕⲉⲧⲁϩⲟ`. (`Ⲟⲩ` is also used on the *first* item of a numbered
  series that isn't marked with ⲕⲉ-, e.g. `ⲟⲩⲁⲥⲡⲁⲥⲙⲟⲥ ⲁ̀ⲇⲁⲙ`.) This is
  still to be verified against the books — see open decisions.
- Word choice for "prayer" depends on register — this project's convention:
  - **ϣⲗⲏⲗ** — the standard word for a formal/liturgical "Prayer" used as a
    heading (e.g. section titled "A Prayer of ...").
  - **ⲉⲩⲭⲏ** (Greek loanword) — used for the Litany-type prayers under
    "Die Bittgebete"/"The Litanies" (mirrors Arabic أوشية and Greek Εὐχή,
    see below) and for "another prayer" constructions. It takes the
    feminine article (`Ϯⲉⲩⲭⲏ`, not `Ⲡⲓⲉⲩⲭⲏ`), and its English rendering
    is always **"The Litany ..."**, never "The Prayer ..." — even when the
    German title says "Das Gebet ...".
  - **ⲧⲱⲃϩ** — "entreaty/petition", a different nuance from ϣⲗⲏⲗ; not the
    default choice for a titled "Prayer" heading.
  - **ϣⲁⲓ** = "feast/festival" (e.g. `ⲡⲓϣⲁⲓ ⲛ̀ⲧⲉ ⲡⲓϫⲓⲛⲙⲓⲥⲓ`, "the Feast of
    the Nativity"). `ⲛⲁⲧϣⲁⲓ` = "without a feast" = **non-festal/ordinary**
    (days that are not a feast day) — this is the phrase used for "the
    ordinary days" (ⲛⲓⲉϩⲟⲟⲩ ⲛ̀ⲁⲧϣⲁⲓ), not a word meaning "measure/value".
  - Ordinal numbers ("second", "third", ...) prefix with **ⲙⲁϩ-** + the
    cardinal number (e.g. `ⲙⲁϩⲥ̀ⲛⲟⲩϯ` second, `ⲙⲁϩϣⲟⲙⲧ` third, `ⲙⲁϩϥⲧⲟⲟⲩ`
    fourth, `ⲙⲁϩϯⲟⲩ` fifth, `ⲙⲁϩⲥⲟⲟⲩ` sixth, `ⲙⲁϩϣⲁϣϥ` seventh, `ⲙⲁϩϣⲙⲏⲛ`
    eighth); "first" is the irregular/suppletive **ϣⲟⲣⲡ**, not
    ⲙⲁϩ+one.
- **Never abbreviate words** (e.g. no nomina-sacra contractions like
  `ⲡ̅ⲛ̅ⲁ̅` for "spirit" — spell it out in full as `ⲡⲛⲉⲩⲙⲁ`). Numbers are the
  only exception, where the traditional numeral-letter notation (e.g.
  `ⲣ̅ⲛ̅` for "150", Greek `ια΄`, digits) is fine in titles; in running/body
  text (paragraphs, clauses) add the number spelled out in parentheses right
  after the numeral. This applies to **all five languages**, not
  just Coptic: no "St." for "Saint", no "Hl." for "Heilige", no shortened
  book names like "Ps."/"Mt." etc. It also applies to code comments next to
  the data and to **chat replies** (no "z. B.", "bzw.", "usw.", "ggf.",
  "Jes 66,7"; write "zum Beispiel", "beziehungsweise", "und so weiter",
  "gegebenenfalls", "Jesaja 66,7"). If an abbreviation shows up in the user's
  request, existing data or a supplied source, expand it and tell the user
  what was expanded.

## Arabic liturgical terminology

- **أوشية / أواشي** (Oshia/Awashi) — the correct term for a Coptic
  liturgical *litany*, borrowed from Greek εὐχή via Coptic pronunciation
  (parallel to Coptic `ⲉⲩⲭⲏ` and Greek `Εὐχή`/`Εὐχαί`). Use this, not the
  generic صلاة ("prayer") or طلبة, for anything under "The Litanies"
  (أوشية السلام, أوشية عن الراقدين, etc.) — even when the German/English
  title just says "Gebet"/"Prayer".
- Litany titles in this project use **لـ** ("for") per this project's
  preference (an explicit override — idiomatic Coptic-Arabic convention
  more commonly uses **عن**, "concerning/about", e.g. real titles like
  «أوشية عن الراقدين»).
- Dates in Arabic titles use **numerals** (e.g. `١١ بُؤُونَةَ`), not spelled-
  out ordinal words (e.g. not «الحادي عشر مِن بؤونة»).
- **قانون** (Qanun) — the correct Coptic-Arabic liturgical term for a
  concluding/canon-type hymn (e.g. "قانون الختام", the concluding hymn for
  the ordinary-days season), from Greek κανών. Use this rather than the
  generic لحن ("melody/hymn") or ترتيلة ("chant") for this specific kind of
  hymn.
- **قربان** (Qorban) — the standard Coptic-Arabic term for the blessed/
  offered bread (the eulogia distributed after the Liturgy, as well as the
  Eucharistic bread generally). Prefer this over a literal الخبز المبارك
  ("the blessed bread").
- متنيح ("departed/at rest", from نياح "repose") is the standard Coptic-
  Arabic euphemism for a deceased cleric.
- خميس العهد / سبت النور are the established Coptic-Arabic names for Maundy
  Thursday / Holy Saturday ("Saturday of Light" — referencing the Holy
  Fire), not literal translations of the German/English names.
- كلمات التأسيس is the standard term for "Words of Institution" (not
  «صلوات التأسيس», "prayers").

## Working with the user

- **Flag errors in the user's own text.** Before using a supplied German title
  or text verbatim (as a `german` value or as the basis for a variable name),
  scan it for spelling and grammar mistakes and point them out. Don't silently
  correct them or silently carry them through. Correct and mention obvious
  typos; otherwise ask whether to correct or keep the text as given.
- **Vocative "O"/"o" only when the original has it.** In German and English
  (titles and translations) write "O"/"o" before an address only when the
  Greek (`ὦ`) or Coptic (`ⲱ̀`) text has it too, e.g. `Ⲧⲉⲛⲟⲩⲱϣⲧ ⲙ̀ⲙⲟⲕ ⲱ̀ Ⲡⲓⲭ̀ⲣⲓⲥⲧⲟⲥ`
  → "Wir beten dich an, o Christus". A bare vocative (`Χριστὲ Σωτήρ`) or an
  Arabic `يا`/`أيها` alone is not a reason to add it. The Greek article `ὁ`
  is not the particle `ὦ`, not even when article + nominative is used as an
  address (`ὁ θεός μου`, Mark 15:34): no "O" for it.
- **German first-person plural imperative.** For a call to "us" (Coptic
  `ⲙⲁⲣⲉⲛ…`, Greek subjunctive `ὑμνήσωμεν`, English "Let us …") use the German
  inverted form verb + "wir" ("Besingen wir Christus, unseren Gott"), not
  "Lasst uns …".
- **Warn about filler words.** When translating, point out words that appear
  in a translation (English, Arabic, German draft) but not in the Greek or
  Coptic original, especially ones that only came in through the Arabic
  version (e.g. `أن` at the start of a sentence, `أيها`). Don't carry them
  over silently.

## Open decisions

Terminology questions the user has postponed. Remind the user briefly when
working on the affected sections, and remove an item once it is resolved.

1. **Pauline Epistle in Coptic:** keep `ϯⲉ̀ⲡⲓⲥⲧⲟⲗⲏ ⲛ̀ⲧⲉ Ⲡⲁⲩⲗⲟⲥ` or switch to the
   lectionary short name `Ⲡⲓⲁ̀ⲡⲟⲥⲧⲟⲗⲟⲥ` ("the Apostle"), parallel to
   `Ⲡⲓⲕⲁⲑⲟⲗⲓⲕⲟⲛ` / `Ⲡⲓⲡ̀ⲣⲁⲝⲓⲥ`.
2. **ⲕⲉ- with or without Ⲟⲩ:** currently bare at the start of headings and
   `ⲟⲩⲕⲉ-` inside a phrase (see above). Still to be researched, including the
   unusual jenkim in `Ⲕⲉⲉ̀ⲣⲟⲩⲱ ⲛ̀ⲧⲉ ϯⲟⲙⲟⲗⲟⲅⲓⲁ` (`ⲉⲣⲟⲩⲱ` elsewhere has none).
3. **Jenkim on Greek sentences:** currently whole Greek sentences in Coptic
   script follow the same jenkim rules as Coptic (e.g. `Ⲭ̀ⲣⲓⲥⲧⲟⲥ ⲁ̀ⲛⲉⲥⲧⲏ`,
   `Ⲏ̀ ⲅⲉⲛⲛⲏⲥⲓⲥ ⲥⲟⲩ Ⲭ̀ⲣⲓⲥⲧⲉ ⲟ̀ Ⲑⲉⲟⲥ ⲏ̀ⲙⲱⲛ`). The user wants to reconsider
   whether Greek sentences should be treated differently after all.
4. **"Egypt" or "the land of Egypt":** in the titles for the Entry of Christ
   into Egypt (chapter and Paralex in `occasion-the-entry-of-christ-into-egypt.ts`)
   only the Arabic says "the land of Egypt" (`أَرْضَ مِصْرَ`); the other four
   languages just say "Egypt". The user wants to decide whether to switch all
   languages to "the land of Egypt" (Coptic `ⲧ̀ⲭⲱⲣⲁ ⲛ̀Ⲭⲏⲙⲓ`, as in the hymn
   `Ⲫ̀ⲛⲟⲩϯ ⲫⲏⲉ̀ⲧⲟⲩϯⲱⲟⲩ ⲛⲁϥ`).
5. **German Old Testament quotations:** currently the Septuaginta Deutsch
   (see "German Bible quotations"); the user hasn't finally decided between
   it and the Einheitsübersetzung 2016.
6. **Merging the conclusions of the processions:** each procession
   (`sectionTheProcessionFor…`) currently has its own "The Conclusion of the
   Procession for …" and "The Concluding Hymn of the Procession for …"
   sections (so far in `occasion-the-ascension-of-christ.ts` and, for the
   Resurrection, in `shared/section-the-conclusion-of-the-procession-for-the-resurrection-of-christ.ts`
   and `shared/section-the-concluding-hymn-of-the-procession-for-the-resurrection-of-christ.ts`,
   also used by the Sunday of Thomas). Once all processions are
   implemented including their texts, compare the conclusions; if they are
   always the same, merge them into shared sections in `shared/`. Can only be
   decided at the end, so don't merge them before.
