---
name: Research Assist
description: A self-hosted research hub with a daily reading brief, alphaXiv and Zotero sync, and an MCP server for coding agents.
repo: https://github.com/HuNtErJ1324/research-assistant
stack: [python, fastapi, sqlite, react, typescript, claude, mcp, docker]
image: /assets/tools/research-assistant
imageAlt: "Research Assist's Today page with its sample library: a daily brief that picks Flow Matching for Generative Modeling to finish, with the reasons and takeaways, above two quick reads."
date: 2026-12-18
---

It keeps every paper I've saved, what I highlighted and wrote about each one, and my drafts in one searchable place, and each morning it tells me what to read next.

- **Daily brief.** A Claude agent reads my interests, active projects and recent GitHub work, searches alphaXiv, and picks one paper to read closely plus a few quick reads, each with a reason.
- **One library.** Two-way alphaXiv sync, Zotero, full texts split into pages, and search that matches meaning as well as keywords.
- **For agents.** An MCP server lets Claude Code and other coding agents search the library, read papers page by page and pull a project's BibTeX.
- **One command.** `docker compose up` in a clone starts it on a sample library of real arXiv papers, which is what the screenshot shows.
