# References: Digital Audio Basics

1. [Sampling (signal processing)](https://en.wikipedia.org/wiki/Sampling_(signal_processing)) - Wikipedia - Explains how a continuous wave becomes a list of numbers and why sample rate limits the highest recoverable frequency. Underpins this chapter's choice of 24 kHz for speech.

2. [LUFS](https://en.wikipedia.org/wiki/LUFS) - Wikipedia - Describes loudness units relative to full scale and the broadcast standards behind them. Explains why matching clips by loudness works better than matching their peaks.

3. [Opus (audio format)](https://en.wikipedia.org/wiki/Opus_(audio_format)) - Wikipedia - Covers the open Opus codec, its speech and music modes, and its bit rate range. Shows why it suits small mascot clips delivered over classroom networks.

4. Principles of Digital Audio (6th Edition) - Ken C. Pohlmann - McGraw-Hill - A widely praised clear treatment of sampling, quantization, and perceptual coding, with diagrams that show how bit depth and lossy compression affect what listeners hear.

5. Mastering Audio: The Art and the Science (3rd Edition) - Bob Katz - Focal Press - Katz is credited with the K-System of metering and monitoring, and explains clearly why average loudness and peak level must be judged separately.

6. [Digital Show and Tell](https://xiph.org/video/vid2.shtml) - Xiph.Org Foundation - Monty Montgomery's video demonstrates sampling, quantization, bit depth, and dither on real equipment, correcting the common belief that digital waveforms are jagged staircases.

7. [Web audio codec guide](https://developer.mozilla.org/en-US/docs/Web/Media/Guides/Formats/Audio_codecs) - MDN Web Docs - Compares Opus, MP3, AAC, and other codecs, including quality and browser support. Helps you choose the delivery files and fallbacks for a textbook page.

8. [FFmpeg Filters Documentation](https://ffmpeg.org/ffmpeg-filters.html) - FFmpeg project - The official reference for audio filters such as loudnorm, atrim, highpass, and silenceremove. Consult it to adjust this chapter's conversion commands for your own recordings.

9. [Opus Recommended Settings](https://wiki.xiph.org/Opus_Recommended_Settings) - XiphWiki - Gives suggested bit rates for speech and music, including mono audiobooks and podcasts. A sensible starting range for your own blind listening test.

10. [The Scientist and Engineer's Guide to Digital Signal Processing: Audio Processing](https://www.dspguide.com/ch22.htm) - DSPguide.com - Steven W. Smith's free chapter relates human hearing to sound quality, data rate, and speech. Explains why speech needs far less data than music.
