# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

The Hugo source for https://enumerator.dev/, a personal dev blog. There is no Hugo theme — all templates live in `layouts/`.

## Commands

- `npm install` — required once before building; the CSS pipeline shells out to `@tailwindcss/cli` in `node_modules`.
- `hugo server` — local dev server with live reload. Search shows "Search index not available" here because the Pagefind index only exists after a full build.
- `npm run build` — production build: `hugo` into `public/`, then Pagefind indexes it into `public/pagefind/`.

There are no tests or linters.

## Deployment

The site is built and deployed by Cloudflare (Workers Builds) from the GitHub repository — pushes to `main` trigger a build. `wrangler.jsonc` configures everything wrangler can own: `build.command` (`npm run deploy`) runs automatically as part of `wrangler deploy`, and `public/` is served as static assets with `not_found_handling: "404-page"` (so `404.html` is used). There is no Worker script — assets only.

`npm run deploy` wraps the build with atproto syndication via `sequoia-cli`: `sequoia publish && npm run build && sequoia inject`. Despite the name, it doesn't deploy anything itself — it produces `public/`; wrangler does the actual deploy. `sequoia` needs atproto credentials, provided as build environment variables in the Cloudflare dashboard.

Only two things live in the Cloudflare dashboard, because they can't go in wrangler.jsonc: the deploy command `npx wrangler deploy` (leave the dashboard build command empty — wrangler runs the build itself), and a `HUGO_VERSION` build environment variable (currently developed against 0.161.1). Pinning `HUGO_VERSION` matters: the build image's default Hugo predates features this site uses (`css.TailwindCSS`, `[pagination].pagerSize` need ≥ 0.128).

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

### Images

Post images live in `assets/images/` (not `static/`), so Hugo can process them. `layouts/_default/_markup/render-image.html` is a render hook that converts every markdown image to WebP and emits a `srcset` at 576/864/1152px, capped at the original width so nothing is upscaled. Posts still reference them as `/images/foo.png`; the hook strips the leading slash and resolves the global resource. Anything it can't resolve or process (remote URLs, missing files) falls back to a plain `<img>` with the original destination. Quality lives in `[imaging]` in `hugo.toml`.

New images go in `assets/images/` — a file added to `static/images/` is copied verbatim and skips the pipeline entirely. `static/images/about.pdf` stays in `static/` for that reason.

### Templates

`layouts/_default/baseof.html` is the shell (navbar/footer partials, max-w-xl main column). Mermaid diagrams are supported via a codeblock render hook (`layouts/_default/_markup/render-codeblock-mermaid.html`) and `static/js/mermaid.js` loaded on every page. Fathom analytics is injected in `head.html` only for production builds.

### Slide decks

`layouts/shortcodes/slides.html` renders a markdown slide deck inline in a post as a daisyUI carousel. Inside `{{< slides >}}…{{< /slides >}}`, `--- slide` on its own line starts a new slide and `--- notes` starts that slide's notes, which render as the carousel item's caption. Slide bodies go through `RenderString`, so they are full markdown (code fences and mermaid included). Navigation is pure anchors — no JavaScript — and wraps around at both ends; clicking a control lets the browser snap to the slide, which is accepted rather than scripted around.

Two things fight this feature and are handled in `main.css`: Tailwind Typography emits `.prose :where(figure)` margins *after* the utility layer at equal specificity, so `m-0` in the template cannot win (hence the `.slides figure` reset), and nesting `prose` inside `not-prose` does not work — every prose rule carries a `:not(:where([class~="not-prose"] *))` guard — so slide content inherits the article's `.prose` and only the button rows carry `not-prose`.

### Search (Pagefind)

The navbar has an expanding search field (`layouts/partials/navbar.html` + `static/js/search.js`, ⌘K/Ctrl+K shortcut) driven by Pagefind's JS API, lazy-loaded from `/pagefind/pagefind.js`. Only elements with `data-pagefind-body` (the `<article>` in `single.html`) are indexed. Result markup lives in `<template>` elements in the navbar partial — keep result classes there (not in JS strings) so Hugo build stats can see them for Tailwind.
