# Welcome to your Lovable project

## Project info

**URL**: https://altscore.netlify.app/

# AltScore — Fair Future

A compact frontend for assessing and visualizing fairness-aware credit scoring. This repo contains a Vite + React + TypeScript UI that demonstrates score computation, bank-level interpretations, peer comparisons, and an AI-assisted diagnostics panel.

## Features

- Fairness-oriented score visualization with gauges and factor cards
- Bank visibility and interpretation panels
- Peer comparison cards for benchmarked insight
- AI diagnostics helper for explanation and recommendations
- Fully componentized UI with Tailwind CSS and small, testable utilities

## Tech stack

- Vite
- React + TypeScript
- Tailwind CSS
- Vitest for unit tests
- Optional: Bun (repo includes `bun.lockb`)

## Quickstart

Install dependencies (npm):

```bash
npm install
```

Run development server:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

Preview production build:

```bash
npm run preview
```

Run tests:

```bash
npm test
```

If you use `pnpm` or `bun`, replace the install/run commands accordingly (`pnpm install`, `bun install`, etc.).

## Project structure

- `src/` — application source
	- `components/` — UI components (cards, gauges, forms, panels)
	- `lib/` — core helpers and scoring logic (`creditScoring.ts`, `aiAnalyst.ts`)
	- `pages/` — top-level routes
	- `test/` — unit tests and test setup
- `public/` — static assets
- `vite.config.ts`, `tsconfig.json`, `package.json` — project config

Key components:

- `components/AssessmentForm.tsx` — the input form for assessment
- `components/ResultsPanel.tsx` — displays computed score and explanations
- `components/BankInterpretations.tsx` — bank-specific interpretation text
- `components/AIDiagnostics.tsx` — AI-driven diagnostics and suggestions

## Development notes

- Keep scoring logic inside `src/lib/creditScoring.ts` so it remains testable and framework-agnostic.
- UI components live in `src/components/` and small primitives in `src/components/ui/`.
- Use Tailwind utility classes and the existing `index.css` / `App.css` for styles.

## Testing

This project uses Vitest. Run `npm test` to execute unit tests in `src/test`.

## Contributing

1. Fork the repo and create a topic branch
2. Implement features or fixes; add tests where applicable
3. Open a PR with a short description and testing notes

## License

This repository does not include a license file. Add `LICENSE` if you intend to make the project open-source.

---

Updated README for developer onboarding and usage. If you'd like, I can add badges, a screenshot, or tailor the install commands to `pnpm` or `bun`.
