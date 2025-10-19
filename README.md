# Eco‑Adventure (Phaser 3)

A tiny educational platformer for ages 5–8. No image assets required — everything is drawn procedurally.

## Run locally (Mac)

1. Open **Terminal** and go to the folder you unzipped:
   ```bash
   cd ~/Downloads/Eco-Adventure
   ```
2. Start a simple web server (pick one):
   ```bash
   python3 -m http.server 8000
   # or
   npx serve .
   ```
3. Open your browser to:
   <http://localhost:8000>

If you see a title screen, click **Start**.

## Controls
- Arrow keys ◀ ▶ to move, **SPACE** to jump.
- On mobile, use the on-screen green buttons.

## Files
- `index.html` — page shell and overlays.
- `css/style.css` — layout and touch controls style.
- `js/main.js` — multi-CDN Phaser loader, error overlay, boot logic.
- `js/config.js` — Phaser config factory.
- `js/scenes/BootScene.js` — title/instructions.
- `js/scenes/PlayScene.js` — gameplay, levels, collisions.
- `js/scenes/HUDScene.js` — score/level/lives, tip ribbon.
- `js/scenes/utilities.js` — texture helpers, facts, levels.
- `js/selfTests.js` — sanity checks for formatting.

## Troubleshooting
If the page shows a banner like “CDN failed…”, a network blocker prevented loading Phaser. Try another network or temporarily disable script/privacy blockers for `localhost`.
