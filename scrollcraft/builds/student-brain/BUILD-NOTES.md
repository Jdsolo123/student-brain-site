# BUILD-NOTES: Student AI Second Brain (placeholder flight)

Page = engine (`scrollcraft.js` / `scrollcraft.css`, untouched) + `index.html` + `site.css` + `site.js`.
Footage today = Ken Burns camera moves over the 11 generated stills (`assets/placeholder/make.sh`). Real Veo legs drop in later with no markup change.

Run: `node ~/.claude/skills/scroll-craft/scripts/serve.mjs --root . --port 4500` then http://localhost:4500

## Leg to still to file

| Leg | Time / room | Still (assets/src) | Desktop clip | Mobile clip | Posters |
|---|---|---|---|---|---|
| 0 | 2:00 AM dorm | S0-dorm-2am-A | leg00.mp4 | leg00-m.mp4 | p00 / p00-m.webp |
| 1 | push into phone, sunrise | S0 then S1-dorm-730-A | leg01.mp4 | leg01-m.mp4 | p01 / p01-m |
| 2 | 7:30 AM dorm | S1-dorm-730-A | leg02.mp4 | leg02-m.mp4 | p02 / p02-m |
| 3 | 9:00 lecture (PEAK, 16 s) | S2a-lecture-people-A | leg03.mp4 | leg03-m.mp4 | p03 / p03-m |
| 4 | 11:00 coffee | S3-coffee-A (mobile: S3-coffee-A-portrait) | leg04.mp4 | leg04-m.mp4 | p04 / p04-m |
| 5 | 1:00 PM library | S4-library-A | leg05.mp4 | leg05-m.mp4 | p05 / p05-m |
| 6 | 3:00 PM career fair | S5-careerfair-A | leg06.mp4 | leg06-m.mp4 | p06 / p06-m |
| 7 | 5:00 PM college weight gym | S6-gym-A | leg07.mp4 | leg07-m.mp4 | p07 / p07-m |
| 8 | 7:30 PM college bar dinner | S7-bar-A | leg08.mp4 | leg08-m.mp4 | p08 / p08-m |
| 9 | night rooftop (dusk to night in place) | S8-rooftop-A then S8n-rooftop-night-A | leg09.mp4 | leg09-m.mp4 | p09 / p09-m |

All clip + poster files live in `assets/placeholder/`. Not used by the page: `S0-dorm-2am-A-v1-bare`, `S2b-lecture-right-A` (for a real "turn right" Veo leg), the `-v1`/`-alt` gym and restaurant takes.

## make.sh

`bash assets/placeholder/make.sh` rebuilds every clip + poster (about 2 min). Rerun after any still changes.
- Each leg uses its still if the file exists, else a flat colour field.
- **Seam law**: last frame of leg N = first frame of leg N+1. Legs 0, 1, 2 share stills. Every room join (2-3 ... 8-9) dissolves in the last 1.5 s of the outgoing leg into a held copy of the incoming leg's first frame, pulled from the ENCODED incoming clip (so legs encode 9 down to 0). The run prints seam PSNR; all 18 were 35 dB or better on 2026-12-18.
- Mobile clips are a full-height 9:16 strip of the still (SX = strip centre), then the camera moves inside it.
- Posters come from the encoded mp4s, never the source render.
- Encode is the skill's `encode.sh` (GOP 8 desktop, 4 mobile, audio stripped; leg 3 uses crf 24 to keep size down).

## CAM (shared camera table)

