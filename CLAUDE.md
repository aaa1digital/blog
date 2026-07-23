# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

The Hugo source for https://enumerator.dev/, a personal dev blog. There is no Hugo theme — all templates live in `layouts/`.

## Commands

- `npm install` — required once before building; the CSS pipeline shells out to `@tailwindcss/cli` in `node_modules`.
- `hugo server` — local dev server with live reload.
- `hugo` — production build into `public/`.

There are no tests or linters.

## Architecture

### CSS pipeline (Tailwind v4 + daisyUI)

`assets/css/main.css` is processed at build time by `css.TailwindCSS` in `layouts/partials/head.html` (not by a separate npm script). Class detection works through Hugo build stats: `[build.buildStats]` in `hugo.toml` writes `hugo_stats.json`, which is mounted at `assets/notwatching/hugo_stats.json` and referenced by `@source` in `main.css`. If a Tailwind/daisyUI class used in a template doesn't take effect, the stale `hugo_stats.json` is the likely cause — rebuild to regenerate it.

Theming: two daisyUI themes defined in `main.css` (Catppuccin Latte light / Macchiato dark, switched by `prefers-color-scheme`), plus a full hand-written Chroma syntax-highlighting stylesheet driven by `--ctp-*` CSS variables. Syntax highlighting uses classes (`noClasses = false` in `hugo.toml`), so highlight colors are controlled entirely from `main.css`.

### Content

- Posts live in `content/post/` with `YYYY-MM-DD-slug.md` filenames, but the URL comes from the `slug` frontmatter field via the permalink pattern `/:slug/` (site root, no `/post/` prefix).
- Posts use YAML frontmatter: `title`, `slug`, `summary`, `date`, `tags`. Note the archetype (`archetypes/default.md`) is TOML and doesn't match this convention — follow the existing posts, not the archetype.
- Standalone pages (`about`, `subscribe`, `privacy`) live in `content/page/` and set their URL explicitly with `url:` frontmatter.
- Tags render at `/t/:slug/`.

### Output formats

The home page emits several custom feeds beyond HTML (configured in `hugo.toml`, templates in `layouts/`): RSS as `feed.xml`, JSON Feed as `feed.json`, plus `archive/index.json`, `photos/index.json`, `podcast.xml`, and `podcast.json`. When touching feed behavior, check both the `[outputFormats]` config and the matching `layouts/list.*` / `index.*` template.

### Templates

`layouts/_default/baseof.html` is the shell (navbar/footer partials, max-w-xl main column). Mermaid diagrams are supported via a codeblock render hook (`layouts/_default/_markup/render-codeblock-mermaid.html`) and `static/js/mermaid.js` loaded on every page. Fathom analytics is injected in `head.html` only for production builds.
