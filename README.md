# Spotify Personality

**Spotify Wrapped, but the version that actually tells you something interesting.**

This app simulates Spotify listening data and surfaces the stats Spotify won't show you: personality shifts over time, guilty pleasure scores, genre loyalty ratios, time-of-day listening patterns, and your "music twin" artist.

![Dark theme, card-based UI](https://img.shields.io/badge/theme-dark-1a1a2e) ![No build tools](https://img.shields.io/badge/build-none_needed-1db954) ![Vanilla JS](https://img.shields.io/badge/framework-vanilla_js-f5576c)

## Features

- **Personality Shift Timeline** - See how your music taste evolves month-to-month with named mood phases
- **Guilty Pleasure Score** - A shame meter that quantifies your secret pop obsessions
- **Genre Loyalty vs Exploration** - Are you a genre loyalist or a sonic wanderer?
- **2AM vs 8AM You** - Compare your late-night listening self to your morning self
- **Music Twin** - Which artist's catalog most closely matches your taste DNA?
- **24-Hour Listening Clock** - Radial visualization of when you actually listen

All stat cards are designed to be screenshot-friendly for sharing on social media.

## How to Run

No build tools, no dependencies, no nonsense.

```bash
# Option 1: Just open the file
open index.html

# Option 2: Use any local server
python3 -m http.server 8000
# then visit http://localhost:8000

# Option 3: VS Code Live Server extension
# Right-click index.html -> "Open with Live Server"
```

## Tech Stack

| Layer | Tech |
|-------|------|
| Structure | Semantic HTML5 |
| Styling | Vanilla CSS (custom properties, grid, flexbox) |
| Logic | Vanilla JavaScript (ES6+, no framework) |
| Fonts | Inter + Space Grotesk (Google Fonts) |
| Charts | Hand-rolled SVG (no charting library) |
| Build | None - open `index.html` and go |

## Design Decisions

- **Dark theme** with subtle gradient overlays per card for visual depth
- **Card-based layout** optimized for social sharing (each card is self-contained)
- **Demo mode only** - generates randomized but realistic listening data on each run
- **No external dependencies** beyond Google Fonts - zero npm, zero webpack, zero drama
- **Responsive** - works on mobile through desktop
- **Animated** - smooth transitions, staggered card reveals, counter animations

## Project Structure

```
spotify-personality/
├── index.html      # Main page structure
├── styles.css      # All styling (dark theme, cards, animations)
├── app.js          # Data generation, rendering, interactions
└── README.md       # You are here
```

## Future Ideas

- Connect to real Spotify API (OAuth flow)
- html2canvas integration for actual card image export
- Comparison mode (see how your profile differs from friends)
- Historical tracking (save snapshots over time)
- More personality dimensions (danceability, acousticness, tempo preferences)

---

Built for fun. Not affiliated with Spotify.
