# PLAN: Student AI Second Brain site

## STATUS 2026-12-18 late night (page built + verified on placeholder footage)
- Page scaffold audited and fixed: index.html, site.css, site.js, assets/placeholder/make.sh. Archivo/t1 type set removed (Newsreader + Geist only). Bugs fixed: undefined STRIP (mobile lecture camera), make.sh S7 path (now S7-bar-A), make.sh CAM-block rewrite emptied the block on Windows (awk could not read C:\ path), mobile contrast on the leg-1 line, mobile library Duet under the pocket badge, gym Dots now stands on the plyo box.
- Clips: legs 0-9 all rebuilt over the real stills (leg 7 = weight gym, leg 8 = college bar, leg 9 = rooftop dusk to night), desktop + mobile, 18/18 seams >= 35 dB. Posters from encoded clips. CAM table in site.js synced by make.sh.
- Lecture leg: notes-look.svg Duet on the empty desk + orgo SN2 slide on the projection screen, pinned to S2a through the placeholder camera. Verified by eye on desktop and mobile.
- Verify: worldflight-assert 22/24 (2 fails = script hardcodes lerp 0.18, site is 0.12 on purpose). shoot.mjs desktop clean, contrast ok, no console errors. Mobile 390x844 + reduced motion shot to lab/mobile, lab/reduced.
- BUILD-NOTES.md written (leg to still to file map, CAM, Veo drop-in, owner TODOs, known gaps).
- NOT done / waiting on Jeff: video legs (Flow/Veo) go/no-go + $300 cap + Flow credit check; capability list, checkout URL, founder note, FAQ answers; real-phone check; no commit, no GitHub repo until Jeff says so.
- Known gap: on phones the lecture slide sits under the day rail (portrait crop of S2a); readable, not perfect.

## Grammar: Continuous world (worldflight mode)
Brief is literally travel through a place ("flying through campus room to room"). Why the other seven lost:
filmic one-shot (cuts between scenes, Jeff wants no cut), chaptered editorial (reading, not flying), live surface (bans photography + scrub),
typographic poster (no world), gallery (options, not a day), split stage (no two-sided argument), rhythmic cutlist (bans dwell; rooms need dwell).

- One `position: fixed` stage, 10 legs mounted, one spacer. Copy + characters + UI cards in the fixed copy layer, windowed against the track.
- Nav = **day map**: a clickable time rail (2:00 AM, 7:30, 9:00, 11:00, 1:00, 3:00, 5:00, 7:30 PM, Night). `sc:waypoint` drives it.
- Hero = establishing position inside the world (2 AM dorm), not a title stage.
- Close = arrival at the rooftop; CTA is an object in that place. FAQ drawer + footer note in the copy layer.
- Fingerprint gate: registry empty, passes. Append row after ship.

## Score (leg, room, character, overlay, signature hook)
| Leg | Time / room | Character | Overlay (live DOM) | Pocket |
|---|---|---|---|---|
| 0 | 2:00 AM dorm, dark | trio step in | ping storm (14 generic pings) freezes, falls into pocket; H1 | +14 |
| 1 | push into phone glow, out to sunrise | none | "Connects to Canvas, your inbox, your calendar." | |
| 2 | 7:30 AM same dorm | Grok Bot | 7:30 Daily Brief card | -2 |
| 3 | 9:00 lecture hall, seated POV, turn right (PEAK, double leg) | Claude Duet typing on the next desk, bubble "Already taking notes for you." | syllabus tears into deadline cards, cards fly onto week calendar | -4 |
| 4 | 11:00 coffee shop | ChatGPT Dots / Felipe | alumni coffee chat draft, Approve & Send | -2 |
| 5 | 1:00 PM library | Alfred Dots (+ Duet nudge) | application tracker + recruiter follow-up; essay nudge bubble | -2 |
| 6 | 3:00 PM career fair | Grok Bot | interview prep card | -1 |
| 7 | 5:00 PM gym / erg room | ChatGPT Dots (blue) | calendar: Crew practice protected, study block moved | -1 |
| 8 | 7:30 PM restaurant | Claude Duet (cheer) | "Dinner w/ friends" protected; pocket hits 0 | -2 = 0 |
| 9 | night rooftop over campus | all three | capability card, $29 card, founder note, Get your Second Brain | |

Click any character: blink/wave + its task card expands (desktop hover/click, tap on mobile).
Pace: one rate for every leg (~0.21vh per second of film), seam 0.16, lerp 0.12. Peak leg = two chained clips, so its length comes from footage, not a pace change.
Estimated track: ~18-20vh. Jeff accepted the long scroll ("Make all of it for now").

