# References: Generating Speech with AI

1. [Speech synthesis](https://en.wikipedia.org/wiki/Speech_synthesis) - Wikipedia - Surveys how text-to-speech works, from text normalization and phoneme assignment to waveform generation. Maps directly onto the four steps where this chapter says voices go wrong.

2. [Deep learning speech synthesis](https://en.wikipedia.org/wiki/Deep_learning_speech_synthesis) - Wikipedia - Introduces neural approaches such as WaveNet and neural vocoders. Gives background on why modern small models sound natural yet can still fail unpredictably.

3. [Text normalization](https://en.wikipedia.org/wiki/Text_normalization) - Wikipedia - Explains converting numbers, abbreviations, and symbols into a consistent written form. Shows why scripts should spell out anything a speech model might read wrongly.

4. Speech and Language Processing (2nd Edition) - Daniel Jurafsky and James H. Martin - Pearson - A widely praised textbook whose speech synthesis chapter walks through text normalization, phonetic analysis, prosody, and waveform generation as a clear pipeline.

5. Text-to-Speech Synthesis - Paul Taylor - Cambridge University Press - Taylor is known for framing synthesis through a common form model, separating recovery of the message in text from generating it as speech.

6. [Kokoro-82M](https://huggingface.co/hexgrad/Kokoro-82M) - Hugging Face - The official model card, with license, voice list, training notes, and usage code. Check it before generating clips, since voices and versions can change.

7. [Piper](https://github.com/OHF-Voice/piper1-gpl) - Open Home Foundation on GitHub - The repository for the fast local neural speech engine, with installation, voices, and licensing. A practical option for older hardware and quick placeholder audio.

8. [Speech Synthesis Markup Language (SSML) Version 1.1](https://www.w3.org/TR/speech-synthesis11/) - W3C - The standard defining markup for pauses, prosody, phonemes, and substitutions. Explains the elements that many hosted services support in their own subsets.

9. [The Python Tutorial](https://docs.python.org/3/tutorial/) - Python Software Foundation - The official introduction to Python's syntax, loops, functions, modules, and virtual environments. Enough background to read and change this chapter's short generation script.

10. [Text to Speech](https://elevenlabs.io/docs/overview/capabilities/text-to-speech) - ElevenLabs Documentation - Official documentation for a commercial voice service, covering models, voices, and emotional delivery. Useful for comparing hosted features with local models before paying.
