# Deploy — `lamiyar.github.io`

The portfolio is built with Vite and deploys to GitHub Pages as a *user page* (served at `https://lamiyar.github.io/`).

---

## One-time setup (only do this once)

### 1. Upgrade Node (required)

Your current Node (20.9.0) is too old for Vite 7's dev server. The production build works, but you'll want hot reload during edits.

```bash
# Easiest: Homebrew
brew install node

# Or, nvm:
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.7/install.sh | bash
nvm install 22
nvm use 22
nvm alias default 22
```

Verify: `node -v` should report `v22.x.x` or `v20.19+`.

### 2. Make sure the GitHub repo is named correctly

For user pages (`https://<username>.github.io/`), the repo must be named `LamiyaR.github.io` (case-insensitive). If you don't have it yet:

1. Go to [https://github.com/new](https://github.com/new)
2. Repository name: `LamiyaR.github.io`
3. Public.
4. Don't add a README — we'll push our own.
5. Create.

### 3. Initialize git in this folder (if not already)

From inside `LamiyaR.github.io-main/`:

```bash
git init
git branch -M main
git remote add origin https://github.com/LamiyaR/LamiyaR.github.io.git
git add .
git commit -m "v2 portfolio: Mumbai → Sacramento, editorial + recruiter mode"
git push -u origin main
```

### 4. Configure GitHub Pages to serve from `gh-pages` branch

The deploy script (`npm run deploy`) pushes the built `dist/` folder to a separate `gh-pages` branch. We need GitHub Pages to read from it:

1. Open your repo on GitHub.
2. Settings → Pages.
3. **Build and deployment** → **Source**: `Deploy from a branch`
4. **Branch**: `gh-pages` / `/ (root)`
5. Save.

You only do this once. After that, every `npm run deploy` overwrites `gh-pages` automatically.

---

## Every-time deploy

```bash
npm run deploy
```

That's it. The script runs `vite build` (Phase 1: `predeploy`) then `gh-pages -d dist -b gh-pages` (Phase 2: pushes to the `gh-pages` branch).

GitHub Pages picks it up within ~30 seconds. Visit `https://lamiyar.github.io/` to confirm.

---

## Local dev

```bash
npm install     # one-time
npm run dev     # → http://localhost:5173 (needs Node 20.19+)
```

If you can't upgrade Node right now:

```bash
npm run build && npm run preview   # → http://localhost:4173
```

`preview` works on Node 20.9, but no hot reload — you'll re-run after edits.

---

## Updating content

Most copy lives in `src/data/`:

- `projects.js` — projects (featured, all)
- `experience.js` — internships, leadership, timeline events
- `education.js` — schools + coursework, course-to-project mapping
- `skills.js` — skill matrix, "currently learning" / "building now" strips
- `achievements.js` — publications, certifications, recognitions
- `community.js` — volunteering / off-the-clock
- `quotes.js` — quote ticker

Edit, save, refresh.

---

## Updating images

Drop into `public/images/`:

- **Hero portrait** — overwrite `public/images/IMG_7339.JPG` (any 4:3-ish ratio, ≥600px wide)
- **MedConnect screenshot** — save as `public/images/medconnect.png`
- **XSLT diagram** — save as `public/images/xslt.png`
- **Salary prediction screenshot** — save as `public/images/salary.png`
- **OG card** — replace `public/images/og-card.svg` (or generate a PNG version and update `index.html` meta tags)

The projects `image` paths are wired up in `src/data/projects.js` — change there if you rename a file.

---

## Custom domain (optional, future)

If you ever want `lamiyarampurawala.com`:

1. Buy the domain (Cloudflare Registrar or Namecheap, ~$10/yr).
2. Add a `public/CNAME` file containing just the domain: `lamiyarampurawala.com`.
3. Add DNS records pointing to GitHub Pages (A records to `185.199.108.153 / 109 / 110 / 111`).
4. In Settings → Pages → Custom domain, set the domain.
5. Wait for HTTPS to provision.
6. Update `homepage` in `package.json` to `https://lamiyarampurawala.com`.
7. Update canonical URLs in `index.html`.

---

## Troubleshooting

| Symptom | Cause | Fix |
|---|---|---|
| `Cannot find module @rollup/rollup-darwin-arm64` on build | npm optional-deps bug + macOS code-signing | `rm -rf node_modules package-lock.json && npm install` |
| `crypto.hash is not a function` on `npm run dev` | Node < 20.12 | Upgrade Node to 20.19+ or 22+ |
| Deploy succeeds but site shows old version | GitHub Pages cache | Wait 1–2 min, or hard-refresh (Cmd+Shift+R) |
| GitHub dashboard says "rate limited" | Unauthenticated API limit (60 req/hr/IP) | Wait an hour; cached snapshot serves in the meantime |
| 404 on direct hits to `/#projects` etc. | Anchor links — should work | If broken: confirm hash routing in browser |
