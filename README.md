# Active Clipper landing page

A static marketing site for Active Clipper. It describes the app, links to the Microsoft Store listing, and hosts the privacy policy. It does not offer the direct installer.

## Files

- `index.html` — home page
- `privacy.html` — privacy policy for the Store listing and the site footer
- `assets/styles.css` — all page styles
- `assets/app.js` — Store link configuration and small page behavior
- `assets/icon.png` — app icon used in the page and favicon
- `assets/og-image.png` — 1200 × 630 social preview image
- `assets/microsoft-store-logo-300.png` — 300 × 300 logo for the Partner Center listing
- `robots.txt` — crawler permissions

## Set the Store link

Open `assets/app.js` and set:

```js
const STORE_URL = "https://apps.microsoft.com/detail/9NXXXXXXXXXX";
```

Every `data-store-link` element on both pages uses that value. Until it is set, the links open a Microsoft Store search for “Active Clipper” so the page is not broken.

For no-JavaScript visitors, you can also replace the four Store URLs in `index.html` and the two in `privacy.html` with the live product URL. They currently use the same search fallback.

## Preview

Use any static file server, for example:

```powershell
npx serve L_Page
```

Then open the printed local URL. Opening `index.html` directly also works, but a local server gives more accurate crawl and security behavior.

## Publish

Upload the contents of `L_Page` to any static host (GitHub Pages, Cloudflare Pages, Netlify, Vercel, or your own web server). There is no build step and no server-side code.

After publishing:

1. Add the deployed privacy policy URL to Partner Center. It will be something like `https://your-domain.example/privacy.html`.
2. Add the deployed home page as the Store listing’s website/support link if you want one.
3. Optionally add a `Sitemap:` line to `robots.txt` once the final domain is known.
4. Update the `og:image` and `twitter:image` values if the site is served from a subfolder rather than the domain root.

## Design and checks

The page is responsive, keyboard accessible, and self-contained. It uses local assets only, with no external fonts, analytics, or tracking scripts.

A Lighthouse audit against the local preview scored:

- Accessibility 100
- Best practices 100
- SEO 100

The design is light and editorial with a dark privacy section and product previews built in HTML/CSS, so the page stays sharp at any size without loading screenshots. Replace the preview with real app captures later if you want, but keep the dark shelf imagery and generous spacing.
