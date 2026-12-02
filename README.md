# ASTRAWORK website

Static landing page with no build step or runtime dependencies. It uses a responsive graphite-and-teal visual system, glass panels, subtle motion, and a Matrix-inspired canvas effect.

## Preview locally

From the repository root:

```sh
python3 -m http.server 8000 --directory website
```

Then open `http://localhost:8000`.

## Downloads and publishing

The page links directly to the ARM64 and ARM32 APK assets in the public GitHub release repository `hackstop63-droid/astrawork-downloads`. Publish signed release APKs there, then deploy only the static website to Firebase Hosting. APK files are excluded from Firebase Hosting by `firebase.json`.

The current download buttons link to the ASTRAWORK 2.8.9 ARM64 and ARM32 APKs in the public GitHub release repository. The VirusTotal cards still link to the exact 2.8.8 APK hashes and are labeled as previous scans; scans for 2.8.9 are pending. Automated results may time out or not support the file type and are not a guarantee that a file is threat-free.

Release signing uses `$HOME/.config/astrawork/release-signing.properties` and a keystore outside the repository. Keep those private and back them up securely; future updates need the same signing key.
