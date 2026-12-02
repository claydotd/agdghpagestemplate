# AGD GitHub Pages Template

Starter for Analogue Gone Digital client sites hosted on **GitHub Pages**, with **Decap CMS** (UI on [agdforms](https://agdforms.netlify.app)) for site settings, per-page content block collections (layout + three writing columns), and a blog posts collection. Contact forms are Netlify Forms embeds on agdforms.

Copy this folder, rename it, then follow the checklist below.

## New site checklist

Do these in order. Most rename work is driven by `siteSlug`.

### 1. Identity (`siteSlug`)

- [ ] Rename the folder / GitHub repo
- [ ] [`src/siteSlug.ts`](src/siteSlug.ts) → `siteSlug` (drives CMS path, form path, form name helpers)
- [ ] `package.json` → `"name"`
- [ ] `.github/workflows/deploy-pages.yml` → `VITE_BASE: /<repo-name>/` (use `/` for a custom domain)
- [ ] Default in `vite.config.ts` already reads `siteSlug`; override with `VITE_BASE` when needed
- [ ] `index.html` / `public/404.html` → `<title>`
- [ ] Decap `backend.repo` in [`public/admin/config.yml`](public/admin/config.yml) → `claydotd/<repo-name>`
- [ ] `public/admin/index.html` redirect URL → `https://agdforms.netlify.app/<slug>-cms/`
- [ ] Rename agdforms folders to match: `agdforms/<slug>/` (form) and `agdforms/<slug>-cms/` (Decap)
- [ ] Update Netlify form `name` inside `agdforms/<slug>/index.html` (+ hidden stub) to `<slug>-contact`
- [ ] Set form notification email on the **agdforms** Netlify site for that form name

### 2. Branding (hand-edit)

| What | Where |
| --- | --- |
| Fonts + colour palette + theme bands | [`src/index.css`](src/index.css) — **Brand tokens** block |
| Embedded form colours/fonts | [`public/embed/form.css`](public/embed/form.css) (keep in sync with brand tokens) |
| Favicon | `public/favicon.svg` |

Site name, brand label/tagline, footer, and form title are edited in Decap (**Site settings**), stored in [`src/content/settings.yml`](src/content/settings.yml).

### 3. Content (Decap)

Live CMS (OAuth must complete on agdforms):

**https://agdforms.netlify.app/agdghpagestemplate-cms/**

- [ ] Edit **Site settings** and **Page settings** (titles, nav, contact form toggles)
- [ ] In each page collection (Home / About / Contact / Blog page): add content blocks — each has a **Layout** and **Column 1–3**
- [ ] Add articles under **Blog posts**
- [ ] After changing collections, sync config to agdforms:

```bash
cp public/admin/config.yml ../agdforms/agdghpagestemplate-cms/config.yml
```

(`/admin` on the built site redirects to the agdforms CMS URL.)

#### Page layouts (per block)

| Layout | Columns used |
| --- | --- |
| `1` | Column 1 full width |
| `1/2 1/2` | Columns 1–2 equal halves |
| `1/3 2/3` | Column 1 narrow, column 2 wide |
| `2/3 1/3` | Column 1 wide, column 2 narrow |
| `1/3 1/3 1/3` | Columns 1–3 equal thirds |

Shorter layouts use writing slots from column 1 upward. Multiple blocks stack on the page in **Order**.

#### Add a page (developer)

Owners can add **blocks** inside a page collection, but not new site routes. To add a page:

1. Add a row in [`src/content/pages.yml`](src/content/pages.yml) (`slug`, `title`, `nav_order`, `show_in_nav`, `show_contact_form`).
2. Create folder `src/content/<slug>/` and an optional seed block markdown file.
3. Copy a folder-collection entry in [`public/admin/config.yml`](public/admin/config.yml) (same block fields as Home/About).
4. Sync config to agdforms (command above).
5. Route is `/<slug>` automatically (`home` stays `/`; `blog` uses the blog list route).

Do not use `blogs` as a page slug — that folder is reserved for blog posts.

### 4. GitHub Pages

- [ ] Push to GitHub; enable Pages → **GitHub Actions**
- [ ] Confirm the deploy workflow runs and the site loads under `/<repo-name>/`

### 5. Smoke test

- [ ] `npm install && npm run dev`
- [ ] Public pages + multiple blocks + column layouts + mobile nav
- [ ] `/blog` list and `/blog/<slug>` post
- [ ] Contact page shows the embedded form (dev serves agdforms via `/__forms/…`)
- [ ] After deploy: Decap login on agdforms, edit a block or post, confirm Pages rebuilds

## Local development

```bash
npm install
npm run dev
```

Requires the sibling [`agdforms`](../agdforms) repo for local form embeds (`vite` middleware → `/__forms/<slug>/`).

## Architecture

| Piece | Role |
| --- | --- |
| `src/content/settings.yml` | Brand + footer (Decap **Site settings**) |
| `src/content/pages.yml` | Page registry — title, nav, form toggle |
| `src/content/<slug>/*.md` | Content blocks for that page (Decap folder collection) |
| `src/content/blogs/*.md` | Blog posts (Decap **Blog posts**) |
| `src/siteSlug.ts` | Clone-time slug for CMS/form paths |
| `public/admin/config.yml` | Canonical Decap config (mirror to agdforms) |
| `agdforms/<slug>-cms/` | Hosted Decap UI (GitHub OAuth via Netlify) |
| `agdforms/<slug>/` | Netlify Forms host; iframe via `FormEmbed` |

Edits commit to **this** GitHub repo. The site build reads markdown/settings at compile time — no runtime CMS API.

## Owner flow: edit content

1. Open the agdforms CMS link above and sign in with GitHub.
2. Open a page collection (e.g. **Home**) → **New Home block** (or edit an existing one) → set order, layout, columns → save.
3. **Blog posts** → **New Blog post** for articles.
4. Decap commits to `main`; GitHub Actions deploys the updated site.
