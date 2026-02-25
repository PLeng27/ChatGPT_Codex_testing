# PulseWire Media Landing Page Template

A modern, clean, responsive media/news landing page template built with pure HTML, CSS, and JavaScript.

## Files
- `index.html` – page structure, SEO tags, OG/Twitter metadata
- `styles.css` – responsive modern UI styling
- `script.js` – media data source, rendering, filtering, sharing, copy-link logic
- `favicon.svg` – lightweight favicon

## GitHub Pages Deployment
1. Push these files to a GitHub repository.
2. In GitHub, go to **Settings → Pages**.
3. Under **Build and deployment**, set:
   - **Source**: Deploy from a branch
   - **Branch**: `main` (or your active branch), folder `/ (root)`
4. Save and wait for deployment.
5. Your site URL will look like:
   - `https://<your-username>.github.io/<repo-name>/`

## Customize Content
Edit the `mediaItems` array in `script.js` to add/update cards:

```js
{
  title: "...",
  description: "...",
  image: "https://...",
  url: "https://...",
  category: "..."
}
```

Also update in `index.html`:
- `og:url`
- `og:image`
- `twitter:image`
- page title/description metadata
