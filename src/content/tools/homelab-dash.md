---
name: Homelab Dashboard
description: A private status page for a home server, open only to my own devices on Tailscale.
repo: https://github.com/HuNtErJ1324/homelab-dash
stack: [python, javascript, sqlite, systemd, docker, tailscale]
image: /assets/tools/homelab-dash
imageAlt: "The homelab dashboard's board with demo data: one service down and one degraded, a failed unit and a nearly full disk under Needs attention, and live tiles for CPU, memory, disk, UPS, tunnel, tailnet, players and containers."
date: 2026-12-19
---

It runs on my home server and puts everything on it on one page: every container, systemd unit and health check, the machine's vitals, and the game servers my friends play on.

- **One verdict.** What's down and why, what changed, and a week of uptime for each service.
- **Private.** It only listens on the server itself; Tailscale publishes it to my tailnet, and only my login gets in.
- **Game servers.** Players online and recent events for Minecraft, TeamSpeak and Halo 3.
