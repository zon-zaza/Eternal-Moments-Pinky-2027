# Eternal Moments — Pinky Edition 2027

A responsive pastel pink + cyan greeting website made with plain HTML, CSS and JavaScript.

## Files
- `index.html` — main greeting website
- `style.css` — theme, responsive layout and animations
- `main.js` — timeline, gallery lightbox, typing reveal, surprise and music controls
- `config.js` — editable names, letter, timeline, gallery and music metadata
- `biometric.html` — editable profile-page template for Pinky
- `assets/melody/` — My Melody character assets supplied for this project
- `assets/images/` — add your own memory photos here
- `assets/audio/` — add the two music files here

## Add your photos
Put your images in `assets/images/` and use these suggested filenames (or change the paths in `config.js`):

- `memory-01-lamy.jpg`
- `memory-02-chocolate.jpg`
- `memory-03-central.jpg`
- `memory-03-chat.jpg`
- `memory-04-bottle.jpg`
- `memory-05-chat.jpg`

Until the photos are added, the timeline and gallery show friendly placeholders.

## Add music
Put your audio files in `assets/audio/`:
- `zon-choice.mp3`
- `pinky-choice.mp3`

Then edit the song titles and artists in `config.js`. Each player can be controlled separately; starting one pauses the other. No autoplay.

## Edit the Pinky profile page
Open `biometric.html` and replace the bracketed placeholders. Do not publish actual biometric identifiers (fingerprints, face/iris scans, voiceprints) or other sensitive personal information. GitHub Pages is public.

## Run
Open `index.html` in a browser, or use VS Code Live Server. For deployment, upload the contents of this folder to the root of the GitHub Pages repository.

## Notes
- The page is responsive for phones, tablets and desktop screens.
- My Melody assets are included from the user-provided archive. Check usage rights before making the site public.
- Google Fonts require an internet connection; fallback fonts are provided.
