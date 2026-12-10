# Docs Migration: mkdocs → Starlight (Astro)

## Goal
Migrate `docs/` off mkdocs onto Starlight, preserving URLs, images, and all
mkdocs-material constructs (admonitions, folding, tabs, mermaid). Out of scope:
changing the GitHub Pages deployment (still pushes build to `gh-pages`).

## Progress
- [x] Understand mkdocs → GitHub Pages rendering (Actions builds, pushes to gh-pages)
- [x] Backfill frontmatter titles/descriptions from top-of-file markdown (16 files)
- [x] Fix "Could not find requested image": co-locate assets with content,
      convert 7 absolute `/nexus-dm/assets/...` paths in dashboard.md to relative
- [x] Port mkdocs nav + site metadata into astro.config.mjs (was starter template)
- [x] Preserve uppercase URL: `CODE_OF_CONDUCT.md` → `slug: 'CODE_OF_CONDUCT'`
- [x] Convert all mkdocs-material constructs (see Decisions)
- [x] Build green: 16 pages (14 real docs + index + 404), no image errors

## Decisions
- Admonitions `!!!` → native `:::` callouts (note/info→note, success→tip, danger→danger).
  Titled blocks keep title as a bold first line (Starlight callouts have fixed labels).
- Folding `???` → native `<details>`/`<summary>`.
- Tabs `===` → custom `src/components/Tabs.astro` (user chose real tab UI over flattening).
  Takes `tabs=[{label, code, lang}]` — avoids markdown-in-JSX-children. Affected files
  (cli, library, plotting_tutorial) converted .md → .mdx to import the component.
- Mermaid → `astro-mermaid` npm integration (replaced custom Mermaid.astro, now deleted).
  Registered FIRST in astro.config.mjs integrations (before starlight). Uses plain
  ` ```mermaid ` fences (original mkdocs syntax). Client-side render, auto light/dark theme.
- `:octicons-` icon + `{ .class }` attr_list → stripped (rendered as literal text otherwise).
- Assets co-located at `src/content/docs/assets/` (Starlight resolves md image paths
  relative to the md file). User may prefer `src/assets/` + `../../` paths — open.

## Discoveries
- Starlight lowercases default slugs; explicit `slug:` in frontmatter restores casing.
- Component import from `src/content/docs/` is `../../components/...` (two levels up).
- Build needs Node >=22 (use `~/.nvm/versions/node/v24.24.0/bin`); system node is v18.
- `example.md` (Starlight template default) is absent — not real content, not in nav.
- Starlight callouts render as `starlight-aside`; admonition label = Note/Tip/Caution/Danger.

## Verification
- `npm run build` (Node 24): ✓ 16 pages, no image errors.
- All 26 image refs resolve relative to their md file.
- dist has all 14 real pages + `CODE_OF_CONDUCT` (uppercase) + index + 404.
- Rendered HTML: Tabs (9 tabs/page), callouts (correct Note/Tip/Danger), `<details>`
  (2 citations, 1 tutorial), 2 Mermaid containers with chart data.
- No leftover `!!!`/`???`/`===`/`:octicons`/`{ .class }`/`figure markdown`.

## Open / optional
- Set `site: 'https://nsdf-fabric.github.io/nexus-dm/'` to enable the sitemap (currently skipped).
- Update `.github/workflows/docs.yml` `paths` trigger if config filename changes.
- User to sign off on asset co-location vs `src/assets/`.
