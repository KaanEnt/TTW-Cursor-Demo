# Ledgerly Expense Dashboard

A self-contained expense dashboard built as a single static website. It uses sample spending data, high-contrast charts, and an airy editorial visual system for reviewing monthly expenses.

## Preview Locally

Open `index.html` directly in a browser, or run a small static server:

```bash
python3 -m http.server 4173
```

Then visit `http://localhost:4173`.

## Files

- `index.html` contains the dashboard layout, chart regions, summary cards, and transaction table.
- `styles.css` contains the light editorial visual system, responsive grids, and chart styling.
- `script.js` contains the sample ledger data, calculated insights, and vanilla JavaScript chart rendering.
