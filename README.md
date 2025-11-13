# AI Haiku Maker

A tiny React + Vite app that generates short, ambient haiku based on a topic you provide. Styled with Tailwind CSS in a modern dark theme.

## Prerequisites

- Node.js 18+ (recommend 20+)
- Git

## Quick Start

Clone the repo, install dependencies, and start the dev server.

```bash
git clone https://github.com/clinttuttle/ai_haiku_maker_starter.git
cd ai_haiku_maker_starter
npm install
npm run dev
```

Then open the URL shown in your terminal (usually http://localhost:5173).

## Scripts

- `npm run dev`: Starts Vite dev server with hot reload.
- `npm run build`: Type-checks and builds for production to `dist/`.
- `npm run preview`: Serves the production build locally.
- `npm run lint`: Runs ESLint on the project.

## Project Structure

- `src/components/Header.tsx`: App header with title and subtitle.
- `src/components/HaikuGenerator.tsx`: Topic input, Generate button, and results panel.
- `src/components/Footer.tsx`: Footer with copyright.
- `src/index.css`: Tailwind directives and a few custom utilities.
- `tailwind.config.js` and `postcss.config.js`: Tailwind/PostCSS setup.

## Styling

The app uses Tailwind CSS (v3) with a dark mode look by default. Utility classes are applied directly in components.

## Troubleshooting

- If port 5173 is busy, run `npm run dev -- --port 5174` and open the new URL.
- If you see Tailwind-related build errors, run `rm -rf node_modules package-lock.json && npm install` to ensure dependencies are in sync.

## Roadmap

- Optional: connect a real AI API to generate syllable-aware haiku.
- Add a dark/light mode toggle and a simple settings panel.
