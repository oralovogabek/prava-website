# PravaTest AI

Professional educational platform for theoretical driving-license exam preparation in Uzbekistan.

**Languages:** Uzbek (UZ) · Russian (RU) · English (EN)

## Features

- **Home** — hero, features, stats, FAQ
- **Theory lessons** — structured topics with completion tracking
- **Practice tests** — multiple choice, explanations, wrong-answer review
- **Road signs** — searchable catalog by category
- **AI Assistant** — rule-based educational chat (responds in selected language)
- **Dark / Light theme** — saved preference
- **Multilingual** — full UI + content in 3 languages, preference saved

## Tech

Pure **HTML + CSS + JavaScript**. No build step, no backend required.

Progress and settings are stored in the browser (`localStorage`).

## How to open

1. Unzip the archive
2. Open `index.html` in a modern browser (Chrome, Firefox, Safari, Edge)
3. Or serve the folder with any static server, e.g.:
   ```bash
   npx serve .
   ```

## Important

This platform is **for educational purposes only**. It is **not** an official examination. Official requirements and questions are determined by government authorities.

## Structure

```
pravetest-ai/
├── index.html
├── theory.html
├── tests.html
├── signs.html
├── ai.html
├── css/styles.css
├── js/
│   ├── i18n.js
│   ├── main.js
│   ├── data.js
│   ├── tests.js
│   └── ai.js
└── README.md
```

© 2026 PravaTest AI
