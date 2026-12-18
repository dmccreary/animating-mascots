# Visuals Guide: Choosing Screenshots, Photos and Poses

The card that shows each scene is 740 x 510 (about 1.45:1). Landscape draws it at 1.5x;
portrait at 0.811 x 1.5. A screenshot is fitted inside it, over a blurred copy of itself, with a
slow push-in.

## Where to look

1. `docs/sims/{id}/{id}.png` (or `.jpg`): each MicroSim's own screenshot, often 800 px wide
2. kit and lab photos: `docs/kits/*/`, `docs/img/*.jpg` (hardware books)
3. the cover, `docs/img/cover.png`: always the finale
4. for a site with no sims of its own, committed screenshots in another recipe, for example
   `ws:microsims/media/promo-30s/img/search-*.jpg`

Open every candidate with the Read tool before choosing it.

## Choose

- **Colorful, recognizable, and the subject fills the frame:** an illustrated landscape, a
  glowing scope trace, a cell diagram, a lit LED matrix, a robot photo.
- **Photos beat plain UIs.** For hardware books, real kit photos (`"fit": "fill"`) look far
  better than p5 control panels.
- The hook visual is the best one you have.

## Reject

- blank or nearly blank captures (a white canvas, an empty chart, "No MicroSim Selected")
- LEDs in the off state, empty breadboards, bare waveforms
- mostly controls, sliders or text
- tiny line art on white (a bulb outline, a sparse diagram)

## Crop

When only part of a capture is good (a text card below the picture, blank space to the
right), crop it. Give the source size and the rectangle in source pixels:

```json
{"img": "ws:beginning-electronics/docs/sims/resistor-family-infographic/resistor-family-infographic.png",
 "size": [800, 900], "crop": [0, 0, 800, 450]}
```

Get sizes with `sips -g pixelWidth -g pixelHeight FILE`. Aim for crops near 1.45:1. Very wide
strips (such as 800 x 200) still work, as a band across the card.

Tall images (a DNA helix at 800 x 1200) work best as a `grid` tile with `"pos": "50% 45%"`, or
cropped to a landscape band.

## Poses

Use the transparent PNG poses: `welcome` (hook), `tip`, `thinking`, `encouraging` (stats),
`celebration` (finale). Some books keep older, non-transparent `sparky-*.png` or `beer.png`
files beside them: never use those. Poses render at about 340 px (landscape, 1.5x = 510 px)
and 250 px (portrait). Poses smaller than about 500 px tall (Kit the Otter's are 400 px) will
look slightly soft.

## Covers

Covers are drawn at 660 x 346 (1.9:1) with `object-fit: cover`. A 3:2 cover loses its top and
bottom; set `"pos": "50% 45%"` to keep the title band. A cover under about 1000 px wide (Intro
to Physics, 529 px) will look soft. Mention it to the user.
