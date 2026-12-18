---
name: Drafts editor
description: A browser editor for Astro drafts, with the rendered page beside the source.
repo: https://github.com/HuNtErJ1324/astro-drafts-editor
stack: [astro, codemirror, javascript]
image: /assets/tools/drafts-editor
imageAlt: "The drafts editor: Markdown source with vim keys on the left, the rendered blog post on the right."
date: 2026-10-23
---

An Astro integration that adds an editor at `/edit/` to the dev server, so nothing ships with the site. I write every post on this blog in it.

- Saves as you type and syncs scroll both ways
- Flags broken front matter and MDX errors inline
- Vim keys and an insert menu for your own components
- `npx -y github:HuNtErJ1324/astro-drafts-editor demo` starts a made-up blog with the editor open
