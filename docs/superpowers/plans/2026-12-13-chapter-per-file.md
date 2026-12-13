# Ein Kapitel pro Datei – Umsetzungsplan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Die Seed-Daten so umordnen, dass jedes Kapitel in einer eigenen Datei und jeder Teil in einem eigenen Ordner liegt, ohne dass sich ein einziger Knoten oder Text ändert.

**Architecture:** Reine Verschiebung. Ein Hilfsskript im Scratchpad teilt die großen Dateien anhand der `setChildren`-Verknüpfungen in Kapitel-Dateien auf. Eine temporäre Momentaufnahme-Prüfung beweist nach jedem Schritt, dass `pendingNodes` und `pendingTexts` unverändert sind. `initializer.ts` lädt danach alle Dateien per `import.meta.glob`.

**Tech Stack:** TypeScript, SvelteKit/Vite (`import.meta.glob`), Vitest, Prettier, ESLint.

**Spec:** `docs/superpowers/specs/2026-12-13-chapter-per-file-design.md`

## Global Constraints

- **Nichts committen.** Kein `git commit`, kein `git add`, kein `git mv`. Dateien mit normalem `mv` verschieben, damit der Git-Index des Benutzers unberührt bleibt.
- IDs, Texte, Status-Zeilen, Variablennamen und die Reihenfolge in `children` bleiben exakt gleich.
- Ordnernamen folgen dem englischen Titel des Teils: `part-the-offering-of-the-oblations/`, `part-the-liturgy-of-the-word/`, `part-the-liturgy-of-the-faithful/`, `part-the-reception-of-a-patriarch-metropolitan-or-bishop/`.
- Kapitel-Dateien heißen `chapter-<variablenname ohne "chapter" in kebab-case>.ts`, zum Beispiel `chapterTheReadingOfThePsalm` → `chapter-the-reading-of-the-psalm.ts`, `chapterAgios` → `chapter-agios.ts`.
- Jeder Ordner enthält `part.ts` mit Text und Knoten des Teils und genau einem `setChildren(part…, …)`.
- `setChildren` steht immer in der Datei des Elternknotens. Nur der Elternknoten importiert das Kind.
- Ein Objekt, das von zwei oder mehr Kapiteln benutzt wird, zieht nach `shared/` (eine Datei pro Section, Namensmuster wie die vorhandenen `shared/section-*.ts`).
- Innerhalb einer Datei bleibt die Reihenfolge der Definitionen wie in `children`.
- Nach jedem Task: `npx prettier --write src/lib/utilities/initializer`, `npx tsc --noEmit -p .` (keine Fehler mit `initializer` im Pfad), `npx eslint src/lib/utilities/initializer`, `npx vitest run tests/lib/utilities/initializer` (alles grün, inklusive Momentaufnahme).

## Review Focus

1. **Vergessene Datei beim automatischen Laden:** Eine Seed-Datei, die niemand importiert, muss trotzdem geladen werden. Abgedeckt durch den Test in Task 2.
2. **Objekt in zwei Kapiteln benutzt:** Würde es in beide Dateien kopiert, entstünde eine doppelte ID. Der Seed-Test meldet doppelte IDs, die Momentaufnahme meldet die Abweichung.
3. **Kreis-Import:** `books.ts` importiert jetzt die `part.ts`-Dateien. Importiert irgendeine Datei darunter `books.ts`, entsteht ein Kreis, und Objekte sind beim `setChildren` noch `undefined`. Das zeigt sich als Fehler beim Laden im Seed-Test.
4. **Status-Zeilen getrennt vom Text:** Eine `text….texts.….status = …`-Zeile muss in derselben Datei landen wie ihr Text. Die Momentaufnahme vergleicht die Status-Werte mit.
5. **Reihenfolge der Teile im Buch:** Muss nach dem Umzug nach `books.ts` gleich bleiben. Die Momentaufnahme vergleicht `children` des Buchs.

---

### Task 1: Momentaufnahme als Sicherheitsnetz

**Files:**
- Create: `tests/lib/utilities/initializer/snapshot.tmp.test.ts` (wird in Task 7 wieder gelöscht)
- Create (Scratchpad, nicht im Repo): `<scratchpad>/seed-baseline.json`

