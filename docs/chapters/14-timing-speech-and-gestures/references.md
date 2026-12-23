# References: Timing Speech and Gestures

1. [Speech segmentation](https://en.wikipedia.org/wiki/Speech_segmentation) - Wikipedia - Explains how spoken language is divided into words, syllables, and phonemes, and defines forced alignment. It introduces the problem behind every timestamp this chapter asks you to produce.

2. [Gesture](https://en.wikipedia.org/wiki/Gesture) - Wikipedia - Surveys types of gesture, including beat movements, and their relationship to speech. It helps you choose which mascot motions belong on stressed words and which carry meaning of their own.

3. [Hidden Markov model](https://en.wikipedia.org/wiki/Hidden_Markov_model) - Wikipedia - Introduces the statistical model long used in acoustic models and aligners, including PocketSphinx. It is optional background on how software matches known sounds to stretches of audio.

4. Speech and Language Processing (2nd Edition) - Daniel Jurafsky and James H. Martin - Pearson - The widely praised, clear textbook on speech technology, explaining acoustic models, pronunciation dictionaries, and forced alignment with worked diagrams of how each sound is matched to time.

5. Hand and Mind: What Gestures Reveal about Thought - David McNeill - University of Chicago Press - Introduces McNeill's influential classification of iconic, metaphoric, deictic, and beat gestures and analyzes how the gesture stroke synchronizes with speech, grounding this chapter's gesture lead time.

6. [Montreal Forced Aligner: Getting started](https://montreal-forced-aligner.readthedocs.io/en/latest/getting_started.html) - Montreal Forced Aligner documentation - Shows how to install this command-line aligner and try it on a demonstration corpus. It is the starting point for aligning large batches of mascot clips.

7. [PocketSphinx](https://github.com/cmusphinx/pocketsphinx) - CMU Sphinx on GitHub - Source and usage instructions for the small speech recognizer whose align command matches a known script to audio, giving the word and phoneme times this chapter converts.

8. [WhisperX](https://github.com/m-bain/whisperX) - Max Bain on GitHub - Describes a speech recognition pipeline that returns word-level timestamps. It is useful when a recording has no script, or for checking finished clips against the intended text.

9. [TextGrid file formats](https://www.fon.hum.uva.nl/praat/manual/TextGrid_file_formats.html) - Praat Manual, University of Amsterdam - Specifies the tiered interval format used in phonetics and written by Montreal Forced Aligner. It helps you read aligner output before converting it into your clip format.

10. [Training an acoustic model for CMUSphinx](https://cmusphinx.github.io/wiki/tutorialam/) - CMUSphinx - Explains what an acoustic model contains and when to adapt or train one. It clarifies why alignment accuracy depends on how well the model matches your voice and language.
