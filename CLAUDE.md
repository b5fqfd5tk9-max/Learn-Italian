# Italiano

A static web app: no build step, no dependencies, no network requests. Plain scripts loaded in order by `index.html`.

## Files
- `content/topics/*.js`: 20 grammar topics (`TOPICS.<id>`): notes in `sections`, a `latin` comparison, and `run(QE, document)`, which declares the exercises, model sentences, reading and writing.
- `content/vocab.js`: the word list. `content/situations.js`: the conversations.
- `js/engine.js`: runs a topic's `run` and records what it declares. `QE.topic(id)` gives its parts, `QE.draw(id, n, {focus, level, mode, only})` gives question ids, `QE.topic(id).make(qid)` rebuilds a question from its id.
- `js/course.js`: stages, topic order, and the steps of each topic (which notes and which questions).
- `js/store.js`: saved progress (`localStorage` key `italiano-v1`), the review schedule, backup merging.
- `js/speech.js`: device voices. `js/app.js`: sessions, placement tests and pages. `sw.js`: offline copy.

## Rules
- Saved progress uses question ids. Sentence banks number their rows (`m0`, `m1`...), and phrases and writing sentences are numbered too, so add new rows at the END of a list and never reorder.
- Card keys: `v:` word, `g:` grammar step, `e:` missed question, `w:` writing sentence, `p:` phrase.
- With every release, change `VERSION` in `sw.js`, and add any new file to `FILES` there and to `index.html`.
- British English; no em or en dashes, no emojis; no contractions in English glosses. Gill Sans for text, Newsreader for headings.
- Every Italian sentence and rule must be correct. Flag anything doubtful to the owner. Do not invent facts or sources.
- Works at 320 px, 390 px and on a desktop, by keyboard, in light and dark. Touch targets of about 44 px.
- The repository is public: no personal details in the content.

## Plans
- Version 2: recorded audio, dictation, record and compare. The Italian should be proofread in full first.
- Version 3: more situations (restaurant, pharmacy and doctor, shopping, telephone, opinions, telling a story and so on).