## Assets ($0, Jeff's Google student plan, driven in his Chrome)
Style preamble: written once after the vibe pick, reused verbatim in every prompt. Empty rooms, no people, no text, no logos.
1. **Vibe samples** (now): lecture hall 9 AM in 3 vibes via Nano Banana 3 (Gemini app). Composite the trio + one UI card in 2 type directions on the frames. Jeff picks vibe + type.
2. **Room stills** (Nano Banana 3, 16:9): dorm 2 AM, dorm 7:30 (edit of the 2 AM image, same room), lecture hall, coffee shop, library, career fair, gym/erg room, restaurant, rooftop at night. 9 stills.
3. **Legs** (Flow / Veo, first + last frame, Architecture B connectors): S0>S1, S1>S2 ... S8 settle. ~10 clips + rerolls. Check Flow credit balance first; spread across days if capped.
4. Encode with scroll-craft `encode.sh` (GOP 8 desktop / 4 mobile, audio stripped). Posters + chain frames pulled from the ENCODED mp4s.
5. Mobile: same flight, portrait. Center-safe compositions so 9:16 crops work; generate 9:16 versions only for legs that crop badly.
6. Every asset gets looked at before use. Reroll beats shipping a bad frame.

## Build
- Static HTML + scrollcraft engine (untouched) + page JS for the signature move, the room overlays, the characters, the map nav, the FAQ drawer.
- Sprites: reuse hero9.html's live-character code (blink, cursor gaze, grok-idle.json) as the character module.
- Type: whichever of the 2 rendered directions Jeff picks. No gradient text, no em dashes.
- Subagents (Jeff authorized): after the stage + leg timing are set, room overlays (legs 2-8) get built in parallel, one agent per 2-3 rooms, against a shared overlay component + data file. I own the stage, the pocket, the peak and the finale.

## Verify (scroll-craft Step 5)
`worldflight-assert.mjs`, `shoot.mjs` desktop + 390x844 mobile + reduced motion, read the contact sheets, cold feel check vs BRIEF curve, `impeccable` critique pass, tab/focus order. A real phone check is still needed: headless can't prove iOS video.

## Ship
Repo `Jdsolo123/student-brain-site` (private until Jeff says go). GitHub Pages once Jeff OKs going public. Checkout button wired later (Lemon Squeezy/Gumroad, easiest).

## RESUME HERE (paused 2026-12-18, Jeff boarding a plane)
- Use Jeff's PERSONAL Google account for generation: gemini.google.com/u/1/image (shows "Pro"). The UMich Edu account (/u/0) made vibe A but hit "tool call limit reached" on the second prompt.
- Vibe A (warm playful-premium lecture hall) exists only in the Edu Gemini chat "Morning Lecture Hall". Not downloaded yet. Regenerate on /u/1 for consistency or download it from /u/0.
- Vibe B DONE: assets/src/vibe-B-cinematic-lecture.jpg (2K, /u/1 chat "Cinematic Lecture Hall"). Set Resolution to 2K in the third dropdown before each send.
- Vibe C (Portra 35mm film editorial): /u/1 returned "I encountered an error". Retry in a fresh /u/1/image chat (one image per chat avoids limits).
- Next: C + A on /u/1, download into assets/src/, composite the trio sprites + one UI card in 2 type directions, show Jeff the board.
- Second pause 2026-12-18 ~15:12: Jeff said continue when he gets home.

