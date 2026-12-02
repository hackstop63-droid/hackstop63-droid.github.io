# ASTRAWORK official website

The public landing page for ASTRAWORK, a Minecraft Java launcher for Android. The site is a static HTML, CSS, and JavaScript project with no build step or runtime dependencies.

## Website features

- Spanish and English interface, with browser-language detection and a manual language switch.
- Direct links to the official ARM64 and ARM32 APK releases.
- Project news, community links, and the ASTRAWORK Discord invite.
- Responsive layout, reduced-motion support, and a lightweight Matrix-inspired background.

## Preview locally

From this repository's root, run:

```sh
python3 -m http.server 8000
```

Then visit <http://localhost:8000>.

## Publishing

GitHub Pages serves the `main` branch from the repository root at <https://hackstop63-droid.github.io/>. Push site changes to `main`; no APKs or signing files belong in this repository. The download buttons point to signed APK assets hosted in the separate public release repository `hackstop63-droid/astrawork-downloads`.

The VirusTotal links shown on the site are specifically for the older 2.8.8 APKs. They must not be presented as scans of the current 2.8.9 release. Automated scan results are not a guarantee that a file is threat-free.

## Project links

- Community: <https://discord.gg/DDDN7n7Nh>
- Website source: <https://github.com/hackstop63-droid/hackstop63-droid.github.io>
- APK releases: <https://github.com/hackstop63-droid/astrawork-downloads/releases>
