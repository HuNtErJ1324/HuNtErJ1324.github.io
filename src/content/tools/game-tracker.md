---
name: Game Tracker
description: A self-hosted game tracker with a coach built on prime-agent.
repo: https://github.com/HuNtErJ1324/game-tracker
stack: [python, prime-agent, sqlite, javascript]
image: /assets/tools/game-tracker
imageAlt: "Game Tracker's overview page with demo data: the last game played, a row of game covers, and a chart of the last 14 days of play."
date: 2026-10-23
---

It runs on my gaming PC and home server: it finds installed games across Steam, Riot, Epic and other launchers, records each session, and pulls stats where a game has them. VALORANT, CS2, League and Deadlock get the most detail, down to top-down replays of each match.

- **Coach.** A prime-agent with a long-term memory of me that queries the full match database.
- **Improvement loop.** Habit stats and a Claude review of every death, with one or two focus habits tracked match by match.
- **One command.** `uvx --from git+https://github.com/HuNtErJ1324/game-tracker gametracker` starts the server, tracker and coach on a Windows PC. Add `demo` to run it on made-up data on any computer, which is what the screenshot shows.
