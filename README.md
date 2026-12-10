# Cash-mac · Data Scientist

A minimalist, responsive portfolio with a sticky navigation bar, hover/click Projects dropdown, three standalone example case studies, an About page, and LinkedIn/GitHub contact links. Charcoal, warm white, and muted lime; system monospace typography; custom SVG data graphics.

## Preview

Open `index.html` directly in a browser. Everything works without an installation or build step.

With Go 1.22 or newer installed:

```sh
go run .
```

Visit <http://127.0.0.1:8080>. You can change the address with `go run . -addr 127.0.0.1:3000`. The Go server uses only the standard library and embeds the public files. Restart it after editing files to rebuild the embedded content.

## Personalize

- The display name is **Cash-mac**, taken from your supplied GitHub handle. Change it in the HTML files to use your preferred name.
- GitHub links already point to <https://github.com/Cash-mac>.
- Replace `https://www.linkedin.com/` in the HTML files with your LinkedIn profile URL before publishing.
- Edit the biography in `index.html` and `about.html`.
- The three project pages and graphics are clearly labeled **illustrative**. Replace their sample narratives, technology tags, and charts with your own work. No performance figures or work experience are presented as verified accomplishments.
- Change design tokens at the top of `assets/styles.css`.
- The navigation and footer are ordinary HTML, repeated in each page so the site stays usable without JavaScript or a build system. Update all copies when changing shared links.

## Publish on GitHub Pages

This folder is the complete static site. No repository has been created, linked, or published.

1. Upload the contents of this folder to the root of a repository, preserving the `assets/` and `projects/` folders and the `.nojekyll` file.
2. In that repository, open **Settings → Pages**.
3. Under **Build and deployment**, select **Deploy from a branch**, then choose your branch and **/ (root)** and save.
4. Open the URL GitHub provides after the deployment finishes.

All normal page and asset URLs are relative, so this works at either `username.github.io` or `username.github.io/repository-name/`. If this folder sits inside a larger repository, publish its contents as the Pages root (or copy the static files into the repository's `/docs` publishing folder). The `.nojekyll` file should be at the chosen publishing root.

GitHub Pages cannot run a Go server. `main.go` is exclusively for local preview; the deployment consists of HTML, CSS, SVG, and a small vanilla JavaScript file. htmx is unnecessary here because navigation uses complete static pages and the dropdown uses native HTML `<details>` with a little JavaScript for hover, Escape, and mobile behavior. There are no external fonts, CDNs, analytics, runtime dependencies, or network requests required to render the site.

`404.html` is deliberately self-contained, so its styling remains intact for unknown nested URLs on GitHub Pages. It includes a browser Back action and a link to your GitHub profile.

## Files

```text
index.html              Home, selected projects, and contact
about.html              Biography, approach, and toolkit
404.html                Self-contained missing-page screen
projects/
  demand-forecasting.html
  customer-segmentation.html
  sentiment-analysis.html
assets/
  styles.css
  site.js
  favicon.svg
  forecasting.svg
  segmentation.svg
  sentiment.svg
main.go                 Optional local preview server
go.mod                  Go module; no third-party dependencies
.nojekyll               Serve as plain static files on GitHub Pages
```
