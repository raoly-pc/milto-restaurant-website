# Milto Restaurant website

A no-build static website for Milto Restaurant in Büyükada. Its photo-led layout takes inspiration from the hierarchy of Defne Restaurant's website without reusing its copy, branding, or media.

The user confirmed the “1935'ten beri” claim and authorized the seven Milto image files in `assets/` for publication. The menu area shows photographs and avoids promising that a photographed dish is currently available; visitors are directed to call for current menu and price information.

Two official Instagram Reels are embedded rather than self-hosted, so playback depends on Instagram and third-party embed availability. The page also uses Google Maps for directions and location. Google Maps contributor photos are not copied or hotlinked.

## Run locally

From this directory:

```powershell
py -3 -m http.server 4173
```

Open `http://localhost:4173`.

## Before publishing updates

- The user confirmed the current address, phone, and listed opening hours for publication.
- Update the menu only with current information confirmed by the restaurant; the site currently directs visitors to call for details.
- Instagram Reels are third-party embeds, not local video files. Use original video files supplied for hosting if self-hosting is needed.
- Keep Google Maps contributor photos inside Google's attributed viewer unless separate reuse permission is obtained.

Research notes are maintained separately from this public website repository.

## Publication

Live site: https://milto-restaurant.pages.dev/
Source repository (private): https://github.com/raoly-pc/milto-restaurant-website

Published via Cloudflare Pages direct upload of the static files (`index.html`, `styles.css`, `script.js`, `assets/`). The GitHub repository is private and GitHub Pages is not used, so pushes do not publish automatically.

To publish an update, stage only those static files in a clean folder and run:

```powershell
npx -y wrangler@4 pages deploy <staging-folder> --project-name milto-restaurant --branch main
```
