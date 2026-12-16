# Updating the guided course

## Content

- Edit the chapter arrays in `dist/lessons-1-5.js`, `dist/lessons-6-12.js` or `dist/lessons-exam.js`. A chapter has a unique numeric `id`, a short `title`, one observable `goal` and an ordered, nonempty `steps` array.
- Each step needs a unique title within its chapter, `teach`, a Japanese `example`, its `translation` and `checks`. Give at least two fresh checks per step. Each check has `prompt`, `answer`, two distinct distractors in `wrong` and a brief `why` explaining the form in context.
- For a new group, load its classic script before `course.js` in `dist/index.html` and register the array in `curriculum` in `dist/course.js`. IDs 1–12 map to Genki book pages and drill filters. Higher IDs use exam headings. Check `heading()`, `resources()` and `drill()` when extending those mappings.

## Chapter challenges

`chapterRecap(id)` in `dist/recap.js` must return a fresh, nonempty question array for every ID. Genki chapters draw from the word bank, grammar rules and passage generator. For another exam chapter, add an explicit branch before the range error and update the error text.

Each item needs `prompt`, `answer` and `why`. Supply `choices` containing the answer once for multiple choice, or `aliases` for typed checks (an empty array accepts only the normalized key). Omit both for self-assessment. Optional `audio` holds the Japanese transcript and `drill` holds the relevant mode index.

## Saved progress and verification

`japc11.learn.v1` stores the active chapter by ID and each chapter’s active section, sessions and results by step title. Reserve `Chapter challenge` for the recap. Keep IDs and titles stable. Migrate those references together if a rename is unavoidable. Sessions contain question snapshots, so start a fresh run to see edits.

Check each changed chapter on narrow and wide layouts. Verify navigation, lesson hints, shuffled answers, transcript fallback and drill links. Miss a question, reload during feedback, finish the retry and confirm the first-try count. Resume a typed draft after reload. Complete the challenge and verify chapter progress, then reopen an older save and confirm previous results still appear.

## Kanji scope

Use the numbered head entries in Genki I, third edition, Reading and Writing. Lessons 1–2 cover kana. `dist/syllabus.js` lists the printed pages and entries for Lessons 3–12, including the repetition mark. Write off-list words in kana in questions, explanations, mock material and game cards. Words in the kanji bank can use entries from their lesson and earlier lessons. Run `node check-kanji.cjs` after changing study content.
