# a1digital.ca repository guidance

This repository is the Hugo source for the personal development blog at `https://a1digital.ca/`. The site uses its own templates in `layouts/`.

## Local development

Run commands from the repository root with Hugo and Node.js installed.

- `npm ci` installs the locked dependencies, including the Tailwind CLI that Hugo calls during CSS compilation.
- `hugo server` starts a local server with live reload. Search needs the Pagefind index produced by a full build.
- `npm run build` builds the site into `public/` and creates the search index in `public/pagefind/`. Use this to check build and template changes.

## Production deployment

Install `lftp` and the 1Password CLI (`op`) in addition to the local build tools.

Sign in to 1Password CLI with access to the **a1digital.ca sftp** item. `deploy.sh` reads the item's `password` field for the production SFTP login. For automation, `LFTP_PASSWORD` can be supplied by a secret manager. Keep credentials out of the repository and command history.

- `./deploy.sh --dry-run` builds the production site and Pagefind index, then previews the SFTP changes.
- `./deploy.sh` builds and mirrors the site to `/www` on `a1digital.ca` over SFTP. The mirror deletes remote files absent from the build.

The script requires the server's verified SSH host key in `known_hosts`. After deployment, check the changed pages on `https://a1digital.ca/`.

The repository also contains the older `enumerator-dev` Cloudflare configuration in `wrangler.jsonc`. Its build command, `npm run deploy`, runs `sequoia publish && npm run build && sequoia inject`, which requires AT Protocol credentials and prepares `public/` for Wrangler. Use `./deploy.sh` for the `a1digital.ca` production upload.

## Architecture

### CSS and themes

`layouts/partials/head.html` compiles `assets/css/main.css` with Hugo's `css.TailwindCSS`. Hugo writes `hugo_stats.json` and mounts it at `assets/notwatching/hugo_stats.json`, where Tailwind reads it via `@source`. Rebuild to refresh the stats if a utility class from a template is missing.

`main.css` contains the daisyUI themes `yellow-pages-light` and `yellow-pages-dark`, Chroma's CSS classes for syntax highlighting, and slide styles. The site's palettes follow `prefers-color-scheme`. Mermaid colors are selected separately in `static/js/mermaid.js`. Check both light and dark modes after palette changes.

### Content and feeds

- Posts live in `content/post/` and use `YYYY-MM-DD-slug.md` filenames. Match existing posts' YAML front matter (`title`, `slug`, `summary`, `date`, `tags`). The `slug` controls the public URL at `/:slug/`.
- Standalone pages live in `content/page/` and set their public URL in the `url` field. Tags render at `/t/:slug/`.
- The home page emits `feed.xml`, `feed.json`, `archive/index.json`, `photos/index.json`, `podcast.xml`, and `podcast.json`. For feed changes, check `[outputFormats]` in `hugo.toml` and the relevant templates in `layouts/`.

### Images

Put post images in `assets/images/`. The Markdown image hook at `layouts/_default/_markup/render-image.html` resolves page resources first and then global assets. It generates WebP `srcset` variants at 576, 864, and 1152 pixels where possible, with the largest width capped at the original size. Remote or unprocessable images use a plain `<img>`. A Markdown reference such as `/images/foo.png` can resolve to `assets/images/foo.png`. Imaging quality is configured in `hugo.toml`.

Files that should be served verbatim belong in `static/`, such as `static/images/about.pdf`.

### Templates and slides

`layouts/_default/baseof.html` contains the navbar, footer, and site grid. Mermaid uses a code block render hook and `static/js/mermaid.js`. `layouts/partials/head.html` loads Fathom analytics for production builds.

`layouts/shortcodes/slides.html` renders a daisyUI carousel within a post. Use `--- slide` and `--- notes` on their own lines inside the `slides` shortcode. The shortcode renders slide bodies and notes as Markdown with `RenderString`. Slide navigation uses anchors and wraps at either end. `main.css` resets the figure margins added by Tailwind Typography. The slide controls use a single `not-prose` region because nested prose stays excluded from Tailwind Typography's selectors.

### Search

`layouts/partials/navbar.html` and `static/js/search.js` implement search, which opens with ⌘K or Ctrl+K. The script loads `/pagefind/pagefind.js` on demand. Pagefind indexes `data-pagefind-body` elements, including the article in `layouts/_default/single.html`. Keep result markup and classes in the navbar's `<template>` elements so Hugo's build stats include them for Tailwind.
