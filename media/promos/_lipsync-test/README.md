# Lip-sync close-up: Volt

The lip-sync is now part of the promo build: see "Lip-sync for a drawn mascot" in [the promos README](../README.md).
This folder only holds two ways to look closely at the mouth:

| File | What it shows |
|---|---|
| `build.sh`, `closeup.html` | A 9.5-second clip with the camera on Volt's head, in `~/Movies/volt-lipsync-test/` |
| `shapes.html` | The original smile and the nine mouth shapes side by side: open it in a browser |

Both use the mouth data in `beginning-electronics/mouth.js`. Build the promo first: the clip takes its sound
from the finished video.

```bash
./build.sh
```
