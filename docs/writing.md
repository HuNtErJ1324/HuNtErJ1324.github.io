# Writing a blog post

How a post goes from a private draft to the blog, how to share a draft before it's published, and what posts can use: comments, math, and embeds.

Drafts live in `drafts/`, a git-ignored clone of the **private** repo
[`blog-drafts`](https://github.com/HuNtErJ1324/blog-drafts), so unpublished text never reaches this public repo.
On a new machine, set it up once with `git clone git@github.com:HuNtErJ1324/blog-drafts.git drafts`.
Under `npm run dev`, the browser editor at `http://localhost:4321/edit/` ([astro-drafts-editor](https://github.com/HuNtErJ1324/astro-drafts-editor)) edits them with the rendered post beside the source.

1. `npm run draft:new -- some-slug "Post Title"` (add `--mdx` for MDX). This creates `drafts/some-slug.md` with starter front matter. All supported fields:
   ```yaml
   ---
   title: "Post Title"
   description: "One-line summary shown on the blog index."
   date: 2026-10-09
   category: research       # optional
   tags: ["some-tag"]       # optional, must be kebab-case
   comments: false          # optional: only to hide the comments section
   image: /assets/blog/some-slug-card.png      # optional: link-preview card, 1200×630
   thread: https://x.com/<user>/status/<id>    # optional: adds a button to the post's X thread
   ---
   ```
2. `npm run dev` and open `http://localhost:4321/blog/some-slug/`. Drafts show a red **draft** chip and are left out of production builds.
3. `npm run drafts:sync` backs drafts up to the private repo (pull, commit, push).
4. When it's ready: **publish** in the editor, or `npm run draft:publish -- some-slug`. Either moves it to `src/content/blog/` and sets `date:` to today (`--keep-date`, or the dialog's checkbox, keeps it). Then commit and push this repo, and run `npm run drafts:sync`.

The post appears at `justin-chae.org/blog/some-slug/`; the blog index, tag pages, and sitemap update automatically.

## Sharing a draft before it's published

`npm run draft:share -- some-slug` gives a draft a private link, `justin-chae.org/drafts/<random-token>/`, for sending to a few readers. Then run `npm run drafts:sync` and redeploy the site: `gh workflow run deploy.yml`, **Actions → Deploy to GitHub Pages → Run workflow**, or any push to `main`. Do the same after each edit you want readers to see.

- The page looks like a post with a **draft** chip. It isn't on the blog index, tag pages, sitemap, or related posts, it's `noindex`, and it has no comments.
- The text never enters this public repo: the deploy pulls it from the private drafts repo. The tokens are masked in the public Actions logs.
- It's unlisted, not password-protected: anyone with the link can read it.
- The deploy builds from GitHub, so first commit and push anything the draft uses from this repo (`src/data/<slug>.json`, components, images). `draft:share` warns you about any of these that are missing.
- `npm run draft:share` lists shared drafts. `-- some-slug --rotate` issues a new link, and `-- some-slug --revoke` stops sharing. Both take effect on the next deploy. Publishing removes the token, and the draft link stops working.

**One-time setup** (so the deploy can read the private drafts repo):

1. `ssh-keygen -t ed25519 -C "site deploy: read blog-drafts" -f drafts_deploy_key` and press Enter twice at the passphrase prompts (Actions can't type a passphrase). Don't pass `-N ""`: PowerShell drops the empty argument and ssh-keygen fails with "Too many arguments".
2. In **blog-drafts → Settings → Deploy keys → Add deploy key**, paste `drafts_deploy_key.pub` and leave *Allow write access* unchecked.
3. In **this repo → Settings → Secrets and variables → Actions → New repository secret**, name it `DRAFTS_DEPLOY_KEY` and paste the contents of `drafts_deploy_key` (the private key). Then delete both local key files.

Without the secret, the site still builds; it just has no shared drafts.

## Sharing the PretrainGym leaderboard

The PretrainGym leaderboard and every run's trace have a private link too, `justin-chae.org/traces/shared/<random-token>/`, kept the same way as shared drafts: the data and the token live in the private drafts repo (`drafts/pretraingym-leaderboard/`), the pages are unlisted and `noindex`, and the token is masked in the Actions logs. Anyone with the link can read it.

To update it after a run lands, rebuild the leaderboard in the research repo, then export it and redeploy:

```sh
python -I drafts/pretraingym-leaderboard/export.py <research repo>/paper/pretrain_gym/trace_site/site
npm run drafts:sync
gh workflow run deploy.yml
```

The export prints the link. `--rotate` issues a new one (the old link stops working on the next deploy); deleting `drafts/pretraingym-leaderboard/leaderboard.json` stops sharing.

## Comments, math, and embeds

**Comments:** every published post gets a comment thread from [Comentario](https://comentario.app), running on the home server behind a Cloudflare Tunnel. Readers comment with just a name (or none), or make an account; Claude Haiku approves, rejects, or holds comments from readers who aren't signed in, and anything held waits for you, with a phone notification. Setup and upkeep: [`comments-server/README.md`](../comments-server/README.md).

**Math:** wrap LaTeX in `$$…$$` (used for both inline and display). MathJax typesets it when the site builds — for example `$$E = mc^2$$` inline, or a `$$…$$` block on its own line for centered display math. Write plain LaTeX: escapes such as `\;`, `\{`, and `\\` work as-is. A mistake in a formula stops the build with the page and the error; the editor's preview shows it in place. In a draft shared by link it doesn't stop the build: the page goes live with the error shown in place, so look at the page before you send the link.

**Embeds:** an `x.com/<user>/status/<id>` link on a line of its own becomes a click-to-load X post (links inside a sentence stay links).
