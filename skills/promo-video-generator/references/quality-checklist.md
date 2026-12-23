# Quality Checklist

## Before rendering: contact sheets (`check.sh`)

Pick times that land inside every scene: the first second, mid-hook, each visual, mid-stats
(after the last counter's word), the character line, and the finale (28.3 s).

**Both formats**

- [ ] "Hi!", "I'm {name}!" and the catchphrase are separate lines, the last two with `"pause": 0.45`
- [ ] Every headline fits: one line in landscape, at most two in portrait, no orphan word
- [ ] Rubik is the font, not a serif fallback (fallback means Google Fonts failed to load)
- [ ] Each scene shows the visual its line names, at the moment the word is spoken
- [ ] Screenshots are readable and not mostly blank; crops cut off no part of the subject
- [ ] Chips do not cover the subject
- [ ] Counters show their final values at a time after the last counter's word
- [ ] The speech bubble shows the words being spoken, with the current word highlighted
- [ ] The bubble is gone in the finale (it hides 0.6 s after the last word)
- [ ] The pose matches the scene (welcome, tip, encouraging, thinking, celebration)
- [ ] The cover keeps its title band; the URL is correct

**Portrait only**

- [ ] Headline, card, mascot and bubble sit inside the yellow Shorts safe box
- [ ] Nothing important is below y 1025 (the Shorts title and description cover it)

## After rendering

- [ ] `build.sh` printed `quality : OK` for both formats
- [ ] `check_determinism.sh` passed, or the difference is explained (Bounce, a few pixels)
- [ ] `make_captions.py` wrote the `.srt`, and its lines match the script
- [ ] The contact sheet of each finished MP4 shows no blank scene or missing mascot
- [ ] The final mix is about -14 LUFS, with true peak at or below -1 dBFS
- [ ] `~/Movies/{book}-promo-30s/` holds exactly two MP4s and the `.srt`, with no `-silent` or `-preview`
- [ ] `youtube-description.txt` is in the same folder, matches the video, and passes the checks in
      `youtube-guide.md` (no `<` or `>`, no leftover `{...}`, every link returns 200)
- [ ] `add_publish_todo.py {book}` added both videos to "Ready to publish" in `TODO.md`
- [ ] `OK: no rendered media inside` the repo
- [ ] Spot-check frames from the MP4 (`ffmpeg -ss T -i FILE -frames:v 1 f.png`) at 1, 12 and 28 s
- [ ] Tell the user you cannot listen to the audio, and give them the `open` commands

## Common faults seen so far

| Fault | Cause |
|---|---|
| 5-8 s of silence at the end | script too short; fixed by auto-spread, or add words |
| Last line cut off by the finale | script too long; cut words or raise speed |
| "Hi, I'm..." runs together | the greeting, name or catchphrase share a line; split them and give each `"pause": 0.45` |
| A scene flashes for under a second | two anchors on adjacent words |
| A counter shows a number like 153 | the frame is mid-count; not a fault |
| Card overlaps Shorts buttons | layout drift; the portrait card scale must stay at 0.811 or below |
| An empty bubble lingers | the bubble end is tied to the last word; check `narration.js` exists and is fresh |
