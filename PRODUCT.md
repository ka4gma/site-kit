# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
One person: the studio owner, daily. Opens the dashboard to decide which site project needs attention next.

## Product Purpose
Internal dashboard of the site-kit. Shows the state of every studio site project (phase in the web-engineering-system, delivery checklist, loose values measured by the linter) and renders each client theme live. Success: in one look, the owner knows which project is worst and what is missing in it.

## Operating Context
- Data in `data/projetos.json`. The WES updates `fase` and `checklist` at the end of each gate; `auditoria` comes from `node scripts/lint-tokens.mjs <src> --json`.
- `null` means "not informed yet". The dashboard shows it as such and never invents data.
- Themes are discovered automatically from `themes/*.css`; checklist items are parsed from `CHECKLIST.md`.
- Deployed at https://site-kit-dashboard.netlify.app behind Netlify team SSO.

## Capabilities and Constraints
- Views: project list, project detail (loose values, checklist, theme specimen), themes.
- Stack: Vite + React, plain CSS.
- Visual identity is free: the dashboard chrome does not need to use site-kit tokens. Inside the theme specimen, the client theme must render unaltered.

## Evidence on Hand
8 projects in `data/projetos.json` (2026-12-09). All have `fase: null` and empty checklists today; 7 have audits.

## Product Principles
1. Triage first: what needs attention ranks above everything else.
2. Show absence honestly; never fill gaps with invented values.
3. Built for one daily user: dense and fast beats explanatory.
