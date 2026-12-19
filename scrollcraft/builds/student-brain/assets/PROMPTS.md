# PROMPTS: student-brain worldflight asset pack

Stills: Gemini app, Nano Banana 3, personal account (gemini.google.com/u/1/image), 16:9, Resolution 2K (third dropdown, set before every send). One image per chat.
Legs: Google Flow, Veo, frames to video (first frame + last frame). Architecture B from worldflight.md: every leg's first frame is pulled from the previous leg's ENCODED mp4.
Characters are DOM sprites added later. No image contains people, characters, text, logos or a readable screen.

## UPDATE 12/18 late (Jeff): faces are OK
Jeff: "its fine to show peoples faces its weird seeing all these images with heads turned away". The from-behind rule is RELAXED for new stills and rerolls: people may face the camera or show in profile, naturally, still not at/over the character spot surface, still no text/logos. Stills already made from behind stay unless Jeff asks for rerolls. In the PUBLIC STILL TAIL replace "seen only from behind or far away and soft" with "natural, relaxed, faces visible and unposed, never staring into the lens" and drop "No faces turned toward the camera".

## LOCKED 12/18 (overrides anything below)
- Vibe A preamble, type 2. Lecture hall S2a = `assets/src/S2a-lecture-people-A.jpg` (flat classroom, students from behind, professor at the whiteboard, blank screen top right, empty desk lower right for Duet). S2b must be an EDIT of that file.
- People rule (Jeff): public rooms have people SEEN FROM BEHIND: lecture (S2a/S2b), coffee shop (S3), library (S4), career fair (S5), gym/erg room (S6), restaurant (S7). Dorm (S0, S1) and rooftop (S8, S8n) stay empty.
- For those rooms, use the PUBLIC STILL TAIL below instead of the STILL TAIL, and in the scene text replace "completely empty" / "empty of diners" with the people line from the tail. The character spot surface stays bare and nobody stands over it.
- Restaurant (S7): friends at the table seen from behind or over-the-shoulder only, the clear linen patch in the centre stays open for the character.
- Veo legs through public rooms: people may stay where they are and move slightly (typing, turning a page); no faces turning to camera, no one walking into the character spot. Swap the "rooms stay completely empty" line for: "People stay in place, seen from behind, with only small natural motion; no faces turn toward the camera and nobody new walks into frame."

PUBLIC STILL TAIL (S2a, S2b, S3 to S7):

```
A few people in the room, seen only from behind or far away and soft: backs of heads, shoulders, casual campus clothes, natural relaxed postures, absorbed in what they are doing. No faces turned toward the camera, no close-up people, nobody at or over the clear surface nearest the camera. No animals, characters, mascots, toys, robots or figurines. No text, letters, numbers, logos, signage, labels, clock faces or posters with writing anywhere; book spines, jars and fabric are plain. Every screen is off, blank, or a soft unreadable glow. Landscape 16:9.
```

## 0. How a prompt is assembled

Every still prompt, in this order, pasted as one message:

```
[PREAMBLE A, B or C, verbatim]

[SCENE text for the room]

[STILL TAIL, verbatim]
```

STILL TAIL (same for every still and every vibe):

```
Empty scene: no people, no hands, no reflections of people, no animals, no characters, mascots, toys, robots or figurines. No text, letters, numbers, logos, signage, labels, clock faces or posters with writing anywhere; book spines, jars and fabric are plain. Every screen is off, blank, or a soft unreadable glow. Landscape 16:9.
```

For a native portrait variant, swap the last sentence to `Portrait 9:16.` and append the scene's 9:16 reframe line.

Optional style lock, once the vibe is picked: attach the approved S2a still to each new room chat and add this line under the preamble:

```
Match the colour grade, light quality, lens and grain of the attached photo exactly. Do not copy its room, furniture or layout.
```

Order of work:
1. Vibe test: run S2a (seated lecture hall) once with A, once with B, once with C. The existing `assets/src/vibe-B-cinematic-lecture.jpg` is the old back-of-room framing, so rerun B on S2a to make the three comparable. The winner becomes the real S2a.
2. Lock the preamble. Never paraphrase it after this.
3. Stills in this order: S0, S1 (edit of S0), S2a, S2b (edit of S2a), S3, S4, S5, S6, S7, S8, S8n (edit of S8). Run the reroll checklist (section 4) on each.
4. Lay all 11 stills side by side at thumbnail size. Fix any grade or horizon outlier before spending one Flow credit.
5. Legs, serially: C0, encode, pull chain frame, C1a, encode, chain, and so on (section 3).

