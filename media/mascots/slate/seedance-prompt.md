# Seedance Prompt: Slate's Reference Clip

One 10-second clip of Slate talking. It supplies the voice, mouth shapes, and gestures for the animated
character. It is study material and is not used in the finished animation. The design comes from the
[character sheet](../../../docs/img/mascot/character-sheet.md), and the method comes from Yaniv
Ben-Ami's guide,
[How Bounce and Bailey were made](https://github.com/yaniv256/book-mascot-avatars/blob/main/docs/HOW-THEY-WERE-MADE.md).

## Settings

Model: [Seedance 2.5 image-to-video on fal.ai](https://fal.ai/models/bytedance/seedance-2.5/us/image-to-video)

| Setting | Value | Why |
|---|---|---|
| Image | [`start-frame.png`](start-frame.png) | The video takes its shape from this picture. It has a plain background and room for the clapper stick and arms to move. |
| Resolution | 720p | Sharper mouth frames to trace. Bounce and Bailey used 480p, which costs less. |
| Duration | 10 | About 10 seconds of speech is recommended for voice cloning. |
| Audio | On | The soundtrack becomes the voice sample. |

**Cost on 2026-12-23:** about $4.73 at 720p, or $2.21 at 480p. Check the price before you run it.

## Prompt

```
Slate is a friendly cartoon film clapperboard with a face, the mascot of a textbook about animating talking characters. Slate is precise, upbeat, and patient, and treats every mistake as "take two." Slate is standing in an empty, plain studio, talking straight to a learner who is about to make a first animation, and is thinking: you are going to love this.

Slate says: "Hi, I'm Slate! When I clap, sound and picture move together. Follow my voice, watch my lips, and you'll see. Ready? Action!"

Slate waves one hand on "Hi." On the word "clap," the striped clapper stick on top snaps shut once, silently, and then opens again. On "together," Slate opens both arms wide. On "Action," Slate gives a thumbs up, then closes the mouth into a smile and holds still. Slate blinks naturally.

The mouth moves clearly and precisely with every word. The lips close fully on "m," "b," and "p." The upper teeth touch the lower lip on "f" and "v." The lips make a small round shape on "oo" and "w." When the mouth is open, it shows simple white upper teeth and an orange tongue. The mouth and eyes stay inside the cream panel and are never covered by the hands.

Slate's voice is bright, warm, and medium-pitched, and does not sound clearly male or female. It is friendly and energetic, with crisp consonants and a steady, medium pace. It is an original voice.

The clapper stick stays attached at the orange hinge on the left side of the picture. The board stays square, stiff, and facing the viewer. Both feet stay in the same place on the ground. The hands are empty the whole time.

The camera does not move, zoom, or cut. The background stays plain and empty from start to finish, and nothing else appears. No text, letters, or numbers anywhere, including on the board.

Flat vector cartoon with solid colors and clean, even outlines, exactly the drawing's style. No shading and no shadows. Slate speaks the whole time. Only Slate's voice is heard: no music, no sound effects, and no clapping sound.
```

## Why This Line Works

Each spoken line was checked against the CMU Pronouncing Dictionary. Every mouth shape appears in at
least three words, so there are several frames to choose from. The line has 28 syllables. Bounce's has
23 and Bailey's has 31, and both fit in 10 seconds.

| Mouth shape | Words to look for |
|---|---|
| **A** closed lips | I'm, clap, picture, move, my, lips |
| **B** teeth together | see, Slate, sound, voice, lips |
| **C** open | when, clap, together, ready, action |
| **D** wide open | hi, I, sound, follow, watch |
| **E** rounded open | picture, together, voice |
| **F** small and round | when, move, watch, you'll |
| **G** teeth on lower lip | move, follow, voice |
| **H** tongue up | Slate, clap, follow, lips, you'll |
| **X** at rest | the pauses, and the final smile |

## Check the Clip

Watch it once with sound, once without, and once frame by frame.

- **Words:** Slate says the exact line, with nothing added or missing.
- **Voice:** It suits Slate and is clean, with no music, echo, or clap sound.
- **Mouth:** The closed lips, the teeth on the lip, and the round shape are all easy to find.
- **Design:** The hinge stays on the left, and each hand keeps a thumb and three fingers.
- **Background:** It stays empty. In Bailey's clip, a pond appeared that the prompt never asked for.

If only one small thing is wrong, the clip may still be good enough, because it is only a reference. The
voice matters most, since every later line is cloned from it.

## After You Approve It

1. Save the clip as `~/Movies/slate-reference-clip/slate-seedance.mp4`. Video and audio files are not
   committed under `media/`.
2. Record the date, resolution, and cost here.
3. Extract the voice sample for Chatterbox Turbo.
4. Pull out the frames, and choose one for each mouth shape and gesture.
