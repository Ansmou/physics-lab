# 🔬 Physics Lab

A free, offline-friendly physics game for kids (about 8 to 12) that builds **science vocabulary and intuition** for Cambridge IGCSE Physics 0625, through short experiments, stories and word games. It never feels like study. Everything stays on the child's device: no accounts, no tracking.

Live at https://ansmou.github.io/physics-lab/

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

## Working on it
From the hub repo's `_kit` folder:
- `python plab_build.py` lists the content files in `index.html`, stamps a fresh `?v=` on every file (so phones never mix old and new), re-applies the shared kit, syntax-checks, and runs the content checker.
- `node plab_check.js <physics-lab folder> [--only=content-1a.js]` loads the real files in Node, checks every word/discovery field, link and answer, and runs every experiment headlessly.
Rules for new content (schema, reading level, story cast, safety, word ownership) are in the content contract kept with the session notes; in short: plain words first, name second; text inside experiments at least 18px; physics must be correct; nothing unsafe at home.