**Interfaces:**
- Produces: Test `seed snapshot › matches the baseline taken before the refactoring`. Umgebungsvariable `SEED_SNAPSHOT_WRITE=1` schreibt die Datei neu, ohne sie liest und vergleicht der Test.

- [ ] **Step 1: Test schreiben.** Gleiche Mocks und gleiches `import.meta.glob` wie `seed-tree.test.ts`. Inhalt: `pendingNodes` und `pendingTexts` nach `id` sortiert, als JSON. Mit `SEED_SNAPSHOT_WRITE=1` → in den absoluten Scratchpad-Pfad schreiben. Sonst: `expect(current).toEqual(JSON.parse(readFileSync(path)))`.
- [ ] **Step 2: Baseline schreiben.** `SEED_SNAPSHOT_WRITE=1 npx vitest run tests/lib/utilities/initializer/snapshot.tmp.test.ts` → PASS, Datei existiert.
- [ ] **Step 3: Vergleich prüfen.** `npx vitest run tests/lib/utilities/initializer` → 5 Tests PASS.
- [ ] **Step 4: Gegenprobe.** Einen Text in einer Seed-Datei kurz ändern, Test → FAIL. Änderung zurücknehmen, Test → PASS.

### Task 2: `initializer.ts` lädt alle Dateien automatisch

**Files:**
- Modify: `src/lib/utilities/initializer/initializer.ts`
- Test: `tests/lib/utilities/initializer/initializer-loads-all.test.ts`

**Interfaces:**
- Produces: `initializer.ts` ersetzt alle Side-Effect-Imports durch `import.meta.glob(['./**/*.ts', '!./initializer.ts', '!./constructors.ts', '!./registry.ts'], { eager: true })`. `initializeLibrary()` bleibt unverändert.

- [ ] **Step 1: Test schreiben** `it('loading every seed file after the initializer adds no nodes')`: dieselben Mocks; zuerst `await import('$lib/utilities/initializer/initializer')`, Anzahl `pendingNodes` und `pendingTexts` merken; dann alle Dateien über `import.meta.glob('/src/lib/utilities/initializer/**/*.ts')` laden; `expect(pendingNodes.length).toBe(gemerkt)` und dasselbe für `pendingTexts`.
- [ ] **Step 2: Gegenprobe.** Vorübergehend eine Zeile aus der heutigen Import-Liste von `initializer.ts` entfernen, deren Datei niemand sonst importiert (zum Beispiel `shared/texts-empty`, falls ungenutzt, sonst eine Anlass-Datei, die nur `initializer.ts` lädt) → FAIL. Zeile wiederherstellen.
- [ ] **Step 3: `initializer.ts` umstellen** wie im Interfaces-Block.
- [ ] **Step 4: Alle Prüfungen aus den Global Constraints** → grün.

### Task 3: Teil „Die Liturgie der Gläubigen“ und Reihenfolge der Teile im Buch

**Files:**
- Create: `src/lib/utilities/initializer/part-the-liturgy-of-the-faithful/part.ts`
- Create: je eine Datei pro Kapitel: `chapter-the-faith.ts`, `chapter-the-reconciliation.ts`, `chapter-the-anaphora.ts`, `chapter-agios.ts`, `chapter-the-words-of-institution.ts`, `chapter-the-litanies.ts`, `chapter-the-commemoration-of-the-saints.ts`, `chapter-the-breaking-of-the-bread.ts`, `chapter-the-confession.ts`, `chapter-the-distribution-of-the-mysteries.ts`
- Move: `sections/section-a-prayer-of-reconciliation.ts` → `part-the-liturgy-of-the-faithful/section-a-prayer-of-reconciliation.ts`; Ordner `sections/` danach leer und gelöscht
- Modify: `src/lib/utilities/initializer/books.ts`
- Delete: `src/lib/utilities/initializer/sections-the-liturgy-according-to-basil.ts`
- Create (Scratchpad): `<scratchpad>/split.py`