`site.js` holds `var CAM = {...}` between `CAM:BEGIN` / `CAM:END`. **make.sh rewrites it on every run. Never hand-edit.** Per leg: `dur`, `tail` (the join dissolve window, clip seconds), and per variant `{still, strip, z:[z0,z1], cx, cy}`: window centre and zoom relative to the FULL still; zoom interpolates exponentially, centre linearly, over the whole clip; desktop window = 1/z of the still, mobile window = strip/z by 1/z.
Only leg 3 reads it today: the orgo slide (homography onto `SCREEN`) and the lecture Duet (`DUET`) are pinned to S2a through the camera, so they ride the footage. Everything else (characters in other rooms) sits at CSS positions that were tuned against the still.
Gotcha fixed 12/18: awk could not read a `C:\` path, which silently emptied the block ("CAM is not defined"). make.sh now converts TMP to a POSIX path.

## Lecture leg (3)

- Slide: `#lecture-screen` SVG, laid on the projection screen with a matrix3d from the four measured corners (`SCREEN`, plate 2720x1530). Steps back to 25% when the peak line lands.
- Duet: `assets/sprites/clawd/notes-look.svg` (+ `.json` timings), restarted on arrival so the laptop-out intro plays. Bubble "Already taking notes for you." shows only inside the sprite's look window (json). Reduced motion: static pose, bubble always on. If the SVG fails to load, `working-typing.svg` is the fallback.
- Peak: syllabus rows tear off and fly onto the week grid (`updateChips`).
- With real footage the screen moves, so `SCREEN` needs per-time corners (a tracked quad), not fixed ones.

## Dropping in real Veo legs

1. Encode with the skill's script, same names as the table:
   `bash ~/.claude/skills/scroll-craft/scripts/encode.sh in.mp4 assets/placeholder/leg04.mp4 desktop`
   `bash ~/.claude/skills/scroll-craft/scripts/encode.sh in.mp4 assets/placeholder/leg04-m.mp4 mobile`
2. Posters from the ENCODED files: `ffmpeg -i leg04.mp4 -frames:v 1 -quality 82 p04.webp` (and `-m`).
3. Keep the seam law: a real leg must START on the previous leg's last frame and END on the next leg's first frame (use first + last frame in Flow). Then drop the make.sh join for that leg.
4. Leg length drives scroll length: weights in `data-sc-w` (0.21vh per second of film; 8 s = 1.68). Change the weight, copy windows re-time themselves.
5. Do NOT rerun make.sh afterward unless you want the placeholder back: it overwrites the same names. Move real files out first or remove that leg from the script.
6. Leg 3 real footage: re-measure `SCREEN` and `DUET` against it, or track them per frame.
7. Check the $300 project cap and Flow credits first. Video legs are not started.

## Owner TODOs (Jeff)

- Capability list (index.html finale card): DRAFT from BRIEF.md. Confirm what v1 ships, incl. LinkedIn scope.
- Checkout URL: `href="#checkout"` on the finale CTA (`data-checkout`). Lemon Squeezy or Gumroad.
- Founder note: three lines in your own words + your name (`.note__todo`, `.note__sig`). No quote is written for you.
- FAQ answers: six drafts in `<dialog id="faq">`; confirm each against what v1 ships.
- Sample data is generic by rule ("Dinner w/ friends", "Crew practice", "Alumni coffee chat"). Keep it that way.

## Verified 12/18 (placeholder footage)

- `worldflight-assert.mjs`: 22 pass, 2 fail. Both failures are the script hardcoding lerp 0.18 ("converges", "is the 0.18 default"); the site sets `data-sc-lerp="0.12"` on purpose.
- `shoot.mjs` desktop: all 10 legs reach full opacity and paint a real frame, contrast over media clears 4.5:1 everywhere, no console errors. The harness "dead scroll / held on last frame" lines are expected in worldflight (one fixed stage, a whole leg per segment).
- Read by eye: hero, lecture (slide + Duet pinned), peak chips, gym, bar, finale.

## Known gaps

- Footage is Ken Burns over stills, not motion. Rooms feel static until Veo legs land.
- No real-phone check (headless cannot prove iOS video decode). Deploy `references/device-diag.html` first if mobile misbehaves.
- S6, S7, S8, S8n are 2000x1125 (chat paste). S0-S5 ~2700 wide. Swap in the Gemini originals if Veo wants more.
- Non-lecture characters are CSS-positioned, not pinned to the still. They were tuned for the placeholder camera; real footage may need nudges.
- Founder note is a visible TODO box on purpose.
- Not committed, no GitHub repo (Jeff to say go).