## STATUS 2026-12-18 ~21:00 (side session)
- ALL 11 STILLS DONE 12/18 night. Jeff pasted S8 + S8n himself; saved as assets/src/S8-rooftop-A.jpg and S8n-rooftop-night-A.jpg (2000x1125 from the chat paste, not the 2688+ Gemini originals; swap in originals if Veo wants more res). Contact sheet shown to Jeff: lab/stills-contact.jpg. VIDEO LEGS: waiting on Jeff's go/no-go; Flow credits not checked (needs a browser, and Jeff said the Chrome extension burns credits).
- 12/18 night: NEW S6 + S7 landed. assets/src/S6-gym-A.jpg = college weight gym (plyo box spot, 2000x1125); S7-bar-A.jpg = college bar w/ beer (pale stone table patch spot). Old: S6-gym-A-v1, S6-gym-A-v2-erg, S7-restaurant-A-v1, S6-erg-faces-alt, S7-restaurant-faces-alt. NOTE: make.sh (stopped subagent) may still point at S7-restaurant-A.jpg: repoint to S7-bar-A.jpg. Site copy: leg 7 'gym' fits, leg 8 'dinner' becomes bar/dinner with friends; rail label 'dinner' fine.
- CONCEPT CHANGE 12/18 night (Jeff): S6 = college weight-lifting gym (relatable, not boathouse erg), S7 = fun college bar with beer (funnier, more attention), faces visible. Prompts: lab/paste-prompts.md section 'S6 v3 / S7 v3'. Faces-version of erg room + restaurant kept as assets/src/S6-erg-faces-alt.jpg and S7-restaurant-faces-alt.jpg. Update PLAN score table, site copy (leg 7 'gym', leg 8 'dinner'), rail labels and sprite surfaces when the new stills land: gym spot = plyo box top, bar spot = pale table patch.
- Stills DONE: S6-gym-A (S6-gym-A-v1 = first take, green-shirt guy faced camera; v2 kept), S7-restaurant-A (friends at table, faces/profiles, warm). (rooftops arrived later, see line above).
- Jeff relaxed the rule: faces OK in public rooms (see PROMPTS.md UPDATE 12/18 late). Existing from-behind stills stay unless he asks for rerolls.
- lab/contact.py builds lab/stills-contact.jpg (all 11 in order; missing ones show a gap).
- Scaffold subagent was STOPPED mid-run (credits, Jeff's call). State unknown: assets/placeholder/make.sh may be half-edited and clips half-rebuilt, BUILD-NOTES.md does not exist, nothing verified with shoot.mjs. Next session: audit make.sh + site.js CAM first, then rerun make.sh, wire notes-look.svg + lecture overlay, verify desktop/390x844/reduced motion.
- Video legs: Jeff's go/no-go PENDING. Need his OK + Flow credit check ($300 cap) first.

## RESUME HERE (new chat, 2026-12-18 ~19:45) — read this first
Jeff feedback 12/18: dorm must feel HAPPY + bright, more wall decor (applies to every room: lived-in, warm, plants, decor). People from behind in public rooms.
Stills DONE in assets/src (vibe A, 2K, 16:9): S0-dorm-2am-A (decorated, fairy lights), S1-dorm-730-A (bright sunrise, same framing), S2a-lecture-people-A, S2b-lecture-right-A (turned right, empty desk), S3-coffee-A (+ S3-coffee-A-portrait = mobile candidate), S4-library-A, S5-careerfair-A.
Stills LEFT: S6 gym/erg room 5 PM (people from behind), S7 restaurant 7:30 PM (friends at table from behind/over shoulder, clear linen patch centre), S8 rooftop dusk (empty), S8n rooftop night (edit of S8). Scene text in assets/PROMPTS.md (S6 to S8n) + PUBLIC STILL TAIL.
Other DONE: assets/sprites/clawd/notes-look.svg + .json (Duet pull-out, code, look-at-you; bubble window in json); lab/lecture-preview/ (orgo SN2 slide overlay, screen corners in SCREEN const) — shown to Jeff.
Page scaffold: index.html, site.css, site.js written (stopped 19:45 right before verification). BUILD-NOTES.md missing, worldflight assert + shoot.mjs NOT run (lab/mobile has stale partial shots). Next: write BUILD-NOTES, run assert + 3 shoot passes, fix.
Gemini workflow (Chrome, gemini.google.com/u/1/image, personal Pro account):
- New chat per room. Click "+" (644,722 in 1568x773 frame), then find "hidden file-input" (first file-input ref) and file_upload assets/src/S2a-lecture-people-A.jpg as style reference.
- After upload click the prompt at (760,676), type the WHOLE prompt as ONE line (a newline sends early): preamble A + "Match the colour grade, light quality, lens and grain of the attached photo exactly. Do not copy its room, furniture, people or layout." + scene + tail.
- ASPECT RATIO resets to 1:1 after attaching: click aspect dropdown (718,722), pick 16:9 (678,684). Resolution 2K persists. Send (1188,671). ~40-90 s.
- Download: image "..." menu, Download; then `bash lab/grab.sh mark` before and `bash lab/grab.sh NAME.jpg` after (moves only downloads newer than the mark; never use ls -t, it grabbed an unrelated file once).
Next after stills: show Jeff all rooms as a contact sheet, then Flow/Veo legs (check credits first), encode, wire into page, verify (worldflight assert, shoot.mjs desktop/mobile/reduced), impeccable pass. Session end: Notion Work Log + learn.

## RESUME HERE (usage limit, 2026-12-18 ~17:30) [superseded]
Locked: vibe A + type 2, people from behind in public rooms (BRIEF "Locked 12/18 evening", PROMPTS.md "LOCKED 12/18").
Done: assets/src/S2a-lecture-people-A.jpg, S0-dorm-2am-A.jpg (not yet inspected), PROMPTS.md, lab/vibe-board/, lab/clawd-pick/.
Gemini style lock works: "+" menu, then file_upload to the hidden file-input ref, attach S2a, type the prompt as ONE line (a newline sends early), Resolution 2K, send.
Stopped mid-way (restart from scratch, briefs in the 12/18 transcript):
1. Clawd notes-look animation (Jeff: pull computer out, code ~3s, look at you like code-duck, hold for bubble). Nothing written.
2. Lecture preview (S2a + orgo SN2/E2 slide as DOM overlay on the screen + Duet + headline). lab/lecture-preview/ empty.
3. Page scaffold: index.html + site.css partly written, site.js/BUILD-NOTES missing. Review before reuse.
Next stills: S1 (edit of S0), S2b (edit of S2a), S3 to S8, S8n.

## Open with Jeff
- Vibe + type pick (after samples).
- Capability list confirm, incl. LinkedIn scope (BRIEF.md).
