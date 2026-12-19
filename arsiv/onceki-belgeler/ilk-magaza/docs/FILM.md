# Hero film

*Türkçe: [tr/FILM.md](tr/FILM.md)*

## Swapping in a new cut (e.g. the final Seedance 2.5 / Venice film)

1. Export **desktop** (1920×1080 or 1280×720, H.264, 24 fps, silent, keyframe every 0.5 s for smooth seeking) and **mobile** (960×540) MP4s, a **poster** (first frame, WebP) and a **final still** (last frame, WebP).
2. Put them in `public/assets/film/` and point `FILM` at them in [`src/scripts/film-copy.js`](../src/scripts/film-copy.js).
3. Set `FILM_CHAPTERS`: one entry per scroll stop (4–6 works best). `end` is the second the film pauses at; pick frames where the motion naturally rests. `word`, `title`, `emphasis`, `note` are the overlay text.
4. Align the three clickable package areas on the final still: `.film-complete .pack-hotspots { inset: … }` in `src/styles/video-story.css`.
5. Optional: resample edge colours in `src/scripts/film-backdrop.js` so the page background blends into the footage (four samples per second of `[top r,g,b, mid r,g,b, base r,g,b]`).
6. `npm run build` and check: one gesture = one chapter, the last stop shows the shop, Skip works, mobile plays the mobile file.

Current cut: the 30 s v8 Venice/Seedance edit built from the 29 keyframes (`ekup-v8.mp4`), stops at 4.6 / 7.8 / 11.6 / 21 / 30 s. The final frame is the three amber-glass packs and the copper cup; the hotspots are placed on it in `src/styles/glass.css`.

## How the films were made

| Stage | Tool | File |
|---|---|---|
| Oct: four 10 s clips assembled into a 39.5 s "Flow" film | Google Flow | [01-flow-prompt-library-oct.md](film/01-flow-prompt-library-oct.md) |
| Nov: photographic 60 s review, 18 s Atelier cut, 16 s reconstruction | Higgsfield · Seedance 2.5, Flux | [02-higgsfield-production-record-nov.json](film/02-higgsfield-production-record-nov.json) |
| Art direction and still references | ImageGen | [03-visual-directions.md](film/03-visual-directions.md), [04-imagegen-still-prompts.md](film/04-imagegen-still-prompts.md) |
| History, failures and acceptance rules | — | [05-film-history.md](film/05-film-history.md) |
| Dec: 29-keyframe, 30 s master for Seedance 2.5 on Venice | Venice · Seedance 2.5 multi-reference | [06-venice-seedance-30s-master-prompt-dec.txt](film/06-venice-seedance-30s-master-prompt-dec.txt), [07-venice-28-transition-prompts-dec.txt](film/07-venice-28-transition-prompts-dec.txt) |
| Dec: screenplay (Turkish) | — | [08-new-film-screenplay-tr.md](film/08-new-film-screenplay-tr.md) |

The film is a creative visualisation. Equipment shown is illustrative, and pack lettering comes from the source footage; check it against the final English packaging.
