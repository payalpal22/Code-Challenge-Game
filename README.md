# 🚀 Stellar Academy

A gamified learning platform prototype built with plain HTML, CSS and JavaScript. It has two parts:

1. **Student Dashboard + Planet Lander**: a bilingual (English / Hindi) dashboard with a physics-based space-landing game, plus a teacher view with a score chart.
2. **Code Challenge** (`block.html`): an in-browser HTML coding playground with themes, characters, hints and live preview.

No build step and no backend. Everything runs in the browser.

---

## ✨ Features

### Student Dashboard and Planet Lander
- **Subject cards** (Mathematics, Science). Science → *The Solar System* launches the game; other cards show a "Coming Soon" modal.
- **Planet Lander game** (HTML5 Canvas):
  - Gravity, thrust, ship rotation and fuel consumption
  - Land on the green pad at a speed **below 1.5 m/s** to win
  - Live HUD: fuel, velocity, altitude
  - Win / fail modal with Play Again
  - Keyboard (`↑` thrust, `←` `→` rotate) and on-screen touch/mouse controls
- **Teacher Dashboard**: bar chart of student scores using Chart.js (mock data).
- **Bilingual UI**: toggle between English and हिन्दी. Elements with `data-en` / `data-hi` attributes are swapped at runtime.

### Code Challenge (`block.html`)
- Choose a **theme** (Dark / Light / Neon) and a **character** (🤖 Bot, 🚀 Pilot, 🧑‍💻 Coder)
- Step-by-step HTML challenges (`<h1>`, `<p>`, `<img>`)
- **Live preview** updates as you type (sandboxed `<iframe>` via `srcdoc`)
- **Run**, **Hint** (3 progressive hints per challenge) and **Submit** buttons
- Progress indicator and completion screen

---

## 📁 Project Structure

```
.
├── block.html   # Standalone Code Challenge page (HTML + inline JS/CSS)
├── script.js    # Dashboard logic, i18n, Planet Lander game, teacher chart
├── style.css    # Styles for the dashboard and game
└── index.html   # Dashboard page that loads script.js and style.css
```

> **Note:** `script.js` expects an `index.html` containing elements such as `#student-dashboard`, `#game-container`, `#teacher-dashboard`, `#solar-system-card`, `#game-canvas`, `#lang-toggle`, `#instructions-modal`, `#gameover-modal` and `#scoresChart`. Make sure your `index.html` includes these IDs.

---

## 🛠️ Tech Stack

| Area | Tools |
|---|---|
| Markup / Styling | HTML5, CSS3, [Tailwind CSS](https://tailwindcss.com) (CDN) |
| Logic | Vanilla JavaScript (ES6+) |
| Game | HTML5 Canvas, `requestAnimationFrame` |
| Charts | [Chart.js](https://www.chartjs.org) (CDN) |
| Fonts | Inter (dashboard), Fira Code (Code Challenge), via Google Fonts |

---

## ▶️ Getting Started

1. **Clone or download** the project.
2. Open `index.html` in a browser (for the dashboard and game), or open `block.html` (for the Code Challenge).

An internet connection is needed for the Tailwind, Chart.js and Google Fonts CDNs. To serve locally:

```bash
# Python
python3 -m http.server 8000

# or Node
npx serve .
```

Then visit `http://localhost:8000`.

---

## 🎮 How to Play Planet Lander

| Control | Action |
|---|---|
| `↑` / Thrust button | Fire thrusters (uses fuel) |
| `←` / Left button | Rotate left |
| `→` / Right button | Rotate right |

**Goal:** touch down on the landing pad with velocity < **1.5 m/s**. Crashing, missing the pad, or flying off-screen ends the mission.

---

## 🧩 Customization

**Game tuning** (top of `script.js`):
```js
const gravity = 0.05;
const thrustPower = 0.1;
const safeVelocity = 1.5;
const landingPadWidth = 60;
```

**Add a language string**: add the key to both `translations.en` and `translations.hi`, then use `data-en="..." data-hi="..."` on the element.

**Add a coding challenge** (in `block.html`): append an object to the `challenges` array:
```js
{
  prompt: "Add a button with the text 'Click me'.",
  solution: `<button>Click me</button>`,
  hints: ["Hint 1...", "Hint 2...", "Hint 3..."],
}
```

**Real student data**: replace `mockStudentData` in `script.js` with data from your API or database.

---

## ⚠️ Known Limitations

- Student data is mocked; no authentication or persistence.
- Only the Solar System module is playable; other subject cards are placeholders.
- Code Challenge answers are checked by exact string match (whitespace ignored), so equivalent code written differently, such as swapped quote styles or attribute order, is marked wrong.
- Game-over text and the Chart.js labels use the `translations` object, but the instructions modal text is not fully wired to it.
- Mouse controls can stay "stuck" if the cursor leaves the button before release (add `mouseleave` handlers to fix).

---

## 🗺️ Roadmap Ideas

- More modules: Mathematics, more Science games
- Real score tracking and teacher analytics
- More coding challenges (CSS, JavaScript)
- Smarter answer validation (DOM comparison instead of string match)
- Sound effects and additional planets with different gravity

---

## 📄 License

© 2025 Stellar Academy. All rights reserved. 
