# YouTube Title and Description Guide

Every promo gets one text file, ready to paste into YouTube Studio:
`~/Movies/{book}-promo-30s/youtube-description.txt`. The same text serves both uploads
(portrait Short and landscape video). Plain text only: YouTube does not render Markdown.

## Sources

Write from these, never from memory:

- `promo.json`: the spoken lines, headlines and chips. The description must match the video.
- The book's `mkdocs.yml` (`site_url`, `repo_url`), `docs/index.md`,
  `docs/course-description.md` and `docs/license.md`.
- Today's counts (rule 3 in `SKILL.md`), even for a promo made earlier.

## File layout

Keep the three `===` lines. The checks below use them, and they are not pasted.

```text
=== TITLE ===
Learn {Subject} - Free Interactive Intelligent Textbook

=== DESCRIPTION ===
{Hook: what you will learn to do.} {Book title} is a free, interactive online textbook for {audience}.

📖 Start reading for free: {site_url}

Meet {mascot}, your guide to {subject}. {Two or three things the video shows.} {The mascot's catchphrase or character line.}

WHAT'S INSIDE
• {N} chapters, from {first topic} to {last topic}
• {Labs, kits or projects, if the book has them}
• Interactive MicroSims you can run in your browser
• {N} quiz questions to check your understanding
• {A teacher's guide, if the book has one}

SEEN IN THIS VIDEO
{emoji} {Name on the chip}: {page URL}

TEACHERS AND MENTORS
{Teacher's guide: URL, if there is one}
Source on GitHub: {repo_url}
{One sentence on the license, as docs/license.md states it.}
The voice in this video is AI-generated (Kokoro). The music was synthesized for this video.
{Mascot art credit and license, if the book or character sheet states one.}

{One question that invites a comment.}

#{Subject} #{Topic} #{Field}

=== TAGS ===
{8 to 12 search phrases, separated by commas}
```

Drop any line the book cannot back up. Do not leave an empty heading or a placeholder.

## Rules

| Part | Rule |
|---|---|
| Title | 100 characters at most; aim for 70 or fewer, because longer titles are cut off in lists. Put the subject first. |
| First two lines | They show before "more", so they carry the hook, the word "free" and the book's address. |
| Description | 5,000 characters at most; 1,000-1,600 is plenty for a 30-second video. |
| Characters | No `<` or `>` anywhere: YouTube rejects them. |
| Links | Full `https://` addresses. They are not clickable in a Short's description, which is why the video's last screen shows the address. |
| Hashtags | Exactly three, no spaces, on the last line. |
| Tags | 500 characters at most in all. |
| Timestamps | None. YouTube chapters must each last 10 seconds or more. |
| Captions | Upload `{book}-promo-30s.srt` with both videos. |
| AI and audience | Answer YouTube's questions on altered or synthetic content and on "made for kids" honestly. |
| Prices | Only a price the book itself states, and only for the item it describes. |

**Numbers a viewer can check.** If a number in the video could be contradicted by a page in
the book, leave it out of the description and tell the user. Example: the Learning MicroPython
video says 18 project kits (the folders), but the book's kit table lists 13, so its description
says only "project kits".

## Check the file

```bash
F=~/Movies/{book}-promo-30s/youtube-description.txt
grep -nE '[<>]|[{}]' "$F"        # must print nothing
awk '/^=== /{s=$2; next} {n[s]+=length($0)+1} END{for (s in n) print s, n[s]}' "$F"
grep -oE 'https://[^ ),]+' "$F" | sort -u |
  xargs -P 8 -I@ curl -sL -m 20 -o /dev/null -w '%{http_code} %{url_effective}\n' @   # every line must start with 200
```