**Interfaces:**
- Consumes: Momentaufnahme aus Task 1, automatisches Laden aus Task 2.
- Produces: `split.py <quelldatei> <zielordner>` (wird in Task 4 und 5 wiederverwendet). `books.ts` enthält `setChildren(bookTheLiturgyAccordingToBasil, …)` mit derselben Slot-Liste wie heute in Zeile 48 der Basilius-Datei.

- [ ] **Step 1: `split.py` schreiben.** Algorithmus (vom Code nicht vorgegeben, deshalb hier festgelegt):
  1. Die Quelldatei in Top-Level-Anweisungen zerlegen: Jede Anweisung beginnt in Spalte 0 (`import`, `export const`, `const`, `setChildren(`, `text…` für Status-Zeilen) und reicht bis vor den nächsten Anfang in Spalte 0.
  2. Für jede Anweisung die deklarierten und die benutzten Bezeichner bestimmen.
  3. Besitzer festlegen: Ein Kapitelknoten gehört sich selbst. `setChildren(x, …)` gehört dem Besitzer von `x`, und jedes darin genannte Kind erbt diesen Besitzer. Ein Text gehört dem Besitzer des Knotens, dessen `value` ihn nennt. Eine Status-Zeile gehört dem Besitzer ihres Texts. Teil-Text, Teil-Knoten und `setChildren(part…)` gehören `part.ts`.
  4. Hat ein Objekt zwei oder mehr Besitzer oder keinen, bricht das Skript ab und listet es auf. Diese Fälle werden von Hand gelöst (nach `shared/`).
  5. Für jede Zieldatei die Imports erzeugen: nur die benutzten Bezeichner, aus der ursprünglichen Import-Zeile oder aus der neuen Kapitel-Datei des Besitzers. Die Reihenfolge der Anweisungen bleibt wie in der Quelldatei.
- [ ] **Step 2: Skript ausführen** auf `sections-the-liturgy-according-to-basil.ts`. Gemeldete Objekte mit mehreren Besitzern nach `shared/` verschieben und das Skript erneut ausführen, bis es ohne Abbruch durchläuft.
- [ ] **Step 3: Buch-Reihenfolge verschieben.** `setChildren(bookTheLiturgyAccordingToBasil, …)` samt der Imports der Teile aus `part.ts` nach `books.ts` verschieben. Die Teile, die noch in den alten großen Dateien liegen, werden dort vorerst aus den alten Pfaden importiert.
- [ ] **Step 4: Versöhnungs-Absatz umdrehen.** Die Datei nach `part-the-liturgy-of-the-faithful/` verschieben. Den Import von `sectionAPrayerOfReconciliation` und das `setChildren(sectionAPrayerOfReconciliation, …)` dort entfernen. Das `setChildren` kommt in `chapter-the-reconciliation.ts` und importiert `paragraphInPrayerOfReconciliation`.
- [ ] **Step 5: Alte Datei löschen**, Ordner `sections/` löschen.
- [ ] **Step 6: Alle Prüfungen aus den Global Constraints** → grün, Momentaufnahme unverändert.

### Task 4: Teil „Die Darbringung der Opfergaben“

**Files:**
- Create: `src/lib/utilities/initializer/part-the-offering-of-the-oblations/part.ts` und 14 Kapitel-Dateien (`chapter-the-preparation-for-the-eucharistic-service.ts` bis `chapter-the-offering-of-the-lamb.ts`, Namen nach der Regel aus den Global Constraints)
- Modify: `src/lib/utilities/initializer/books.ts` (Import-Pfad von `partTheOfferingOfTheOblations`)
- Delete: `src/lib/utilities/initializer/part-the-offering-of-the-lamb.ts`

**Interfaces:**
- Consumes: `split.py` aus Task 3.
- Produces: `partTheOfferingOfTheOblations` aus `part-the-offering-of-the-oblations/part.ts`.

- [ ] **Step 1:** `split.py` ausführen und Objekte mit mehreren Besitzern lösen wie in Task 3.
- [ ] **Step 2:** Import in `books.ts` umstellen, alte Datei löschen.
- [ ] **Step 3: Alle Prüfungen aus den Global Constraints** → grün, Momentaufnahme unverändert.

