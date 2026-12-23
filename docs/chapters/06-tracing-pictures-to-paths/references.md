# References: Tracing Pictures into Vector Paths

1. [Image tracing](https://en.wikipedia.org/wiki/Image_tracing) - Wikipedia - Surveys converting raster images into vector graphics, including methods, software, and limitations. It frames the whole chapter and explains why a tracer finds shapes without understanding what they depict.

2. [Color quantization](https://en.wikipedia.org/wiki/Color_quantization) - Wikipedia - Explains reducing an image to a small palette using methods such as median cut and k-means clustering. This is the tracer's first job before it can find clean boundaries.

3. [Ramer–Douglas–Peucker algorithm](https://en.wikipedia.org/wiki/Ramer%E2%80%93Douglas%E2%80%93Peucker_algorithm) - Wikipedia - Describes the classic method for removing points from a line while staying within a distance tolerance. It details the path simplification procedure the chapter explains with its farthest-point rule.

4. Digital Image Processing (4th Edition) - Rafael C. Gonzalez and Richard E. Woods - Pearson - A widely praised, thorough treatment of edge detection, boundary following, color processing, and noise removal. It explains the pixel-level operations that sit behind a tracer's settings.

5. Curves and Surfaces for CAGD (5th Edition) - Gerald Farin - Morgan Kaufmann - A respected treatment of Bézier curves and splines, known for its geometric presentation built around the de Casteljau algorithm. It deepens the curve fitting that turns pixel staircases into paths.

6. [VTracer](https://github.com/visioncortex/vtracer) - Vision Cortex on GitHub - Source code and usage notes for an open-source color tracer with stacked and cutout modes and speckle filtering. It is the chapter's main command-line tool for tracing mascot art.

7. [Potrace](https://potrace.sourceforge.net/) - Peter Selinger - Official home of Potrace, which traces black-and-white bitmaps into smooth SVG and other vector formats. It suits the chapter's line-art cases, such as tracing a thresholded mouth drawing.

8. [Inkscape tutorial: Tracing bitmaps](https://inkscape.org/doc/tutorials/tracing/tutorial-tracing.html) - Inkscape - Official tutorial on the Trace Bitmap feature, covering brightness cutoff, edge detection, color quantization, and simplifying output. It lets beginners try the chapter's ideas in a free editor.

9. [SVGO](https://github.com/svg/svgo) - SVGO on GitHub - Documentation for a common SVG optimizer and its configurable plugins. It matters here because default settings can alter identifiers, so you must protect the part names your rig needs.

10. [fill-rule](https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Attribute/fill-rule) - MDN Web Docs - Explains the nonzero and evenodd rules that decide which regions of a path are filled. It shows how path winding direction determines whether an inner loop becomes a hole.
