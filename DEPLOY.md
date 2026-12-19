# Deploying Avert Docs

## Build

```bash
npm run build
```

Output is in `dist/` — a fully static site.

## Deploy to Render

1. Push this repo to GitHub
2. Go to [render.com](https://render.com) → **New** → **Static Site**
3. Connect your GitHub repo
4. Settings:
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
5. Deploy

## Deploy to Vercel

```bash
npx vercel --prod
```

Or connect the GitHub repo in the Vercel dashboard. It auto-detects Astro.

## Deploy to Netlify

1. Connect repo in Netlify dashboard
2. **Build command:** `npm run build`
3. **Publish directory:** `dist`

## DNS Setup (docs.avert.click)

Add a CNAME record to your domain's DNS:

```
Type:  CNAME
Name:  docs
Value: <your-deploy-url>.onrender.com  (or .vercel.app / .netlify.app)
TTL:   300
```

Then configure the custom domain in your hosting provider's dashboard.

## Adding Images

Place images in `src/assets/` and reference them in MDX:

```mdx
import screenshot from '../../assets/screenshots/dashboard.png';

<img src={screenshot.src} alt="Dashboard view" />
```

**Naming convention:** `src/assets/screenshots/<section>-<description>.png`

Examples:
- `src/assets/screenshots/dashboard-overview.png`
- `src/assets/screenshots/terminal-swap-panel.png`
- `src/assets/screenshots/hives-management.png`

Search for `IMAGE_PLACEHOLDER` in the MDX files to find all spots that need screenshots:

```bash
grep -r "IMAGE_PLACEHOLDER" src/content/docs/
```

## Replacing the Logo

Replace `src/assets/logo-placeholder.svg` with your actual logo (SVG recommended, ~36x36px).