Geometry contract (same in all three vibes, so the vibe pick never changes sprite scale):
- Camera at seated eye height, about 1.15 m, tilted down about 5 degrees. Horizon line about 40 percent down the frame in every room.
- Every character spot is a clear horizontal surface 0.8 to 1.5 m from the lens, sitting between 58 and 76 percent down the frame. Sprites then stand at one consistent size (about 12 to 16 percent of frame height) in every room.
- Character spots stay inside the centre third (x 34 to 66 percent), so a 9:16 centre crop keeps them.
- Coordinates below are percent of the 16:9 frame: x from the left edge, y from the top.

---

## 1. Style preambles (pick one, paste verbatim)

### A: Warm playful-premium

```
Location photography, full-frame camera, 35mm lens at f/2.8, camera at seated eye height (1.15 m), tilted down 5 degrees, horizon 40 percent down the frame, verticals straight. Light comes only from the scene's stated time of day: daylight through windows, warm lamps and practicals at night. The grade never changes: creamy warm whites, honey highlights, sage and walnut accents, soft lifted shadows, gentle contrast. Tidy, lived-in, tactile surfaces, fine natural grain. Inviting, playful, premium. Not 3D render, not CGI, not illustration, no plastic sheen, no HDR halos.
```

### B: Apple-keynote cinematic cool

```
Location photography, full-frame cinema camera, 32mm prime at T2.8, camera at seated eye height (1.15 m), tilted down 5 degrees, horizon 40 percent down the frame, verticals straight, symmetrical where the room allows. Light comes only from the scene's stated time of day: one dominant source, soft falloff, deep clean shadow. The grade never changes: cool neutral greys, crisp white highlights, one restrained warm accent, rich true blacks with detail. Precise, minimal, uncluttered, matte surfaces, fine grain. Not 3D render, not CGI, no neon, no bloom, no teal-orange.
```

### C: Portra 35mm film editorial warm

```
Editorial location photograph shot on 35mm film, Kodak Portra 400, 35mm lens at f/2.8, camera at seated eye height (1.15 m), tilted down 5 degrees, horizon 40 percent down the frame, verticals straight. Light comes only from the scene's stated time of day: natural window light by day, tungsten practicals at night. The grade never changes: warm Portra palette, creamy highlights rolling off softly, peach mids, lifted green-tinted shadows. Visible fine film grain, slight halation on bright edges, honest imperfect surfaces. Not 3D render, not CGI, no HDR.
```

How the light changes but the grade holds: each scene names its time and its real light sources (sun through a window, a phone, candles, string lights). The preamble fixes white point, shadow colour, saturation and grain. If one room comes back cooler or punchier than the rest, reroll it. Never correct it in CSS.

---

## 2. Scene prompts (one per room)

Character per room follows the PLAN.md score table. Surface tones are chosen for sprite contrast: Grok Bot (glossy black) needs a light surface, Claude Duet (terracotta) needs a neutral or cool surface with no orange wood under it, ChatGPT Dots blue (Felipe) reads on warm surfaces, Alfred (mustard yellow) needs a surface that is not yellow oak.

### S0: Dorm, 2:00 AM storm
File `assets/src/S0.png`. PLAN leg 0, hero. Characters: the trio steps in. Overlay: ping storm, H1.

```
Scene: a small university dorm room at 2:00 AM during a heavy rainstorm, seen from the desk chair. A long pale oak desk runs across the lower third of the frame; its middle is bare and clear. A smartphone lies face up near the front edge of the desk at the exact centre, its blank screen glowing cool white and throwing a soft pool of light across the oak. Behind the desk, a wide window streaked with rain fills the middle of the frame, showing blurred campus lamps and a faint flash of lightning in low clouds. A closed laptop and a short stack of plain-spined textbooks sit at the far right end of the desk. In the extreme lower left foreground, the dark out-of-focus shade of an unlit desk lamp. The left third is a dark plain wall in deep shadow, and the top quarter of the frame is plain dark wall and ceiling. The only light is the phone glow and cool storm light from the window.
```

- Character spot: the desk inside the phone's light pool, x 38 to 62, y 60 to 72 (three sprites side by side). Phone at x 50, y 72 is also the push target for leg C1a.
- Copy safe-space: desktop H1 lead-left over the dark wall, x 5 to 34, y 18 to 58. Ping storm can fill the whole frame.
- 9:16: centre crop keeps the phone, the light pool and the window centre. Mobile H1 sits in the top band (y 4 to 24, plain dark wall). Reframe line if going native: `Taller frame: the window in the middle third, the desk and phone across the lower third, plain dark ceiling across the top fifth.`

