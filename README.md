# Social Profile Hub Template

A modern, responsive profile-style landing page inspired by your reference screenshot (centered gradient panel + stacked rounded social buttons).

## What was improved
- Better usability: every social row is directly clickable and opens the configured URL.
- Quick sharing: each row now includes one-click share buttons for Facebook, Telegram, Twitter/X, LinkedIn.
- Copy support: copy icon per row + copy page link button.
- Professional hover design: each social platform has its own branded hover effect and glow.
- Responsive layout: optimized for desktop, tablet, and mobile.

## Files
- `index.html` — semantic markup, OG/Twitter meta tags, template structure
- `styles.css` — gradient UI, responsive layout, platform-specific hover states
- `script.js` — dynamic profile data, links rendering, sharing and copy behaviors
- `favicon.svg` — lightweight SVG favicon

## Customize Profile + Links
Edit these objects in `script.js`:

```js
const profileData = {
  title: "Your Brand Name",
  location: "City, Country",
  tagline: "Your tagline",
  logo: "https://..."
};

const socialLinks = [
  {
    platform: "facebook",
    name: "Facebook",
    url: "https://facebook.com/your-page",
    icon: "f",
    color: "#1877f2"
  }
];
```

## GitHub Pages Deployment
1. Push this repository to GitHub.
2. Open **Settings → Pages**.
3. Under **Build and deployment**:
   - **Source**: Deploy from a branch
   - **Branch**: `main` (or your branch), folder `/ (root)`
4. Save and wait for deployment.
5. Site URL format: `https://<username>.github.io/<repo-name>/`

## Important for social previews
In `index.html`, update:
- `og:url`
- `og:image`
- `twitter:image`
- page title + description tags
