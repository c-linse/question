# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

A romantic date-invitation webapp built for Meli. It walks through four screens in sequence:

1. **IdentityScreen** — "Are you still my Meli?" — only the Yes button is enabled.
2. **TogetherScreen** — live counter since the first date (20 June 2026) + small timeline.
3. **DateScreen** — "Meet me at the finish line?" (after the competition) — the No button escapes the cursor with a bouncy CSS transition; cursor-following eyes track mouse/touch movement.
4. **SuccessScreen** — race-bib ticket with the date details from `src/dateConfig.js` + countdown.

A floating hearts animation plays in the background across all screens.

## Stack

- **React 18** (JSX, hooks)
- **Vite 5** (dev server, build)
- **gh-pages** (deployment to GitHub Pages at `/question/`)
- No TypeScript, no CSS preprocessor, no test framework

## Commands

```bash
npm run dev       # start Vite dev server (HMR)
npm run build     # production build → dist/
npm run preview   # preview the production build locally
npm run deploy    # build + push dist/ to gh-pages branch
```

## Architecture

```
src/
  main.jsx              # React entry point
  App.jsx               # Root: screen state (1→2→3) + HeartsBackground
  App.css               # Global styles + animations
  index.css             # CSS reset / base
  dateConfig.js         # All date details (first date, next date, place, time)
  hooks/useNow.js       # Ticking clock + duration split for counters
  screens/
    IdentityScreen.jsx  # Screen 1: identity confirmation
    TogetherScreen.jsx  # Screen 2: time-together counter + timeline
    DateScreen.jsx      # Screen 2: date question, escaping No button, cursor eyes
    SuccessScreen.jsx   # Screen 3: date details reveal
```

State is minimal — a single `screen` integer (1→4) in `App.jsx` drives which screen renders. No routing library is used.

## Deployment

Deployed to GitHub Pages. The Vite `base` is set to `/question/`. The `predeploy` script disables GPG signing to allow the gh-pages commit to succeed in CI.
