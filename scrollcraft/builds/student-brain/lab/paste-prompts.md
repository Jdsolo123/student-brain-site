# Paste prompts: S8 rooftop dusk + S8n rooftop night

Gemini: gemini.google.com/u/1/image (personal Pro account).

## S8 (new chat)
1. Click "+", Upload files, pick `assets/src/S2a-lecture-people-A.jpg` (style reference).
2. Aspect ratio dropdown: 16:9 (it resets to 1:1 after attaching). Resolution: 2K.
3. Paste this as ONE message, send:

```
Location photography, full-frame camera, 35mm lens at f/2.8, camera at seated eye height (1.15 m), tilted down 5 degrees, horizon 40 percent down the frame, verticals straight. Light comes only from the scene's stated time of day: daylight through windows, warm lamps and practicals at night. The grade never changes: creamy warm whites, honey highlights, sage and walnut accents, soft lifted shadows, gentle contrast. Tidy, lived-in, tactile surfaces, fine natural grain. Inviting, playful, premium. Not 3D render, not CGI, not illustration, no plastic sheen, no HDR halos. Match the colour grade, light quality, lens and grain of the attached photo exactly. Do not copy its room, furniture, people or layout. Scene: a happy, lived-in campus rooftop terrace at dusk, late blue hour, seen from a seat at one end of a long pale wooden bench. The bench's clear, bare top runs across the lower centre of the frame. Along the terrace are potted herbs and leafy planters, a couple of soft sage and terracotta outdoor cushions and a folded woven blanket at the far end of the bench, a little side table with an unlit lantern. Beyond a low glass balustrade, the campus spreads out below: tree-lined quads, old stone buildings and a library dome, windows beginning to glow warm, paths lit by small lamps. The sky is a clean gradient from deep blue overhead to a thin band of warm amber at the horizon, with no clouds. A string of warm bulbs hangs across the top left, casting a soft, even pool of light over the bench. The whole top half of the frame is open, calm sky. Empty scene: no people, no hands, no reflections of people, no animals, no characters, mascots, toys, robots or figurines. No text, letters, numbers, logos, signage, labels, clock faces or posters with writing anywhere; book spines, jars and fabric are plain. Every screen is off, blank, or a soft unreadable glow. Landscape 16:9.
```

Download it as `S8-rooftop-A.jpg`.

## S8n (SAME chat as S8, right after S8 finishes)
No attachment needed. Keep 16:9 + 2K. Paste, send:

```
Edit the image you just made. Keep the camera, the framing and every object exactly where it is. Change only the time: thirty minutes later, early night. The sky is deep navy with a faint glow at the horizon and a few first stars; many more campus windows glow warm; the string lights are now the main light, and their pool on the bench keeps the same brightness and position. Same colour grade, same grain. No text anywhere. Landscape 16:9.
```

Download it as `S8n-rooftop-night-A.jpg`.

## Save into the project
Both files go in `assets/src/` under exactly those names. Or leave them in Downloads and tell Claude: `bash lab/grab.sh NAME.jpg` moves the newest Gemini download.
Then `python lab/contact.py` rebuilds `lab/stills-contact.jpg`.


---
# S6 v3 (weight gym) and S7 v3 (college bar), Jeff 12/18 night
Attach `assets/src/S5-careerfair-A.jpg` (faces visible, same grade), 16:9, 2K, new chat each, one message. Save as `S6-gym-A.jpg` / `S7-bar-A.jpg` (old files become -v1/-v2).

## S6 v3 gym
```
Location photography, full-frame camera, 35mm lens at f/2.8, camera at seated eye height (1.15 m), tilted down 5 degrees, horizon 40 percent down the frame, verticals straight. Light comes only from the scene's stated time of day: daylight through windows, warm lamps and practicals at night. The grade never changes: creamy warm whites, honey highlights, sage and walnut accents, soft lifted shadows, gentle contrast. Tidy, lived-in, tactile surfaces, fine natural grain. Inviting, playful, premium. Not 3D render, not CGI, not illustration, no plastic sheen, no HDR halos. Match the colour grade, light quality, lens and grain of the attached photo exactly. Do not copy its room, furniture, people or layout. Scene: a busy, happy university rec-centre weight room at 5:00 PM, seen from a seat on a low bench at the edge of the lifting floor. Eight or nine college students of all kinds, in mismatched t-shirts, hoodies and shorts, mid-distance and far, faces visible and natural, glancing at each other rather than the lens: one friend spotting another under a light barbell in a squat rack and both laughing, two chatting between sets with dumbbells, one on a cable machine, one wiping a towel over their neck. Rows of colourful rubber-coated dumbbells on racks, kettlebells, a few plants and a big window with warm late-afternoon sun streaming across the black rubber floor. In the lower centre of the frame, right beside the camera, a sturdy light plywood plyo box stands at desk height; its flat top is bare, clear and in even soft light with no shadow stripes across it, and nobody is near it. The left wall is plain painted block in soft warm shade with a plain high ceiling across the top. Fun, energetic, lived-in. No animals, characters, mascots, toys, robots or figurines. No text, letters, numbers, logos, signage, labels, clock faces or posters with writing anywhere; weight plates, machines, clothing and bottles are plain with no markings. Every screen is off, blank, or a soft unreadable glow. Landscape 16:9.
```

## S7 v3 bar
```
Location photography, full-frame camera, 35mm lens at f/2.8, camera at seated eye height (1.15 m), tilted down 5 degrees, horizon 40 percent down the frame, verticals straight. Light comes only from the scene's stated time of day: daylight through windows, warm lamps and practicals at night. The grade never changes: creamy warm whites, honey highlights, sage and walnut accents, soft lifted shadows, gentle contrast. Tidy, lived-in, tactile surfaces, fine natural grain. Inviting, playful, premium. Not 3D render, not CGI, not illustration, no plastic sheen, no HDR halos. Match the colour grade, light quality, lens and grain of the attached photo exactly. Do not copy its room, furniture, people or layout. Scene: a fun, noisy college bar near campus at 7:30 PM, seen from a seat at the head of a long wooden table of friends. Five or six college-age friends sit along both sides and across the table, faces visible and natural, glancing at each other rather than the lens: laughing, clinking pint glasses of golden beer, one telling a story with big hand gestures, one with a little foam moustache, one stealing a fry. On the table: a couple of pitchers of beer, pint glasses, baskets of wings and fries and nachos, napkins. The nearest third of the table, centre of the frame, is a clear open patch of pale grey stone tabletop with nothing on it and nobody leaning over it. Behind them: a long wooden bar with plain steel beer taps and rows of unlabelled bottles, warm Edison bulbs on strings, brick walls with mismatched framed abstract art and colourful felt pennant flags with no writing, a pool table far back with a few soft figures, cosy leather booths, a window with deep blue evening sky. Warm tungsten light only, lively, glowing, lived-in, funny, playful. The right third is a plain dark brick wall. No animals, characters, mascots, toys, robots or figurines. No text, letters, numbers, logos, signage, labels, neon signs, clock faces or posters with writing anywhere; bottles, taps, glasses and fabric are plain with no brand marks. Every screen is off, blank, or a soft unreadable glow. Landscape 16:9.
```
