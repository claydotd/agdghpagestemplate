# AGD GitHub Pages Template

Starter for Analogue Gone Digital client sites hosted on **GitHub Pages**, with **Decap CMS** (UI on [agdforms](https://agdforms.netlify.app)) for site settings and pages, and contact forms as Netlify Forms embeds on agdforms.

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

- [ ] Edit **Site settings** and seed pages (Home / About / Contact)
- [ ] **New Page** adds a markdown file under `src/content/pages/` — set **Show in navigation** and **Nav order**
- [ ] Enable **Show contact form** on any page that should embed the enquiry form
- [ ] After changing collections, sync config to agdforms:

```bash
cp public/admin/config.yml ../agdforms/agdghpagestemplate-cms/config.yml
```

(`/admin` on the built site redirects to the agdforms CMS URL.)

### 4. GitHub Pages

- [ ] Push to GitHub; enable Pages → **GitHub Actions**
- [ ] Confirm the deploy workflow runs and the site loads under `/<repo-name>/`

### 5. Smoke test

- [ ] `npm install && npm run dev`
- [ ] Public pages + mobile nav
- [ ] Contact page shows the embedded form (dev serves agdforms via `/__forms/…`)
- [ ] After deploy: Decap login on agdforms, edit a page, confirm Pages rebuilds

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
| `src/content/pages/*.md` | Pages folder collection (`create: true`) |
| `src/siteSlug.ts` | Clone-time slug for CMS/form paths |
| `public/admin/config.yml` | Canonical Decap config (mirror to agdforms) |
| `agdforms/<slug>-cms/` | Hosted Decap UI (GitHub OAuth via Netlify) |
| `agdforms/<slug>/` | Netlify Forms host; iframe via `FormEmbed` |

Edits commit to **this** GitHub repo. The site build reads markdown/settings at compile time — no runtime CMS API.

## Owner flow: add a page

1. Open the agdforms CMS link above and sign in with GitHub.
2. **Pages** → **New Page**.
3. Set title, nav order, show in nav, optional image / contact form.
4. Write the body; save (Decap commits to `main`).
5. GitHub Actions deploys the updated site.
