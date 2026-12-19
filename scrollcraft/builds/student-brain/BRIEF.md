# BRIEF: Student AI Second Brain site

Interviewed (grill-me + scroll-craft Step 0), 2026-12-18. Answers are Jeff's, quoted where he typed them.

## Product facts (locked, from Jeff's spec)
- Student AI Second Brain. $29 one-time, no subscription. "Requires a paid AI plan." near every price/CTA.
- Pitch: "AI that runs your life, not your homework."
- Lead angle: internships + career, never missing a Canvas/syllabus deadline, 7:30 AM Daily Brief, calendar time-blocking, GPA/social balance.
- Trust rule: drafts only. AI prepares, the student hits Send.
- Sample data generic ("Dinner w/ friends", "Crew practice", "Alumni coffee chat"). No invented personal names (launch-v4's "Prof. Lee" does NOT carry over).
- Footer: "Independent Notion template & setup guide. Works with Claude, Grok Bot, and ChatGPT. Not affiliated with Anthropic, xAI, or OpenAI." (em dash in Jeff's original swapped to a period: scroll-craft bans visible em dashes.)
- CTA label everywhere: **Get your Second Brain**. Checkout: later, easiest option (placeholder button for now).

## Cast (Jeff's call: use sprites as-is)
- **Claude Duet**: terracotta pixel crab, coffee mug. Jeff: "i made these mascots myself they represent the actual agents of the real AI companies." IP risk flagged once (crab follows Anthropic's Clawd design); Jeff accepted.
- **Grok Bot**: glossy black orb, pill eyes.
- **ChatGPT Dots**: fuzzy dot. Felipe (beret), Alfred (glasses).
- Characters are live DOM sprites layered over the generated world, never baked into images. They rotate by room (Jeff: "Rotate per room").

## The eight topics

1. **Vibe + references.** Undecided. Jeff: "I'm not sure. Give me examples that I can see before I decide." Liked motionsites.ai pieces "that are like 3d plus generated images together that you scroll through and it feels alive and it takes you through a story." Took the Bakery Tour room-tour idea, not its dollhouse look. Next step: render one room in 3 vibes, pick.
2. **Journey in his words.** "different parts of school and as you look around the room you see the agents doing different tasks for you ... the lecture room, the library, the gym, restaurant with friends etc." Plus "a hyper realistic day like to the gym on the computer with the internship search in the classroom AI taking notes, going to dinner with friends the agents do that." Added rooms: dorm 7:30 AM, career fair/interview, coffee shop.
3. **Energy curve.** Dark noisy open, calm sunrise, rising competence through the day, biggest beat in the lecture hall, warm social payoff, quiet confident arrival.
4. **Feeling + the one moment.** Jeff: every room should "feel equally cool and interactive", and the peak is the lecture hall: the syllabus explodes onto the calendar.
5. **Something no site does.** Pings get delivered (below) + "little things, like Claude comes up to you and is like, 'Hey, did you know final essay is due? Let's brainstorm together.'"
6. **Range.** Pending the vibe samples. Leaning playful-premium.
7. **One unbroken world or scenes.** One world. Jeff: "I want that feel of flying through campus room to room." No floating dollhouse opener.
8. **Assets.** Sprite zip (Duet, Grok Bot, Dots, Felipe, Alfred, master SVG sheet, hero9.html, grok-idle.json). Jeff: "dont use the film I already made we can make something better." Everything else is generated for $0 on his Google student plan (Gemini app Nano Banana 3 + Flow/Veo), driven in his Chrome.

## Lecture hall direction (Jeff, 12/18)
"maybe your sitting in the lecture hall you turn to you right and see clawd on the desk next to you doing the coding emote with a little text bubble like already taking the notes for you"
- Leg 3 is a seated POV from a middle row: you face the screen, the camera turns right, and Claude Duet sits on the desk beside you doing the working-typing emote (master/working-typing.svg) with a bubble: "Already taking notes for you." Then the syllabus explosion (the peak).
- The lecture-hall still needs an empty desk surface in the right foreground for Duet.
- Rotation rebalanced (proposed, Jeff can veto): Dorm 7:30 Grok Bot, Lecture Claude Duet, Coffee Felipe Dots, Library Alfred Dots (+ Duet essay-nudge cameo), Career fair Grok Bot, Gym ChatGPT Dots (blue), Restaurant Claude Duet (cheer), Finale all three.

## Locked 12/18 evening (Jeff)
- Vibe A (warm playful-premium) + Type 2 (Newsreader display, italic emphasis, Geist text). Board: lab/vibe-board/.
- Lecture hall now HAS people: "I know I said no AI people but I feel like it would make more sense if the lecture room had students in it and a tacher at the board and maybe like orgo stuff on the screen". Students from behind only, teacher small at the front. Orgo slide = real DOM/SVG overlay on the blank screen (no baked text).
- Duet lecture animation: "start with him pulling the computer out typing for a few seconds (coding) then he looks at you to say the line like in code duck". Built as assets/sprites/clawd/notes-look.svg; bubble syncs to the look window in notes-look.json.
- People in all public rooms, from behind (Jeff: "Yes, from behind"): lecture, coffee shop, library, career fair, gym, restaurant. Dorm + rooftop stay empty. Prompt rules in assets/PROMPTS.md "LOCKED 12/18".
- CTA label stays "Get your Second Brain" (board used "Get it for $29" as a test only).

- 12/18 late: Jeff relaxed it: "its fine to show peoples faces its weird seeing all these images with heads turned away". Faces/profiles OK in public rooms from here on; never at the character spot.

## Belief by the end (spine + proof beats)
Spine: **"My AI handles school, internships and my social life, and nothing goes out without my OK."**
Proof beats: rooms = "I'll never miss anything again"; finale = "it plugs into the AI I already pay for, set up tonight"; pricing = "$29 is a no-brainer."

## Feeling curve (one line per leg)
```
0  Familiar dread   2:00 AM dorm, dark, phone buzzing, pings stacking up on screen
1  Relief           the agents step in, the storm freezes and the pings get pocketed; push into the phone glow
2  Calm             7:30 AM same dorm at sunrise, Claude Duet with coffee, the Daily Brief lands
3  Astonishment     PEAK. 9:00 lecture hall, Alfred Dots reads the syllabus, it rips into deadline cards that fly onto the week calendar
4  Warmth           11:00 coffee shop, Felipe Dots drafted the alumni coffee chat note, Approve & Send
5  Control          1:00 PM library, Grok Bot fills the application tracker + recruiter follow-up; Duet pops in: "final essay is due Friday, want to brainstorm?"
6  Readiness        3:00 PM career fair, Alfred Dots preps interview questions for the booth
7  Release          5:00 PM gym, Grok Bot protects Crew practice, moves the study block
8  Belonging        7:30 PM restaurant, "Dinner w/ friends", Claude Duet cheers, last ping delivered: inbox zero
9  Resolve          camera rises over campus at night to a rooftop; the trio sit together; everything it connects to; $29 card
```
Silence before the peak: leg 2 (calm sunrise) is deliberately quiet so the lecture explosion lands.

## The peak
> "in the lecture hall the whole syllabus ripped apart and every deadline flew onto the calendar"
Lives in leg 3. Gets the longest leg (two chained clips), the best asset budget, the most scroll room.

## Tell-someone sentence
It's the site where you fly through a student's whole day, every 2 AM notification gets caught and handled by a little AI character in a different room, and in the lecture hall the syllabus explodes onto your calendar.

## Signature move: pings get delivered
The 2 AM storm's pings don't vanish. They drop into a small fixed "pocket" (count badge). Each one rides along and gets resolved in its room: the Canvas ping lands in the lecture hall, the recruiter ping in the library, the group-chat ping at dinner. By the restaurant the pocket hits zero. It's also the trace of where the visitor has been.
Seasoning: 2-3 character walk-up nudges total (Duet's essay nudge in the library is the reference), not one per room.

## Finale (Jeff: "Arrive at a place", no literal brain)
Jeff: "I dont want it to look like an actual brain ... I just need people to know that their AI connects to all their apps reads their canvas remembers their syllabus and deadlines plans their calendar sends their internship apps etc."
Rooftop at night. Trio together. One card: what it connects to and does. The $29 card + "Requires a paid AI plan." + Get your Second Brain. 3-line founder note in the scene. FAQ as a slide-up drawer. Footer note.

## Capability list (DRAFT, Jeff must confirm: page claims only what v1 ships)
Jeff 12/18: "maybe some other things like manages your linked in etc these are things that should be in it that I havent thought of yet"
From the Dec 16 product notes:
- Reads Canvas / the school's homework + syllabus site; every deadline on the calendar
- 7:30 AM Daily Brief from email + calendar
- Calendar time-blocking, protects social time
- Task triage that keeps the Notion brain clean
- Internships: application tracker, master resume + profile from a 20-min interview, fills online application forms (drafts), alumni outreach drafts, recruiter follow-ups, interview prep
- LinkedIn (Jeff 12/18, scope TBD: profile read for personalization? alumni search? post drafts?)
- Writing-style logs per audience (teachers, recruiters, friends), learns from your edits
- Scout: weekly "here's what will change", accept or one-tap undo
- Works with Claude, Grok Bot or ChatGPT; drafts only by default
Note: Jeff wrote "sends their internship apps". Trust rule says drafts only, so the copy says "drafts", never "sends".

## Hard rules carried in (scroll-craft + Jeff)
No em dashes visible. No gradient text (launch-v4's gradient words do not carry over). No scroll cue arrow. No section counters. No emojis in UI (SVG/icons). No baked-in text in generated images. No invented stats. Real HTML copy.
