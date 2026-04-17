# Smart Public Transport Guidance System (SPTGS)

A polished, demo-quality, front-end prototype for a real-time public transport kiosk/mobile interface.

## Tech Stack

- **HTML5** — Semantic markup with full ARIA accessibility
- **CSS3** — Custom properties, Grid, Flexbox, Keyframe animations
- **Vanilla JS** — ES6+, no frameworks
- **Google Fonts** — Plus Jakarta Sans + Space Mono
- **Lucide Icons** — via CDN
- **Web Speech API** — Native browser TTS for audio guidance

## Features

- 6 screens: Welcome → Search → Routes → Navigation → Platform → Complete
- 5 language support (English, Hindi, Spanish, French, Japanese)
- Audio guidance via Web Speech API
- Accessibility panel (font size, high contrast, reduced motion, large targets)
- Animated step-by-step navigation
- Live countdown timer
- Route comparison cards
- Star rating & share route
- localStorage persistence
- Kiosk auto-reset after 3 minutes of inactivity

## How to Run

### Option 1: Open directly
Just open `index.html` in any modern browser.

### Option 2: Local server
```bash
npx serve .
```

### Option 3: GitHub Pages
Push to a GitHub repo, enable Pages from main branch.

### Option 4: Netlify Drop
Drag the folder to https://app.netlify.com/drop

### Option 5: Kiosk Mode (Chrome)
```bash
open -a "Google Chrome" --args --kiosk file://$(pwd)/index.html
```

## File Structure

```
sptgs/
├── index.html          ← Single page app entry point
├── style.css           ← Design system & styles
├── app.js              ← Core application logic
├── i18n.js             ← Translation system
├── data.js             ← Mock transit data
├── package.json        ← Project metadata
└── vercel.json         ← Production configuration
```
