# Sì (called Italiano until version 9)

The name is Sì, always with the accent. The storage key, the cache names, the `Italiano` test object and the web address keep the old name: changing them would lose saved progress or break installed copies. The icon is a green speech bubble on white (`tools/icons.js` draws it).

A static web app: no build step, no dependencies. The only request to another site is `shared/link.js`, and only once the owner has linked a device. Plain scripts loaded in order by `index.html`.

## Files
- `content/topics/*.js`: 20 grammar topics (`TOPICS.<id>`): notes in `sections`, a `latin` comparison, and `run(QE, document)`, which declares the exercises, model sentences, reading and writing.
- `content/vocab.js`: the word list. `content/examples.js`: one sentence for each word, shown when it is first met; a new word needs one (the content test checks). `content/situations.js`: the conversations.
- `js/engine.js`: runs a topic's `run` and records what it declares. `QE.topic(id)` gives its parts, `QE.draw(id, n, {focus, level, mode, only})` gives question ids, `QE.topic(id).make(qid)` rebuilds a question from its id.
- `js/course.js`: stages, topic order, and the steps of each topic (which notes and which questions).
- `js/store.js`: saved progress (`localStorage` key `italiano-v1`), the review schedule, backup merging.
- Pace (`PACE`, `pace` in `js/app.js`): what is waiting decides how much is new that day, so reviews never pile up. In a day, `parts[x]` is 1 when done and 2 when left out. After changing waits or sizes, run `node tests/pace.js`: it simulates nine months.
- `shared/link.js` and `shared/remind.js`: device linking and reminders, the same files in all the owner's learning apps. Never change them for this app alone: what is particular to Sì stays in `js/sync.js` and `js/remind.js`. After a change, copy them to the other apps that use them and run their tests.
- `js/sync.js`: linked devices, through `shared/link.js`. Keeps `progress.json` in the owner's private GitHub repository through the GitHub API: fetch, `Store.merge`, send, and start again if GitHub refuses the save (409 or 422). Never during practice. The access key is in `localStorage` (`italiano-sync`) and must never be put in the progress, a backup, a message or this repository.
- `js/speech.js`: plays a recording from `audio/` if the line has one, otherwise a device voice. `content/audio.js` lists the recordings (written by `tools/record.js`, never by hand). Recordings are fetched when first heard and kept in their own cache, `audio-italiano`, which releases do not clear; they are not in `FILES`.
- `js/words.js`: click any word for its meaning, its form and a table, and the grammar pages (`#/grammar/<id>`) written in `content/terms.js`. `Explain.detail(row)` says what a form is and why; `[term]` in what it returns becomes a link, and every term needs a page (the content test checks). `js/words.js` is the same file in both apps: change both together.
- `js/pictures.js`: the photographs and paintings in `img/`, with their credits and where each is used.
- `tools/record.js`: `list` counts lines without a recording (free), `make` records them with ElevenLabs.
- `js/app.js`: sessions, placement tests and pages. `sw.js`: offline copy.

## Rules
- Saved progress uses question ids. Sentence banks number their rows (`m0`, `m1`...), and phrases and writing sentences are numbered too, so add new rows at the END of a list and never reorder.
- Never ask the learner whether they know a word: test it (`wordScreens` in `js/app.js`). A new word is met before it is asked (`meet`): sound, meaning and a sentence, in groups of three or four, then the meanings, then choosing the word itself. It is typed only in later reviews. Never test a word that has not been shown. One session never makes a word known: reviews on later days do.
- Card keys: `v:` word, `g:` grammar step, `e:` missed question, `w:` writing sentence, `p:` phrase, `d:` dictation, `q:` quick question.
- With every release, change `VERSION` in `sw.js`, and add any new file to `FILES` there and to `index.html`.
- British English; no em or en dashes, no emojis; no contractions in English glosses. Gill Sans for text, Josefin Sans for headings.
- Every Italian sentence and rule must be correct. Flag anything doubtful to the owner. Do not invent facts or sources.
- Works at 320 px, 390 px and on a desktop, by keyboard, in light and dark. Touch targets of about 44 px.
- The repository is public: no personal details in the content.

