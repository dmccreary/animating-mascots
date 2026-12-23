---
title: Slate mascot image test
description: Check the transparent backgrounds, borders, and admonition styles for Slate’s seven poses.
hide:
  - toc
---

# Slate mascot image test

Compare each pose on checkerboard and dark backgrounds. Look for stray pixels
or a pale outline around the artwork. The test checks for transparent corners
and exactly four pixels of padding on every side. It counts pixels with an
alpha value above 10 on a scale of 0 to 255 as artwork.

[See when to use each pose](../img/mascot/index.md)

<div id="mascot-test-summary" class="mascot-test-summary" role="status">Running pixel checks…</div>
<noscript>Enable JavaScript to run the pixel checks.</noscript>

<div class="mascot-test-grid" markdown="1">

<div class="mascot-test-card" markdown="1">

## Neutral

<div class="mascot-test-swatches" markdown="1">

![Slate’s neutral pose on a checkerboard](../img/mascot/neutral.png){ .off-glb .checker }
![Slate’s neutral pose on a dark background](../img/mascot/neutral.png){ .off-glb .dark }

</div>
<p class="mascot-test-result">Waiting for image…</p>
</div>

<div class="mascot-test-card" markdown="1">

## Welcome

<div class="mascot-test-swatches" markdown="1">

![Slate’s welcome pose on a checkerboard](../img/mascot/welcome.png){ .off-glb .checker }
![Slate’s welcome pose on a dark background](../img/mascot/welcome.png){ .off-glb .dark }

</div>
<p class="mascot-test-result">Waiting for image…</p>
</div>

<div class="mascot-test-card" markdown="1">

## Thinking

<div class="mascot-test-swatches" markdown="1">

![Slate’s thinking pose on a checkerboard](../img/mascot/thinking.png){ .off-glb .checker }
![Slate’s thinking pose on a dark background](../img/mascot/thinking.png){ .off-glb .dark }

</div>
<p class="mascot-test-result">Waiting for image…</p>
</div>

<div class="mascot-test-card" markdown="1">

## Tip

<div class="mascot-test-swatches" markdown="1">

![Slate’s tip pose on a checkerboard](../img/mascot/tip.png){ .off-glb .checker }
![Slate’s tip pose on a dark background](../img/mascot/tip.png){ .off-glb .dark }

</div>
<p class="mascot-test-result">Waiting for image…</p>
</div>

<div class="mascot-test-card" markdown="1">

## Warning

<div class="mascot-test-swatches" markdown="1">

![Slate’s warning pose on a checkerboard](../img/mascot/warning.png){ .off-glb .checker }
![Slate’s warning pose on a dark background](../img/mascot/warning.png){ .off-glb .dark }

</div>
<p class="mascot-test-result">Waiting for image…</p>
</div>

<div class="mascot-test-card" markdown="1">

## Encouraging

<div class="mascot-test-swatches" markdown="1">

![Slate’s encouraging pose on a checkerboard](../img/mascot/encouraging.png){ .off-glb .checker }
![Slate’s encouraging pose on a dark background](../img/mascot/encouraging.png){ .off-glb .dark }

</div>
<p class="mascot-test-result">Waiting for image…</p>
</div>

<div class="mascot-test-card" markdown="1">

## Celebration

<div class="mascot-test-swatches" markdown="1">

![Slate’s celebration pose on a checkerboard](../img/mascot/celebration.png){ .off-glb .checker }
![Slate’s celebration pose on a dark background](../img/mascot/celebration.png){ .off-glb .dark }

</div>
<p class="mascot-test-result">Waiting for image…</p>
</div>

</div>

## Admonition styles

Each pose has its own box. Check that Slate sits to the left of the text, that
the title is easy to read, and that nothing spills out of the box.

!!! mascot-neutral "Behind the Scenes"
    ![Slate standing with a small smile](../img/mascot/neutral.png){ class="mascot-admonition-img" }
    Film crews clap a board like me so the editor can match the picture to the sound. It is a loud job, but somebody has to start the scene.

!!! mascot-welcome "Sound and Picture, Together!"
    ![Slate waving hello](../img/mascot/welcome.png){ class="mascot-admonition-img" }
    Today one flat drawing learns to say hello. By the end of this chapter, so will yours.

!!! mascot-thinking "Why Does Late Feel Wrong?"
    ![Slate looking up and thinking](../img/mascot/thinking.png){ class="mascot-admonition-img" }
    Clap your hands and notice that you see it and hear it as one event. What would your brain decide if the sound came half a second later?

!!! mascot-tip "Put the Pivot at the Shoulder"
    ![Slate pointing up](../img/mascot/tip.png){ class="mascot-admonition-img" }
    Set the pivot where the arm meets the body before you animate a wave. Anywhere else, and I stop waving and start being a helicopter.

!!! mascot-warning "Close Those Lips!"
    ![Slate holding up both hands](../img/mascot/warning.png){ class="mascot-admonition-img" }
    A mouth left open on *M*, *B*, or *P* looks like bad dubbing. Use the closed-lips shape for all three, even if it lasts only a moment.

!!! mascot-encourage "Take Two!"
    ![Slate giving a thumbs up](../img/mascot/encouraging.png){ class="mascot-admonition-img" }
    Lip sync rarely looks right on the first try. Fix one word, play it again, and then move on to the next.

