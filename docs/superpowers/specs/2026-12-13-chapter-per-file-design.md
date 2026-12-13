# Design: Ein Kapitel pro Datei, ein Ordner pro Teil

Datum: 2026-12-13

## Warum

Die Seed-Daten unter `src/lib/utilities/initializer/` stecken zum großen Teil
in drei sehr großen Dateien:

- `sections-the-liturgy-according-to-basil.ts`: 2554 Zeilen, 10 Kapitel
- `part-the-liturgy-of-the-word.ts`: 1885 Zeilen, 13 Kapitel
- `part-the-offering-of-the-lamb.ts`: 1115 Zeilen, 14 Kapitel

Darin findet man ein Kapitel schwer. Nach dem Umbau soll jedes Kapitel in
einer eigenen Datei liegen, und die Ordner sollen den Baum nachbilden
(ein Ordner pro Teil).

## Ziele

- Jedes Kapitel steht mit seinen Sections in genau einer Datei.
- Jeder Teil (Part) hat einen eigenen Ordner. Darin liegen `part.ts` und die
  Kapitel-Dateien des Teils.
- Die Anlass-Kapitel ziehen in den Ordner ihres Teils
  („Die Liturgie des Wortes“).
- Eine neue Seed-Datei muss nicht mehr von Hand in `initializer.ts`
  eingetragen werden.

## Nicht-Ziele

- Es werden keine IDs, Texte, Status-Markierungen oder Reihenfolgen geändert.
  Der Baum in der Datenbank ist nach dem Umbau Bit für Bit derselbe.
- Variablennamen bleiben gleich.
- `shared/`, `constructors.ts`, `registry.ts` und der Seed-Test bleiben
  inhaltlich unverändert. Der Test bekommt höchstens eine zusätzliche Prüfung.

## Ansätze

1. **Ein Ordner pro Teil (gewählt).** Der Ordner bildet den Baum nach. Man
   findet ein Kapitel immer im Ordner seines Teils. Die Pfade werden dafür
   länger.
2. **Alle Kapitel flach in `chapters/`.** Es gibt weniger Ordner, aber man
   sieht nicht, zu welchem Teil ein Kapitel gehört.

Bei den Anlässen fiel die Wahl darauf, sie in den Ordner ihres Teils mit
umziehen zu lassen. Die Alternative, sie in `occasions/` auf oberster Ebene
zu lassen, hätte gleich eine Ausnahme von der Regel bedeutet.

## Zielstruktur

```
initializer/
  books.ts                      Library, Collection, Books und die Reihenfolge
                                der Teile im Basilius-Buch (setChildren des Buchs)
  constructors.ts
  registry.ts
  initializer.ts                lädt alle Seed-Dateien automatisch
  shared/                       unverändert
  part-the-offering-of-the-oblations/
    part.ts                     Teil + setChildren mit allen Kapiteln
    chapter-<titel>.ts          ein Kapitel mit seinen Sections
  part-the-liturgy-of-the-word/
    part.ts
    chapter-<titel>.ts
    occasions/occasion-<titel>.ts   die 26 Anlass-Dateien, per git mv
  part-the-liturgy-of-the-faithful/
    part.ts
    chapter-<titel>.ts
    section-a-prayer-of-reconciliation.ts   (bisher sections/)
  part-the-reception-of-a-patriarch-metropolitan-or-bishop/
    part.ts
    chapter-the-reception-of-a-patriarch-metropolitan-or-bishop.ts
```

Dateinamen: `chapter-` plus der englische Titel in Kleinbuchstaben mit
Bindestrichen, wie bei den Anlass-Dateien.

## Regeln für den Umbau

- **Wer die Kinder setzt:** Jedes `setChildren` steht in der Datei des
  Elternknotens. `part.ts` importiert seine Kapitel. Die Kapiteldatei
  importiert ihre Sections nur, wenn diese woanders liegen (`shared/`,
  eigene Section-Datei).
- **Reihenfolge der Teile im Buch:** Bisher setzt
  `sections-the-liturgy-according-to-basil.ts` die Kinder von
  `bookTheLiturgyAccordingToBasil`. Das wandert nach `books.ts`, weil dort
  das Buch definiert ist. `books.ts` importiert dafür die vier `part.ts`.
- **Gemeinsam genutzte Objekte:** Wird ein Text oder Knoten aus einer großen
  Datei von mehr als einem Kapitel benutzt, zieht er nach `shared/`, wie es
  die CLAUDE.md schon verlangt.
- **Gebetsabschnitt der Versöhnung:** `sections/section-a-prayer-of-reconciliation.ts`
  importiert heute seinen Elternknoten und hängt sich selbst ein. Das
  verstößt gegen die Regel „nur der Elternknoten importiert das Kind“. Beim
  Umzug wird das umgedreht: Die Datei exportiert nur ihren Absatz, und die
  Kapiteldatei der Versöhnung ruft `setChildren(sectionAPrayerOfReconciliation, …)` auf.
- **Reihenfolge innerhalb einer Datei** bleibt wie in `children`.

## `initializer.ts`

Statt der Liste von Side-Effect-Imports lädt `initializer.ts` alle Seed-Dateien
mit `import.meta.glob('./**/*.ts', { eager: true })`. Ausgenommen sind
`initializer.ts`, `constructors.ts` und `registry.ts`. Der Seed-Test macht es
schon genauso. Die Reihenfolge der geladenen Dateien spielt keine Rolle, weil
jedes `setChildren` seine Kinder selbst importiert.

## Prüfung

- Vor dem Umbau wird der komplette Inhalt von `pendingNodes` und
  `pendingTexts` (sortiert nach ID) als Momentaufnahme gespeichert. Nach dem
  Umbau muss er genau gleich sein. Damit ist bewiesen, dass sich nur Dateien
  verschoben haben.
- Danach laufen wie immer der Seed-Test, tsc, ESLint und Prettier.

## CLAUDE.md

- Neue Regel: ein Kapitel pro Datei, ein Ordner pro Teil, `part.ts` hängt die
  Kapitel ein.
- Der Absatz über neue Part-Dateien wird angepasst: Die Reihenfolge der Teile
  steht in `books.ts`.
- Der Hinweis, dass neue Dateien in `initializer.ts` eingetragen werden
  müssen, entfällt.

## Dem Umsetzer überlassen

- Die genaue Aufteilung der Imports und Hilfsobjekte, die nur innerhalb
  eines Kapitels benutzt werden.
- Ob der Umbau in einem oder mehreren Commits passiert (ein Commit pro Teil
  bietet sich an).