### Task 5: Teil „Die Liturgie des Wortes“ mit den Anlässen

**Files:**
- Create: `src/lib/utilities/initializer/part-the-liturgy-of-the-word/part.ts` und 13 Kapitel-Dateien (`chapter-the-offering-of-incense-before-and-during-the-reading-of-the-pauline-epistle.ts` bis `chapter-the-three-litanies.ts`)
- Move: alle 26 Dateien `occasions/*.ts` → `part-the-liturgy-of-the-word/occasions/`; Ordner `occasions/` danach gelöscht
- Modify: `src/lib/utilities/initializer/books.ts` (Import-Pfad von `partTheLiturgyOfTheWord`)
- Delete: `src/lib/utilities/initializer/part-the-liturgy-of-the-word.ts`

**Interfaces:**
- Consumes: `split.py` aus Task 3.
- Produces: `partTheLiturgyOfTheWord` aus `part-the-liturgy-of-the-word/part.ts`. `part.ts` importiert die Anlass-Kapitel aus `./occasions/…` (als `$lib/utilities/initializer/part-the-liturgy-of-the-word/occasions/…`).

- [ ] **Step 1:** Anlass-Dateien mit `mv` verschieben. Import-Pfade in `part-the-liturgy-of-the-word.ts` anpassen. Prüfungen → grün.
- [ ] **Step 2:** `split.py` ausführen und Objekte mit mehreren Besitzern lösen wie in Task 3.
- [ ] **Step 3:** Import in `books.ts` umstellen, alte Datei löschen.
- [ ] **Step 4: Alle Prüfungen aus den Global Constraints** → grün, Momentaufnahme unverändert.

### Task 6: Teil „Der Empfang eines Patriarchen, Metropoliten oder Bischofs“

**Files:**
- Create: `src/lib/utilities/initializer/part-the-reception-of-a-patriarch-metropolitan-or-bishop/part.ts` und `chapter-the-reception-of-a-patriarch-metropolitan-or-bishop.ts`
- Modify: `src/lib/utilities/initializer/books.ts` (Import-Pfad)
- Delete: `src/lib/utilities/initializer/part-the-reception-of-a-hierarch.ts`

**Interfaces:**
- Consumes: `split.py` aus Task 3.

- [ ] **Step 1:** `split.py` ausführen, Import in `books.ts` umstellen, alte Datei löschen.
- [ ] **Step 2: Alle Prüfungen aus den Global Constraints** → grün, Momentaufnahme unverändert.

### Task 7: CLAUDE.md und Aufräumen

**Files:**
- Modify: `CLAUDE.md`
- Delete: `tests/lib/utilities/initializer/snapshot.tmp.test.ts`

- [ ] **Step 1: CLAUDE.md anpassen** (Abschnitt „Seed data architecture“):
  - Neue Regel: ein Kapitel pro Datei, ein Ordner pro Teil, `part.ts` hängt die Kapitel ein, Namensregel für Ordner und Dateien.
  - Den Absatz über neue Part-Dateien umschreiben: Die Reihenfolge der Teile steht in `books.ts`.
  - Den Satz „you don't need to wire anything into `initializer.ts` manually … imports every seed file for its side effects“ an das automatische Laden anpassen.
  - Pfade in Beispielen aktualisieren (`sections-the-liturgy-according-to-basil.ts`, `part-the-reception-of-a-hierarch.ts`).
- [ ] **Step 2:** `grep -rn "sections-the-liturgy-according-to-basil\|part-the-offering-of-the-lamb.ts\|part-the-reception-of-a-hierarch\|initializer/occasions/\|initializer/sections/" CLAUDE.md src tests` → keine Treffer.
- [ ] **Step 3:** Ein letztes Mal die Momentaufnahme laufen lassen (PASS), dann `snapshot.tmp.test.ts` löschen.
- [ ] **Step 4: Alle Prüfungen aus den Global Constraints** → grün. Der Seed-Test hat wieder 4 Tests, dazu kommt der Test aus Task 2.
- [ ] **Step 5:** `git status` zeigen. Nichts committen.
