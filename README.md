# Recon Air Systems — HVAC Website Concept

A mobile-first website concept for **Recon Air Systems** in Queen Creek, Arizona. The experience is built to help homeowners understand common heating, cooling, and electrical problems and take the next step toward service.

## What’s inside

- Symptom-led diagnostic guide for cooling, airflow, startup, electrical, noise, and thermostat issues
- Service selection that can carry a visitor’s issue into the booking section
- Service overview, FAQs, booking/contact UI, and mobile contact dock
- Reduced-motion support and accessible, responsive layouts

The symptom guide is an informational interface, not a substitute for an on-site diagnosis. This is labeled a concept preview in the app; verify contact details, service claims, licensing, photography, and booking behavior before publishing.

## Run locally

Requires Node.js and npm.

```bash
npm install
npm run dev
```

Vite serves the app at `http://localhost:3000`. To create a production build, run `npm run build`; use `npm run preview` to preview it locally.

## Where to edit

- `src/data/reconData.ts` — service, symptom, and FAQ content
- `src/components/` — booking, diagnostic guide, legal dialogs, and navigation
- `src/index.css` — visual styles

The repository includes `.env.example` for AI Studio/runtime configuration. Use your host’s secret manager for real values; never commit API keys.