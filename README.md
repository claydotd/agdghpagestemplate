# AGD GitHub Pages Template

Starter for Analogue Gone Digital client sites hosted on **GitHub Pages**, with **Decap CMS** (UI on [agdforms](https://agdforms.netlify.app)) for site settings, fixed pages (layout + three writing columns), and a blog collection. Contact forms are Netlify Forms embeds on agdforms.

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

- [ ] Edit **Site settings** and seed pages (Home / About / Contact / Blog)
- [ ] On each page: pick a **Layout**, fill **Column 1–3** writing slots (unused slots are ignored for shorter layouts)
- [ ] Enable **Show contact form** on any page that should embed the enquiry form
- [ ] Add blog posts under **Blog** (folder collection)
- [ ] After changing collections, sync config to agdforms:

```bash
cp public/admin/config.yml ../agdforms/agdghpagestemplate-cms/config.yml
```

(`/admin` on the built site redirects to the agdforms CMS URL.)

#### Page layouts

| Layout | Columns used |
| --- | --- |
| `1` | Column 1 full width |
| `1/2 1/2` | Columns 1–2 equal halves |
| `1/3 2/3` | Column 1 narrow, column 2 wide |
| `2/3 1/3` | Column 1 wide, column 2 narrow |
| `1/3 1/3 1/3` | Columns 1–3 equal thirds |

#### Add a page (developer)

Pages are a Decap **files** collection — owners cannot create new routes in the CMS.

1. Create `src/content/pages/<slug>.md` (copy an existing page’s frontmatter shape: `title`, `nav_order`, `show_in_nav`, `show_contact_form`, `layout`, `column_1`–`column_3`).
2. Add a matching `files:` entry under `pages` in [`public/admin/config.yml`](public/admin/config.yml).
3. Sync config to agdforms (command above).
4. Route is `/<slug>` automatically (`home` stays `/`).

### 4. GitHub Pages

- [ ] Push to GitHub; enable Pages → **GitHub Actions**
- [ ] Confirm the deploy workflow runs and the site loads under `/<repo-name>/`

### 5. Smoke test

- [ ] `npm install && npm run dev`
- [ ] Public pages + column layouts + mobile nav
- [ ] `/blog` list and `/blog/<slug>` post
- [ ] Contact page shows the embedded form (dev serves agdforms via `/__forms/…`)
- [ ] After deploy: Decap login on agdforms, edit a page or post, confirm Pages rebuilds

## Local development

```bash
npm install
npm run dev
```

Requires the sibling [`agdforms`](../agdforms) repo for local form embeds (`vite` middleware → `/__forms/<slug>/`).

## Architecture

| Piece | Role |
| --- | --- |
| `src/content/settings.yml` | Brand + footer (Decap **Settings**) |
| `src/content/pages/*.md` | Fixed pages (layout + 3 writing columns) |
| `src/content/blogs/*.md` | Blog posts (`create: true` folder collection) |
| `src/siteSlug.ts` | Clone-time slug for CMS/form paths |
| `public/admin/config.yml` | Canonical Decap config (mirror to agdforms) |
| `agdforms/<slug>-cms/` | Hosted Decap UI (GitHub OAuth via Netlify) |
| `agdforms/<slug>/` | Netlify Forms host; iframe via `FormEmbed` |

Edits commit to **this** GitHub repo. The site build reads markdown/settings at compile time — no runtime CMS API.

## Owner flow: edit a page or post

1. Open the agdforms CMS link above and sign in with GitHub.
2. **Pages** → open Home / About / Contact / Blog → set layout and column writing; save.
3. **Blog** → **New Blog post** for articles (title, date, excerpt, body).
4. Decap commits to `main`; GitHub Actions deploys the updated site.
