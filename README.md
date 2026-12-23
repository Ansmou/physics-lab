# 🔬 Physics Lab

A free, offline-friendly physics game for kids (about 8 to 12) that builds **science vocabulary and intuition** for Cambridge IGCSE Physics 0625, through short experiments, stories and word games. It never feels like study. Everything stays on the child's device: no accounts, no tracking.

Live at https://ansmou.github.io/physics-lab/ (the story version: Khala Zara's rooftop workshop). Each child types a name on first use (up to 6 explorers per device) and keeps their own progress.

The first version (133 experiments, word games) is kept as the **classic** lab at https://ansmou.github.io/physics-lab/classic/ (its files are in `classic/`). The sections up to "Saves" describe the classic lab; the story version is described under "The story version".

## How it is organised
- **7 worlds** → **26 rooms** → **discoveries**. Rooms 1.1 to 6.2 are the 23 sections of the 2029 Cambridge IGCSE Physics syllabus; world S is practical and scientist skills.
- A **discovery** is: Play (an experiment) → Name it (the new words appear) → Dig deeper (a story, or "how it really works") → Challenge → Word play. It ends with a home experiment and a dinner-table question for parents.
- A **word** has a plain meaning, an example, a "do not mix it up with" note, a say-it button (the device's own voice), an optional Urdu meaning and the exam-precise wording.
- Collected words come back later as gentle games (Match Up, Fill the Gap, Mix-up Detective, Hear & Pick), spaced over days.

## Files
- `index.html` shell (the shared Little Machines kit is injected into it by the hub's `_kit/apply_kit.py`)
- `css/app.css` styles
- `js/core.js` registries, saves, sound, read-aloud
- `js/map.js` worlds and rooms
- `js/simlib.js` drawing helpers for experiments (520 x 340 logical canvas)
- `js/content-*.js` words and discoveries (one file per group of rooms)
- `js/engine.js` screens, the discovery player, Word Book, games, grown-ups page

## Saves
New keys only: `plabV2_A`, `plabV2_B` (and `plabV2_last`). The older keys `physicsLab_A` / `physicsLab_B` are never read, changed or removed. The grown-ups page offers a read-only "save a copy" file.

## The story version (the root of this repo)
Saves: one key per explorer (`plabNext_p1`, `plabNext_p2`, ...; `plabNext_F` and `plabNext_H` are two that were made by an earlier build and still work), plus `plabNext_last`. Names are typed on the device, so nothing personal is in the code. The earlier preview used `plabNext_A` / `plabNext_B`; those are never deleted, and a grown-up can copy them into a profile once from the "Who is exploring?" screen. The classic lab's keys (`plabV2_*`, `physicsLab_*`) are never read or changed by the story version. `/next/` is only a redirect to the root.
- Fifty-three chapters so far, in nine serials: *The Case of the Missing Spanner* (speed, distance-time graphs, acceleration, forces), *The Case of the Hot Spanner* (particles and temperature, expansion, conduction, convection, radiation), *The Case of the Rainbow Spanner* (waves, reflection, refraction, dispersion, the electromagnetic spectrum, sound and echoes), *The Case of the Dancing Compass* (static charge, circuits, magnets, electromagnets, voltage and resistance, series and parallel), *The Case of the Windy Lights* (motors, generators, alternating current, transformers, light and heat switches with relays, and electrical safety), *The Case of the Ticking Crate* (mass and weight, density, pressure, momentum, energy and work, power and efficiency) and *The Case of the Clicking Counter* (a new world, Inside the Atom: atoms and elements, protons, neutrons and electrons, isotopes, radioactivity and background radiation, alpha, beta and gamma, half-life, and radiation safety and uses) and *The Case of the Wandering Light* (another new world, Space: day and night, seasons, the Moon, the planets, the Sun, stars and light-years, galaxies and the Big Bang) and *The Case of the Too-Good Results* (the last world, Scientist Skills: units and reading scales, repeating and averaging, timing a pendulum, fair tests, graphs and lines of best fit, claims and evidence). An episode can set `sky:'dusk'` or `sky:'night'` (or set it on a single story beat) to repaint the rooftop sky. A chapter's last cliffhanger can lead into another world (`next.to`).
- A chapter can set `scene:'kitchen'|'bazaar'|'school'|'museum'|'park'` (default `roof`; a story beat can set `scene` too and it holds for the beats after it), `guest:'bilal'` (that world's guest stands on stage) and a beat `who:'tariq'` makes a guest speak (`faces:{tariq:'wow'}`). Guests are drawn in `js/art-pack.js` (`ART.cast`) and named in `js/pack.js`. The character who is speaking gets a comic speech bubble: bouncing dots while the line types, then an emoji for their mood.
- Added 2026-12-22 (same design as the other labs): a backup file (save, load, undo) and a problem list on the grown-ups page, "Read to me" (only with a voice that lives on the device), and a guard that never writes over a save made by a newer version. New keys: `plabNext_undoRestore`, `plabNext_errs`; new profile field: `readMe`. The font is self-hosted in `fonts/`. The home button's address is set once in `index.html` (and once in `classic/index.html`), just after the LM-KIT block.
- Khala Zara's rooftop workshop. Each world is a serial of chapters (episodes) that end on cliffhangers. Every world and chapter is open; the map marks a suggested "start here" chapter, and chapters best for age 10+ or 12+ say so first and let the child choose.
- Hard number questions are optional "Brain-busters" (`hard:true` on the question): they can be skipped, and a miss counts half. Any question can be saved with "Save it for later: ask a grown-up"; saved questions go to the child's "My questions for later" list and the grown-ups page (profile field `later`, device setting `plabNext_askWho`).
- An episode: (riddle warm-up from earlier chapters) → story hook → guess → play with the toy → the words arrive → "But WHY?" → Your Turn → a gadget → cliffhanger.
- A step strip at the top of a chapter (Story, Guess, Try it, What happened, Words, Q1, Q2...) lets the child jump back to any part and forward again as far as they have been; ◀ also steps back one story line. Answering a question again is practice: only the first answer is logged. The place in an unfinished chapter is saved (profile field `prog`, removed when the chapter is finished), and the chapter offers "Carry on" next time; the world map shows "Carry on from: ...".
- Your Turn uses several question kinds (pick, teach Biscuit, fill the word, dial a number, put in order). Before an answer is judged the child says how sure they are; a confident wrong answer gets a "surprise" message, not a buzzer.
- Everything a child answers is logged by concept (`js/brain.js`): a mastery estimate, confidence calibration, misconceptions seen, word encounters, and when to revisit. Mr Gurgle's riddles bring older ideas back over days.
- The **For grown-ups** page (bottom of the workshop) shows strengths and weak spots by topic, wrong ideas to talk about, dinner questions and home experiments, and a copy-able summary.
- Since 23 Dec 2026 the story version runs on the shared Story Lab engine, the same files as the other labs: `js/core.js`, `brain.js`, `engine.js`, `art.js`, `sfx.js`, `simlib.js`, `toykit.js`, `start.js`, `css/story.css`, `fonts/`. Never edit those here: they are copied in from the story-lab skill's `engine/` folder (`tools/sync-engine.js`). What is Physics's own: `js/pack.js` (cast, worlds, ages, every line the engine says, and the settings marked KEEP that make the engine behave as Physics Lab always has), `js/art-pack.js` (outfits, places, guests), `css/lab.css`, `lab.json` (title, description, icon) and the chapter files `js/ep-*.js`. `index.html`, `manifest.webmanifest` and `sw.js` are written by the build from `lab.json`; the build keeps the LM-KIT block and the line under it that sets the hub address.
- Check with `node <story-lab skill>/tools/check.js --root . --all`; build with `python -I <story-lab skill>/tools/build.py .` (stamps a fresh `?v=` on every file and runs the checker). The classic lab still builds with the hub's `_kit/plab_build.py`.

## Working on it
From the hub repo's `_kit` folder:
- `python plab_build.py` lists the content files in `index.html`, stamps a fresh `?v=` on every file (so phones never mix old and new), re-applies the shared kit, syntax-checks, and runs the content checker.
- `node plab_check.js <physics-lab folder> [--only=content-1a.js]` loads the real files in Node, checks every word/discovery field, link and answer, and runs every experiment headlessly.
Rules for new content (schema, reading level, story cast, safety, word ownership) are in the content contract kept with the session notes; in short: plain words first, name second; text inside experiments at least 18px; physics must be correct; nothing unsafe at home.