!!! mascot-celebration "That's a Wrap!"
    ![Slate jumping for joy](../img/mascot/celebration.png){ class="mascot-admonition-img" }
    You matched a mouth shape to every sound in a sentence. Your mascot can finally finish a thought, and now it may never stop talking.

<style>
.mascot-test-summary {
  margin: 1rem 0;
  padding: .75rem 1rem;
  border: 2px solid #546e7a;
  border-radius: .4rem;
  font-weight: 700;
}
.mascot-test-summary.pass { border-color: #2e7d32; background: #e8f5e9; color: #1b5e20; }
.mascot-test-summary.fail { border-color: #c62828; background: #ffebee; color: #b71c1c; }
.mascot-test-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 17rem), 1fr));
  gap: 1rem;
}
.mascot-test-card {
  margin: 0;
  padding: .8rem;
  border: 2px solid #90a4ae;
  border-radius: .5rem;
}
.mascot-test-card.pass { border-color: #43a047; }
.mascot-test-card.fail { border-color: #e53935; }
.mascot-test-card h2 { margin: 0 0 .6rem; }
.mascot-test-swatches p {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: .5rem;
}
.mascot-test-swatches img {
  flex: 0 0 auto;
  max-width: 100%;
  padding: 0;
  line-height: 0;
  border: 1px solid rgba(127, 127, 127, .5);
}
.mascot-test-swatches img.checker {
  background-color: #fff;
  background-image:
    linear-gradient(45deg, #cfd8dc 25%, transparent 25%),
    linear-gradient(-45deg, #cfd8dc 25%, transparent 25%),
    linear-gradient(45deg, transparent 75%, #cfd8dc 75%),
    linear-gradient(-45deg, transparent 75%, #cfd8dc 75%);
  background-position: 0 0, 0 8px, 8px -8px, -8px 0;
  background-size: 16px 16px;
}
.mascot-test-swatches img.dark { background: #17131f; }
.md-typeset .mascot-test-swatches img {
  display: block;
  width: auto;
  height: 7rem;
  max-width: 100%;
}
.mascot-test-result { margin: .7rem 0 0; font-size: .82rem; line-height: 1.45; }
.mascot-test-result strong { display: inline-block; margin-right: .25rem; }
</style>
<script>
(() => {
  const threshold = 10;
  const expectedBorder = 4;
  const cards = [...document.querySelectorAll('.mascot-test-card')];
  const summary = document.getElementById('mascot-test-summary');


  function inspect(card) {
    return new Promise((resolve) => {
      const image = new Image();
      image.onload = () => {
        const canvas = document.createElement('canvas');
        canvas.width = image.naturalWidth;
        canvas.height = image.naturalHeight;
        const context = canvas.getContext('2d', { willReadFrequently: true });
        context.drawImage(image, 0, 0);
        const pixels = context.getImageData(0, 0, canvas.width, canvas.height).data;
        let minX = canvas.width;
        let minY = canvas.height;
        let maxX = -1;
        let maxY = -1;
        let transparent = 0;

        for (let y = 0; y < canvas.height; y += 1) {
          for (let x = 0; x < canvas.width; x += 1) {
            const alpha = pixels[((y * canvas.width + x) * 4) + 3];
            if (alpha === 0) transparent += 1;
            if (alpha > threshold) {
              minX = Math.min(minX, x);
              minY = Math.min(minY, y);
              maxX = Math.max(maxX, x);
              maxY = Math.max(maxY, y);
            }
          }
        }

        const cornerOffsets = [
          3,
          ((canvas.width - 1) * 4) + 3,
          (((canvas.height - 1) * canvas.width) * 4) + 3,
          ((((canvas.height - 1) * canvas.width) + canvas.width - 1) * 4) + 3
        ];
        const cornersTransparent = cornerOffsets.every((offset) => pixels[offset] === 0);
        const margins = [minX, minY, canvas.width - 1 - maxX, canvas.height - 1 - maxY];
        const trimPass = maxX >= 0 && margins.every((margin) => margin === expectedBorder);
        const alphaPass = transparent > 0 && cornersTransparent;
        const pass = alphaPass && trimPass;
        const result = card.querySelector('.mascot-test-result');

        card.classList.add(pass ? 'pass' : 'fail');
        result.innerHTML = `<strong>${pass ? 'PASS' : 'FAIL'}</strong> ` +
          `${canvas.width}×${canvas.height}px · RGBA transparency: ${alphaPass ? 'pass' : 'fail'} · ` +
          `content margins L/T/R/B: ${margins.join('/')}px (${trimPass ? 'pass' : 'expected 4/4/4/4'})`;
        resolve(pass);
      };
      image.onerror = () => {
        card.classList.add('fail');
        card.querySelector('.mascot-test-result').innerHTML = '<strong>FAIL</strong> Image could not be loaded.';
        resolve(false);
      };
      image.src = card.querySelector('img').src;
    });
  }

  Promise.all(cards.map(inspect)).then((results) => {
    const passed = results.filter(Boolean).length;
    const allPass = passed === 7 && results.length === 7;
    summary.classList.add(allPass ? 'pass' : 'fail');
    summary.textContent = allPass
      ? `PASS — all ${passed} mascot PNGs have transparency and the expected 4 px trim border.`
      : `FAIL — ${passed} of 7 mascot PNGs passed. Review the failed cards below.`;
  });
})();
</script>
