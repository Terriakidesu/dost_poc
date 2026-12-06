# Recall Desk prototype

A dependency-free, clickable HTML/CSS/JavaScript prototype for the product-recall PoC in [`plan/full.md`](plan/full.md). No Figma project, server, database, or build step is required.

## Run

Open `index.html` in a modern browser. Navigation, tabs, result filters, the sample assessment form, evidence views, and the sample reviewed state use the URL hash.

## Prototype boundaries

- All records and counts are predetermined mock data.
- Submitting the prefilled form opens the sample results; it does not calculate an assessment.
- Worklist actions only navigate to illustrative states. No records or inventory status are updated.
- “Not matched” does not certify safety. Recommendations remain subject to human review.