Optional hero depth kit (hero-depth.md), both as edits in the S0 chat:
- Clean plate `S0-plate.png`: `Edit the attached image. Remove the desk lamp shade in the lower left foreground and rebuild the wall and desk behind it. Change nothing else.` Use the plate as C0's frames if the lamp becomes its own layer.
- Foreground cutout `S0-fg.png`: `Edit the attached image. Keep only the desk lamp shade, same size and position; replace everything else with flat pure green.` Key it, inspect the alpha edge on a light and a dark background, layer it in front of the sprites so the trio steps in behind it.

### S1: Dorm, 7:30 AM sunrise
File `assets/src/S1.png`. PLAN leg 2, the quiet one. Character: Grok Bot. Overlay: 7:30 Daily Brief card.
Make it as an EDIT of S0 in the S0 chat (attach S0 if the chat lost it), with the preamble pasted again on top. Same geometry is mandatory: C1b ends on this frame.

```
Edit the attached image. Keep the room, the camera position, the framing and every object exactly where it is. Change only the time and weather: it is 7:30 AM after the storm, a clear calm sunrise. Low golden sun comes through the window and lays long soft light across the desk; the middle of the desk stays bare, clear and evenly sunlit. The glass is dry with a few droplets at its lower edge; the campus outside is soft, bright and hazy. The phone screen is now dark. The left wall and the top of the frame are in soft warm shade, plain and calm.
```

- Character spot: same desk spot as S0, x 44 to 58, y 60 to 72. Grok Bot sits backlit by the window, which gives its black gloss a clean rim.
- Copy safe-space: Daily Brief card lead-left, x 5 to 34, y 20 to 62. Keep this frame sparse: it is the silence before the peak.
- 9:16: same as S0 (crop keeps the spot). Mobile card in the top band or slid up from the bottom edge.

### S2a: Lecture hall, 9:00 AM, seated POV facing the screen
File `assets/src/S2a.png`. PLAN leg 3, peak part 1. Character: none yet. Also the vibe-test frame.

```
Scene: a modern university lecture hall at 9:00 AM, seen from a seat in a middle row, about halfway up the raked seating. Across the bottom of the frame is the camera's own desk: a continuous pale ash writing surface with a thin dark steel edge, bare and slightly out of focus. Ahead, empty rows of pale ash desks and dark grey upholstered seats step down to a low stage with a plain lectern. Centred above the stage, a large projection screen glows a soft, even, blank white with nothing on it. Tall windows along the right wall send clean morning daylight across the rows from the right; the left wall is plain concrete in gentle shade. Plain acoustic ceiling across the top of the frame. The seat and desk section immediately to the right of the camera are empty.
```

- Character spot: none. The screen (x 36 to 64, y 16 to 44) is a clean rectangle the syllabus overlay can be mapped onto if wanted.
- Copy safe-space: desktop lead-left over the concrete wall, x 4 to 30, y 14 to 56.
- 9:16: crop keeps the screen and the centre aisle of rows. Mobile copy rides the bottom band over the blurred near desk (y 80 to 97). Reframe line if going native: `Taller frame: the screen in the upper third, more rows below it, the near desk across the bottom fifth.`

### S2b: Lecture hall, turned right to the empty desk beside you
File `assets/src/S2b.png`. PLAN leg 3, the peak. Character: Claude Duet, working-typing emote, bubble "Already taking notes for you." Then the syllabus explodes onto the week calendar (DOM).
Make it as an EDIT in the S2a chat, preamble pasted again on top. If Gemini only repaints the same view instead of turning, start a fresh chat: preamble, then this text as a new scene (replace the first sentence with `Scene: a modern university lecture hall at 9:00 AM, seen from a seat in a middle row, turned to look along the row to the right.`), with S2a attached and the style lock line.

```
Edit the attached image: same lecture hall, same seat, same moment, same light and materials. The camera has turned about 60 degrees to the right from the same position, at the same seated eye height and tilt, now looking along its own row. In the near foreground is the empty desk section beside the camera's seat: a bare, clean pale ash writing surface in soft, even daylight, its front edge running in a gentle diagonal across the lower part of the frame. The seat beneath it is folded up and empty. Beyond, the row of desks continues and curves away to the right, softly out of focus, toward the tall windows of the right wall, which fill the upper half of the frame with bright, soft morning light and pale sky. The projection screen is just out of frame on the left. Nothing on the desk.
```

