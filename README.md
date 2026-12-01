# wshlst

Living wishlist. Astro, static output, no DB. Content collections are the data store.

## Dev

```sh
direnv allow     # nix flake shell: node 24, pnpm, biome
pnpm install
pnpm dev         # http://localhost:4321
pnpm check       # astro check + biome
pnpm fmt         # biome format + fix
pnpm build       # -> dist/
```

## Add an item

Drop a markdown file in `src/content/items/<owner>/`:

```md
---

title: Thing I want
url: https://example.com/thing # optional
price: 49 # optional
priority: high # high | medium | low (default medium)
status: wanted # wanted | purchased | archived
image: https://... # optional
tags: [tools]
added: 2026-11-30
---

Optional notes (size, color, etc).
```

Commit + push; host rebuilds.

## Tenancy

- `src/content/owners/<owner>.yaml` = tenant
- `src/content/items/<owner>/*.md` = their items
- Routes: `/<owner>/`. With one owner, `/` renders that list directly; with more, `/` is a directory.
- Build fails if an items folder has no owner file.

Data access lives in `src/lib/wishlist.ts`. Swapping to a DB / live collection later only touches that file.

## Deploy

Cloudflare Pages (legacy Pages flow, not Workers) -> https://wishlist.graysn.com. Push to `main` deploys; other branches get preview URLs.

Dashboard settings (no wrangler / config file in repo):

- Build command: `pnpm build`
- Output directory: `dist`
- Env: `NODE_VERSION=24`

Not indexed: `<meta name="robots">` on every page + `X-Robots-Tag` header (`public/_headers`). No robots.txt disallow on purpose: crawlers must fetch pages to see noindex.
