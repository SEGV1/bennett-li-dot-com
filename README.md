# Bennett Li — Portfolio

A black-and-white "engineering blueprint" developer site built with
[Astro](https://astro.build). Static, fast, and free to host. Features:

- Terminal-style hero with blueprint annotations
- Cursor-following grayscale **mesh gradient** (HTML canvas) over a faint grid
- Dark mode (near-black + faint white lines) and light mode (light gray + white lines)
- Markdown blog (add a `.md` file, get a page)
- Resume link, social/project index, captioned portrait
- SEO: Open Graph tags, sitemap, favicon
- Responsive, keyboard-accessible, respects `prefers-reduced-motion`

---

## 1. Prerequisites (one time)

- [Node.js](https://nodejs.org) v18.20+ (v20+ recommended). Check: `node -v`
- A [GitHub](https://github.com) account
- A code editor (VS Code is fine)

## 2. Run it locally

```bash
npm install      # install dependencies (first time only)
npm run dev      # start dev server
```

Open the printed URL (usually http://localhost:4321). Edits hot-reload.

```bash
npm run build    # production build into dist/
npm run preview  # preview the production build locally
```

## 3. Make it yours

Everything below is plain text you can edit.

| What | Where |
|------|-------|
| Name, brand, nav links | `src/components/Nav.astro` |
| Hero text, sub-line, your link list | `src/pages/index.astro` |
| Footer text | `src/components/Footer.astro` |
| Your photo | replace `public/images/portrait.svg` with a real image, then update the `src`, `width`, `height`, and caption in `src/pages/index.astro` |
| Resume | replace `public/resume.pdf` with your own |
| Open Graph preview image | replace `public/og.png` (1200×630) |
| Favicon | `public/favicon.svg` |
| Blog posts | add/edit `.md` files in `src/content/blog/` |
| Site domain (required before deploy) | `site:` in `astro.config.mjs` |
| Theme colors / grid spacing / mesh feel | `src/styles/global.css` and `src/components/MeshGradient.astro` |

### Writing a blog post

Create `src/content/blog/my-post.md`:

```md
---
title: "My post title"
description: "One sentence shown in the list and meta tags."
pubDate: 2026-06-21
---

Write in Markdown here.
```

The filename becomes the URL: `my-post.md` → `/blog/my-post/`.
Set `draft: true` in the frontmatter to hide a post from the list.

### Tuning the mesh effect

In `src/components/MeshGradient.astro`, the `buildBlobs()` function controls the
look: `baseA` (overall intensity), each blob's `r` (size), `a` (brightness),
`amp`/`sx`/`sy` (drift), and `tone` (gray value, 0–255). The first blob with
`cursor: true` is the one that follows the pointer.

---

## 4. Deploy free, 24/7 (Cloudflare Pages)

Static site = no server. Cloudflare Pages serves it from a global CDN for $0
with unlimited bandwidth.

**A. Push to GitHub**

```bash
git init
git add .
git commit -m "initial site"
git branch -M main
git remote add origin https://github.com/SEGV1/YOUR_REPO.git
git push -u origin main
```

**B. Connect Cloudflare Pages**

1. Create a free account at https://dash.cloudflare.com
2. Go to **Workers & Pages → Create → Pages → Connect to Git**
3. Authorize GitHub and pick this repo
4. Build settings:
   - **Framework preset:** Astro
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
5. **Save and Deploy**

You get a live URL like `your-repo.pages.dev`, served 24/7. Every future
`git push` to `main` auto-deploys.

**C. (Optional) Custom domain — ~$10/year**

1. Buy a domain at **Cloudflare Registrar** (sold at wholesale cost, cheapest
   legit option). A `.com` is roughly $10/year.
2. In your Pages project → **Custom domains → Set up a domain** → enter it.
   SSL is provisioned automatically.
3. Set `site:` in `astro.config.mjs` to that domain and push (fixes canonical
   URLs, Open Graph, and the sitemap).

**Cost summary:** $0 on the free `*.pages.dev` subdomain, or ~$10/year total
with a custom domain. No other charges.

> Prefer GitHub Pages, Netlify, or Vercel? All work with this repo (build
> command `npm run build`, output `dist`). Cloudflare is recommended for its
> unlimited free bandwidth.

---

## Project structure

```
portfolio/
├── astro.config.mjs        # site URL + sitemap
├── src/
│   ├── content.config.ts   # blog collection schema
│   ├── styles/global.css   # design tokens, both themes, grid, type
│   ├── layouts/Base.astro  # <head>, meta/OG, theme init, page shell
│   ├── components/
│   │   ├── MeshGradient.astro  # cursor mesh canvas
│   │   ├── Nav.astro           # nav + theme toggle
│   │   └── Footer.astro
│   ├── pages/
│   │   ├── index.astro         # home
│   │   └── blog/
│   │       ├── index.astro     # post list
│   │       └── [...slug].astro # post page
│   └── content/blog/*.md       # your posts
└── public/                 # favicon, resume.pdf, og.png, images/
```

Built with Astro. No tracking, no backend, no build secrets.
