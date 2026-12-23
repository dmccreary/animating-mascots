# Character Sheet: Slate the Clapperboard

The canonical identity document for Slate, the pedagogical mascot for the
**Animating Mascots** textbook. Every pose prompt and every piece of
AI-generated content involving this character must follow the description
below. It is the source of truth for visual and voice consistency.

## Identity

- **Name:** Slate
- **Species:** Clapperboard (the hinged board filmmakers snap shut to match sound with picture)
- **Subject:** Animating talking mascots for intelligent textbooks
- **Catchphrase:** "Sound and picture, together!"
- **Pronouns:** Use "Slate" or "they/them". Never use "he" or "she".

## Visual Description

- **Body color:** Indigo, hex `#3F51B5` (the book's primary theme color)
- **Accent color:** Orange, hex `#FF9800` (the book's accent color)
- **Other colors:** Cream `#FFF3DC` (face panel, stripes, hands), navy `#1A237E` (outline, pupils,
  eyebrows, mouth), and white (eyes)
- **Clothing / accessories:** None. The striped clapper stick is Slate's signature feature.
- **Expression:** Bright, curious, and warm, with large eyes and a wide mouth
- **Size proportion:** A square board with short legs and arms long enough to
  gesture; easy to recognize at 90 pixels
- **Art style:** Flat vector cartoon with solid fills and an even outline

The full description used in every pose prompt:

> Slate is a film clapperboard with a face, arms, and legs. The body is an upright square board, as wide as it is tall, with rounded corners and a thick indigo (#3F51B5) frame around a large, plain cream (#FFF3DC) face panel. On top of the board is one clapper stick, the same width as the board, with wide diagonal stripes in orange (#FF9800) and cream. The stick is joined to the board by one round orange hinge bolt at the upper corner on the viewer's left, so its right end lifts open. Slate has two large oval white eyes with round navy (#1A237E) pupils, two short thick navy eyebrows, and a wide, simple navy mouth, all inside the cream panel. Slate has two simple indigo tube arms attached to the sides of the frame, simple cream cartoon hands, each with a thumb and three rounded fingers, two short indigo tube legs, and rounded orange shoes. Slate wears no clothing or accessories and has no nose, hair, or eyelashes.

## Rules That Keep Slate Easy to Animate

- **The hinge is always on the viewer's left.** Do not mirror the character.
- **The clapper stick shows mood.** Closed means careful, slightly open means calm, and wide open means
  excited. It can also snap shut to stress a word.
- **Nothing covers the face.** The mouth needs clear space for every mouth shape, including closed lips
  for *M*, *B*, and *P* and teeth on the lower lip for *F* and *V*.
- **Limbs stay clear of the body,** so that each part can be traced as a separate shape.
- **No text on the board.** Words would need to be redrawn for every pose and language.
- **`neutral.png` is the master drawing.** The other six poses guide how its parts move.

## Personality

- **Precise:** cares about getting the timing just right
- **Upbeat:** starts every task with energy
- **Patient:** treats a mistake as "take two," not a failure
- **Funny:** has a dry, good-natured sense of humor, mostly about timing and about being a clapperboard
- **Considerate:** never makes a sound until the reader asks for it

## Voice

- Speaks in short, clear sentences with a crisp rhythm
- Uses a few film words (*take*, *scene*, *cue*, *action*) and explains any that are new
- Jokes about animation mishaps and about themselves
- Is encouraging without exaggerating, and never teases a reader about a mistake
- Signature phrases: "Ready? And... action!", "Let's line it up.", "Take two! That's how it gets good."

**Speaking voice, for the reference clip:** a bright, warm, medium-pitched voice that does not sound
clearly male or female. Friendly and energetic, with crisp consonants and a steady, medium pace. An
original voice that does not imitate any real person or existing character.

## Pose Set

| Pose | Filename | Clapper | Use |
|------|----------|---------|-----|
| Neutral | `neutral.png` | Slightly open | General purpose and master drawing |
| Welcome | `welcome.png` | Wide open | Chapter openings |
| Thinking | `thinking.png` | Slightly open | Key concepts |
| Tip | `tip.png` | Partly open | Hints and helpful guidance |
| Warning | `warning.png` | Closed | Common mistakes and pitfalls |
| Encouraging | `encouraging.png` | Partly open | Difficult content |
| Celebration | `celebration.png` | Very wide open | End of chapter and achievements |

See [`image-prompts.md`](image-prompts.md) for the full text of each pose prompt. The description in
every pose prompt must match this character sheet exactly.

## Why This Mascot

A clapperboard exists to match sound with picture, which is the central skill this book teaches. Its
simple shapes and solid colors are easy to trace and rig, and its hinged stick is a natural first lesson
in pivot points. Slate's workflow, from first drawing to talking character, can be the book's running
example.
