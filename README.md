# Linear Landing Page (RTL + i18n)

A Next.js 14 landing page clone inspired by Linear, built with locale-aware routing and RTL support. The app serves English (LTR) and Persian (RTL) versions from a single App Router codebase.

## Features
- App Router pages under `app/[locale]` with locale-prefixed routes.
- RTL/LTR direction switching via `dir` and body classes.
- `next-intl` message loading and middleware-driven locale routing.
- CSS Modules + Tailwind utilities for styling, plus Framer Motion for animation.
- SVGs importable as React components (or as URLs with `?url`).

## Tech stack
- Next.js 14, React 18, TypeScript
- next-intl for localization
- Tailwind CSS + CSS Modules
- Radix UI primitives, Framer Motion
- Playwright (optional screenshots/tests)

## Getting started
```bash
npm install
npm run dev
```

Open:
- `http://localhost:3000/fa` (default locale, RTL)
- `http://localhost:3000/en` (LTR)

## Locale routing
- Locales are defined in `i18n/request.ts`.
- Default locale is `fa`.
- Middleware forces locale prefixes (`/fa`, `/en`).

To add a locale:
1. Add it to `locales` in `i18n/request.ts`.
2. Create a matching `messages/<locale>.json` file.
3. Update any locale names used in the UI.

## Project structure
- `app/[locale]/page.tsx`: landing page composition
- `app/[locale]/sections/*`: individual homepage sections
- `components/*`: shared UI and layout components
- `i18n/request.ts`: locale config + RTL detection
- `messages/*.json`: translation files
- `test/*.js`: Playwright scripts for screenshots and checks

## Playwright scripts
The scripts assume the app is already running. They save screenshots to a `screenshots` folder.

```bash
mkdir screenshots
node test/test-language-switcher.js
node test/screenshot-compare.js
node test/screenshot-foundation.js
```

If your dev server runs on a different port, update the URLs in the scripts.

## Notes
- SVG imports: `import Logo from '@/assets/logo.svg'` gives a React component; `import url from './icon.svg?url'` gives a URL.
- RTL is enabled for Persian by setting `dir="rtl"` on the `<html>` element.
