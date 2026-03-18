# MockupForge

Daily App Builder run for 2026-03-18.

## Today's trend

AI-generated social/chat mockups are trending because builders need fast, polished launch assets for Product Hunt pages, demo teasers, and AI tool screenshots. Signals came from multiple recent sources, including Product Hunt entries like GetMimic and broader AI-agent launch/discovery discussions.

## Problem

Indie builders and AI tool makers often need believable demo visuals quickly, but design-heavy mockup tools are slower than just writing the conversation they want to show.

## Solution

MockupForge turns a simple line-based script into a styled preview with multiple themes and a reusable JSON export.

## Core features

1. Parse a compact script format: `side|author|text`
2. Switch between three launch-oriented visual themes
3. Export the generated scene as JSON for reuse

## Scope cuts

- No PNG/image export yet
- No authentication or cloud storage
- No external AI API calls
- No collaborative editing

## How to run

```bash
npm install
npm run dev
```

Then open the local Vite URL.

## How to test

```bash
npm run test
npm run build
npm run lint
```

## Suggested input

```text
left|Mia|Did you see the new AI agent launch list?
right|Jay|Yeah — everybody wants polished demo screenshots now.
left|Mia|Make this look like a real product teaser.
right|Jay|Done. Swap themes, tweak text, and ship it.
```
