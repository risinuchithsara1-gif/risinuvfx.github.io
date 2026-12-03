# RisinuVFX — portfolio website

A lightweight, static portfolio for Risinu Chithsara. Built with plain HTML, CSS, JavaScript and original vector artwork. No build step, package installation, backend or paid service needed.

## Publish on GitHub Pages

1. Extract the ZIP to a folder on your computer. Open `index.html` in Chrome or another modern browser to preview it.
2. Sign in to GitHub. Create a **public** repository named `YOUR-USERNAME.github.io` (e.g. `risinuvfx.github.io`) or open the existing portfolio repository.
3. If your actual Pages URL differs from `https://risinuvfx.github.io/`, replace that complete base URL (including the trailing slash) everywhere in `index.html`, `robots.txt`, `sitemap.xml`, and `404.html`. The example URL is inherited from your original site; ownership and availability have not been verified.
4. In the repository, choose **Add file → Upload files**. Upload the extracted files themselves, not the ZIP or an enclosing directory. Include `index.html`, `style.css`, `script.js`, `favicon.svg`, `social-preview.png`, `robots.txt`, `sitemap.xml`, `404.html`, and `.nojekyll` if your file manager shows it. `README.md` is optional. Commit the changes.
5. Open **Settings → Pages**. Under Build and deployment, choose **Deploy from a branch**, then **main** and **/(root)**. Save. Open the URL GitHub provides when deployment succeeds.
6. If updating an existing site, upload the new files together, replace the existing files, and refresh the deployed page. If the old design persists, hard-refresh with Ctrl+F5.

GitHub Pages documentation: https://docs.github.com/en/pages/quickstart

## Google search

- Title, description, canonical URL, Open Graph/Twitter metadata, a 1200 × 630 social image, robots.txt, sitemap and Person / ProfilePage / WebSite structured data are included.
- Once the site is live, go to https://search.google.com/search-console/ and add the actual site URL as a URL-prefix property. Verify ownership using Google's exact HTML file or meta tag.
- Submit `sitemap.xml` and request indexing for the homepage in URL Inspection. Link your website from your public social profiles if possible.
- Google indexing and ranking are not guaranteed, and this website does not guarantee a knowledge panel or verification badge.

## Portfolio maintenance

- Original uploaded archive provided five post links (four TikTok, one Instagram), creator details, tools and creator-reported statistics dated December 3, 2026. These were retained. Replace figures and date with current analytics when appropriate.
- The R monogram, abstract covers and motion study are custom site graphics, not the creator's supplied original logo or actual video stills. To use real stills, replace the inline SVG in each `.cover` with a locally stored, rights-cleared image, specifying width, height, `loading="lazy"` and descriptive `alt`. Update labels to verified release titles.
- Edit each card in `index.html`. The TikTok preview button uses the original post ID, title and URL as data attributes. Instagram opens the original post directly. Update both link and button attributes if you replace a TikTok post. Adjust the visible filter totals and initial result count if you add/remove cards.
- The official TikTok embed player loads only when the visitor clicks Preview; it is removed when the modal closes. TikTok may block, throttle or remove playback depending on account, region, device or post settings. The original-post link remains available. Reference: https://developers.tiktok.com/docs/en/embed-player
- Use your own logo if desired; replace the inline brand marks, hero graphic and favicon. No external fonts, image CDNs, analytics scripts or frontend frameworks are loaded by the default homepage.

## Performance and accessibility

- CSS transforms and opacity handle animation; offscreen reveal uses IntersectionObserver. The timeline runs for 4.5 seconds and pauses when outside the viewport. Reduced-motion preferences disable nonessential movement. No autoplaying videos or third-party requests on initial load.
- Local browser checks: layouts at widths 320, 390, 768, 1024, 1280, 1440, and 1920 px; filters, mobile navigation, dialog open/close, no JavaScript errors and no horizontal overflow. The browser sandbox blocked local URL navigation, so tests rendered the exact HTML with CSS and JS inlined. TikTok player interaction used a mock response; actual remote playback and deployed GitHub Pages behavior need a live check.
