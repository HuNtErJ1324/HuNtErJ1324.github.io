---
name: School Dashboard
description: A self-hosted school dashboard with a planner and tutor built on prime-agent.
repo: https://github.com/HuNtErJ1324/school-dash
stack: [python, fastapi, sqlite, react, typescript, excalidraw, katex, prime-agent, claude, docker, tailscale]
image: /assets/tools/school-dashboard
imageAlt: "The school dashboard's board with demo data: ideas due for review, today's plan of three tasks, a countdown to the next deadline, and what's due over the coming days."
date: 2026-10-27
---

It runs on my home server and puts everything due across Canvas, Gradescope and my course sites on one page, with duplicates merged.

- **Planner and tutor.** A prime-agent running Claude that reads each course's materials, plans my day, and tutors without doing graded work.
- **Shared canvas.** An Excalidraw whiteboard: I work a problem with a stylus and the tutor marks it up with hints.
- **Grades.** A running estimate from Gradescope and Canvas, weighted by each syllabus.
- **One command.** `docker compose up` in a clone starts the dashboard, planner and tutor on made-up courses, which is what the screenshot shows.
