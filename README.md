# Banana Billz website

Ready-to-upload website for GitHub and Vercel. Includes the latest recreated banana logo, eight regenerated transparent character assets, interactive feature demos, the four-product ecosystem, the verified business contact details, and all eleven trusted partner logos supplied by the user.

This is a static HTML, CSS and JavaScript website. No installation, build step, environment variables, API keys or database are needed.

## Upload to GitHub

1. Create an empty repository on GitHub, for example `banana-billz-website`.
2. Choose **uploading an existing file** (or **Add file > Upload files**).
3. Upload the **contents of this folder**, including `index.html`, `styles.css`, `partners.css`, `app.js`, `assets/`, `vercel.json` and this README. `index.html` should appear at the top level of the repository.
4. Commit the uploaded files.

If you prefer Git, run these commands from this folder after creating your empty repository, substituting your actual repository URL:

```sh
git init -b main
git add .
git commit -m "Add Banana Billz website"
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPOSITORY.git
git push -u origin main
```

## Connect to Vercel

1. In Vercel, select **Add New > Project** and import your GitHub repository.
2. Use these settings:

| Setting | Value |
| --- | --- |
| Framework Preset | Other |
| Root Directory | Repository root (`./`) |
| Build Command | Empty; no build required |
| Output Directory | `.` |
| Install Command | Leave default; there are no dependencies |
| Environment Variables | None |

3. Select **Deploy**. The included `vercel.json` configures a static deployment from the repository root.
4. Future pushes to the connected branch can trigger updated deployments through Vercel's Git integration.

If you upload this entire folder as a subfolder within a larger repository, set Vercel's Root Directory to that subfolder instead. It is simplest to upload this folder's contents directly to a dedicated repository.

See Vercel's official [static-site build settings](https://vercel.com/docs/builds/configure-a-build#skip-build-step) and [project configuration](https://vercel.com/docs/project-configuration/vercel-json).

## Files

```text
index.html      Page content and navigation
styles.css      Layout, colours and responsive styling
partners.css    Responsive trusted-partner logo section
app.js          Interactive demos, tabs and character greetings
assets/         Optimized characters, logo, favicon and local font
vercel.json     Static deployment configuration
.gitignore      Local files to exclude from Git
```

Edit the three main website files directly. Update images in `assets/` and keep matching references in the HTML or JavaScript. The current contact links are `tel:+917386142525` and `mailto:info@paltribe.in`.

For a local preview with Python installed, open a terminal in this folder and run `python -m http.server 4173`, then visit `http://localhost:4173`.

The feature workspaces use illustrative data and browser-local interactions. They do not process payments or connect to restaurant accounts. Calls and email links open the visitor's chosen application.

The Manrope font is supplied under the SIL Open Font License, included at `assets/Manrope-OFL.txt`.

The trusted-partner logos are in `assets/partners/`. Keep this folder and `partners.css` when uploading the site to GitHub. The original supplied logos are preserved in appearance; only web export size and format were optimized.

Trusted partners are shown in a seamless single-line logo marquee inspired by the supplied reference, with The Coffee Cup first. The row pauses on hover or focus. Reduced-motion preferences show a manually scrollable row. All eleven supplied partner artworks retain their branding.