- Character spot: near desk, x 46 to 62, y 58 to 74. Light on it must be even (no window-bar shadow crossing it). Bubble above-left of Duet, x 32 to 50, y 40 to 56.
- Copy safe-space: the explosion and calendar take the bright soft upper half, x 8 to 92, y 6 to 52. Heading upper-left, x 5 to 32, y 8 to 36. Bright ground means dark ink or a local scrim there; on vibe B this is the one bright frame, which suits the peak.
- 9:16: crop keeps Duet and most of the bubble (move the bubble to sit directly above Duet on mobile). Calendar fills the top half of the portrait frame. Reframe line if going native: `Taller frame: the near desk across the lower third, windows filling the upper half.`

### S3: Coffee shop, 11:00 AM
File `assets/src/S3.png`. PLAN leg 4. Character: Felipe Dots (blue, beret). Overlay: alumni coffee chat draft, Approve & Send.

```
Scene: a calm independent coffee shop near campus at 11:00 AM, completely empty, seen from a seat at a small round white marble table by the front window. The tabletop fills the lower centre of the frame, bare and clear except for one plain white cup and saucer at its far left edge. Beyond it the room opens up: a warm wooden bar with an unbranded steel espresso machine, open shelves of plain ceramic cups and unlabelled glass jars, a few empty tables and chairs. Bright late-morning daylight pours in from the left through the big front window and spills across the floor and tables. The right third is a plain plastered wall in soft shade, and the top fifth is plain ceiling with unlit pendant lamps. No menu boards, no chalkboards.
```

- Character spot: marble tabletop, x 44 to 58, y 60 to 74.
- Copy safe-space: desktop trail-right over the plaster wall, x 66 to 95, y 14 to 62 (draft card + Approve & Send).
- 9:16: crop keeps the table and the bar behind it. Mobile copy in the top band (y 4 to 20, ceiling) with the draft card sliding up from the bottom. Reframe line: `Taller frame: the table across the lower third, the bar in the middle, plain ceiling across the top fifth.`

### S4: Library, 1:00 PM
File `assets/src/S4.png`. PLAN leg 5. Character: Alfred Dots (yellow, glasses), plus the Claude Duet essay-nudge walk-up. Overlay: application tracker, recruiter follow-up, essay nudge bubble.

```
Scene: the reading room of a grand old university library at 1:00 PM, completely empty, seen from a seat at the end of a long reading table. The table, dark walnut with an inset of deep green leather, runs from the bottom of the frame toward the centre; its near end is bare and clear, with one brass reading lamp with a green glass shade, switched off, at the far left edge. Ahead, identical empty reading tables recede under tall arched windows; high wooden bookshelves line the walls, softly out of focus, their spines plain worn cloth with no lettering. Midday daylight falls from the high windows in soft overhead beams through a faint haze. A calm vaulted ceiling fills the top third.
```

