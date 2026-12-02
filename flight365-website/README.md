# Flight 365: Destination, You

A mobile-first anniversary treasure hunt built with plain HTML, CSS, and JavaScript.

## Files
- `index.html` — page structure and your anniversary letter
- `styles.css` — visual design and responsive layout
- `script.js` — password gate, trivia, hints, and photo unlocks
- `assets/` — the three uploaded photos

## Preview locally
Open `index.html` in a browser. No build tools or dependencies are required.

## Publish with GitHub Pages
1. Sign in to GitHub and create a new repository named `flight-365`.
2. Upload **the contents of this folder** (not the outer folder itself) to the repository. `index.html` should be at the repository root.
3. Open the repository's **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select the `main` branch and `/ (root)`, then save.
6. Wait for GitHub Pages to publish the site. The URL will appear in the Pages settings.

## Important privacy note
The BOEING 787 screen is a playful client-side gate, not real authentication. The password and all website files (including photos and letter) are delivered to the visitor's browser and can be inspected by someone with technical knowledge. Do not use this for sensitive or confidential material.

## Customization
- Replace photos by keeping the same filenames in `assets/`.
- Edit the question text, options, and hints in the `questions` array in `script.js`.
- The letter is in `index.html`; its wording has been preserved from the supplied message.
