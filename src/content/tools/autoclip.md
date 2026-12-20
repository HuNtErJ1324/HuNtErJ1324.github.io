---
name: AutoClip
description: A background game clipper that saves my multi-kills on its own.
repo: https://github.com/HuNtErJ1324/auto-clip
stack: [python, obs, ffmpeg, numpy, fastapi, sqlite, javascript, docker, tailscale]
image: /assets/tools/autoclip
imageAlt: "AutoClip's clip library with demo clips: the latest clip, an Ace, as a banner above clips grouped by day, with a tab per game."
date: 2026-12-19
---

It runs on my gaming PC in place of Medal: a private copy of OBS keeps a rolling buffer while any game is open, and AutoClip keeps only the big moments, three or more kills in one fight or round.

- **Per-game detectors.** Riot's and Valve's live APIs for League and CS2. Valorant, Overwatch and Fortnite have none, so it reads their kill feed and HUD from OBS screenshots.
- **Clip library.** After each game, new clips upload to my home server, where I watch, favorite and rename them from any of my devices.
- **Hotkey.** `F9` saves the last minute in any game, and teaches AutoClip a game it didn't recognise.
