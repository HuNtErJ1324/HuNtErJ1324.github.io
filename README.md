# justin-chae.org

The source of my personal website, live at [justin-chae.org](https://justin-chae.org), where I showcase my work, achievements, and ideas. It's an [Astro](https://astro.build) static site that GitHub Actions deploys to GitHub Pages on every push to `main`.

- **Home**: about me, education, papers, projects, scholarships and other achievements, and service, with my CV and contact links.
- **Violin**: a collection of my orchestral and solo performances.
- **Blog**: Markdown/MDX posts with math, charts, agent traces, private drafts, and self-hosted comments that need no account.
- **Tools**: write-ups of the open source tools I made with AI, each with a screenshot and its repo.
- **Terminal look**: Rosé Pine colors, monospace type, and a vim-style statusline, in hand-written CSS and vanilla JS.
- **Vim keys**: `j`/`k` scroll, `h`/`l` change pages, `gg`/`G`, `:` commands, `/` search, and `?` for help.

## Quick start

Needs [Node 22.12+](https://nodejs.org) and [git](https://git-scm.com/downloads).

```bash
git clone https://github.com/HuNtErJ1324/HuNtErJ1324.github.io
cd HuNtErJ1324.github.io
npm install
npm run dev
```

The site opens at <http://localhost:4321> and reloads as you edit. To check the production build, run `npm run build`, then `npm run preview`.

## Learn more

- [Writing a blog post](docs/writing.md): drafts, front matter, publishing, sharing a draft by link, comments, math, and embeds.
- [Development](docs/development.md): the stack, hosting, and previewing locally.
- [Comments server](comments-server/README.md): the self-hosted Comentario backend and its moderator, setup and upkeep.

## License

[MIT](LICENSE)
