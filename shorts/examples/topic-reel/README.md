# Topic reel example

A complete reel built with "The reel formula" (`shorts/SHORTS.md`): a 75 s Instagram reel cut from a 13-minute Turkish
talk about why companies rewrite working code in Go and Rust. The creator approved it as the model for every later reel.

- **Double hook:** the giant title "Çalışan kodu neden değiştiriyorlar?" is on screen from frame 0, and the audio opens on
  the question from 0:32 of the long video ("Bu şirketler neden şimdi hep birlikte çalışan kodlarını değiştiriyor ve sen
  de aynısını yapmalı mısın?"). The six company logos land on the face card's lower edge as "bu şirketler" is said,
  then fly up into the progress strip.
- **One animation per sentence:** a logo strip with 1/6 … 6/6, migration chips, a speed race (1× → 10×), a TypeScript →
  Rust code scramble, a terminal (Node.js warning → single binary), Google's real chart wiped in, a terminal of Rust
  coreutils, a 535.000 counter with a calendar, a form demo for "typed language", two lanes showing where a bug is
  caught, logos absorbed into Go/Rust boxes, an agent ⇄ compiler loop.
- **Face card** in three windows (hook, "hiçbiri bozuk değildi / yapay zekâ tipli dilleri sever", the closing), panned
  to the face every frame from `track.json`.
- **Channel end card** (`kit.channelCard`).

## Files

| File | What |
|---|---|
| `spec.json` | the seven source pieces in hook-first order (`h` from 0:32, then `a1` from 0:00 …) and the face layer (full frame height of a 2560×1440 camera: `crop [380, 0, 1800, 1440]`, `scale 0.625`) |
| `index.html` | the scenes; everything is wrapped in `#cam` so `kit.shake` can kick the frame |
| `style.css` | the reel's layout (title 150–540, face card 560–1460, caption pill at 1500) |
| `scene.js` | word-locked timeline; `CHANNEL` at the top comes from the creator profile |

## What it needs that the repo does not ship

- `timeline.json`, `audio.wav`, `media/face/*.jpg`: `python3 $SKILL/shorts/tools/prep.py topic-reel --project .`
- `track.json`: `python3 $SKILL/shorts/tools/facecard.py <camera video> topic-reel/track.json --from 0 --to 90`
- `media/avatar.jpg`: the channel avatar from the profile (`channel_card`).
- `../shared/logo/*.svg` (`Z.LOGO_DIR`): microsoft, githubcopilot, openai, android, ubuntu, bun, typescript, go, rust,
  zig, c, cplusplus, claude. Logos are trademarks of their owners and are not redistributed here: take them from the
  machine (app bundles, VS Code's icon theme) or from simple-icons (CC0 icon data).
- `../shared/src/android-code.png`: the evidence screenshot (Google's Android Rust/C++ chart).
- Sound effects: `python3 $SKILL/shorts/tools/sfx_fetch.py shared/sfx` (Mixkit, downloaded per user).
