# Henry’s Heating & Air Conditioning — Website Concept

A mobile-friendly HVAC website concept for **Henry’s Heating & Air Conditioning** in Louisville, Kentucky. It combines practical service information with a direct route to contact the business.

## Highlights

- Heating and cooling service information with symptom-focused sections
- Interactive thermostat-inspired visual and customer trust content
- Booking/contact calls to action, FAQs, and compact mobile navigation
- Responsive React and TypeScript UI

This repository contains a website experience only; it is not a live thermostat controller or booking backend. Review business details, service claims, phone links, and legal content before publishing.

## Run locally

Requires Node.js and npm.

```bash
npm install
npm run dev
```

Open `http://localhost:3000`. Run `npm run build` to build the app and `npm run preview` to preview the build.

## Project structure

- `src/components/` — thermostat-inspired visual, services, booking, and FAQ
- `src/App.tsx` — page composition
- `src/index.css` — styling

See `.env.example` for runtime variable names. Store real secrets in your hosting environment, never in Git.