## Combining progress
- `Store.merge(o)` must give the same result whichever device does it first, or linked devices would keep overwriting each other: settle ties by a rule, never by "mine". Anything new in the saved progress has to be added to `blank`, `merge` and `plain`.
- Days count per device in `by`; `n` and `ok` are the totals. `erased` is the time of the last "Erase my progress" and clears linked devices. `merge(o, true)` (backup files, first link) always adds. Settings are not shared.

## Recordings
- Two voices: Sara (`s`) and Giovanni (`g`). In conversations "Tu" is always Giovanni and the other speaker always a woman; add any new woman's name to `WOMEN` in `js/speech.js`.
- A recording is found by a hash of the line's words. Changing a line drops its recording, so run `list` afterwards, tell the owner how many characters it needs, and only then `make`. Delete recordings that no line uses.
- Short grammar forms are left to the device voice on purpose. The microphone recordings of the learner are never stored or sent.

## Plans
- Version 2 is done: recorded audio, dictation, record and compare.
- Version 3, first part done: restaurant, pharmacy, clothes shop, telephone. Second part done in version 20: doctor, opinions on a film, viewing a flat, lost property, two more texts, and `VOCAB_C` (words outside the Edexcel themes; its first theme is number `EDEXCEL`). All recorded.

## Look
Red, white and green, with real pictures of Italy (public domain, CC0 or credited in Settings: read the licence on the picture's own page before adding one). All colours are variables in `css/theme.css`. Red is the button colour, so a wrong answer is amber. Rounded cards and progress rings stay.
From 62rem wide the app has its own layout (end of `css/app.css`): a menu on the left, small and formal text (84% of the usual size, Gill Sans headings), and in a session three columns (centred on wide screens; `.rail`, the question, `.rulebox`). With a mouse only, buttons are smaller; phones and tablets keep the large targets. The rule must never show before the question is answered; on a phone it is a "Show the rule" fold after the answer. For the same reason words cannot be looked up while a question is open.
Topics are never locked: the user wants them all open.
The Today page shows a different picture each day (`DAY_PIC`). `img/portofino.jpg` is Portofino 02 by Wiki rkit, Wikimedia Commons, CC BY-SA 4.0, cropped, and dimmed by CSS in the dark theme: keep the credit in Settings while it is used.

The name of the app (`nameplate` in `js/app.js`) is a banner in Josefin Sans over a line in the colours of the flag: across the top of the menu on a computer, in the corner of the picture on Today on a phone. The two apps share the design, to show that they belong together: change both.
On a computer Today has a second row (`sentenceOfDay`, `courseCard`, `lookAgain`) and a note about the day's picture (`note` in `PICTURES`: only facts checked against a source); a phone shows neither. `lookAgain` leaves out words that are due, so that it never gives an answer away. From 110rem wide the pages are wider and the text stays small. Every other page fills the window too: a picture card at the top (`topCard`), then columns (`.cols`); a layout test checks this. A grammar page takes further examples from the course (`examples` in `js/words.js`).

## Notes on wrong answers (js/why.js)
- The line under a wrong answer names what the answer was, using only the forms that the topic files return at the end of `run` ("for js/why.js"). When it is not sure it says nothing. Never guess.
- `{word}` marks Italian and `[term]` marks grammar or a meaning; both are shown in `--term`, which must stay at least 4.5:1 on every answer box.
- Full sentences: the app marks an answer itself only when it matches, or when `Why.sentence` is `sure` (wrong auxiliary, article or participle, a misspelling, accents). Anything arguable is left to the learner. No accepted answer may ever be marked wrong; the content test checks this.

## Morning reminders
- `js/remind.js` registers a device in `reminders.json` in the owner's private repository; a timer there (the workflow text is `TIMER` in that file) downloads and runs `reminders/send.mjs` from this repository's `main`. A change to `send.mjs` is therefore live at once; a change to `TIMER` has to be added again by hand.
- The signing key lives only in that private file, never here. `node tests/reminders.mjs` checks the sending side.
- Glaux, once called Greek review and then Kleos (a private project of its own, whose address must not be written here) adds itself to `reminders.json` with `app: 'greek'` and the shared key; its progress is `greek-progress.json` beside this app's.
- Da Capo, once called Practice room (repository `practice-room`, `js/remind.js` there) makes its own key and a code, which is pasted into Settings here (`Remind.add`); its entry in `reminders.json` has `app: 'practice'` and its own `keys`. When that app is linked to the same repository it adds itself with no code, and `send.mjs` stays quiet once `practice-progress.json` has a session for the day; otherwise its messages come every morning. A device that answers 404 or 410 is skipped until its address changes.
- 6 in the morning, UK time, winter and summer: several runs, the first good one sends, `reminders-sent.json` keeps the others quiet.

## Spoken answers
- "Speak your answer" opens the box for the device's own dictation (free; the owner does not want a paid recogniser). `js/heard.js` marks it: figures, capitals and words that sound the same count as right, and one second try is given in case the phone misheard.
- "I said it aloud" is never counted as right: `done(s, null)` and `Store.grade(key, null)` leave the item due.

## Comprehension
- `content/comprehension.js` (the conversations) and `content/stories.js` (eight longer texts) hold the questions; the formats are explained at the top of the first. `js/comp.js` finds and marks them. `ear` is GCSE style, heard without the text; `close` is A Level style, with the text open. Card key `c:<text>:<list><row>`: add rows at the END only.
- The app marks everything: short Italian answers by key points, as a mark scheme does. Never ask the learner to judge them.
- The longer texts are recorded like the conversations; `v` is the narrator's voice.

## Marking and explanations (js/allow.js, js/explain.js, content/lexicon.js)
- `Allow` accepts a fuller answer that is just as good: a subject pronoun that fits, the words around the gap, the whole phrase, un for il. The wrong person or a wrong word stays wrong. The content test tries every wrong choice in the course: none may pass.
- After an answer: Step by step (on a computer it is already at the side), Explain sentence, Explain grammar, Mark as correct. `Explain.parse` reads a sentence from the app's own tables and word lists; nothing is sent anywhere. The content test fails if a word in any sentence has no meaning: add it to `content/lexicon.js`.
- An answer is held (`held` in `run`) and counted once, when the learner goes on or stops, so that Mark as correct can change it. It is offered only for an answer that was given and marked wrong: not after Show me, on the repeat, or for the first meaning test of a new word tapped from choices.

## Pictures
`js/pictures.js` says where each picture is used: `PAGE_PIC` (the top of Talk, Words, Progress and the grammar pages), `STAGE_PIC`, `TALK_PIC` and `STORY_PIC` (by the id of the conversation or text: a new one needs its own line, and the content test checks). `at` keeps the important part in view in the wide, low card of a computer and in the strip of a phone: look at both. A new picture goes in `img/` (about 960 px wide), `PICTURES` and `FILES` in `sw.js`. The owner prefers photographs of real places to paintings. Show the owner new pictures before they go live.

## Update ready
`shared/update.js` looks for a new version on opening, on coming back to the window and every ten minutes, and shows an "Update ready" button; nothing reloads without a press. It is the same file in all the owner's learning apps: never change it for this app alone. `busy` in `js/app.js` keeps the button away during practice and while a word is looked up: add anything new that a reload would spoil. Test: `node tests/update.js`, also the same file everywhere.

## Dark icon

An iPhone keeps one icon, the one offered when the app is added, and blackens a white background in dark mode. So a script beside the `apple-touch-icon` link in `index.html` offers `icons/icon-180-dark.png` to an iPhone or iPad in dark mode; everything else keeps the light icon. It cannot change after the app is added.

## Coming back to a grammar step
`recallQs` in `js/app.js`: nothing asks the learner to "try to recall" with no answer to give. A step begun earlier opens with three questions from memory: one on the rule itself (`RULE_QS` in `js/course.js`, rows of `understand`; every step needs one, the content test checks) and two that use it. Only if one is missed does a page follow, with those answers beside the rule.

## No listening today
"No listening today" on Today, "I cannot listen now" beside the play buttons, and Settings: `silent()` in `js/app.js`, kept in `set.silent` (the date, so it ends at midnight, on this device only). Screens marked `ear: true` (dictation, the Listen part of a conversation or text, `ear` questions) are then left out and stay due, never counted as wrong or done, and nothing plays by itself: use `auto`, not `Speech.say`, for anything that plays without a press. `nextTalk` offers a part that needs no listening. Starting a listening exercise on purpose turns listening on again.

## Slow speech
Apple's voices often ignore a slower rate after the first thing said, so `speak` in `js/speech.js` says slow speech in pieces (`pieces`): word by word for "Slowly", three words at a time for the Slow setting. The pitch of a device voice is never changed (it blurred the words), and nothing is said within 120 ms of a stop, or its first sound is lost. Recordings are slowed by the player.

## Quick questions
`#/quick` (from Today and Learn), as in Tak: ten at a time, each on one small fact, with answers to choose from. The sounds are in `content/sounds.js`; gender, articles, plurals, verb endings and past participles are made by `js/quick.js` from the word list and the topics' tables, and only for words that have been met. A key (`q:so:ch`, `q:pl:mare|m`, listed at the top of `js/quick.js`) must keep its meaning. They have the same waits as other cards but come back only in their own rounds: `dueNow` leaves them out, so that they never add to the daily reviews. A mixed round asks only what has been taught (`Quick.step`). The wording of the right answer must not give it away, and a wrong choice must never be right as well.
A new noun gets its plural from a rule (`many` in `js/explain.js`): read it, and correct it in the topic `nouns` or in `data` of `js/quick.js`. Nouns that are not usually counted belong in `MASS`, those with two plurals in `TWO`, those for a man or a woman alike in `EITHER`. Verbs in -ere and -ire are asked about in the present only if the topic `present` has their forms.

## Chapters, lessons and the stages before typing
- `content/chapters.js` (`CHAPTERS`): one chapter for each grammar topic, with a theme and its own word lists. The owner approved the themes and lists (31 December 2026). `newWords` in `js/app.js` teaches first the words that the next grammar step needs, then the rest of the chapter. Every word of the word list is in exactly one chapter; a new word needs a place (the content test checks).
- `content/lessons.js` (`LESSONS`): each grammar step as a few short pages, one idea on each, followed by one or two questions to choose from; the format is explained at the top of the file. Every step needs one. `js/lesson.js` shows them, in the lesson and as "Step by step" after an answer, and the whole rule stays one press away.
- How explanations are written (the owner approved this model): begin with a full sentence and its meaning, say why in one step at a time, then show the contrast. Scrivo a Maria: in Italian you write {a}, "to", someone, so Maria is an indirect object, and "to her" is le: Le scrivo. But Vedo Maria, with nothing before the name: La vedo. Never leave a step out, and never let a Italian word be read as English: `Lesson.note` marks the words it can be sure of, and `{a}` marks one by hand.
- The owner wants proper grammar terms (31 December 2026): singular and plural, first person singular, direct object, nominative, auxiliary, imperative. Never "one" and "several", "small word", "a command" or "the form for she". Terms are in the colour of the app and foreign words in explanations are bold and black. `Lesson.tint` colours them wherever an explanation is shown (its list is `GT`: add a new term there), and `Lesson.proper` turns the short notes of `js/why.js` and `js/explain.js`, such as `[io] form`, into the proper term.
- `js/ladder.js`: a phrase or sentence is first a missing word to choose, then its words to put in order, and typed only later. The stage follows the box of its card (`Ladder.stage`), and `Store.grade(key, ok, helped)` does not move an answer up when the words were given ("Give me the words"). Grammar questions are choices the first time, and half are typed only later (`stepQs`).
- Every question says what it wants, one word or the whole sentence (`want`), and a word not yet met is given with its meaning (`newHere`).
- Wrong choices come from `Explain.others`. No wrong choice may also be right: every "you" is left out as a choice for another "you", and so are plurals that nobody uses (`Quick.counted`).
- `js/lesson.js` and `js/ladder.js` are the same files in both apps: change both together.
- The lessons were written by Claude. No native speaker has checked them.

## Check is always in view
The row with Check has the class `keep` (end of `css/app.css`): it waits at the foot of the window until its own place comes into view, for instance under a long text. Give the class to the row of any new Check button. The same in both apps. `layout` checks it.
