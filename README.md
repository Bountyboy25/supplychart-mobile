# SupplyChart Mobile

Cross-platform (iOS + Android) testing app for **SupplyChart** — a multi-tier supply chain management system built on the patient-chart model: one shared record per order, with every tier (manufacturer → distributor → warehouse → carrier → retailer) writing to the same chart.

Built with React Native + Expo. Sample data is bundled — no backend needed for client testing.

## What's in the app

- **Orders** — searchable, filterable order list with tier and status at a glance
- **Order Chart** — tap any order for the cross-tier timeline with source documents and auto/manual entry provenance
- **Alerts** — rule-based threshold alerts (ETA slip, pick delays, unverified manual entries) with acknowledge flow
- **Chain** — Chain Everywhere connector health, including manual-entry fallback status
- **Exec** — KPIs, Prove It / Connect It / Scale It rollout tracker, utilization gate, parallel-run validation

## Run it locally

Requires Node 20+.

```bash
npm install
npx expo start
```

## Client testing (no build required)

1. Client installs **Expo Go** (free) from the App Store or Google Play.
2. You run `npx expo start --tunnel` (tunnel works across networks).
3. Client scans the QR code — the app opens on their phone. iOS: scan with Camera app. Android: scan inside Expo Go.

Changes you make hot-reload live on their device.

For a shareable link that works without your machine running, publish an update:

```bash
npx expo login
npx eas update   # requires free Expo account + `npx eas update:configure` once
```

## Push to GitHub

The repo is initialized and committed. To publish:

```bash
# 1. Create an empty repo at github.com/new (e.g. "supplychart-mobile"), no README
# 2. Then, from this folder:
git remote add origin https://github.com/YOUR_USERNAME/supplychart-mobile.git
git branch -M main
git push -u origin main
```

If prompted for a password, use a Personal Access Token (github.com → Settings → Developer settings → Tokens).

## Project structure

```
App.js                    # shell: tabs, fonts, order chart modal
src/theme.js              # dark design system + tier colors
src/data.js               # bundled sample data
src/components.js         # shared UI (badges, cards, progress)
src/screens/              # Orders, OrderChart, Alerts, Integrations, Dashboard
```

## Design principles carried from the web build

Single shared record with role-specific views; rule-based alerts before ML; manual-entry fallback as a feature; parallel-run validation before cutover.
