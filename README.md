# Copilot Partner Resource Hub

Searchable Microsoft Copilot resource hub for partner sellers, solution architects, technical consultants and practice leads across ANZ and Asia. Navigation and search in English, Japanese, Korean, Simplified Chinese and Traditional Chinese.

Live site: https://aimn-fatima.github.io/copilot-partner-hub/

## Editing the catalogue
Catalogue entries live in `src/hub/` and are separate from the page layouts:
- `resources.ts` – core catalogue (one pipe-separated line per resource)
- `market-data.ts` – market-specific resources and events
- `workflow.ts` – 30/60/90-day plan, approved changelog, source updates, "why it matters"
- `nifty.ts`, `discovery-cards.ts`, `specialisation.ts`, `editorial.ts` – page copy

Only verified entries with official Microsoft destinations are shown. Partner-gated assets are linked at their official locations, never copied.

## Publishing
Every push to `main` builds the site with GitHub Actions (`.github/workflows/pages.yml`) and deploys it to GitHub Pages.
Repository Settings → Pages → Source must be set to **GitHub Actions**.

Local preview: `npm install && npm run dev`