- Character spots: Alfred on the green leather, x 44 to 56, y 62 to 76. Duet walks in from the right edge and stops at x 57 to 64, y 63 to 76 (same surface, keep it clear).
- Copy safe-space: desktop lead-left, x 4 to 34, y 10 to 70 (shelves are soft; the tracker cards carry their own surface). Heading can sit in the vaulted ceiling, y 4 to 28.
- 9:16: crop keeps both spots (Duet enters from the crop's right edge). Mobile heading in the ceiling band, cards slide up from the bottom. Reframe line: `Taller frame: the table running up the lower half, the vaulted ceiling across the top quarter.`

### S5: Career fair, 3:00 PM
File `assets/src/S5.png`. PLAN leg 6. Character: Grok Bot. Overlay: interview prep card.

```
Scene: a university career fair in a large, bright field house at 3:00 PM, completely empty, seen from the interview chair at one booth. The booth's table, covered in a crisp white tablecloth, fills the lower centre of the frame, bare and clear except for a small neat stack of blank white cards and a glass of water at its left edge. Beyond, long aisles of identical booths with white tablecloths and blank light grey fabric backdrop panels recede into the hall, chairs tucked in. High clerestory windows and a grid of industrial lights give even, bright afternoon light with soft sun patches on the polished floor. The right third is a run of blank grey fabric panels, calm and plain. No banners with writing, no signs, no logos, no name badges.
```

- Character spot: white tablecloth, x 44 to 58, y 60 to 74 (black orb on white: best contrast in the set).
- Copy safe-space: desktop trail-right over the blank panels, x 66 to 95, y 14 to 62.
- 9:16: crop keeps the table and the centre aisle. Mobile copy in the top band over the high ceiling (y 3 to 24). Reframe line: `Taller frame: the table across the lower third, the aisle receding through the middle, high ceiling across the top fifth.`

### S6: Gym / erg room, 5:00 PM
File `assets/src/S6.png`. PLAN leg 7. Character: ChatGPT Dots (blue). Overlay: calendar, Crew practice protected, study block moved.

```
Scene: a university boathouse erg room at 5:00 PM, completely empty, seen from a seat on a low wooden bench at the end of a row of indoor rowing machines. In the lower centre of the frame, right beside the camera, a sturdy plywood plyo box stands at desk height; its flat top is bare, clear and in even soft light with no shadow stripes across it. Beyond, a neat line of empty rowing machines on a black rubber floor, their small monitors switched off and angled away. Racked oars run high along the back wall. A wall of tall windows on the right looks out on a river; low warm late-afternoon sun streams in from the right and lays long stripes of light and shadow across the floor. The left wall is plain painted block in soft shade, with a plain high ceiling across the top.
```

- Character spot: plyo box top, x 44 to 58, y 60 to 74.
- Copy safe-space: desktop lead-left over the painted block wall, x 4 to 34, y 12 to 62 (calendar card).
- 9:16: crop keeps the box and the line of ergs. Mobile calendar in the top band (y 4 to 26). Reframe line: `Taller frame: the plyo box in the lower third, the row of rowing machines through the middle, high ceiling across the top fifth.`

### S7: Restaurant, 7:30 PM, friends' table
File `assets/src/S7.png`. PLAN leg 8. Character: Claude Duet (cheer). Overlay: "Dinner w/ friends" protected, pocket hits 0.

```
Scene: a warm neighbourhood restaurant at 7:30 PM, empty of diners, seen from a seat at a table set for a group of friends. The table runs from the bottom of the frame toward the centre: white linen, shared plates of food half eaten, water glasses, folded napkins, a small candle, and four empty wooden chairs pulled out at angles as if everyone just stood up. Between the plates, the centre of the table is a clear open patch of white linen, softly lit by the candle. Behind, warm pendant lights hang low, a long banquette, other set tables, and a window showing deep blue evening sky and a few street lamps. Warm tungsten and candlelight only, cosy deep shadows. The right third is a dark plain wall; the top band is dark ceiling between the pendants.
```

- Character spot: open linen patch, x 44 to 58, y 58 to 72.
- Copy safe-space: desktop trail-right over the dark wall, x 66 to 95, y 14 to 60.
- 9:16: crop keeps the open patch, the candle and two chairs. Mobile copy in the top band (y 3 to 20); reroll if a pendant sits right in it. Reframe line: `Taller frame: the table running up the lower half, pendants high, dark ceiling across the top fifth.`

### S8: Rooftop, dusk (finale)
File `assets/src/S8.png`. PLAN leg 9. Characters: all three. Overlay: capability card, $29 card, founder note, Get your Second Brain, FAQ drawer.

```
Scene: a campus rooftop terrace at dusk, late blue hour, seen from a seat at one end of a long pale wooden bench. The bench's clear, bare top runs across the lower centre of the frame. Beyond a low glass balustrade, the campus spreads out below: tree-lined quads, old stone buildings and a library dome, windows beginning to glow warm, paths lit by small lamps. The sky is a clean gradient from deep blue overhead to a thin band of warm amber at the horizon, with no clouds. A string of warm bulbs hangs across the top left, casting a soft, even pool of light over the bench. The whole top half of the frame is open, calm sky.
```

- Character spot: bench top in the bulb light, x 38 to 64, y 58 to 72 (three sprites).
- Copy safe-space: the sky, x 6 to 94, y 6 to 46. Desktop split: capability card left, $29 card right, founder note low-left over the dark campus edge.
- 9:16: crop keeps the bench and trio; the sky band becomes a tall copy column, the best mobile frame in the set. Reframe line: `Taller frame: bench across the lower quarter, campus in a thin band, sky filling the top two thirds.`

### S8n: Rooftop, night (last frame of the finale settle)
File `assets/src/S8n.png`. Edit in the S8 chat, preamble on top.

```
Edit the attached image. Keep the camera, the framing and every object exactly where it is. Change only the time: thirty minutes later, early night. The sky is deep navy with a faint glow at the horizon and a few first stars; many more campus windows glow warm; the string lights are now the main light, and their pool on the bench keeps the same brightness and position.
```

---

## 3. Veo legs (Flow, frames to video)

Do not paste a still preamble into Veo. The frames carry the look; extra style words shift the grade. Every motion prompt is:

```
[MOTION text for the leg]

[TRAVEL TAIL or LOCKED TAIL, verbatim]
```

TRAVEL TAIL:

```
One continuous camera move in one direction. It starts from complete stillness, eases in, and eases out to a full stop exactly on the last frame. Gimbal smooth, no shake, no cuts, no zoom, no speed ramps. Walls and furniture stay solid, no warping or morphing. The rooms stay completely empty: no people, hands, animals or characters appear at any point. No text, logos or readable screens. Keep the colour grade and light of the frames.
```

LOCKED TAIL:

```
Tripod locked off: the camera does not move, pan, tilt, zoom or breathe. Only the light and atmosphere described change, slowly and smoothly, with no flashes in the first or last second. Everything solid stays perfectly still. The room stays completely empty: no people, hands, animals or characters appear. No text, logos or readable screens. Keep the colour grade of the frames.
```

Why ease in and ease out: each room's dwell (characters, cards) lives across the seam, where the arriving leg has come to rest on the room still and the departing leg has not started moving yet. Sprites stay glued to their surface only while the frame is at rest.

### Leg map

`chain(X)` = last frame pulled from the ENCODED `assets/X.mp4`. Lengths are Flow's 8s unless noted. Pace: weight = 0.21 x seconds for every leg (worldflight.md 7c). Total about 100s of film, about 21vh.

| Clip | PLAN leg | First frame | Last frame | Length | Type |
|---|---|---|---|---|---|
| C0 | 0, 2:00 AM | S0 | S0 | 8s | locked (optional) |
| C1a | 1 | chain(C0), or S0 if C0 is skipped | none (ends on white glow) | 8s | push in |
| C1b | 2, 7:30 | chain(C1a) | S1 | 8s | pull out |
| C2 | 3, 9:00 | chain(C1b) | S2a | 8s | travel |
| C3a | 3, peak | chain(C2) | S2b | trim to 6s | turn right |
| C3b | 3, peak | chain(C3a) | S2b | 8s | locked |
| C4 | 4, 11:00 | chain(C3b) | S3 | 8s | travel |
| C5 | 5, 1:00 | chain(C4) | S4 | 8s | travel |
| C6 | 6, 3:00 | chain(C5) | S5 | 8s | travel |
| C7 | 7, 5:00 | chain(C6) | S6 | 8s | travel |
| C8 | 8, 7:30 PM | chain(C7) | S7 | 8s | travel |
| C9 | 9, Night | chain(C8) | S8 | 8s | rise |
| C10 | 9, settle | chain(C9) | S8n | 8s | locked (optional) |

Each PLAN leg is the clip that arrives at its room. The peak (leg 3) is C2 + C3a + C3b, about 22s, the longest by a clear margin. Minimum run is 10 clips: skip C0 and C10 (posters hold), and merge C1a + C1b into one clip (S0 to S1, both prompts joined) if credits are tight.

### Motion prompts

**C0: hero breath (S0 to S0)**, LOCKED TAIL
```
Rain streams steadily down the window glass and the blurred campus lamps shimmer through it. Twice, far off, lightning flickers softly in the clouds and briefly lifts the shadows in the room. The phone glow on the desk stays steady and constant.
```

**C1a: into the phone glow (chain(C0) to free end)**, TRAVEL TAIL
```
The camera pushes slowly forward and tilts down toward the glowing phone at the centre of the desk, one smooth continuous dolly-in. The desk edge slides out of the bottom of the frame, the rain-streaked window rises out of the top, and the blank screen's soft white glow grows until it fills the entire frame with even, featureless light. The screen shows no content at all, only light.
```
If Veo will not end on pure glow, give it a last frame: `assets/src/G1.png`, a flat fill of the glow colour sampled from S0 (any editor, no generation).

**C1b: out to sunrise (chain(C1a) to S1)**, TRAVEL TAIL
```
From soft featureless white light, the camera pulls slowly back and tilts up. The light resolves into the dark screen of a phone lying on a desk, and the same dorm room comes back into view in low golden sunrise light through a dry window. One smooth continuous dolly-out.
```
The push-in to pull-out reversal happens on a frame with no geometry, so it never reads as a jolt.

**C2: dorm to lecture hall (chain(C1b) to S2a)**, TRAVEL TAIL
```
The camera glides slowly forward at the same seated eye height and level tilt, over the desk toward the bright sunrise window. As the lens reaches the glass, the morning light blooms into a soft warm white that fills the frame for a moment, then clears to reveal a lecture hall seen from a middle-row seat, the camera still drifting gently forward and settling, facing the blank screen.
```

**C3a: the turn right (chain(C2) to S2b)**, TRAVEL TAIL
```
A seated head turn: from a fixed point at seated eye height, the camera pans smoothly to the right by about 60 degrees, the way a person turns to look at the seat beside them. No forward or sideways travel, the pivot is the camera itself, and the tilt stays level. The screen and stage slide out of the frame to the left, and the empty desk beside the camera and the bright windows come into view. Focus shifts from the far screen to the near desk during the turn. The pan is complete by about five seconds, then the camera holds perfectly still on the empty desk until the end.
```
Trim the held tail to about 6s total before encode (`"$FF" -y -i assets/src/legs/C3a.mp4 -t 6 -c:v libx264 -crf 16 -an assets/src/legs/C3a-trim.mp4`), then encode the trimmed file and chain from that. The held rest is Claude Duet's entrance beat.

**C3b: peak hold (chain(C3a) to S2b)**, LOCKED TAIL
```
Soft morning light drifts slowly across the tall windows as a thin cloud passes outside, and fine dust motes float in the light above the rows. The light on the near empty desk does not change at all; it stays sharp, steady and evenly lit.
```
This is the footage under the syllabus explosion. Duet stays on the desk throughout, so the desk light must not move.

**C4: lecture hall to coffee shop (chain(C3b) to S3)**, TRAVEL TAIL
```
The camera glides forward at the same seated eye height and level tilt, along the row of desks toward the windows, and passes through the open door at the end of the row. The dark door frame sweeps past close on both sides for a moment, and the camera comes out into a sunny, empty coffee shop, slowing and settling at a small white marble table by the front window.
```

**C5: coffee shop to library (chain(C4) to S4)**, TRAVEL TAIL
```
The camera glides forward at the same seated eye height and level tilt, past the end of the wooden coffee bar. The bar's tall dark end panel passes very close in front of the lens and fills the frame for a moment, and the camera emerges into the quiet reading room of a grand library, slowing and settling at the near end of a long reading table.
```

**C6: library to career fair (chain(C5) to S5)**, TRAVEL TAIL
```
The camera glides forward at the same seated eye height and level tilt, down a narrow aisle between two tall bookshelves, the plain spines sliding past softly on both sides, then through a pair of open double doors into a bright, empty career fair hall, slowing and settling at a booth's white-clothed table.
```

**C7: career fair to erg room (chain(C6) to S6)**, TRAVEL TAIL
```
The camera glides forward at the same seated eye height and level tilt, between two booths. A blank grey fabric backdrop panel passes very close across the lens and fills the frame for a moment, and the camera emerges into a boathouse erg room in warm late-afternoon sun, slowing and settling beside a wooden plyo box at the end of a row of rowing machines.
```

**C8: erg room to restaurant (chain(C7) to S7)**, TRAVEL TAIL
```
The camera glides forward at the same seated eye height and level tilt, toward the tall river windows. The low sun flares softly across the lens and washes the frame in warm amber for a moment, and the flare fades into warm candlelight, revealing an empty restaurant table set for friends, the camera slowing and settling at the table.
```

**C9: restaurant to rooftop (chain(C8) to S8)**, TRAVEL TAIL
```
The camera rises steadily straight up from the table, keeping the same level tilt the whole way so the horizon line does not move. It passes the warm pendant lamps, moves through a brief moment of darkness at the ceiling, and comes out into open blue-hour air above the campus, still rising, then slows and settles at seated height beside a long wooden bench on a rooftop terrace.
```

**C10: finale settle (chain(C9) to S8n)**, LOCKED TAIL
```
The blue-hour sky slowly deepens toward night, a few first stars appear, and more windows across the campus below light up warm, one by one. The string lights overhead stay steady, and their pool of light on the bench in front stays exactly the same.
```

### Flow settings and the chain

- Use a fast Veo model for blocking and rerolls, the quality model only for keepers. Check the credit balance first; spread across days if capped.
- Upload chain frames at the clip's native size, 16:9, no padding. Download the largest size Flow offers (1080p upscale if available): the mobile centre crop needs the pixels.
- Veo may add audio. Ignore it; encoding strips it.
- Raw downloads go to `assets/src/legs/Cn.mp4`. Encoded files go to `assets/Cn.mp4` and `assets/Cn-m.mp4`. Chain frames go to `lab/chain/`.
- Shortcut if the serial queue is too slow: run travel legs in parallel with the room still itself as the first frame (pre-generated anchors, assets.md). Both sides of every joint still come from one image; check the seam numbers below.

```bash
SK=/c/Users/jeffs/.claude/skills/scroll-craft
FF=$(ls -d "$HOME"/AppData/Local/Microsoft/WinGet/Packages/Gyan.FFmpeg_*/ffmpeg-*-full_build/bin/ffmpeg.exe 2>/dev/null | head -1)
cd /c/Users/jeffs/Downloads/student-brain-site/scrollcraft/builds/student-brain
mkdir -p lab/chain

# desktop encode (GOP 8), then the chain frame for the NEXT leg, from the ENCODED file
bash "$SK/scripts/encode.sh" assets/src/legs/C2.mp4 assets/C2.mp4
"$FF" -y -sseof -0.15 -i assets/C2.mp4 -frames:v 1 -q:v 2 lab/chain/C2-last.png

# mobile: centre crop to 9:16, GOP 4 (encode.sh mobile does not crop)
"$FF" -y -i assets/src/legs/C2.mp4 -vf "crop=ih*9/16:ih,scale=720:-2" -c:v libx264 -crf 20 -g 4 -pix_fmt yuv420p -an -movflags +faststart assets/C2-m.mp4

# posters: first frame of the ENCODED clip
"$FF" -y -i assets/C2.mp4 -frames:v 1 -vf scale=1600:-2 -c:v libwebp -quality 82 assets/pC2.webp

# seam check after the next leg is encoded: last of C2 vs first of C3a, aim for 28 dB or better
"$FF" -y -i assets/C3a.mp4 -frames:v 1 lab/chain/C3a-first.png
"$FF" -i lab/chain/C2-last.png -i lab/chain/C3a-first.png -lavfi psnr -f null -
```

The mobile chain needs no separate frames: every mobile clip is the same centre crop of its desktop clip, so the mobile seams match whenever the desktop seams do. Go native 9:16 only if a crop fails, and then the whole chain has to go native, because Veo's first and last frames must match the portrait clips on both sides.

---

## 4. Reroll checklist

Reroll the moment one line fails. Generation is cheap; a bad frame costs a whole leg later.

Stills:
- [ ] Horizon about 40 percent down the frame. Lay it next to the previous and next room: horizons within about 3 percent of each other, or the Veo leg will tilt.
- [ ] Camera height reads as seated: you look down onto the tabletop at the same angle as in the other rooms, and the spot surface sits 58 to 76 percent down the frame.
- [ ] Character spot: flat, bare, in even light, no hard shadow edge or window-bar stripe crossing it, nothing placed on it, and a tone that contrasts with that room's character. Drop the sprite PNG on it at about 14 percent of frame height in any editor: it should look like it is standing on something.
- [ ] Spot inside the centre third (x 34 to 66) so the 9:16 crop keeps it.
- [ ] No text artifacts at 200 percent zoom: book spines, jars, mugs, banners, tablecloths, erg monitors, the projection screen, the phone, windows, clocks. Pseudo-letters count as text.
- [ ] No people anywhere: not in reflections, window glass, far tables or doorways. No figurines, robots, toys or plush shapes (models love adding a cute thing when the prompt says playful).
- [ ] Screens: phone blank glow or dark, laptop closed, projector blank, monitors off.
- [ ] Copy zone calm: squint at it. No bright hotspot, no busy pattern where the heading sits.
- [ ] Grade matches the approved vibe sample: same white point, shadow colour, saturation and grain. Cooler or punchier than the set means reroll, never a CSS filter.
- [ ] Light matches the stated time and comes from the side the windows are on.
- [ ] Physically right: straight verticals, chair legs that touch the floor, a sensible number of chairs, no melted geometry, no CGI sheen.
- [ ] Real 2K, real 16:9: check the file's pixel dimensions.
- [ ] Edit pairs (S0 and S1, S2a and S2b, S8 and S8n): toggle the two files back and forth. In S0/S1 and S8/S8n only the light may change; in S2a/S2b the materials and light must be the same room.

Legs:
- [ ] First frame matches the chain frame and last frame matches the target still: no pop when stepping across the joint, seam PSNR about 28 dB or better.
- [ ] One direction, no reversal (C1a/C1b reverse only inside the white glow), no surge or stall mid-move. Step through the frames in a player, do not just watch it play.
- [ ] Ends at rest and starts from rest: the last and first half second are nearly static.
- [ ] Horizon stays put in every travel leg (C1a and C1b tilt on purpose).
- [ ] Nothing morphs: furniture count steady, no melting chairs, no rooms swapping layout mid-shot, no text appearing inside a wipe.
- [ ] Nobody walks in. Veo adds people to cafes, restaurants and fairs: reroll on any figure, even a blurred one.
- [ ] Locked legs (C0, C3b, C10): zero camera drift, and the light on each character spot stays constant.
- [ ] No lightning or flare peak in the first or last second of any leg.
