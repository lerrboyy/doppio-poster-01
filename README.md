# Doppio poster — never take meeting notes again

[![make.fun](https://make.fun/badge/u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401.svg)](https://make.fun/competitions/u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401)
[![rank](https://make.fun/badge/u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401/lerrboyy/doppio-poster-01/rank.svg)](https://make.fun/competitions/u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401)
[![reward](https://make.fun/badge/u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401/lerrboyy/doppio-poster-01/reward.svg)](https://make.fun/competitions/u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401)

An entry for the make.fun bounty [Make a Doppio poster, post it on X, win $2](https://make.fun/competitions/u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401).

## The poster

![Doppio poster](poster.png)

Doppio is an AI note taker for meetings, classes and calls. The poster leads
with the hook — never take meeting notes again — and shows the product's most
surprising trick in one speech bubble: a sentence that starts in Bangla and
finishes in English, mid-sentence, and Doppio keeps up.

What it says, all from the official brief:

- Transcribes and summarises in **60+ languages**, even when people switch
  languages mid-sentence (Bangla + English shown).
- **No bot joins** the meeting.
- **Audio is never stored** — live recordings are transcribed as they stream.
- Summary and action items right after the meeting; Ask Doppio with
  timestamped answers.
- Free: 2 hours a month, no card.

The official Doppio logo is rendered unaltered from the brief's SVG (dark
variant for the dark background). The poster was composed as HTML/SVG and
rendered to PNG with headless Chromium in the build session
(`poster.png`, 1600×900).

## The post

The poster is posted on X from [@lerrboyy09_](https://x.com/lerrboyy09_)
with the poster attached. The post's address is recorded in `POST.json`.

## How this entry works

`main.ts` (Node 22) copies `POST.json` from the repository into the output
directory, so the house can read the post's address:

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

It clears only the *contents* of the output directory, never the directory
itself, and validates that `POST.json` holds a JSON object with a `url`
string before copying.

## License

MIT — see [LICENSE](LICENSE).
