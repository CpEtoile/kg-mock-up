# OPUS Taxonomy — Vue 3 mockup

Interactive, clickable mockup of the redesigned **OPUS Taxonomy** tool (taxonomy &
ontology management for the ADEO Knowledge Graph). Built for developer handoff:
every screen already runs against a **mock API layer** that you replace with real
endpoints, one function at a time.

## Scope

Taxonomy & ontology management **only**. Deliberately out of scope (do not add):
population rules, product/SKU search, product↔concept linking, global configuration.
Search is concept-only.

## Run it

```bash
npm install
npm run dev      # http://localhost:5199
```

`npm run build` + `npm run preview` for a production bundle.

## Stack

- **Vue 3** (`<script setup>`) + **Vite** + **vue-router** — no TypeScript, no UI
  framework, so nothing gets in the way of plugging in your own.
- **Mozaic Design System (ADEO preset)** reproduced as plain CSS variables in
  `src/styles/tokens.css`. Values come from `@mozaic-ds/tokens` (build/adeo). If
  you adopt the real `@mozaic-ds/web-components` package later, swap the CSS
  primitives in `src/styles/base.css` for the real `<m-*>` components — the token
  names line up.

## The integration seam — READ THIS FIRST

**`src/api/index.js` is the only place the UI touches data.** Views and components
never import mock data directly; they call async functions from this module. To go
live:

1. Open `src/api/index.js`. Each function has an `@endpoint` doc tag with the REST
   route it stands in for and the exact return shape the UI expects.
2. Replace the body (currently returns cloned fixtures after a fake delay) with a
   real `fetch`/`axios` call. Keep the return shape identical.
3. Delete `src/api/mockData.js` once nothing imports it.

Because every function is already `async` and every view already `await`s, swapping
in network calls needs **no changes in the views**.

## Project structure

```
src/
  api/
    index.js         # ← integration seam (swap me for real endpoints)
    mockData.js      # ← throwaway fixtures
  components/        # shared UI: TopBar, TreeNode, badges, drawers/, modals/
  views/
    TaxonomiesView   # tree sidebar + routed content panels
      panels/        # HistoryHome, SchemeDetail, ConceptDetail + concept/ tabs
    SuggestionsView  # 4 queues: relations, suppression, creation, AI proposals
    OntologyView     # classes & relations browser + editors
    PublicationView  # work-base → BU bases → consumers pipeline + run history
  router/index.js
  styles/            # tokens.css (design system) + base.css (primitives)
```

## What's interactive

- Taxonomy tree lazy-loads children (`Nature de produit › Chauffage › Chaudière`);
  click **Chaudière à bois** for the fully-detailed concept.
- Concept tabs: Details (edit labels / edit definitions drawers, with the
  AI-generate flow), Relationships (add-relationship modal), History.
- Suggestions: switch queues, open suppression/creation review drawers, the
  destructive **Accept suppression** confirm dialog, AI proposals accept/reject.
- Ontology: browse classes & relations, edit-relation drawer, create-class modal.
- Publication: pipeline status + run history, Publish button.

## Notes for wiring reality

- **AI features** (`aiGenerate`) always return a proposal the user reviews — the UI
  never auto-applies AI output. Preserve that human-in-the-loop pattern.
- **Governance**: suppression/creation carry a per-BU approval map
  (`{ FR:'approved', ES:'rejected', … }`). The confirm dialog assumes final
  taxonomist action happens only after all BUs voted.
- **i18n**: labels/definitions are keyed by language code (`EN, FR, ES, IT, PL,
  PT, RO`). `LANGUAGES` lives in `mockData.js` / `getLanguages()`.
- The fake network `LATENCY_MS` in `index.js` exists to exercise loading states.
  Remove it in production.
